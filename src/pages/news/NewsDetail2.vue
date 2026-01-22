<template>
    新闻2详情
    <p>当前新闻ID是: {{ route.params.id }}</p>
    <p>输入新的新闻ID并跳转：</p>
    <input v-model="newsIdInput">
    <button @click="navigateToNews">跳转</button>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { toRefs, ref } from 'vue';
const route = useRoute()
const router = useRouter();
// 打印params参数
console.log(route.params)
// 1. 创建一个本地的、可写的 ref，用于和输入框绑定
//    并用路由参数的当前值作为它的初始值
const newsIdInput = ref(route.params.id as string);
// 2. 定义一个方法，使用 router 来导航到新的 URL
function navigateToNews() {
    if (newsIdInput.value) {
        router.push('/news/' + newsIdInput.value);
    }
}
</script>
<style></style>