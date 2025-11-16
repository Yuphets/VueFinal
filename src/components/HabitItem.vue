<!-- eslint-disable no-unused-vars -->
<script setup>
const props = defineProps(["habit"]);
const emit = defineEmits(["completed", "delete"]);

const formatDate = (dateString) => {
  if (!dateString) return 'Never';
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
};
</script>

<template>
  <div class="card mb-3 shadow-sm border-0 habit-item">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-center">
        <div class="flex-grow-1">
          <h5 class="card-title mb-2 text-primary">{{ habit.name }}</h5>
          <div class="d-flex gap-4">
            <p class="mb-1">
              <strong>Streak:</strong>
              <span
                class="fw-bold ms-1"
                :class="{
                  'text-success': habit.streak > 0,
                  'text-danger': habit.streak === 0
                }"
              >
                {{ habit.streak }} day{{ habit.streak !== 1 ? 's' : '' }}
              </span>
            </p>
            <p class="mb-1 text-muted">
              <strong>Last completed:</strong>
              <span class="ms-1">{{ formatDate(habit.lastCompleted) }}</span>
            </p>
          </div>
        </div>
        <div class="d-flex gap-2">
          <button
            class="btn btn-success"
            @click="emit('completed', habit.id)"
            :title="`Mark ${habit.name} as completed today`"
          >
            ✓ Complete
          </button>
          <button
            class="btn btn-outline-danger"
            @click="emit('delete', habit.id)"
            title="Delete habit"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.habit-item {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.habit-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1) !important;
}
.card-title {
  font-size: 1.1rem;
}
</style>
