<template>
  <div class="btn-wrap">
    <button class="btn" v-for="(city) in cities" :key="city.id" @click="getCity(city)">{{ city.name }}</button>
  </div>
</template>

<script>
import { fetchWeather } from '../services/weatherApi.js';

export default {
  name: "CityChips",
  props: {
    cities: {
      type: Object,
      requered: true,
    }
  },
  methods: {
    async getCity(city) {
      // console.log(city)
      try{
        let data = await fetchWeather(city.lat, city.lon);
        if(!data) {
          throw Error("Город не найден");
          return
        }
        console.log("city", data);
      } catch (err) {
        console.log(err);
      }
    },
  },
}
</script>

<style scoped>
.btn-wrap {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
}

.btn {
  display: block;
  width: 130px;
  height: 30px;
  margin: 5px;
}
</style>
