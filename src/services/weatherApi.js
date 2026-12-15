
let baseUrlCities = import.meta.env.VITE_APP_API_URL_CITIES;

let baseUrlWeather = import.meta.env.VITE_APP_API_URL_WEATHER;

const slowdown = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let abortController

let abort = false;

async function fetchWeather(lat, lon) {
  try {
    if(abort) {
      abortController.abort();
    }
    abortController = new AbortController();
    let signal = abortController.signal;

    abort = true;

    await slowdown(2000);
    let response = await fetch(`${baseUrlWeather}?latitude=${String(lat)}&longitude=${String(lon)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`, { signal })
    console.log("weatherApi", response);
    if(response.status == 200) {
      let data = await response.json();
      console.log("weatherApi", data);
      return data;
    }
    throw Error(response.statusText)
  } catch (err) {
    console.log(err);
  } finally {
    abort = false;
  }

}

export { fetchWeather };
