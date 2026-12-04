export function AboutPage() {
  return (
    <main className="page-content subpage about-page">
      <p className="eyebrow">ABOUT THIS PROJECT</p>
      <h1>Made for <span>Nepal's skies.</span></h1>
      <p className="intro-copy">A simple way to check live weather in the places you call home.</p>
      <section className="about-card">
        <div className="about-icon" aria-hidden="true">☁</div>
        <div>
          <h2>Weather, kept simple</h2>
          <p>Check current conditions in Nepalese cities, from Kathmandu and Pokhara to Dharan, Butwal, and Solukhumbu.</p>
          <p>Weather data is fetched live from Open-Meteo. Use the °C / °F switch to change temperature units; your unit and theme preferences are saved in this browser.</p>
        </div>
      </section>
      <p className="about-footnote">Weather can change quickly. Check local official alerts for safety-critical decisions.</p>
    </main>
  );
}
