// Open-Meteo API integration used by the weather panel on the home page.
document.addEventListener("DOMContentLoaded", async () => {
  // Starter coordinates point to Newberry, South Carolina; replace them for the target campus.
  const latitude = 34.2765;
  const longitude = -81.6187;

  // Find the HTML elements that will display the request status and current conditions.
  const status = document.getElementById("weather-status");
  const temperature = document.getElementById("weather-temp");
  const description = document.getElementById("weather-description");

  // Stop if this script is loaded on a page that does not contain the weather panel.
  if (!status || !temperature || !description) return;

  try {
    // Request the current temperature and WMO weather code in Fahrenheit.
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=fahrenheit`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather request failed");

    // Convert the API response to JSON and update the page with the returned values.
    const data = await response.json();
    temperature.textContent = `${Math.round(data.current.temperature_2m)}°F`;
    description.textContent = weatherCodeLabel(data.current.weather_code);
    status.textContent = "Current conditions";
  } catch (error) {
    // Keep the page understandable when the visitor is offline or the API is unavailable.
    status.textContent = "Live weather is temporarily unavailable.";
    description.textContent = "Please check a weather service for current conditions.";
    console.error("Weather API error:", error);
  }
});

// Convert common World Meteorological Organization weather codes into readable descriptions.
function weatherCodeLabel(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy or overcast";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "Rain or drizzle";
  if ([71, 73, 75, 85, 86].includes(code)) return "Snow";
  if ([95, 96, 99].includes(code)) return "Thunderstorms";
  // Use a general label for any code not covered by the cases above.
  return "Current conditions";
}
