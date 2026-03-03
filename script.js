const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", async function () {
  const city = cityInput.value.trim();
  console.log(city);
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
  const geoRes = await fetch(geoUrl);
  const getData = await geoRes.json();
  console.log(getData);
  const latitude = getData.results[0].latitude;
  const longitude = getData.results[0].longitude;
  const country = getData.results[0].country;

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
  const weatherRes = await fetch(weatherUrl);
  const weatherData = await weatherRes.json();
  console.log(weatherData);
  const temperature = weatherData.current_weather.temperature;
  const windspeed = weatherData.current_weather.windspeed;
  const time = weatherData.current_weather.time;
  document.getElementById("city").innerHTML = `${city} ${country}`;
  document.getElementById("temperature").innerHTML =
    `🌡️Temperature: ${temperature} °C`;
  document.getElementById("wind-speed").innerHTML =
    `💨wind speed:  ${windspeed} km/h`;
  document.getElementById("time").innerHTML = `🕛time: ${time} `;
});
