<script setup>
import { reactive, computed, onMounted } from "vue";
import HabitItem from "../components/HabitItem.vue";
import HabitForm from "../components/HabitForm.vue";

const state = reactive({
  habits: [],
});

// Load from localStorage
onMounted(() => {
  const saved = localStorage.getItem("habits");
  if (saved) {
    try {
      state.habits = JSON.parse(saved);
    } catch (error) {
      console.error("Error loading habits from localStorage:", error);
      state.habits = [];
    }
  }
});

// Save to localStorage
function save() {
  localStorage.setItem("habits", JSON.stringify(state.habits));
}

function addHabit(habitName) {
  state.habits.push({
    id: Date.now(),
    name: habitName,
    lastCompleted: null,
    streak: 0,
  });
  save();
}

function deleteHabit(id) {
  state.habits = state.habits.filter(h => h.id !== id);
  save();
}

function completeHabit(id) {
  const habit = state.habits.find(h => h.id === id);
  if (!habit) return;

  const today = new Date().toDateString();

  // Prevent duplicate completion for the same day
  if (habit.lastCompleted === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayString = yesterday.toDateString();

  if (habit.lastCompleted === yesterdayString) {
    // Consecutive day - increment streak
    habit.streak++;
  } else if (!habit.lastCompleted || habit.lastCompleted !== today) {
    // First time or broken streak - reset to 1
    habit.streak = 1;
  }

  habit.lastCompleted = today;
  save();
}

const totalStreak = computed(() =>
  state.habits.reduce((sum, h) => sum + h.streak, 0)
);

const completedToday = computed(() =>
  state.habits.filter(h => h.lastCompleted === new Date().toDateString()).length
);
</script>

<template>
  <div class="container py-4">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 class="text-dark mb-1">Your Habits</h2>
            <p class="text-muted mb-0">
              Total streak: <strong class="text-primary">{{ totalStreak }}</strong> days •
              Completed today: <strong class="text-success">{{ completedToday }}/{{ state.habits.length }}</strong>
            </p>
          </div>
          <div class="text-end">
            <span class="badge bg-primary fs-6">{{ state.habits.length }} habits</span>
          </div>
        </div>

        <HabitForm @add-habit="addHabit" />

        <div v-if="state.habits.length === 0" class="text-center py-5">
          <div class="text-muted">
            <h4>No habits yet</h4>
            <p>Start by adding your first habit above!</p>
          </div>
        </div>

        <div v-else class="mt-4">
          <HabitItem
            v-for="h in state.habits"
            :key="h.id"
            :habit="h"
            @completed="completeHabit"
            @delete="deleteHabit"
          />
        </div>
      </div>
    </div>
  </div>
</template>
