import React, { useState, useEffect, useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "../ui/carousel";

const apiKey = "08506bf62b00d97381dcfefda705fe0b";
const defaultCities = [
  "Arica",
  "Iquique",
  "Antofagasta",
  "Copiapó",
  "La Serena",
  "Valparaíso",
  "Santiago",
  "Rancagua",
  "Talca",
  "Concepción",
  "Temuco",
  "Puerto Montt",
  "Puerto Aysén",
  "Puerto Varas",
  "Punta Arenas",
];

function getWeatherIcon(icon: string) {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

export default function WeatherCard() {
  const [weather, setWeather] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [current, setCurrent] = useState(0);
  const carouselApi = useRef<any>(null);

  useEffect(() => {
    setLoading(true);
    setError("");
    Promise.all(
      defaultCities.map((city) =>
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            city
          )}&appid=${apiKey}&units=metric&lang=es`
        ).then((res) => (res.ok ? res.json() : Promise.reject(city)))
      )
    )
      .then(setWeather)
      .catch(() => setError("No se pudo obtener el clima de alguna ciudad."))
      .finally(() => setLoading(false));
  }, []);

  // Auto-avance del carrusel
  useEffect(() => {
    if (!weather.length) return;
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % weather.length);
      if (carouselApi.current) {
        carouselApi.current.scrollTo((current + 1) % weather.length);
      }
    }, 5000);
    return () => clearInterval(interval);
    // eslint-disable-next-line
  }, [weather, current]);

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-500">Cargando clima...</div>
    );
  }
  if (error) {
    return <div className="text-center text-red-500 py-8">{error}</div>;
  }
  if (!weather.length) {
    return (
      <div className="text-center text-gray-500 py-8">
        No hay datos de clima.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-4 text-primary flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="w-6 h-6 text-primary"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 15a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4M3 15V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8M3 15a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4"
          />
        </svg>
        Clima en Chile
      </h2>
      <Carousel
        opts={{ loop: true, align: "center", skipSnaps: true }}
        setApi={(api) => (carouselApi.current = api)}
        className="relative"
      >
        <CarouselContent>
          {weather.map((w, idx) => (
            <CarouselItem key={w.id} className="flex justify-center">
              <div
                className={`flex items-center gap-4 w-full max-w-xs p-4 rounded-xl shadow transition-all duration-300 bg-gradient-to-r from-blue-100 via-white to-lime-100 border-2 border-primary/30 ${
                  current === idx
                    ? "scale-105 ring-2 ring-primary"
                    : "opacity-80"
                }`}
              >
                <img
                  src={getWeatherIcon(w.weather[0]?.icon)}
                  alt={w.weather[0]?.description}
                  className="w-16 h-16 drop-shadow"
                />
                <div className="flex flex-col">
                  <div className="text-lg font-bold text-primary mb-1">
                    {w.name}
                  </div>
                  <div className="text-3xl font-bold mb-1">
                    {Math.round(w.main.temp)}°C
                  </div>
                  <div className="text-gray-700 capitalize text-sm mb-1">
                    {w.weather[0]?.description}
                  </div>
                  <div className="flex gap-2 text-xs text-gray-500">
                    <span>Sensación: {Math.round(w.main.feels_like)}°C</span>
                    <span>Humedad: {w.main.humidity}%</span>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-2 top-1/2 -translate-y-1/2 bg-primary text-black hover:bg-primary/80 border-none shadow" />
        <CarouselNext className="-right-2 top-1/2 -translate-y-1/2 bg-primary text-black hover:bg-primary/80 border-none shadow" />
      </Carousel>
    </div>
  );
}
