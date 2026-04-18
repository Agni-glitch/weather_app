import React from "react";

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) {
    return (
      <div className="mt-6">
        <div className="max-w-md mx-auto text-center text-gray-600 dark:text-gray-300">
          No weather data available — search a city above.
        </div>
      </div>
    );
  }

  // Handle error responses
  if (weatherData.cod && weatherData.cod !== 200) {
    const isError =
      typeof weatherData.cod === "string" || weatherData.cod >= 400;

    if (isError) {
      return (
        <div className="mt-6">
          <div
            role="alert"
            className="max-w-md mx-auto w-full bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg shadow-sm overflow-hidden"
          >
            <div className="p-5 text-center">
              <div className="text-red-600 mb-2">
                <svg
                  className="w-12 h-12 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01M4.93 19h14.14c1.2 0 1.98-1.3 1.37-2.2L13.37 4.8c-.61-.9-1.56-.9-2.17 0L3.56 16.8c-.61.9.17 2.2 1.37 2.2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-1">
                {weatherData.cod === 404
                  ? "City Not Found"
                  : weatherData.cod === 401
                    ? "API Key Error"
                    : weatherData.cod === 429
                      ? "Rate Limit Exceeded"
                      : "Error"}
              </h3>
              <p className="text-red-600 dark:text-red-300 text-sm">
                {weatherData.message}
              </p>
            </div>
          </div>
        </div>
      );
    }
  }

  const temp = weatherData?.main?.temp;
  const feels = weatherData?.main?.feels_like;
  const humidity = weatherData?.main?.humidity;
  const windMs = weatherData?.wind?.speed ?? 0;
  const windKmh = Math.round(windMs * 3.6);
  const tempMin = weatherData?.main?.temp_min;
  const tempMax = weatherData?.main?.temp_max;
  const desc = weatherData?.weather?.[0]?.description || "";
  const icon = weatherData?.weather?.[0]?.icon;

  const iconUrl = icon
    ? `https://openweathermap.org/img/wn/${icon}@2x.png`
    : null;

  return (
    <section className="mt-6">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden">
        <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-blue-500 to-blue-600 dark:from-gray-700 dark:to-gray-800 text-white">
          <div className="flex-shrink-0">
            {iconUrl ? (
              <img src={iconUrl} alt={desc} className="w-20 h-20" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                🌤️
              </div>
            )}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{weatherData.name}</h2>
            <p className="mt-1 text-sm text-white/90 capitalize">{desc}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-extrabold">
              {typeof temp === "number" ? `${Math.round(temp)}°C` : "—"}
            </div>
            <div className="text-sm text-white/90">
              Feels like{" "}
              {typeof feels === "number" ? `${Math.round(feels)}°C` : "—"}
            </div>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-gray-800">
          <dl className="grid grid-cols-2 gap-4 text-center">
            <div>
              <dt className="text-sm text-gray-500 dark:text-gray-300">
                Humidity
              </dt>
              <dd className="mt-1 font-semibold text-gray-800 dark:text-gray-100">
                {humidity != null ? `${humidity}%` : "—"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500 dark:text-gray-300">Wind</dt>
              <dd className="mt-1 font-semibold text-gray-800 dark:text-gray-100">
                {windKmh} km/h
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500 dark:text-gray-300">
                Min Temp
              </dt>
              <dd className="mt-1 font-semibold text-gray-800 dark:text-gray-100">
                {typeof tempMin === "number" ? `${Math.round(tempMin)}°C` : "—"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500 dark:text-gray-300">
                Max Temp
              </dt>
              <dd className="mt-1 font-semibold text-gray-800 dark:text-gray-100">
                {typeof tempMax === "number" ? `${Math.round(tempMax)}°C` : "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default WeatherCard;
