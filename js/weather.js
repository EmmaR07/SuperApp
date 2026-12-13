// Open-Meteo API starter integration. Replace coordinates with your campus location.
document.addEventListener("DOMContentLoaded", async () => {
  const latitude = 34.2765;   // Example: Newberry, South Carolina
  const longitude = -81.6187;
  const status = document.getElementById("weather-status");
  const temperature = document.getElementById("weather-temp");
  const description = document.getElementById("weather-description");

  if (!status || !temperature || !description) return;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=fahrenheit`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather request failed");

    const data = await response.json();
    temperature.textContent = `${Math.round(data.current.temperature_2m)}°F`;
    description.textContent = weatherCodeLabel(data.current.weather_code);
    status.textContent = "Current conditions";
  } catch (error) {
    // A friendly fallback keeps the page useful if the API is unavailable.
    status.textContent = "Live weather is temporarily unavailable.";
    description.textContent = "Please check a weather service for current conditions.";
    console.error("Weather API error:", error);
  }
});

// Converts common WMO weather codes into readable labels.
function weatherCodeLabel(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy or overcast";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "Rain or drizzle";
  if ([71, 73, 75, 85, 86].includes(code)) return "Snow";
  if ([95, 96, 99].includes(code)) return "Thunderstorms";
  return "Current conditions";
}
