import { useGlobal } from "../hooks/useGlobal";
import { kelvinToCelsiusRounded } from "../utils";

export default function WeatherDetails() {
  const { weatherDetails } = useGlobal();

  const {
    main: { temp, temp_max, temp_min },
    name,
  } = weatherDetails;

  return (
    <div className="bg-gray-200 rounded-3xl flex justify-center items-center flex-col">
        <div className="w-full text-center text-2xl font-bold">
            Clima de: {name}
        </div>
        <p className="w-full text-center text-5xl font-black p-5">
            {kelvinToCelsiusRounded(temp)} &deg;C
        </p>
        <div className="flex justify-between w-1/2">
            <p>min: {kelvinToCelsiusRounded(temp_min)} &deg;C</p>
            <p>max: {kelvinToCelsiusRounded(temp_max)} &deg;C</p>
        </div>
    </div>
  );
}
