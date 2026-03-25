<template>
  <div class="app-shell">
    <HeaderBar />
    <main class="app-main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import HeaderBar from '../components/HeaderBar.vue';
import SiteFooter from '../components/SiteFooter.vue';
// 共用版型：導覽列 + 主要內容 + 頁尾。
</script>
