<template>
  <BaseLayout>
    <RouterView v-slot="{ Component }">
      <transition name="page-fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>
  </BaseLayout>
</template>

<script setup>
import { RouterView } from 'vue-router';
import BaseLayout from './layouts/BaseLayout.vue';
// 以共用版型包住所有頁面，保留導覽與頁尾一致性。
</script>
