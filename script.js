

function WeatherApp(){

this. apiKey = "acd47bf8919714a125b63e32508e08af";

this.cityInput = document.getElementById("cityInput");
this.searchBtn = document.getElementById("searchBtn");
this.weatherDiv = document.getElementById("weather");

}
const button = document.getElementById("searchBtn");

button.addEventListener("click", function(){

const city =
document.getElementById("cityInput").value.trim();

if(city === ""){
alert("Please enter a city name");
return;
}

getWeather(city);

});

async function getWeather(city){

const weatherDiv = document.getElementById("weather");

weatherDiv.innerHTML = "Loading...";

try{

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

const response = await axios.get(url);

const data = response.data;

const cityName = data.name;
const temp = data.main.temp;
const description = data.weather[0].description;
const icon = data.weather[0].icon;

weatherDiv.innerHTML = `
<h2>${cityName}</h2>
<p>Temperature: ${temp}°C</p>
<p>${description}</p>
<img src="https://openweathermap.org/img/wn/${icon}@2x.png">
`;

}

catch(error){

weatherDiv.innerHTML =
`<p style="color:red">City not found</p>`;

}

}