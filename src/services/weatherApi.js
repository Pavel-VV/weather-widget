
let baseUrlCity = import.meta.env.VITE_APP_API_URL_CITY;

let baseUrlWeather = import.meta.env.VITE_APP_API_URL_WEATHER;

// const slowdown = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// let errors = [];

// https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=5&language=ru&format=json

async function fetchCity(city) {
  try{
    let response = await fetch(`${baseUrlCity}?name=${city}&count=5&language=ru&format=json`);
    let data = await response.json();
    console.log(data)

    if(data.results == undefined){
      throw new Error("Город не найден");
    }

    return data.results[0]

    } catch(err) {

      if(err.name == 'AbortError') {
      console.log('запрос отменен');
      return null;
      }

      if(err.name == 'TypeError') {
        console.log('Нет сети');
        return { err: 'offline', message: 'Нет сети' };
      }


      return { err: 'city', message: err.message }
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
    console.log("weatherApi", response.ok);

    abort = false;

    if(!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    };

    let data = await response.json();
    console.log("weatherApi", data);
    return data;

  } catch (err) {
    // debugger;
    console.log(err.name)
    if(err.name == 'AbortError') {
      console.log('запрос отменен');
      return null;
    }

    if(err.name == 'TypeError') {
      console.log('Нет сети');
      return { err: 'offline', message: 'Нет сети' };
    }
  }
}

export { fetchWeather, fetchCity};
