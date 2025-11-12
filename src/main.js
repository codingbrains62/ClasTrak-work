// main.js
import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router';
import { createPinia } from 'pinia';

// PrimeVue + theme + icons
import PrimeVue from 'primevue/config';
// import Lara from "@primevue/themes/lara";
import Aura from '@primevue/themes/aura';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import Tooltip from 'primevue/tooltip'

const app = createApp(App);
app.use(router);
app.use(createPinia());
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: ".dark-mode",
      colorScheme: "light-blue",
    },
  },
});
// Register tooltip directive globally
app.directive('tooltip', Tooltip);
app.mount('#app');