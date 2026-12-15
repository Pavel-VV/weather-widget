<template>
  <div id="app">
    <CityChips :cities="cities" @onGetCityData="onGetCityDataInApp" />
    <WeatherCard :weatherData="weatherDataCity" />
  </div>
</template>

<script>
import cities from "./data/cities.json";
import { fetchWeather } from './services/weatherApi.js';
import CityChips from "./components/CityChips.vue";
import WeatherCard from "./components/WeatherCard.vue"
  export default {
    name: "App",
    components: {
      CityChips,
      WeatherCard,
    },
    data: () => ({
      cities: cities,
      weatherDataCity: {},
    }),
    methods: {
      onGetCityDataInApp(value) {
        this.getCity(value);
      },
      async getCity(city) {
        try{
          let data = await fetchWeather(city.lat, city.lon);
          if(!data) {
            throw Error("Город не найден");
          }
          console.log("App", data);
          this.weatherDataCity = data;
        } catch (err) {
          console.log(err);
        }
      },
    },
  }
</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  font-family: Arial, Helvetica, sans-serif;
  background-color: rgba(157, 131, 251, 0.518);
  width: 520px;
  height: 300px;
  margin: 60px auto 0 auto;
}
</style>

<!-- добавить abortController -->
