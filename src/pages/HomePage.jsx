import { describeWeather } from "../data/cities.js";
import { useWeather } from "../context/WeatherContext.jsx";
import { WeatherStatus } from "../components/WeatherStatus.jsx";

function Metric({ icon, label, value, detail }) {
  return (
    <article className="metric-card">
      <div className="metric-heading"><span aria-hidden="true">{icon}</span><span>{label}</span></div>
      <strong>{value}</strong>
      <span className="metric-detail">{detail}</span>
    </article>
  );
}

export function HomePage() {
  const { city, cities, setCityId, weather, loading, error, unit } = useWeather();
  const current = weather?.current;
  const conditions = current ? describeWeather(current.weather_code) : null;
  const displayTemperature = (celsius) => Math.round(unit === "F" ? (celsius * 9) / 5 + 32 : celsius);

  return (
    <main className="page-content">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">WEATHER ACROSS NEPAL</p>
          <h1>Your Nepal, <span>under the sky.</span></h1>
          <p className="intro-copy">Live conditions for cities and places across Nepal.</p>
        </div>
        <label className="city-picker">
          <span>City</span>
          <select value={city.id} onChange={(event) => setCityId(event.target.value)} aria-label="Choose a city">
            {cities.map((item) => <option key={item.id} value={item.id}>{item.name}, {item.country}</option>)}
          </select>
        </label>
      </section>

      <WeatherStatus loading={loading} error={error}>
        {current && conditions && (
          <>
            <section className="weather-hero" aria-label={`Current weather in ${city.name}`}>
              <div className="hero-copy">
                <p className="location-label"><span aria-hidden="true">⌖</span> {city.name}, {city.country}</p>
                <div className="temperature">{displayTemperature(current.temperature_2m)}<span>°{unit}</span></div>
                <p className="condition">{conditions.label}</p>
                <p className="feels-like">Feels like {displayTemperature(current.apparent_temperature)}°{unit}</p>
              </div>
              <div className="weather-art" aria-hidden="true">
                <span className="sun-halo" />
                <span className="weather-emoji">{conditions.icon}</span>
                <span className="art-caption">{current.is_day ? "A new day, unfolding." : "The sky after hours."}</span>
              </div>
              <div className="hero-stamp"><span>LIVE</span><span>RIGHT NOW</span></div>
            </section>

            <section className="metrics-grid" aria-label="Weather details">
              <Metric icon="◌" label="Humidity" value={`${current.relative_humidity_2m}%`} detail="Relative humidity" />
              <Metric icon="♧" label="Wind" value={`${Math.round(current.wind_speed_10m)} km/h`} detail="At ground level" />
              <Metric icon="⌁" label="Precipitation" value={`${current.precipitation} mm`} detail="Recent rainfall" />
            </section>
          </>
        )}
      </WeatherStatus>
      <p className="data-note">Live conditions · Switch cities or temperature units anytime</p>
    </main>
  );
}
