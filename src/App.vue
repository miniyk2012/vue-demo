<script setup lang="ts">
import { ref, reactive, Ref } from "vue";
import MySalaryInfo from "./components/MySalaryInfo.vue"

// name is a template ref, so it will hold an HTMLInputElement or null
const name: Ref<HTMLInputElement | null> = ref(null);

function showName() {
  console.log(name.value);
  // To access the input's value, you would do name.value.value
  if (name.value) { // Type guard to ensure name.value is not null
    console.log(name.value.value);
    console.log(name.value.getAttribute('data'));
  }
}
</script>

<template>
   <input ref="name" data="yangka"/> <span>姓名</span>
   <br/>
   <button v-on:click="showName" >abc</button>
   <br/>
   <MySalaryInfo></MySalaryInfo>
</template>

<style scoped>

span {
  display: inline-block;
  margin-top: 10px;
}
</style>
