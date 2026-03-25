<template>
  <div class="product-detail">
    <section class="section product-hero">
      <div class="container product-hero-grid">
        <div>
          <p class="eyebrow">Product</p>
          <h1 class="section-title">{{ product.name }}</h1>
          <p class="product-subtitle">{{ product.typeLabel }} · {{ product.nameZh }}</p>
          <p class="product-summary">
            {{ product.summary }}
          </p>
          <div class="product-actions">
            <a
              v-if="product.links.primary"
              class="btn btn-primary"
              :href="product.links.primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ product.cta.primaryLabel }}
            </a>
            <span v-else class="btn btn-muted btn-disabled" aria-disabled="true">
              {{ product.cta.primaryLabel }}
            </span>
            <a
              v-if="product.links.secondary"
              class="btn btn-secondary"
              :href="product.links.secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ product.cta.secondaryLabel }}
            </a>
          </div>
        </div>
        <div class="product-visual">
          <img :src="product.image" :alt="`${product.name} 主視覺`" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container detail-grid">
        <FeatureList title="特色功能" :items="product.features" />
        <FeatureList title="使用情境 / 適合對象" :items="product.useCases" />
      </div>
    </section>

    <section class="section section-soft">
      <div class="container detail-cta">
        <div>
          <p class="eyebrow">CTA</p>
          <h2 class="section-title">需要更完整的解決方案？</h2>
          <p class="section-subtitle">
            Vionex 以同樣的設計標準打造多項產品與系統，讓你的流程更穩定、更易於管理。
          </p>
        </div>
        <RouterLink to="/products" class="btn btn-secondary">回到商品總覽</RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import FeatureList from './FeatureList.vue';

// 商品詳情頁由外部傳入商品資料。
defineProps({
  product: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
.product-hero {
  background: linear-gradient(160deg, #ffffff 0%, #f4f5f8 100%);
  border-bottom: 1px solid var(--line-subtle);
}

.product-hero-grid {
  display: grid;
  gap: 40px;
  align-items: center;
}

.product-subtitle {
  margin-top: 12px;
  color: var(--text-subtle);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.78rem;
}

.product-summary {
  margin-top: 20px;
  color: var(--text-muted);
  max-width: 520px;
}

.product-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 28px;
}

.product-visual img {
  width: 100%;
  border-radius: 28px;
  border: 1px solid var(--line-subtle);
  background: #ffffff;
  box-shadow: var(--shadow-soft);
}

.detail-grid {
  display: grid;
  gap: 20px;
}

.section-soft {
  background: var(--surface-alt);
  border-top: 1px solid var(--line-subtle);
}

.detail-cta {
  display: grid;
  gap: 20px;
  align-items: center;
}

@media (min-width: 900px) {
  .product-hero-grid {
    grid-template-columns: 1.05fr 0.95fr;
  }

  .detail-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .detail-cta {
    grid-template-columns: 1.2fr 0.4fr;
  }
}
</style>
