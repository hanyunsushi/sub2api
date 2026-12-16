import { nextTick, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { createI18n } from 'vue-i18n'
import { describe, expect, it, vi } from 'vitest'
import ConsolePublicHeader from '@/components/layout/ConsolePublicHeader.vue'
import { consoleBridgeKey } from '../console-actions'

vi.mock('@/stores', () => ({
  useAppStore: () => ({
    cachedPublicSettings: { registration_enabled: true, model_plaza_enabled: true },
    docUrl: 'https://docs.example.org/'
  }),
  useAuthStore: () => ({ isAuthenticated: false, isAdmin: false })
}))

describe('Console public header', () => {
  it('mounts the same language menu, keeps route links, and removes the whole group on unmount', async () => {
    const target = document.createElement('div')
    const hasAppHeader = ref(false)
    const router = createRouter({
      history: createMemoryHistory('/kreepai'),
      routes: ['/home', '/model-plaza', '/login', '/register'].map(path => ({ path, component: {} }))
    })
    await router.push('/home')
    const i18n = createI18n({
      legacy: false, locale: 'zh',
      messages: { zh: { home: { login: '登录', docs: '文档' }, auth: { signUp: '注册' }, nav: { modelPlaza: '模型广场' } } }
    })
    const wrapper = mount(ConsolePublicHeader, {
      global: {
        plugins: [router, i18n],
        provide: {
          [consoleBridgeKey as symbol]: {
            get publicTopbarTarget() { return hasAppHeader.value ? undefined : target }
          }
        }
      }
    })
    const links = () => Array.from(target.querySelectorAll('a'), a => a.getAttribute('href'))
    expect(links()).toEqual(['https://docs.example.org/', '/kreepai/model-plaza', '/kreepai/login', '/kreepai/register'])
    expect(target.querySelectorAll('.kreepai-header-controls .kreepai-locale-trigger')).toHaveLength(1)
    expect(target.querySelector('[aria-haspopup="menu"]')?.textContent).toBe('ZH')
    expect(target.querySelector('.btn-primary, .console-topbar-action')).toBeNull()
    await router.push('/login')
    expect(links()).toEqual(['https://docs.example.org/', '/kreepai/register'])
    await router.push('/model-plaza')
    expect(links()).toContain('/kreepai/login?redirect=%2Fmodel-plaza')
    hasAppHeader.value = true
    await nextTick()
    expect(target.childElementCount).toBe(0)
    hasAppHeader.value = false
    await nextTick()
    expect(target.querySelectorAll('.kreepai-locale-trigger')).toHaveLength(1)
    wrapper.unmount()
    expect(target.childElementCount).toBe(0)
  })
})
