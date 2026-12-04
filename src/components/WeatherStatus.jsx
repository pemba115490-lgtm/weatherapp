export function WeatherStatus({ loading, error, children }) {
  if (loading) {
    return <div className="status-panel" role="status"><span className="loader" /> Loading the latest weather…</div>;
  }
  if (error) {
    return <div className="status-panel error-panel" role="alert">{error}</div>;
  }
  return children;
}
