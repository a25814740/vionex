<template>
  <section class="section">
    <div class="container not-found">
      <p class="eyebrow">404</p>
      <h1 class="section-title">找不到此頁面</h1>
      <p class="section-subtitle">你可能輸入了錯誤網址，或頁面已被移動。</p>
      <RouterLink to="/" class="btn btn-primary">回到首頁</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router';
// 預設 404 頁面。
</script>

<style scoped>
.not-found {
  display: grid;
  gap: 20px;
  justify-items: start;
}
</style>
