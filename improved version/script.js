document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  // 🌟 New Elements
  const loader = document.createElement("p");
  loader.textContent = "Loading...";
  loader.className = "text-blue-400 mt-2 hidden";
  weatherInfo.after(loader);

  // 👇 Add emoji support
  const emojiMap = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Smoke: "🌫️",
    Haze: "🌫️",
    Dust: "🌪️",
    Fog: "🌫️",
  };

  const API_KEY = "5f56d525d1619d0a2cd2eac4ce55588e"; // your API key

  cityInput.focus(); // auto focus

  // Enter key support
  cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      getWeatherBtn.click();
    }
  });

  getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;

    showLoading();

    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    } catch (error) {
      showError();
    } finally {
      hideLoading();
    }
  });

  async function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    return data;
  }

  function displayWeatherData(data) {
    const { name, main, weather, wind } = data;
    const emoji = emojiMap[weather[0].main] || "🌍";

    cityNameDisplay.textContent = `${emoji} ${name}`;
    temperatureDisplay.textContent = `🌡️ ${main.temp}°C`;
    descriptionDisplay.innerHTML = `
      <p>Condition: ${weather[0].description}</p>
      <p>💧 Humidity: ${main.humidity}%</p>
      <p>🌬️ Wind: ${wind.speed} m/s</p>
    `;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  function showError() {
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
    cityNameDisplay.textContent = "";
    temperatureDisplay.textContent = "";
    descriptionDisplay.innerHTML = "";
  }

  function showLoading() {
    loader.classList.remove("hidden");
    weatherInfo.classList.add("hidden");
    errorMessage.classList.add("hidden");
  }

  function hideLoading() {
    loader.classList.add("hidden");
  }
});
