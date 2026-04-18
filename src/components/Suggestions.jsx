import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { GoogleGenAI } from "@google/genai";
import { GEMINI_API_KEY } from "../utils/constants";

export const Suggestions = ({ weatherData }) => {
  const [suggestions, setSuggestions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!weatherData) return;

    const fetchSuggestions = async () => {
      try {
        setLoading(true);
        setError(null);

        const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `Provide professional weather-based safety and comfort suggestions in clean markdown format for:
          ${JSON.stringify(weatherData)}`,
        });

        setSuggestions(response.text);
      } catch {
        setError("Failed to fetch suggestions.");
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, [weatherData]);

  if (!weatherData) {
    return (
      <div className="mt-6 text-center text-gray-600 dark:text-gray-300">
        No suggestions available.
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        Weather Recommendations
      </h2>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        {loading && (
          <p className="text-gray-500 dark:text-gray-400">
            Generating professional recommendations...
          </p>
        )}

        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="prose dark:prose-invert max-w-none dark:text-gray-300">
            <ReactMarkdown>{suggestions}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};
