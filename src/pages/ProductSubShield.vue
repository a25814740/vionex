<template>
  <ProductDetail v-if="product" :product="product" />
  <div v-else class="section container">商品不存在。</div>
</template>

<script setup>
import ProductDetail from '../components/ProductDetail.vue';
import { getProductById } from '../data/products.js';

// 以資料檔取得訂閱陷阱管理員資訊。
const product = getProductById('sub-shield');
</script>
