export interface SteamProfile {
  personaname: string;
  avatarfull: string;
  personastate: number;
  profileurl: string;
}

export interface SteamGame {
  appid: number;
  name: string;
  playtime_forever: number;
  playtime_2weeks?: number;
  img_icon_url: string;
}

export interface SteamData {
  profile: SteamProfile;
  recentGames: SteamGame[];
}
