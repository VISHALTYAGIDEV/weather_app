document.addEventListener("DOMContentLoaded",()=>{


 const cityinput = document.getElementById("city_input");
 const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const citynamedisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const API_KEY = "5f56d525d1619d0a2cd2eac4ce55588e"; //env variables



cityinput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        // You can trigger the weather fetch here, e.g.:
       getWeatherBtn.click()
    }
});

getWeatherBtn.addEventListener("click", async ()=>{
const city=cityinput.value.trim();
if(!city){
    return;
}
try {
    const data= await fetchweatherdata(city)
    displayWeatherData(data)
} catch (error) {
    displayerror()
}

});



async function fetchweatherdata(city){
const url=  `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
const response= await fetch(url)

if(!response.ok){
    displayerror()
}
const data=await response.json()
return data;
}


function displayWeatherData(data) {
    console.log(data);
    const { name, main, weather } = data;
    citynamedisplay.textContent = name;
    temperatureDisplay.textContent = ` 🌡️ Temperature : ${main.temp}`;
    descriptionDisplay.textContent = `Weather : ${weather[0].description}`;

    //unlock the display
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

function displayerror(){
weatherInfo.classList.add("hidden")
errorMessage.classList.remove("hidden")
}


























































})