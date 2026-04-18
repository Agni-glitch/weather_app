import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";
import { Suggestions } from "./components/Suggestions";

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        // ignore storage errors
      }
      if (next) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
      return next;
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="w-full max-w-2xl px-4 py-8">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-700 dark:text-blue-300">
              Weather App
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Fast, responsive weather lookup with clean UI and dark mode
            </p>
          </div>

          <button
            onClick={toggleDarkMode}
            aria-pressed={isDark}
            className="flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-sm shadow-sm transition-colors duration-150"
          >
            <span className="text-lg" aria-hidden>
              {isDark ? "☀️" : "🌙"}
            </span>
            <span className="hidden sm:inline text-gray-800 dark:text-gray-100">
              {isDark ? "Light" : "Dark"}
            </span>
          </button>
        </header>

        <main>
          <Search setWeatherData={setWeatherData} />
          <WeatherCard weatherData={weatherData} />
          <Suggestions weatherData={weatherData}/>
        </main>
      </div>
    </div>
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
