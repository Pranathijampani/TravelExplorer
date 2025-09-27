// Get DOM elements
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const imageResults = document.getElementById("imageResults");
const weatherResults = document.getElementById("weatherResults");

// 🔑 Replace with your real API keys
const UNSPLASH_KEY = "kmcQkyEeTQFvbvXHEyrC2fYLMmHbXf5KrRl8o3tUL-0";
const WEATHER_KEY = "478e10fb69ed7c3d19fcf41ee432736c";

// Fetch images from Unsplash
async function fetchImages(query) {
  imageResults.innerHTML = "<p>Loading images...</p>";

  const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=6&client_id=${UNSPLASH_KEY}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.results.length === 0) {
      imageResults.innerHTML = "<p>No images found.</p>";
      return;
    }

    imageResults.innerHTML = data.results
      .map(img => `<img src="${img.urls.small}" alt="${query}" />`)
      .join("");
  } catch (err) {
    imageResults.innerHTML = "<p>Failed to fetch images. Try again!</p>";
    console.error(err);
  }
}

// Fetch weather from OpenWeatherMap
async function fetchWeather(city) {
  weatherResults.innerHTML = "<p>Loading weather...</p>";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_KEY}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === 404) {
      weatherResults.innerHTML = `<p>City not found!</p>`;
      return;
    }

    if (data.cod === 401) {
      weatherResults.innerHTML = `<p>Invalid API Key!</p>`;
      return;
    }

    weatherResults.innerHTML = `
      <p><strong>${data.name}</strong>, ${data.sys.country}</p>
      <p>🌡️ ${data.main.temp}°C | ${data.weather[0].description}</p>
      <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" 
           alt="${data.weather[0].description}">
    `;
  } catch (err) {
    weatherResults.innerHTML = "<p>Failed to fetch weather. Try again!</p>";
    console.error(err);
  }
}

// Handle search
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) return;

  fetchImages(query);
  fetchWeather(query);
});

// Enable Enter key
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchBtn.click();
});
