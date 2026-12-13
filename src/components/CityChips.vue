<template>
  <div class="btn-wrap">
    <button :data-id="[city.id]" class="btn" :class="{'btn-active': city.id == btnActive}" v-for="(city) in cities" :key="city.id" @click="getCityData(city, $event)">{{ city.name }}</button>
  </div>
</template>

<script>

export default {
  name: "CityChips",
  props: {
    cities: {
      type: Array,
      requered: true,
    }
  },
  data: () => ({
    btnActive: "",
  }),
  methods: {
    getCityData(city, e) {
      const id = e.currentTarget.dataset.id;
      this.btnActive = id;
      this.$emit("onGetCityData", city);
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

.btn-active {
  transform: scale(0.96);
  filter: brightness(0.9);
}
</style>

<!-- передать данные о погоде эмитом в App  а оттуда пропсами передать в карточку с таблицей -->
