<template>
  <div class="container py-5">
    <div class="row justify-content-center text-center">
      <div class="col-lg-8">
        <div class="hero-section mb-5">
          <h1 class="display-4 fw-bold text-primary mb-4">Habit Tracker Pro</h1>
          <p class="lead fs-4 text-muted mb-4">
            Build better habits, track your progress, and transform your daily routine one streak at a time.
          </p>
          <router-link to="/habits" class="btn btn-success btn-lg px-4 py-2 fw-bold">
            Start Tracking Now →
          </router-link>
        </div>

        <div class="row mt-5 pt-5">
          <div class="col-md-4 mb-4">
            <div class="card border-0 shadow-sm h-100">
              <div class="card-body text-center p-4">
                <div class="text-primary mb-3" style="font-size: 2rem;">📊</div>
                <h5 class="card-title">Track Progress</h5>
                <p class="card-text text-muted">Monitor your daily streaks and build consistency over time.</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card border-0 shadow-sm h-100">
              <div class="card-body text-center p-4">
                <div class="text-primary mb-3" style="font-size: 2rem;">💪</div>
                <h5 class="card-title">Build Discipline</h5>
                <p class="card-text text-muted">Stay motivated with visual progress and achievement tracking.</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card border-0 shadow-sm h-100">
              <div class="card-body text-center p-4">
                <div class="text-primary mb-3" style="font-size: 2rem;">🎯</div>
                <h5 class="card-title">Achieve Goals</h5>
                <p class="card-text text-muted">Turn small daily actions into lifelong positive habits.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero-section {
  padding: 4rem 0;
}
.card {
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-5px);
}
</style>
