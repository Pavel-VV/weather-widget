<template>
  <div class="card-wrap">
    <div>{{ isLoading }}</div>
    <table>
      <caption>{{ `Данные о огоде: ${ currentCityCard }` }}</caption>
      <thead>
        <tr>
          <th
            v-for="(value, name, index) in tableStruct"
            :key="index">
              {{ value[0] }}
            </th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(value, name, index) in tableStruct" :key="index">
          <td :class="loaderClass" v-if="name !== 'weather_code'">
            {{ weatherData.current?.[name]}}{{ value[1] }}
          </td>
          <td :class="loaderClass" v-else>
            <img :src="weatherIcon"/>
          </td>
        </template>
        <!-- <td
          :class="loaderClass"
          v-for="(value, name, index) in tableStruct"
          :key="index">
            {{ weatherData.current?.[name]}}{{ value[1] }}
            <img v-if="name == 'weather_code'" :src="weatherIcon"/>
        </td> -->
      </tbody>
  </table>
  </div>
</template>

<script>
export default {
  name: "WeatherCard",
  props: {
    weatherData: {
      type: Object,
      default: () => ({}),
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    currentCityCard: {
      type: String,
      default: "",
    }
  },
  data: () => ({
    tableStruct: {
      temperature_2m: [ "температура", "°C" ],
      apparent_temperature: [ "ощущается", "°C" ],
      relative_humidity_2m: [ "влажность", "%"],
      wind_speed_10m: [ "ветер", "м/с" ],
      weather_code: [ "иконка", "" ],
    },

  }),
  computed: {
    loaderClass() {
      return this.isLoading ? "preloader-data": "";
    },
    weatherIcon() {
      return !this.isLoading ?`/src/assets/weather/${this.weatherData.current?.weather_code}.png` : ""
    },
  },
}
</script>

<style scoped>
.card-wrap {
  width: 100%;
  height: 300px;
  background-color: rgb(112, 144, 106);
  padding-top: 30px;
}

table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
}

th, td {
  height: 30px;
  border: 1px  solid black;
  text-align: center;
  /* border-radius: 5px; */
  /* border-collapse: collapse; */
  /* width: 100px; */
}

@keyframes colorShift {
  0% { background-color: #6bbaff; }
  25% { background-color: #578cfe; }
  50% { background-color: #7e48fb; }
  75% { background-color: #3e1dd1; }
  100% { background-color: #6bbaff; }
}

.preloader-data {
 animation: colorShift 3s infinite linear;
}
img {
  height: 100%;
}
</style>
