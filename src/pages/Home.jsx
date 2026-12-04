import { useState, useEffect } from "react";

const CITIES = [
  { name: "Kathmandu", lat: 27.7172, lon: 85.324 },
  { name: "London", lat: 51.5072, lon: -0.1276 },
  { name: "New York", lat: 40.7128, lon: -74.006 },
  { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
  { name: "Sydney", lat: -33.8688, lon: 151.2093 },
  { name: "Cairo", lat: 30.0444, lon: 31.2357 },
];

// Open-Meteo returns a numeric weather code; map it to text
function describe(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Fog";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code <= 86) return "Snow showers";
  return "Thunderstorm";
}

export default function Home({ unit, setUnit }) {
  const [city, setCity] = useState("Kathmandu"); // default city
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs on first load and again whenever the selected city changes
  useEffect(() => {
    const selected = CITIES.find((c) => c.name === city);
    let ignore = false; // avoids updating state after a newer request

    async function loadWeather() {
      setLoading(true);
      setError("");
      try {
        const url =
          "https://api.open-meteo.com/v1/forecast" +
          `?latitude=${selected.lat}&longitude=${selected.lon}` +
          "&current=temperature_2m,relative_humidity_2m,weather_code";
        const res = await fetch(url);
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        if (!ignore) {
          setWeather({
            tempC: data.current.temperature_2m,
            humidity: data.current.relative_humidity_2m,
            condition: describe(data.current.weather_code),
          });
        }
      } catch {
        if (!ignore) setError("Could not load weather. Check your connection and try again.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadWeather();
    return () => { ignore = true; };
  }, [city]);

  const temp = weather
    ? unit === "C"
      ? Math.round(weather.tempC)
      : Math.round((weather.tempC * 9) / 5 + 32)
    : null;

  return (
    <section>
      <h1>Current weather</h1>

      <div className="controls">
        <div>
          <label htmlFor="city">City</label>
          <select id="city" value={city} onChange={(e) => setCity(e.target.value)}>
            {CITIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="unit">Temperature unit</label>
          <select id="unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
      </div>

      {loading && <p>Loading weather for {city}...</p>}
      {error && <p className="error" role="alert">{error}</p>}

      {weather && !loading && !error && (
        <div className="card" aria-live="polite">
          <h2>{city}</h2>
          <p className="temp">{temp}°{unit}</p>
          <p>Conditions: {weather.condition}</p>
          <p>Humidity: {weather.humidity}%</p>
        </div>
      )}
    </section>
  );
}
