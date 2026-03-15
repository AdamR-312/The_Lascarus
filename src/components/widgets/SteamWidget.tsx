import { fetchSteam } from "@/lib/fetchers/steam";
import Image from "next/image";

const PERSONA_STATES = ["Offline", "Online", "Busy", "Away", "Snooze", "Looking to Trade", "Looking to Play"];

function formatHours(minutes: number) {
  const h = Math.round(minutes / 60);
  return h >= 1 ? `${h}h` : `${minutes}m`;
}

export async function SteamWidget() {
  let data;
  try {
    data = await fetchSteam();
  } catch {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-1">
        <p className="text-xs text-muted-foreground">Steam unavailable — check your API key.</p>
      </div>
    );
  }

  const { profile, recentGames } = data;

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-1 space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Steam</h2>
      <a href={profile.profileurl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
        <Image
          src={profile.avatarfull}
          alt={profile.personaname}
          width={40}
          height={40}
          className="rounded-full"
        />
        <div>
          <p className="text-sm font-semibold">{profile.personaname}</p>
          <p className="text-xs text-muted-foreground">
            {PERSONA_STATES[profile.personastate] ?? "Unknown"}
          </p>
        </div>
      </a>
      {recentGames.length > 0 && (
        <div className="space-y-2 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">Recent games</p>
          {recentGames.map((game) => (
            <div key={game.appid} className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <Image
                  src={`https://media.steampowered.com/steamcommunity/public/images/apps/${game.appid}/${game.img_icon_url}.jpg`}
                  alt={game.name}
                  width={20}
                  height={20}
                  className="rounded shrink-0"
                />
                <span className="text-sm truncate">{game.name}</span>
              </div>
              <span className="text-xs text-muted-foreground shrink-0 ml-2">
                {game.playtime_2weeks ? `${formatHours(game.playtime_2weeks)} recently` : formatHours(game.playtime_forever)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
