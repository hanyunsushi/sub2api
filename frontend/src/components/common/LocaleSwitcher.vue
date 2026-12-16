<template>
  <!-- 顶栏 / 纯文本按钮 / 悬浮下拉菜单：与原账户/订阅菜单互斥，焦点离开与Esc收起。 -->
  <div class="relative" ref="dropdownRef" @keydown.esc="isOpen = false" @focusout="!dropdownRef?.contains($event.relatedTarget as Node) && (isOpen = false)">
    <button
      @click="toggleDropdown"
      :aria-expanded="isOpen" aria-haspopup="menu"
      :disabled="switching"
      type="button"
      class="kreepai-locale-trigger"
      :aria-label="currentLocale?.name"
      :title="currentLocale?.name"
    >
      <span class="kreepai-locale-label">{{ currentLocale?.code.toUpperCase() }}</span>
      <Icon
        name="chevronDown"
        size="xs"
        class="transition-transform duration-200 motion-reduce:transition-none"
        :class="{ 'rotate-180': isOpen }"
      />
    </button>

    <div
      v-if="isOpen" role="menu" v-floating-panel="{ dismiss: () => (isOpen = false) }"
      data-testid="locale-menu"
      class="dropdown kreepai-locale-menu z-50 overflow-hidden"
    >
      <button
        v-for="locale in availableLocales"
        :key="locale.code" role="menuitem"
        :disabled="switching"
        @mousedown.prevent
        @click="selectLocale(locale.code)"
        type="button"
        class="flex w-full items-center gap-2"
        :aria-current="locale.code === currentLocaleCode ? 'true' : undefined"
      >
        <span>{{ locale.name }}</span>
        <Icon filled v-if="locale.code === currentLocaleCode" name="check" size="sm" class="ml-auto text-primary-500" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { vFloatingPanel } from '@/directives/floatingPanel'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/SfIcon.vue'
import { setLocale, availableLocales } from '@/i18n'
import { useHeaderMenu } from '@/composables/useHeaderMenu'

const { locale } = useI18n()

const isOpen = useHeaderMenu('locale')
const dropdownRef = ref<HTMLElement | null>(null)
const switching = ref(false)

const currentLocaleCode = computed(() => locale.value)
const currentLocale = computed(() => availableLocales.find((l) => l.code === locale.value))

function toggleDropdown(event: MouseEvent) {
  // 悬浮下拉菜单：WebKit 点按按钮不一定移交焦点，保持 Esc 和 Tab 在当前菜单内生效。
  if (!isOpen.value && event.currentTarget instanceof HTMLButtonElement) {
    event.currentTarget.focus({ preventScroll: true })
  }
  isOpen.value = !isOpen.value
}

async function selectLocale(code: string) {
  if (switching.value || code === currentLocaleCode.value) {
    isOpen.value = false
    return
  }
  switching.value = true
  try {
    await setLocale(code)
    isOpen.value = false
    // 分组名称等内容由后端按请求语言返回，整页刷新让已加载的数据换成新语言
    window.location.reload()
  } finally {
    switching.value = false
  }
}

function handleClickOutside(event: MouseEvent) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
