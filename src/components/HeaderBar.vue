<template>
  <header class="site-header">
    <div class="container header-inner">
      <BrandLogo />
      <nav class="nav-desktop" aria-label="主要導覽">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" class="nav-link">
          {{ item.label }}
        </RouterLink>
      </nav>
      <button
        class="nav-toggle"
        type="button"
        aria-label="切換導覽"
        :aria-expanded="isOpen.toString()"
        aria-controls="primary-nav"
        @click="toggleMenu"
      >
        <span class="nav-toggle-line" />
        <span class="nav-toggle-line" />
      </button>
    </div>
    <transition name="menu-slide">
      <div v-if="isOpen" id="primary-nav" class="nav-mobile" aria-label="行動版導覽">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          @click="closeMenu"
        >
          {{ item.label }}
        </RouterLink>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import BrandLogo from './BrandLogo.vue';

// 導覽列項目集中管理，方便後續調整。
const navItems = [
  { label: '首頁', to: '/' },
  { label: '關於 Vionex', to: '/about' },
  { label: '商品', to: '/products' },
];

const isOpen = ref(false);

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

const closeMenu = () => {
  isOpen.value = false;
};
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line-subtle);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  gap: 16px;
}

.nav-desktop {
  display: none;
  gap: 28px;
  font-size: 0.95rem;
}

.nav-link {
  text-decoration: none;
  color: var(--text-muted);
  transition: color 0.2s ease;
}

.nav-link.router-link-active {
  color: var(--text-primary);
}

.nav-link:hover {
  color: var(--text-primary);
}

.nav-toggle {
  border: 1px solid var(--line-subtle);
  background: white;
  padding: 10px 12px;
  border-radius: 999px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
}

.nav-toggle-line {
  width: 22px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 999px;
}

.nav-mobile {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px 24px;
  border-top: 1px solid var(--line-subtle);
  background: rgba(255, 255, 255, 0.96);
}

@media (min-width: 900px) {
  .nav-desktop {
    display: flex;
  }

  .nav-toggle {
    display: none;
  }

  .nav-mobile {
    display: none;
  }
}
</style>
