import "./assets/main.css";


import { createApp } from "vue";
import App from "./App.vue";
import {createRouter, createWebHistory} from "vue-router";
import {createPinia} from "pinia"
import HomePage from "./pages/HomePage.vue";
import AboutPage from "@/pages/AboutPage.vue";
import NewsPage from "./pages/NewsPage.vue";
import NewsDetail1 from "./pages/news/NewsDetail1.vue";
import NewsDetail2 from "./pages/news/NewsDetail2.vue";
// 配置路由规则
const routes = [
    {path: "/", redirect: "/home"},
    {path: "/home", component: HomePage},
    {path: "/about", component: AboutPage},
    {path: "/news", component: NewsPage, name: "news",
        children: [
            {path: "1", component: NewsDetail1},  // /news/1
            {path: "2/:id/:title/:content", component: NewsDetail2, name: "news2"}  // /news/2/1/t1/c1
        ]
    }
];
// 创建路由器
const router = createRouter({
    history: createWebHistory(),  // 路由工作模式
    routes
});

// 加载路由器
const app = createApp(App);

const pinia = createPinia(); 
app.use(pinia);
app.use(router);
app.mount("#app");

