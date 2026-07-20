// A stub tool implementation so the example runs with no third-party API key.
// Swap this for a real weather API call in your own app.
export async function fetchWeather(city: string) {
  const conditions = ['Clear', 'Cloudy', 'Rain', 'Snow'];
  const seed = [...city].reduce((n, c) => n + c.charCodeAt(0), 0);
  return {
    city,
    tempC: 5 + (seed % 25),
    condition: conditions[seed % conditions.length],
  };
}
