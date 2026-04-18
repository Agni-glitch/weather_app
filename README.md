# 🌤️ AI Weather App

A modern, responsive weather application built with React and Vite, featuring real-time weather data from OpenWeatherMap and AI-powered weather recommendations using Google Gemini.

## ✨ Features

- **Real-time Weather**: Get current weather details for any city worldwide.
- **AI Insights**: Personalized clothing and safety recommendations powered by Google Gemini AI.
- **Modern UI**: Clean, responsive design with Tailwind CSS.
- **Glassmorphism**: Beautiful UI elements with smooth transitions.

## 🚀 Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (`@google/genai`)
- **Weather Data**: OpenWeatherMap API
- **Markdown Rendering**: `react-markdown`

## 🛠️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/weather_app.git
cd weather_app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add your API keys:

```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

> [!NOTE]
> - Get your OpenWeatherMap key at [openweathermap.org](https://home.openweathermap.org/api_keys)
> - Get your Gemini API key at [aistudio.google.com](https://aistudio.google.com/app/apikey)

### 4. Run the development server
```bash
npm run dev
```

## 📦 Building for Production

```bash
npm run build
```

The production-ready assets will be in the `dist` folder.

## 📄 License

This project is licensed under the MIT License.
