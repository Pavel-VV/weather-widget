<template>
  <div id="app">
    <CityInput @onGetSearchCity="onGetSearchCityInApp" />
    <CityChips :cities="cities" @onGetCityDataWeather="onGetCityDataWeatherInApp" />
    <WeatherCard :weatherData="weatherDataCity" />
  </div>
</template>

<script>
import cities from "./data/cities.json";
import { fetchWeather, fetchCity } from './services/weatherApi.js';
import CityChips from "./components/CityChips.vue";
import WeatherCard from "./components/WeatherCard.vue";
import CityInput from "./components/CityInput.vue";
  export default {
    name: "App",
    components: {
      CityChips,
      WeatherCard,
      CityInput,
    },
    data: () => ({
      cities: cities,
      weatherDataCity: {},
    }),
    methods: {
      onGetSearchCityInApp(city) {
        console.log("in App", city);
        this.getCity(city);
      },
      async getCity(city) {
        try{
          let cityData = await fetchCity(city)
          if(!cityData) {
            throw new Error("Город не найден");
          };
          this.getCityWeather(cityData.latitude, cityData.longitude);
        } catch(err) {
          console.log(err);
        }
      },
      onGetCityDataWeatherInApp(cityData) {
        this.getCityWeather(cityData.lat, cityData.lon);
      },
      async getCityWeather(lat, lon) {
        try{
          let data = await fetchWeather(lat, lon);
          if(!data) {
            throw new Error("Данные по городу не найдены");
          }
          // console.log("App", data);
          this.weatherDataCity = data;
        } catch(err) {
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
