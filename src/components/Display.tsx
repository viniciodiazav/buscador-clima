import { useGlobal } from "../hooks/useGlobal";
import Spinner from "../spinner/Spinner";
import WeatherDetails from "./WeatherDetails";
import WeatherForm from "./WeatherForm";

export default function Display() {
  const { searching, notFound } = useGlobal();

  return (
    <section className="bg-slate-800 w-full min-h-screen">
      <h1 className="text-center font-bold text-white text-4xl p-10">
        Buscador de Clima
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 m-auto max-w-4xl">
        <WeatherForm />
        {(!searching && searching !== null && !notFound) && <WeatherDetails />}
        {(searching && searching !== null && !notFound) && <Spinner />}
        {notFound && <div className="flex justify-center items-center w-full">
            <p className="text-2xl text-white font-bold uppercase">Ciudad no encontrada</p>
        </div>}
      </div>
    </section>
  );
}
