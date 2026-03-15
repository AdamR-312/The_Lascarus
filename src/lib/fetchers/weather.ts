import { WeatherData } from "@/types/weather";

export async function fetchWeather(): Promise<WeatherData> {
  const { OPENWEATHER_API_KEY, OPENWEATHER_LAT, OPENWEATHER_LON, OPENWEATHER_UNITS } =
    process.env;

  if (!OPENWEATHER_API_KEY) throw new Error("Missing OPENWEATHER_API_KEY");

  const units = OPENWEATHER_UNITS ?? "imperial";
  const lat = OPENWEATHER_LAT ?? "40.7128";
  const lon = OPENWEATHER_LON ?? "-74.0060";

  const [currentRes, forecastRes] = await Promise.all([
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${OPENWEATHER_API_KEY}`,
      { next: { revalidate: 600 } }
    ),
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&cnt=5&appid=${OPENWEATHER_API_KEY}`,
      { next: { revalidate: 600 } }
    ),
  ]);

  if (!currentRes.ok || !forecastRes.ok) throw new Error("Weather API error");

  const current = await currentRes.json();
  const forecast = await forecastRes.json();

  return {
    city: current.name,
    temp: Math.round(current.main.temp),
    feels_like: Math.round(current.main.feels_like),
    description: current.weather[0].description,
    icon: current.weather[0].icon,
    humidity: current.main.humidity,
    wind_speed: Math.round(current.wind.speed),
    forecast: forecast.list.map((item: Record<string, unknown>) => {
      const weather = (item.weather as Record<string, unknown>[])[0];
      const main = item.main as Record<string, number>;
      return {
        dt: item.dt as number,
        temp_min: Math.round(main.temp_min),
        temp_max: Math.round(main.temp_max),
        description: weather.description as string,
        icon: weather.icon as string,
      };
    }),
  };
}
