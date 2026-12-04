export const CITIES = [
  { id: "kathmandu", name: "Kathmandu", country: "Nepal", latitude: 27.7172, longitude: 85.324 },
  { id: "pokhara", name: "Pokhara", country: "Nepal", latitude: 28.2096, longitude: 83.9856 },
  { id: "dharan", name: "Dharan", country: "Nepal", latitude: 26.8124, longitude: 87.2834 },
  { id: "butwal", name: "Butwal", country: "Nepal", latitude: 27.7006, longitude: 83.4484 },
  { id: "solukhumbu", name: "Solukhumbu (Salleri)", country: "Nepal", latitude: 27.5167, longitude: 86.5833 },
  { id: "lalitpur", name: "Lalitpur", country: "Nepal", latitude: 27.6644, longitude: 85.3188 },
  { id: "bhaktapur", name: "Bhaktapur", country: "Nepal", latitude: 27.671, longitude: 85.4298 },
  { id: "biratnagar", name: "Biratnagar", country: "Nepal", latitude: 26.4525, longitude: 87.2718 },
  { id: "janakpur", name: "Janakpur", country: "Nepal", latitude: 26.7288, longitude: 85.9263 },
  { id: "bharatpur", name: "Bharatpur", country: "Nepal", latitude: 27.6833, longitude: 84.4333 },
  { id: "hetauda", name: "Hetauda", country: "Nepal", latitude: 27.4287, longitude: 85.0322 },
  { id: "nepalgunj", name: "Nepalgunj", country: "Nepal", latitude: 28.05, longitude: 81.6167 },
  { id: "dhangadhi", name: "Dhangadhi", country: "Nepal", latitude: 28.695, longitude: 80.593 },
  { id: "tansen", name: "Tansen", country: "Nepal", latitude: 27.867, longitude: 83.546 },
  { id: "ilam", name: "Ilam", country: "Nepal", latitude: 26.9094, longitude: 87.9282 },
];

export function describeWeather(code) {
  if (code === 0) return { label: "Clear sky", icon: "☀️" };
  if (code <= 3) return { label: "Partly cloudy", icon: code === 1 ? "🌤️" : "☁️" };
  if (code === 45 || code === 48) return { label: "Foggy", icon: "🌫️" };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: "Drizzle", icon: "🌦️" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: "Rain", icon: "🌧️" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: "Snow", icon: "❄️" };
  if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", icon: "⛈️" };
  return { label: "Unknown conditions", icon: "🌡️" };
}
