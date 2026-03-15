import { SteamData } from "@/types/steam";

export async function fetchSteam(): Promise<SteamData> {
  const { STEAM_API_KEY, STEAM_USER_ID } = process.env;
  if (!STEAM_API_KEY || !STEAM_USER_ID) throw new Error("Missing Steam credentials");

  const [profileRes, gamesRes] = await Promise.all([
    fetch(
      `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${STEAM_API_KEY}&steamids=${STEAM_USER_ID}`,
      { next: { revalidate: 1800 } }
    ),
    fetch(
      `https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v1/?key=${STEAM_API_KEY}&steamid=${STEAM_USER_ID}&count=5`,
      { next: { revalidate: 1800 } }
    ),
  ]);

  if (!profileRes.ok || !gamesRes.ok) throw new Error("Steam API error");

  const profileData = await profileRes.json();
  const gamesData = await gamesRes.json();

  const player = profileData.response.players[0];
  const games = gamesData.response?.games ?? [];

  return {
    profile: {
      personaname: player.personaname,
      avatarfull: player.avatarfull,
      personastate: player.personastate,
      profileurl: player.profileurl,
    },
    recentGames: games.map((g: Record<string, unknown>) => ({
      appid: g.appid as number,
      name: g.name as string,
      playtime_forever: g.playtime_forever as number,
      playtime_2weeks: g.playtime_2weeks as number | undefined,
      img_icon_url: g.img_icon_url as string,
    })),
  };
}
