import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CITIES } from "../data/cities.js";
import { fetchWeather } from "../api/weather.js";

const WeatherContext = createContext(null);
const THEME_STORAGE_KEY = "skyline-weather-theme";
const UNIT_STORAGE_KEY = "skyline-weather-unit";

function readSavedTheme() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  return savedTheme === "dark" ? "dark" : "light";
}

function readSavedUnit() {
  return window.localStorage.getItem(UNIT_STORAGE_KEY) === "F" ? "F" : "C";
}

export function WeatherProvider({ children }) {
  const [cityId, setCityId] = useState(CITIES[0].id);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState(readSavedTheme);
  const [unit, setUnit] = useState(readSavedUnit);
  const city = CITIES.find((item) => item.id === cityId) ?? CITIES[0];

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(UNIT_STORAGE_KEY, unit);
  }, [unit]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetchWeather(city, controller.signal)
      .then(setWeather)
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "Unable to load weather right now.");
          setWeather(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [city]);

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => currentTheme === "light" ? "dark" : "light");
  }, []);

  const value = useMemo(() => ({
    city,
    cities: CITIES,
    setCityId,
    weather,
    loading,
    error,
    theme,
    toggleTheme,
    unit,
    setUnit,
  }), [city, weather, loading, error, theme, toggleTheme, unit]);

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}

export function useWeather() {
  const context = useContext(WeatherContext);
  if (!context) throw new Error("useWeather must be used within WeatherProvider.");
  return context;
}
