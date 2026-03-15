export interface WeatherData {
  city: string;
  temp: number;
  feels_like: number;
  description: string;
  icon: string;
  humidity: number;
  wind_speed: number;
  forecast: ForecastItem[];
}

export interface ForecastItem {
  dt: number;
  temp_min: number;
  temp_max: number;
  description: string;
  icon: string;
}
