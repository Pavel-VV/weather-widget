<template>
  <div id="app">
    <CityChips :cities="cities" />
    <!-- {{ cities }} -->
  </div>
</template>

<script>
import cities from "./data/cities.json";
import CityChips from "./components/CityChips.vue";
  export default {
    name: "App",
    components: {
      CityChips,
    },
    data: () => ({
      cities: cities,
    }),
  }
</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  background-color: rgba(157, 131, 251, 0.518);
  width: 520px;
  height: 100vh;
  margin: 0 auto;
}
</style>

<!-- добавить карточку для вывода погоды, настроить запросы, и передачу запроса из карточки с кнопками -->
