<template>
  <div id="app">
    <div class="container">
      <h1>Hello App</h1>
      <p>
        <!-- 路由链接 -->
        <RouterLink to="/home">首页</RouterLink>   <!-- 字符串跳转 -->
        <RouterLink :to="{path: '/about'}">关于</RouterLink> <!-- 对象跳转 -->
        <RouterLink replace :to="{name: 'news'}">新闻</RouterLink> <!-- 具名跳转 -->
      </p>

        <RouterView/> <!-- 路由出口 -->
        <input v-model="v"></input>
        <button @click="changeName">改名字</button>
        <p>{{ user.getUsername }}</p>
        <p>{{ user.username }}</p>
        <p>{{ userInfo }}</p>
      
      </div>
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue";
import {RouterLink, RouterView} from "vue-router"
import {userStore} from "@/store/user"
import { storeToRefs } from "pinia";

const user = userStore();
user.$patch({
  username: 'roy2',
})
console.log(user.getUsername)
let v = ref("");
let userInfo = storeToRefs(user);
function changeName() {
  user.changeUsername(v.value);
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
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
