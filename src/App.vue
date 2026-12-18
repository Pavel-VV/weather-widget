<template>
  <div id="app">
    <CityInput @onGetSearchCity="onGetSearchCityInApp" />
    <CityChips :cities="cities" :cityIdFetch="citySearchId" @onGetCityDataWeather="onGetCityDataWeatherInApp" />
    <WeatherCard :currentCityCard="currentCity" :weatherData="weatherDataCity" :isLoading="isLoading" />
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
      isLoading: false,
      currentCity: "",
      citySearchId: null,
    }),
    methods: {
      async onGetSearchCityInApp(city) {
        try{
          this.isLoading = true;
          this.weatherDataCity = {};

          let cityData = await this.getCity(city);
          this.currentCity = cityData.name;

          this.citySearchId = { id: cityData.id, timestamp: new Date() };
          console.log("app", cityData.id)

          let weatherData = await this.getCityWeather(cityData.latitude, cityData.longitude);
          this.weatherDataCity = weatherData;
          this.isLoading = weatherData ? false : true;
        } catch(err) {
          console.log(err);
        }
      },
      async getCity(city) {
        try{
          let cityData = await fetchCity(city)
          if(!cityData) {
            throw new Error("Город не найден");
          };
          return cityData;
        } catch(err) {
          console.log(err);
        }
      },
      async onGetCityDataWeatherInApp(cityData) {
        try {
          this.isLoading = true;
          this.weatherDataCity = {};
          this.currentCity = cityData.name;

          let weatherData = await this.getCityWeather(cityData.lat, cityData.lon);
          this.weatherDataCity = weatherData;
          this.isLoading = weatherData ? false : true;
        } catch(err) {
          console.log(err);
        }
      },
      async getCityWeather(lat, lon) {
        try{
          let data = await fetchWeather(lat, lon);
          if(!data) {
            throw new Error("Данные по городу не найдены");
          }
          return data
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

