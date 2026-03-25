import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index.js';
import './styles/main.css';

// 初始化 Vue 應用並掛上路由。
const app = createApp(App);
app.use(router);
app.mount('#app');
