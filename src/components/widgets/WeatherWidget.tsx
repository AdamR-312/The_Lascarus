import { fetchWeather } from "@/lib/fetchers/weather";
import Image from "next/image";

export async function WeatherWidget() {
  let data;
  try {
    data = await fetchWeather();
  } catch {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-1">
        <p className="text-xs text-muted-foreground">Weather unavailable — check your API key.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-1 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Weather</h2>
        <span className="text-xs text-muted-foreground">{data.city}</span>
      </div>
      <div className="flex items-center gap-3">
        <Image
          src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
          alt={data.description}
          width={56}
          height={56}
        />
        <div>
          <p className="text-4xl font-bold">{data.temp}°</p>
          <p className="text-sm text-muted-foreground capitalize">{data.description}</p>
        </div>
      </div>
      <div className="flex gap-4 text-xs text-muted-foreground">
        <span>Feels {data.feels_like}°</span>
        <span>Humidity {data.humidity}%</span>
        <span>Wind {data.wind_speed} mph</span>
      </div>
      <div className="grid grid-cols-5 gap-1 pt-1 border-t border-border">
        {data.forecast.map((f) => (
          <div key={f.dt} className="flex flex-col items-center gap-0.5 text-xs">
            <Image
              src={`https://openweathermap.org/img/wn/${f.icon}.png`}
              alt={f.description}
              width={24}
              height={24}
            />
            <span className="font-medium">{f.temp_max}°</span>
            <span className="text-muted-foreground">{f.temp_min}°</span>
          </div>
        ))}
      </div>
    </div>
  );
}
