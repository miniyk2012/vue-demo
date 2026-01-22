<template> 首页 
    <input v-model="obj.name"/>
    <p>{{ obj.name}}</p>
</template>

<script setup lang="ts">
import { reactive } from 'vue';


// 解决this指向问题（核心优势）
let obj = reactive({
  name: "Tomx",
  // 传统函数：this指向调用者（obj）
  traditionalFunc: function() {
    setTimeout(function() {
      console.log("traditionalFunc", this.name); // undefined（this指向window/global）
    }, 1000);
  },
  // 箭头函数：this继承外层（obj）
  arrowFunc: function() {
    setTimeout(() => {
      console.log("arrowFunc", this.name); // Tom
    }, 1000);
  }
});
console.log(obj.name, obj);
obj.traditionalFunc(); // undefined
obj.arrowFunc(); // Tom


function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ name: "Tom", age: 20 });
      // reject(new Error("请求失败")); // 模拟失败
    }, 2000);
  });
}

// async/await写法（更简洁）
async function getData() {
  try {
    // 等待Promise完成，直接获取结果
    const data = await fetchData();
    console.log(data); // { name: "Tom", age: 20 }
    // return data;
  } catch (err) {
    // 捕获错误
    console.error(err);
  }
}

getData();
</script>
<style></style>