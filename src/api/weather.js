export async function fetchWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    timezone: "auto",
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`Weather service returned ${response.status}. Please try again.`);
  }

  const data = await response.json();
  if (!data.current) {
    throw new Error("Weather data was incomplete. Please try again.");
  }
  return data;
}
