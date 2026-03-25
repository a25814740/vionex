<template>
  <RouterLink to="/" class="brand-logo" aria-label="返回 Vionex 維昂科技首頁">
    <LogoMark />
    <div class="brand-text">
      <span class="brand-name">Vionex</span>
      <span class="brand-zh">維昂科技</span>
    </div>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import LogoMark from './LogoMark.vue';
// 品牌 Lockup：Logo Mark + 英文/中文名稱。
</script>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: inherit;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-name {
  font-weight: 600;
  font-size: 1.02rem;
  letter-spacing: 0.02em;
}

.brand-zh {
  font-size: 0.82rem;
  color: var(--text-muted);
  letter-spacing: 0.08em;
}
</style>
