<template>
  <div class="card-wrap">
    <table>
      <caption>{{ `Данные о огоде: ${weatherData.timezone}` }}</caption>
      <thead>
        <tr>
          <th v-for="(value, name, index) in tableStruct" :key="index">{{ value }}</th>
        </tr>
      </thead>
      <tbody>
        <td v-for="(value, name, index) in tableStruct" :key="index">{{ weatherData.current?.[name] || 'Нет данных' }}</td>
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
  },
  data: () => ({
    tableStruct: {
      temperature_2m: "температура",
      apparent_temperature: "ощущается",
      relative_humidity_2m: "влажность",
      wind_speed_10m: "ветер",
      weather_code: "иконка",
    }
  }),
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
  border: 1px  solid black;
  text-align: center;
  /* border-radius: 5px; */
  /* border-collapse: collapse; */
  /* width: 100px; */
}
</style>

<!-- температуру, ощущаемую температуру, влажность, ветер и иконку -->
