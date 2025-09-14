// src/main.js
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import store from './store';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

// Import global styles
import './assets/style.css';
import './assets/base.css';

// Initialize Vue app
const app = createApp(App);

// Register Vue Router and Vuex store
app.use(router);
app.use(store);

// Initialize AOS
AOS.init({
  duration: 800,
  once: true,
});

// Mount the app
app.mount('#app');