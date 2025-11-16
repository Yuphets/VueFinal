import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from './pages/LandingPage.vue';
import HabitPage from './pages/HabitPage.vue';

const routes = [
  { path: '/', component: LandingPage },
  { path: '/habits', component: HabitPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
