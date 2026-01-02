import z from "zod";

export type Country = {
  code: string;
  name: string;
};
export type SearchWeather = {
  city: string;
  country: string;
};

export const GeoData = z.object({
  lat: z.number(),
  lon: z.number(),
  name: z.string(),
});

export const WeatherData = z.object({
  name: z.string(),
  main: z.object({
    temp: z.number(),
    temp_max: z.number(),
    temp_min: z.number(),
  }),
});

type GeoData = z.infer<typeof GeoData>;
type WeatherData = z.infer<typeof WeatherData>;

export type WeatherDetails = {
  name: string;
  main: {
    temp: number;
    temp_max: number;
    temp_min: number;
  };
};
