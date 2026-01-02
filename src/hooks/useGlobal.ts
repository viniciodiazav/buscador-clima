import { create } from "zustand";
import axios from "axios";
import {
  GeoData,
  WeatherData,
  type SearchWeather,
  type WeatherDetails,
} from "../types";
import { devtools } from "zustand/middleware";

type UseGlobal = {
  fetchWeather: (search: SearchWeather) => Promise<void>;
  weatherDetails: WeatherDetails;
  searching: boolean;
  notFound: boolean;
};

const initialWeatherDetails: WeatherDetails = {
  name: "",
  main: {
    temp: 0,
    temp_max: 0,
    temp_min: 0,
  },
};

export const useGlobal = create<UseGlobal>()(
  devtools((set) => ({
    fetchWeather: async (search: SearchWeather) => {
      const apiID = import.meta.env.VITE_API_KEY;
      set(() => ({
        searching: true,
        notFound: false,
      }));
      try {
        const geoURL = `https://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${apiID}`;
        const { data: dataGeo } = await axios.get(geoURL);
        const responseGeo = GeoData.safeParse(dataGeo[0]);
        if (!responseGeo.success) {
          console.log("Bad request 1");
          set(() => ({ notFound: true }));
          return;
        }
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${responseGeo.data.lat}&lon=${responseGeo.data.lon}&appid=${apiID}`;
        const { data: dataWeather } = await axios.get(weatherURL);
        const responseWeather = WeatherData.safeParse(dataWeather);
        if (!responseWeather.success) {
          console.log("Bad request 2");
          set(() => ({ notFound: true }));
          return;
        }
        set(() => ({
          weatherDetails: responseWeather.data,
          searching: false,
        }));
      } catch (e) {
        console.log(e);
      }
    },
    weatherDetails: initialWeatherDetails,
    searching: null,
    notFound: false,
  }))
);
