import React from "react";
import { useState } from "react";
import { API_KEY, BASE_URL } from "../utils/constants";

const Search = ({ setWeatherData }) => {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherData = async () => {
    const q = city.trim();
    if (!q) return;

    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(q)}&appid=${API_KEY}&units=metric`,
      );

      if (!response.ok) {
        let msg = response.statusText || "Unexpected error";
        try {
          const body = await response.json();
          if (body && body.message) msg = body.message;
        } catch {
          // ignore parsing error
        }

        if (response.status === 404) {
          setWeatherData({
            cod: 404,
            message: "City not found. Please check the spelling and try again.",
          });
        } else if (response.status === 401) {
          setWeatherData({
            cod: 401,
            message: "Invalid API key. Please check your configuration.",
          });
        } else if (response.status === 429) {
          setWeatherData({
            cod: 429,
            message: "Too many requests. Please try again later.",
          });
        } else {
          setWeatherData({
            cod: response.status,
            message: `Error: ${response.status} ${msg}`,
          });
        }
        return;
      }

      const jsonResponse = await response.json();
      setWeatherData(jsonResponse);
    } catch (err) {
      console.error("Network error fetching weather data:", err);
      setError("Network error. Check your connection and try again.");
      setWeatherData({
        cod: "network_error",
        message:
          "Network error. Please check your internet connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeatherData();
  };

  return (
    <section className="search-container p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md transition-colors">
      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <label htmlFor="city-input" className="sr-only">
          Search city
        </label>
        <div className="relative">
          <input
            id="city-input"
            type="text"
            placeholder="Search for a city, e.g. London"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-5 py-3 pr-20 text-base border-2 border-gray-200 rounded-full focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-300 transition-shadow duration-150 shadow-sm"
            disabled={loading}
            aria-label="City name"
            autoComplete="off"
          />

          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-2.5 rounded-full shadow-md transition-colors"
            aria-label="Search"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin block" />
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            )}
          </button>
        </div>

        <div className="mt-3 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Press Enter or click search to lookup weather
          </p>
          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
        </div>
      </form>
    </section>
  );
};

export default Search;
