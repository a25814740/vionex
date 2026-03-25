<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <LogoMark class="footer-mark" />
        <div>
          <div class="footer-name">Vionex 維昂科技</div>
          <div class="footer-note">安靜而穩定的數位產品與系統設計品牌</div>
        </div>
      </div>
      <div class="footer-links" aria-label="法務資訊">
        <RouterLink to="/privacy">隱私權政策</RouterLink>
        <RouterLink to="/refund-policy">數位商品退費規定</RouterLink>
        <RouterLink to="/returns">退換貨須知</RouterLink>
        <RouterLink to="/terms">使用政策</RouterLink>
      </div>
      <div class="footer-copy">© {{ currentYear }} Vionex 維昂科技. All rights reserved.</div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import LogoMark from './LogoMark.vue';

// 以 computed 讓年份自動更新。
const currentYear = computed(() => new Date().getFullYear());
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--line-subtle);
  background: var(--surface-alt);
  padding: 48px 0;
  color: var(--text-muted);
}

.footer-inner {
  display: grid;
  gap: 24px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.footer-mark {
  color: var(--text-primary);
}

.footer-name {
  font-weight: 600;
  color: var(--text-primary);
}

.footer-note {
  font-size: 0.92rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.footer-links a {
  text-decoration: none;
  color: var(--text-muted);
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: var(--text-primary);
}

.footer-copy {
  font-size: 0.88rem;
}

@media (min-width: 900px) {
  .footer-inner {
    grid-template-columns: 1.3fr 1fr 1fr;
    align-items: center;
  }

  .footer-copy {
    text-align: right;
  }
}
</style>
