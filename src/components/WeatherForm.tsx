import { useForm } from "react-hook-form";
import { countries } from "../data/data";
import type { SearchWeather } from "../types";
import { useGlobal } from "../hooks/useGlobal";

export default function WeatherForm() {
  const { fetchWeather } = useGlobal();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<SearchWeather>();

  const onSubmit = (data: SearchWeather) => {
    fetchWeather(data);
    reset();
  };

  return (
    <form className="space-y-5 p-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 space-y-1">
        <label htmlFor="city" className="text-lg font-bold text-white">
          Ciudad
        </label>
        <input
          type="text"
          id="city"
          className="outline-none border-2 border-white rounded-lg p-2 text-white placeholder:text-white"
          {...register("city", { required: true })}
          placeholder="Ciudad"
        />
        {errors.city && (
          <p className="text-center w-full font-bold text-white bg-red-600 p-1 rounded-sm mt-1 select-none">
            La ciudad es obligatoria
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 space-y-1">
        <label htmlFor="country" className="text-lg font-bold text-white">
          País
        </label>
        <select
          id="country"
          className="outline-none border-2 border-white rounded-lg p-2 text-white"
          {...register("country", { required: true })}
        >
          {countries.map((c) => (
            <option key={c.code} value={c.code} className="text-slate-900">
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <input
        type="submit"
        value="consultar clima"
        className="w-full text-center bg-orange-600 text-white uppercase text-lg font-bold rounded-lg p-2 cursor-pointer hover:opacity-85 transition-all"
      />
    </form>
  );
}
