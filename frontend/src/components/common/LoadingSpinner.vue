<template>
  <!-- 加载反馈：独立站与Console共用固定16/20px点阵；大小不随请求阶段改变。 -->
  <span class="dot-matrix-loader kreepai-loader" :class="{ 'kreepai-loader-white': color === 'white' }" :style="{ '--loader-size': size === 'sm' ? '16px' : '20px' }" role="status" :aria-label="t('common.loading')" />
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'primary' | 'secondary' | 'white' | 'gray'
}>(), { size: 'md', color: 'primary' })
</script>
<style scoped>
/* 加载反馈：页面/内容使用中性黑；按钮内跟随所属按钮前景。 */
.kreepai-loader { color: var(--kreepai-control-ink, #000); }
.kreepai-loader-white { color: #fff; }
:is(button, .btn, [role=button]) .kreepai-loader { color: inherit; }
</style>
