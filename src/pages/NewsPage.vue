<template>
    <div>
        <li>
            <RouterLink to="/news/1">新闻1</RouterLink>
        </li>
        <li>
            <RouterLink to="/news/2/3/a/b">新闻2</RouterLink>
        </li>
        <li>新闻3</li>
    </div>
    <div class="news-content">
        <RouterView/>
    </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router"
</script>
<style scoped>
.news-content {
    width: 90%;
    height: 90%;
    border: 1px solid;
    margin-top: 20px;
    border-radius: 10px;
}
</style>