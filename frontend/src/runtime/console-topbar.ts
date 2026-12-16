import type { PublicSettings } from '@/types'
import type { ConsoleActionBinding } from './console-actions'
import { consolePublicNavigation } from './console-navigation'
import { sanitizeUrl } from '@/utils/url'

interface PublicHeaderOptions {
  authenticated: boolean
  isAdmin: boolean
  settings: Partial<PublicSettings> | null
  docUrl: string
  path: string
  publicPage: boolean
}

// 顶栏 / 纯文本按钮：原控件和无挂载点的兼容入口共用权限、开关与登录回跳。
export function consolePublicLinks(options: PublicHeaderOptions) {
  const { authenticated, isAdmin, settings, path, publicPage } = options
  return {
    docs: sanitizeUrl(settings?.doc_url || options.docUrl || ''),
    modelPlaza: path === '/home' && !settings?.home_content?.trim()
      && consolePublicNavigation(authenticated, settings).some(item => item.key === 'model-plaza'),
    dashboard: authenticated && publicPage ? (isAdmin ? '/admin/dashboard' : '/dashboard') : null,
    login: !authenticated && path !== '/login'
      ? (path === '/model-plaza' ? '/login?redirect=%2Fmodel-plaza' : '/login') : null,
    register: !authenticated && path !== '/register' && settings?.registration_enabled === true
      && settings.backend_mode_enabled !== true,
  }
}

// 顶栏：仅无原生控件挂载点的宿主使用描述式语言切换。
export function consoleTopbarActions(options: PublicHeaderOptions & {
  locale: string
  switchingLocale: boolean
  navigate: (path: string) => unknown
  openDocument: (url: string) => unknown
  switchLocale: (locale: string) => unknown
}): ConsoleActionBinding[] {
  const { docs, modelPlaza, dashboard, login, register } = consolePublicLinks(options)
  return [
    { key: 'console.language', label: options.locale === 'zh' ? 'English' : '中文', icon: 'language', loading: () => options.switchingLocale, run: () => options.switchLocale(options.locale === 'zh' ? 'en' : 'zh') },
    ...(docs ? [{ key: 'console.docs', label: '文档', icon: 'book' as const, run: () => options.openDocument(docs) }] : []),
    ...(modelPlaza ? [{ key: 'console.modelPlaza', label: '模型广场', run: () => options.navigate('/model-plaza') }] : []),
    ...(dashboard ? [{ key: 'console.dashboard', label: '控制台', run: () => options.navigate(dashboard) }] : []),
    ...(login ? [{ key: 'console.login', label: '登录', run: () => options.navigate(login) }] : []),
    ...(register ? [{ key: 'console.register', label: '注册', run: () => options.navigate('/register') }] : []),
  ]
}
