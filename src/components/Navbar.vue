<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();
</script>

<template>
  <nav class="navbar navbar-dark bg-primary px-3 shadow-sm">
    <a class="navbar-brand fw-bold" href="/">Habit Tracker Pro</a>
    <div>
      <button
        class="btn btn-outline-light me-2"
        @click="router.push('/')"
        :class="{ active: $route.path === '/' }"
      >
        Home
      </button>
      <button
        class="btn btn-outline-light"
        @click="router.push('/habits')"
        :class="{ active: $route.path === '/habits' }"
      >
        My Habits
      </button>
    </div>
  </nav>
</template>

<style scoped>
.navbar-brand {
  font-size: 1.5rem;
}
.btn.active {
  background-color: rgba(255, 255, 255, 0.2);
}
</style>
