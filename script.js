function WeatherApp() {

this.apiKey = "acd47bf8919714a125b63e32508e08af";

this.cityInput = document.getElementById("cityInput");
this.searchBtn = document.getElementById("searchBtn");
this.weatherDiv = document.getElementById("weather");
this.recentSearchContainer = document.getElementById("recentSearches");

this.recentSearches =
JSON.parse(localStorage.getItem("recentSearches")) || [];

}

WeatherApp.prototype.init = function () {

this.searchBtn.addEventListener(
"click",
this.handleSearch.bind(this)
);

this.cityInput.addEventListener("keypress", (e) => {
if (e.key === "Enter") {
this.handleSearch();
}
});

this.displayRecentSearches();
this.loadLastCity();

if (!localStorage.getItem("lastCity")) {
this.showWelcome();
}

};

WeatherApp.prototype.handleSearch = function () {

const city = this.cityInput.value.trim();

if (!city) {
this.showError("Please enter a city name");
return;
}

this.getWeather(city);
this.cityInput.value = "";

};

WeatherApp.prototype.getWeather = async function (city) {

this.showLoading();

try {

const weatherURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;

const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`;

const [weatherRes, forecastRes] = await Promise.all([
axios.get(weatherURL),
axios.get(forecastURL)
]);

const weatherData = weatherRes.data;
const forecastData = forecastRes.data;

this.displayWeather(weatherData);

const processedForecast =
this.processForecastData(forecastData.list);

this.displayForecast(processedForecast);

this.saveRecentSearch(weatherData.name);

} catch (error) {

this.showError("City not found");

}

};

WeatherApp.prototype.displayWeather = function (data) {

this.weatherDiv.innerHTML = `
<h2>${data.name}</h2>
<p>Temperature: ${data.main.temp}°C</p>
<p>${data.weather[0].description}</p>
<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
`;

};

WeatherApp.prototype.processForecastData = function (list) {

const daily = [];

for (let i = 0; i < list.length; i += 8) {
daily.push(list[i]);
}

return daily.slice(0, 5);

};

WeatherApp.prototype.displayForecast = function (forecast) {

let html = `<div class="forecast">`;

forecast.forEach(day => {

const date =
new Date(day.dt_txt).toDateString();

html += `
<div class="forecast-card">
<h4>${date}</h4>
<p>${day.main.temp}°C</p>
<p>${day.weather[0].description}</p>
<img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
</div>
`;

});

html += `</div>`;

this.weatherDiv.innerHTML += html;

};

WeatherApp.prototype.showLoading = function () {

this.weatherDiv.innerHTML = `<p>Loading weather...</p>`;

};

WeatherApp.prototype.showError = function (msg) {

this.weatherDiv.innerHTML =
`<p style="color:red">${msg}</p>`;

};

WeatherApp.prototype.showWelcome = function () {

this.weatherDiv.innerHTML =
`<p>Search for a city to see weather information</p>`;

};

WeatherApp.prototype.saveRecentSearch = function (city) {

this.recentSearches =
this.recentSearches.filter(c => c !== city);

this.recentSearches.unshift(city);

if (this.recentSearches.length > 5) {
this.recentSearches.pop();
}

localStorage.setItem(
"recentSearches",
JSON.stringify(this.recentSearches)
);

localStorage.setItem("lastCity", city);

this.displayRecentSearches();

};

WeatherApp.prototype.displayRecentSearches = function () {

this.recentSearchContainer.innerHTML = "";

this.recentSearches.forEach(city => {

const btn = document.createElement("button");

btn.textContent = city;

btn.addEventListener("click", () => {
this.getWeather(city);
});

this.recentSearchContainer.appendChild(btn);

});

};

WeatherApp.prototype.loadLastCity = function () {

const lastCity = localStorage.getItem("lastCity");

if (lastCity) {
this.getWeather(lastCity);
}

};

const app = new WeatherApp();
app.init();