<template>
  <div class="policy-page">
    <section class="section policy-hero">
      <div class="container">
        <p class="eyebrow">{{ eyebrow }}</p>
        <h1 class="section-title">{{ title }}</h1>
        <p class="section-subtitle">{{ subtitle }}</p>
      </div>
    </section>
    <section class="section">
      <div class="container policy-content">
        <slot />
      </div>
    </section>
  </div>
</template>

<script setup>
// 法務頁共用版型，保持一致閱讀節奏。
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  eyebrow: {
    type: String,
    default: 'Policy',
  },
});
</script>

<style scoped>
.policy-hero {
  background: linear-gradient(160deg, #ffffff 0%, #f4f5f8 100%);
  border-bottom: 1px solid var(--line-subtle);
}

.policy-content {
  display: grid;
  gap: 24px;
  color: var(--text-muted);
}

.policy-content h2 {
  color: var(--text-primary);
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.policy-content ul {
  list-style: none;
  display: grid;
  gap: 12px;
}

.policy-content li::before {
  content: '\u2022';
  color: var(--text-subtle);
  margin-right: 8px;
}
</style>
