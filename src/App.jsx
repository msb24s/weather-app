import { useState, useEffect } from "react";
import "./App.css";
import WeatherBackground from "./WeatherBackground";

const API_KEY = import.meta.env.VITE_API_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (weather) {
      handleSearch();
    }
  }, [unit]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        setLoading(true);
        try {
          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${unit}`,
          );
          const data = await response.json();
          setWeather(data);
          setCity(data.name);

          const forecastResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${unit}`,
          );
          const forecastData = await forecastResponse.json();
          const daily = forecastData.list.filter((item) =>
            item.dt_txt.includes("12:00:00"),
          );
          setForecast(daily);
        } catch (err) {
          console.log("Could not get location weather");
        }
        setLoading(false);
      });
    }
  }, []);

  async function handleSearch() {
    if (!city) return;
    setLoading(true);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`,
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found. Please try again.");
        setWeather(null);
        return;
      }

      setWeather(data);
      setError("");
      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${unit}`,
      );
      const forecastData = await forecastResponse.json();

      const daily = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00"),
      );
      setForecast(daily);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  }

  function getBackground(condition) {
    switch (condition) {
      case "Clear":
        return "linear-gradient(135deg, #f7971e, #ffd200)";
      case "Clouds":
        return "linear-gradient(135deg, #606c88, #3f4c6b)";
      case "Rain":
      case "Drizzle":
        return "linear-gradient(135deg, #000046, #1cb5e0)";
      case "Thunderstorm":
        return "linear-gradient(135deg, #0f0c29, #302b63)";
      case "Snow":
        return "linear-gradient(135deg, #e0eafc, #cfdef3)";
      case "Mist":
      case "Fog":
      case "Haze":
        return "linear-gradient(135deg, #3e5151, #decba4)";
      default:
        return "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)";
    }
  }

  return (
    <div
      className="app"
      style={{
        background: weather
          ? getBackground(weather.weather[0].main)
          : "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
      }}
    >
      <WeatherBackground condition={weather ? weather.weather[0].main : ""} />

      <h1>Weather App</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <button
        className="unit-toggle"
        onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
      >
        Switch to {unit === "metric" ? "°F" : "°C"}
      </button>

      {loading && <div className="spinner" />}

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="temp">
            {Math.round(weather.main.temp)}
            {unit === "metric" ? "°C" : "°F"}
          </p>
          <p>
            Feels like: {Math.round(weather.main.feels_like)}
            {unit === "metric" ? "°C" : "°F"}
          </p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
      {forecast && (
        <div className="forecast">
          {forecast.map((day) => (
            <div className="forecast-card" key={day.dt}>
              <p className="forecast-date">
                {new Date(day.dt * 1000).toLocaleDateString("en-GB", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt="icon"
              />
              <p className="forecast-temp">
                {Math.round(day.main.temp)}
                {unit === "metric" ? "°C" : "°F"}
              </p>
              <p className="forecast-condition">{day.weather[0].description}</p>
            </div>
          ))}
        </div>
      )}
      <footer>
        <p>Made by Michael</p>
      </footer>
    </div>
  );
}

export default App;
