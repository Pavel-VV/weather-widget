
let baseUrlCities = import.meta.env.VUE_APP_API_URL_CITIES;

let baseUrlWeather = import.meta.env.VUE_APP_API_URL_WEATHER;

async function fetchWeather(lat, lon) {
  try {
    console.log(lat, lon)
    let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${String(lat)}&longitude=${String(lon)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`)
      console.log("weatherApi", response);
    if(response.status == 200) {
      let data = await response.json();
      console.log("weatherApi", data);
      return data;
    }
    throw Error(response.statusText)
  } catch (err) {
    console.log(err);
  }

}

export { fetchWeather };
