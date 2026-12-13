<template>
  <div class="card-wrap">
    <thead>
      <tr>
        <th v-for="(value, name, index) in tableStruct" :key="index">{{ value }}</th>
      </tr>
    </thead>
    <tbody>
      <td v-for="(value, name, index) in tableStruct" :key="index">{{ name }}</td>
    </tbody>
  </div>
</template>

<script>
export default {
  name: "WeatherCard",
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
}

th, td {
  border: 1px  solid black;
  border-collapse: collapse;
}
</style>

<!-- температуру, ощущаемую температуру, влажность, ветер и иконку -->
