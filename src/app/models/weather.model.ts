export interface CurrentUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  wind_speed_10m: string;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
}

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current_units: CurrentUnits;
  current: CurrentWeather;
}