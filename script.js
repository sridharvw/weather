const API_KEY = "070e38047a21d7c5be0fbd6d31dc5ebf";

const cityInput   = document.getElementById("city");
const searchBtn   = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const loader      = document.getElementById("loader");
const errorMsg    = document.getElementById("error-msg");
const errorText   = document.getElementById("error-text");

const welcome     = document.getElementById("welcome");
const cityName    = document.getElementById("cityName");
const description = document.getElementById("description");
const humidity    = document.getElementById("humidity");
const wind        = document.getElementById("wind");
const visibility  = document.getElementById("visibility");
const pressure    = document.getElementById("pressure");
const feelsLike   = document.getElementById("feelsLike");
const tempMax     = document.getElementById("tempMax");
const tempMin     = document.getElementById("tempMin");
const icon        = document.getElementById("icon");
const dateTime    = document.getElementById("dateTime");

function showLoader() {
  welcome.classList.add("hidden");
  loader.classList.remove("hidden");
  weatherCard.classList.add("hidden");
  errorMsg.classList.add("hidden");
}

function showError(msg) {
  loader.classList.add("hidden");
  weatherCard.classList.add("hidden");
  errorMsg.classList.remove("hidden");
  errorText.textContent = msg;
}

function showWeather() {
  loader.classList.add("hidden");
  errorMsg.classList.add("hidden");
  weatherCard.classList.remove("hidden");
}

function getDateTime(timezoneOffset) {
  const utc = Date.now() + new Date().getTimezoneOffset() * 60000;
  const local = new Date(utc + timezoneOffset * 1000);
  return local.toLocaleString("en-US", {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    month: "short",
    day: "numeric"
  });
}

async function getWeather(city) {
  showLoader();
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    if (response.status === 404) {
      showError("City not found. Check the spelling and try again.");
      return;
    }
    if (response.status === 401) {
      showError("Invalid API key. Please update it in script.js.");
      return;
    }
    if (!response.ok) {
      showError("Something went wrong. Please try again.");
      return;
    }

    const data = await response.json();

    temp.textContent        = Math.round(data.main.temp) + "°C";
    cityName.textContent    = `${data.name}, ${data.sys.country}`;
    description.textContent = data.weather[0].description;
    humidity.textContent    = data.main.humidity + "%";
    wind.textContent        = Math.round(data.wind.speed * 3.6) + " km/h";
    visibility.textContent  = (data.visibility / 1000).toFixed(1) + " km";
    pressure.textContent    = data.main.pressure + " hPa";
    feelsLike.textContent   = Math.round(data.main.feels_like) + "°C";
    tempMax.textContent     = Math.round(data.main.temp_max) + "°C";
    tempMin.textContent     = Math.round(data.main.temp_min) + "°C";
    icon.src                = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    icon.alt                = data.weather[0].description;
    dateTime.textContent    = getDateTime(data.timezone);

    showWeather();
  } catch (err) {
    showError("Network error. Check your connection.");
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});