<template>
  <!-- 提示信息：空状态仅替换图形，文案与操作仍由调用方提供。 -->
  <img class="empty-state-illustration" :src="placeholder" alt="" aria-hidden="true" width="160" height="100" />
</template>

<script setup lang="ts">
import placeholder from '@/assets/illustrations/kreeper-placeholder-transparent.svg'
</script>

<style scoped>
.empty-state-illustration {
  display: block;
  flex: none;
  width: min(160px, 100%);
  height: 100px;
  margin: 0 auto 9px;
  object-fit: contain;
}
</style>
