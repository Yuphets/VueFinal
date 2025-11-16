<script setup>
import { ref } from "vue";

const habitName = ref("");
const emit = defineEmits(["add-habit"]);

function submitForm() {
  const trimmedName = habitName.value.trim();
  if (trimmedName !== "") {
    emit("add-habit", trimmedName);
    habitName.value = "";
  }
}
</script>

<template>
  <form class="d-flex mt-4 mb-4" @submit.prevent="submitForm">
    <input
      v-model="habitName"
      class="form-control me-2"
      placeholder="Enter a new habit (e.g., Exercise, Read, Meditate)"
      maxlength="50"
    />
    <button
      class="btn btn-success"
      :disabled="!habitName.trim()"
    >
      Add Habit
    </button>
  </form>
</template>

<style scoped>
.form-control:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
}
</style>
