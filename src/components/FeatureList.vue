<template>
  <section class="feature-section">
    <h3 class="feature-title">{{ title }}</h3>
    <ul class="feature-list">
      <li v-for="item in items" :key="item">{{ item }}</li>
    </ul>
  </section>
</template>

<script setup>
// 共用清單，方便重複使用。
defineProps({
  title: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
.feature-section {
  background: var(--surface);
  border: 1px solid var(--line-subtle);
  border-radius: var(--radius-md);
  padding: 24px;
}

.feature-title {
  font-size: 1.05rem;
  margin-bottom: 12px;
}

.feature-list {
  list-style: none;
  display: grid;
  gap: 12px;
  color: var(--text-muted);
}

.feature-list li::before {
  content: '\u2022';
  color: var(--text-subtle);
  margin-right: 8px;
}
</style>
