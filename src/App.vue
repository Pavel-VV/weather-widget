<template>
  <div id="app">
    <CityInput @onGetSearchCity="onGetSearchCityInApp" />
    <CityChips :cities="cities" :cityIdFetch="citySearchId" @onGetCityDataWeather="onGetCityDataWeatherInApp" />
    <WeatherCard :currentCityCard="currentCity" :weatherData="weatherDataCity" :isLoading="isLoading" />
    <div class="notify-wrap" v-if="isNotify">
      <div class="notify-container">
        <div class="message-err">{{ messageError }}</div>
        <button class="btn" @click="eventNotify">{{ btnTxt }}</button>
      </div>
    </div>
  </div>
</template>

<script>
import cities from "./data/cities.json";
import { fetchWeather, fetchCity} from './services/weatherApi.js';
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
      isNotify: false,
      messageError: "",
      errorFetchCity: false,
    }),
    computed: {
      btnTxt() {
        return this.errorFetchCity ? "Закрыть" : "Повторить";
      },
      eventNotify() {
        return this.errorFetchCity ? this.closeNotify : this.repeatFetch
      },
    },
    methods: {
      async onGetSearchCityInApp(city) {
        try{
          this.currentCity = city;
          this.isLoading = true;
          this.weatherDataCity = {};
          let cityData = await this.getCity(city);

          if(cityData.err) {
            this.dataError(cityData);
            return;
          };

          // this.currentCity = cityData.name;
          this.citySearchId = cityData.id;

          let weatherData = await this.getCityWeather(cityData.latitude, cityData.longitude);
          if(weatherData.err) {
            this.dataError(weatherData);
          }

          this.weatherDataCity = weatherData;

          this.setInLocalStorage( { ...weatherData, name: this.currentCity} );

          this.isLoading = weatherData ? false : true;
        } catch(err) {
          console.log(err);
        }
      },
      async getCity(city) {
        try{
          let cityData = await fetchCity(city)
          return cityData;
        } catch(err) {
          console.log("errAPI", err);
          // устанавливать параметр ошибки в true, чтоб появлялось окно сообщения
        }
      },
      async onGetCityDataWeatherInApp(cityData) {
        try {
          this.isLoading = true;
          this.weatherDataCity = {};
          this.currentCity = cityData.name;
          this.citySearchId = null;

          let weatherData = await this.getCityWeather(cityData.lat, cityData.lon);
          if(weatherData.err) {
            this.dataError(weatherData);
          }

          this.weatherDataCity = weatherData;

          this.setInLocalStorage({ ...weatherData, name: this.currentCity} );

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
      setInLocalStorage(data) {
        localStorage.setItem("lastSearchCityWeather", JSON.stringify(data));
      },
      closeNotify() {
        this.isNotify = false;
        this.errorFetchCity = false;
      },
      repeatFetch() {
        this.isNotify = false;
        this.onGetSearchCityInApp(this.currentCity);
      },
      dataError(err) {
        this.isLoading = false;
        this.messageError = err.message;
        this.isNotify = true;
        if(err.err == 'city') {
          this.citySearchId = 11111111
          this.errorFetchCity = true;
        }
      },
    },
    mounted(){
        let dataWeatherLS = localStorage.getItem("lastSearchCityWeather");
        if(dataWeatherLS) {
          let data = JSON.parse(dataWeatherLS)
          this.weatherDataCity = data;
          this.currentCity = data.name;
        }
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

.notify-wrap {
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(216, 216, 216, 0.7);
}

.notify-container {
  border-radius:  5px;
  box-shadow: 2px 5px 8px rgba(0, 0, 0, 0.3);
  margin: auto;
  display:flex;
  justify-content: center;
  align-items: center;
  width: 450px;
  height: 100px;
  background-color: #fff;
}

.message-err {
  width: 200px;
  font-size: 20px;
}

.btn {
  display: block;
  width: 130px;
  height: 30px;
  margin: 5px;
  font-size: 18px;
}
</style>


<!-- нотификаци об отсутствующем городе готова, продолжить обработку других ошибок для нотификации -->
