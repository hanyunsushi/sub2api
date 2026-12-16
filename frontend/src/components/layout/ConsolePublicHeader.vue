<template>
  <!-- 顶栏 / 纯文本按钮：公开页只挂载操作组，标题、玻璃和就绪门控由 Console 负责。 -->
  <Teleport v-if="target" :to="target">
    <div class="console-kreepai-surface kreepai-design-system kreepai-original-header">
      <div class="kreepai-header-controls flex items-center">
        <LocaleSwitcher :key="route.path" />
        <a v-if="links.docs" :href="links.docs" target="_blank" rel="noopener noreferrer" :aria-label="t('home.docs')">
          <SfIcon name="document" size="sm" />
          <span>{{ t('home.docs') }}</span>
        </a>
        <RouterLink v-if="links.modelPlaza" to="/model-plaza" :aria-label="t('nav.modelPlaza')">
          <SfIcon name="modelPlaza" size="sm" />
          <span>{{ t('nav.modelPlaza') }}</span>
        </RouterLink>
        <RouterLink v-if="links.dashboard" :to="links.dashboard">{{ t('home.dashboard') }}</RouterLink>
        <RouterLink v-if="links.login" :to="links.login">{{ t('home.login') }}</RouterLink>
        <RouterLink v-if="links.register" to="/register">{{ t('auth.signUp') }}</RouterLink>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import SfIcon from '@/components/icons/SfIcon.vue'
import { useAppStore, useAuthStore } from '@/stores'
import { consoleBridgeKey } from '@/runtime/console-actions'
import { consolePublicLinks } from '@/runtime/console-topbar'

const bridge = inject(consoleBridgeKey, null)
const target = computed(() => bridge?.publicTopbarTarget)
const route = useRoute()
const { t } = useI18n()
const app = useAppStore()
const auth = useAuthStore()
const links = computed(() => consolePublicLinks({
  authenticated: auth.isAuthenticated,
  isAdmin: auth.isAdmin,
  settings: app.cachedPublicSettings,
  docUrl: app.docUrl,
  path: route.path,
  publicPage: route.meta.requiresAuth === false,
}))
</script>
