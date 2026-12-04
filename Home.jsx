import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { WeatherProvider, useWeather } from "./src/context/WeatherContext.jsx";
import { Navbar } from "./src/components/Navbar.jsx";
import { HomePage } from "./src/pages/HomePage.jsx";
import { AboutPage } from "./src/pages/AboutPage.jsx";
import { ContactPage } from "./src/pages/ContactPage.jsx";
import "./src/styles.css";

function AppLayout() {
  const { theme } = useWeather();

  return (
    <div className="app-shell" data-theme={theme}>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="site-footer">
        <span>Weather data from Open-Meteo</span>
        <span>Weather across Nepal ☁</span>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <BrowserRouter>
      <WeatherProvider>
        <AppLayout />
      </WeatherProvider>
    </BrowserRouter>
  );
}
