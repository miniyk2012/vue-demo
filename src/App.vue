<template>
  <div class="container">
    <div class="form-item">
      <input ref="name" data="yangka" class="input-field"/> <span>姓名</span>
    </div>
    <div class="form-item">
      <button v-on:click="showName" class="btn">abc</button>
    </div>
    <MySalaryInfo ref="salaryInfo"></MySalaryInfo>
    <div class="form-item">
      <button @click="showRef" class="btn">showRef</button>
    </div>
  </div>
</template>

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

let salaryInfo = ref()
function showRef() {
  console.log(salaryInfo)
  console.log(salaryInfo.value)  // proxy对象
  console.log(salaryInfo.value.name)
  console.log(salaryInfo.value.salary)
}
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-background-soft);
  max-width: 500px;
  margin: 2rem auto;
}

.form-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.input-field {
  padding: 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background-color: var(--color-background);
  color: var(--color-text);
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  background-color: hsla(160, 100%, 37%, 1);
  color: white;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn:hover {
  background-color: hsla(160, 100%, 30%, 1);
}

span {
  display: inline-block;
}
</style>