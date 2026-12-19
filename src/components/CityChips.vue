<template>
  <div class="btn-wrap">
    <button
      :data-id="[city.id]"
      class="btn"
      :class="{'btn-active': city.id == btnActive}"
      v-for="(city) in cities"
      :key="city.id"
      @click="getCityDataWeather(city, $event)"
    >
      {{ city.name }}
    </button>
  </div>
</template>

<script>
export default {
  name: "CityChips",
  props: {
    cities: {
      type: Array,
      requered: true,
    },
    cityIdFetch: {
      type: Number,
      default: null,
    }
  },
  data: () => ({
    btnActive: "",
  }),
  methods: {
    getCityDataWeather(cityData, e) {
      const id = e.currentTarget.dataset.id;
      this.btnActive = id;
      this.$emit("onGetCityDataWeather", cityData);
    },
    cityIdFetchUpdate(value) {
      console.log("props", value)
      if(value == null) {
        return
      }
      this.btnActive = value;
    }
  },
  watch: {
    cityIdFetch: {
      handler: "cityIdFetchUpdate",
      deep: true
    }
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

.btn-active {
  transform: scale(0.96);
  filter: brightness(0.9);
}
</style>
