<template>
  <RouterLink class="product-card card" :to="product.route">
    <div class="product-media">
      <img :src="product.image" :alt="`${product.name} 示意圖`" loading="lazy" />
    </div>
    <div class="product-body">
      <div class="product-meta">
        <span class="badge">{{ product.typeLabel }}</span>
        <span v-if="product.status === 'coming-soon'" class="badge badge-muted">即將推出</span>
      </div>
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-desc">{{ product.shortDescription }}</p>
      <span class="btn btn-secondary">了解更多</span>
    </div>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router';

// 接收商品資料，元件維持純展示。
defineProps({
  product: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
.product-card {
  display: grid;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card);
}

.product-media {
  background: var(--surface-soft);
  padding: 24px;
}

.product-media img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 18px;
  border: 1px solid var(--line-subtle);
}

.product-body {
  padding: 24px;
  display: grid;
  gap: 16px;
}

.product-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.badge-muted {
  background: #f2f4f8;
  color: var(--text-subtle);
}

.product-name {
  font-size: 1.4rem;
  letter-spacing: -0.01em;
}

.product-desc {
  color: var(--text-muted);
}
</style>
