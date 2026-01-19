<template>
  <div class="container">
    <!-- 将父组件 `App.vue` 中一个叫做 `salaryInfo` 的 JavaScript 变量的值，动态地绑定到子组件 `MySalaryInfo` 的 `salary-info` prop 上。 -->
    <MySalaryInfo :salary-info="salaryInfo"></MySalaryInfo>
    <p>父组件中的 SalaryInfo: {{ salaryInfo }}</p>
    <div class="form-item">
      <button class="btn" @click="showRef">修改薪水</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  reactive,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted
} from "vue";
import MySalaryInfo from "./components/MySalaryInfo.vue";

console.log("setup");
onBeforeMount(() => {
  console.log("挂载之前");
});

onMounted(() => {
  console.log("掛在完畢")
})

onBeforeUpdate(() => {
  console.log("更新之前")
})
onUpdated(() => {
  console.log("更新完毕")
})
onBeforeUnmount(() => {
  console.log("卸载之前")
})

onUnmounted(() => {
  console.log("卸载完毕")
})

let salaryInfo = reactive({
  name: "yangkai",
  salary: 15000,
});

function showRef() {
  salaryInfo.salary += 1000;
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
