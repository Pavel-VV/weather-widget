
let baseUrlCity = import.meta.env.VITE_APP_API_URL_CITY;

let baseUrlWeather = import.meta.env.VITE_APP_API_URL_WEATHER;

const slowdown = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=5&language=ru&format=json

async function fetchCity(city) {
  try{
    let response = await fetch(`${baseUrlCity}?name=${city}&count=5&language=ru&format=json`);
    if(response.status !== 200) {
      throw new Error(response.statusText);
    }

    let data = await response.json();
    return data.results[0]

  } catch(err) {
    console.log(err);
  }
}

let abortController

let abort = false;

async function fetchWeather(lat, lon) {
  try {
    // console.log(lat, lon);
    if(abort) {
      abortController.abort();
    }
    abortController = new AbortController();
    let signal = abortController.signal;

    abort = true;

    // await slowdown(2000);
    let response = await fetch(`${baseUrlWeather}?latitude=${String(lat)}&longitude=${String(lon)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`, { signal })
    // console.log("weatherApi", response);

    abort = false;

    if(response.status !== 200) {
      throw new Error(response.statusText);
    };

    let data = await response.json();
    // console.log("weatherApi", data);
    return data;

  } catch (err) {
    console.log(err);
  } finally {

  }
}

export { fetchWeather, fetchCity };
