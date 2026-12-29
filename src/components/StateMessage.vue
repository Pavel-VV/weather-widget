<template>
  <div class="notify-wrap" v-if="isNotify">
    <div class="notify-container">
      <div class="message-err">{{ messageError }}</div>
      <button class="btn" @click="eventNotify">{{ btnTxt }}</button>
    </div>
  </div>
</template>
<script>
export default {
  name: "StateMessage",
  props: {
    isNotifyApp: {
      type: Boolean,
      default: false,
    },
    messageError: {
      type: String,
      default: "",
    },
    errorFetchCity: {
      type: Boolean,
      default: false,
    }
  },
  data: ()=> ({
    isNotify: false,
  }),
  computed: {
    eventNotify() {
      return this.errorFetchCity ? this.closeNotify : this.repeatFetch
    },
    btnTxt() {
      return this.errorFetchCity ? "Закрыть" : "Повторить";
    },
  },
  methods: {
    closeNotify() {
      this.isNotify = false;
      this.$emit("eventClickOnMessage", false);
    },
    repeatFetch() {
      console.log('hi')
      this.isNotify = false;
      this.$emit("eventClickOnMessage", true);
    },
  },
  watch: {
    isNotifyApp: function(value) {
      console.log(value);
      this.isNotify = value;
    },
    errorFetchCity: function(value) {
      console.log(value)
    }
  },
}
</script>
<style scoped>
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
