<template>
  <div class="input-wrap">
    <div class="search-input">
      <label for="search">Город: </label>
      <input
        id="search"
        name="search"
        v-model="citySearch"
        placeholder="Введите название города"
        @keyup.enter="getSearchCity"
      />
      <button class="btn" @click="getSearchCity">Найти</button>
    </div>
    <div>{{ citySearch }}</div>
  </div>
</template>

<script>
export default {
  name: "CityInput",
  data: () => ({
    citySearch: "",
  }),
  methods: {
    getSearchCity() {
      if(this.citySearch.trim() == "") {
        this.citySearch = "";
        return
      }
      this.$emit("onGetSearchCity", this.citySearch.trim());
    }
  },
}
</script>

<style scoped>
.input-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 30px 0;
}

.btn {
  margin-left: 10px;
}
</style>
