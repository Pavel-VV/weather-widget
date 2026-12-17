<template>
  <div id="app">
    <CityInput @onGetSearchCity="onGetSearchCityInApp" />
    <CityChips :cities="cities" @onGetCityDataWeather="onGetCityDataWeatherInApp" />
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
    }),
    methods: {
      onGetSearchCityInApp(city) {
        console.log("in App", city);
        this.getCity(city);
      },
      async getCity(city) {
        try{
          this.isLoading = true;
          let cityData = await fetchCity(city)
          this.currentCity = cityData.name;
          if(!cityData) {
            throw new Error("Город не найден");
          };
          console.log("ciyy", cityData)
          await this.getCityWeather(cityData.latitude, cityData.longitude);
        } catch(err) {
          console.log(err);
        } finally {
          this.isLoading = false;
        }
      },
      onGetCityDataWeatherInApp(cityData) {
        this.currentCity = cityData.name;
        this.getCityWeather(cityData.lat, cityData.lon);
      },
      async getCityWeather(lat, lon) {
        try{
          this.isLoading = true;
          this.weatherDataCity = {};
          let data = await fetchWeather(lat, lon);
          if(!data) {
            throw new Error("Данные по городу не найдены");
          }
          // console.log("App", data);
          this.weatherDataCity = data;
        } catch(err) {
          console.log(err);
        } finally {
          this.isLoading = false;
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
