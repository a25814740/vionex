<template>
  <div class="products-page">
    <section class="section products-hero">
      <div class="container">
        <p class="eyebrow">Products</p>
        <h1 class="section-title">商品總覽</h1>
        <p class="section-subtitle">
          Vionex 維昂科技的產品橫跨瀏覽器、LINE 與 AI 系統，
          以一致的設計語言維持可靠的使用體驗。
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="product-grid">
          <ProductCard v-for="product in products" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container product-footer">
        <div>
          <p class="eyebrow">Approach</p>
          <h2 class="section-title">一致的產品節奏</h2>
        </div>
        <p class="section-subtitle">
          我們專注於「可長期使用」的功能與設計，避免無意義的複雜度。
          每項產品皆可獨立使用，也能在同一品牌框架下延伸。
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.vue';
// 商品總覽統一由資料檔驅動。
</script>

<style scoped>
.products-hero {
  background: linear-gradient(160deg, #ffffff 0%, #f4f5f8 100%);
  border-bottom: 1px solid var(--line-subtle);
}

.product-grid {
  display: grid;
  gap: 24px;
}

.section-soft {
  background: var(--surface-alt);
  border-top: 1px solid var(--line-subtle);
}

.product-footer {
  display: grid;
  gap: 16px;
}

@media (min-width: 900px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .product-footer {
    grid-template-columns: 0.9fr 1.1fr;
    align-items: center;
  }
}
</style>
