import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(process.cwd(), 'src/components/common/feedback/feedback.css'), 'utf8')
const designSystemCss = readFileSync(resolve(process.cwd(), 'src/styles/design-system/kreepai.css'), 'utf8')

describe('feedback surface material', () => {
  it('uses the topbar glass only for message and notification panels', () => {
    expect(css).toMatch(/\.kf-feedback-panel\s*\{[^}]*background:\s*var\(--bg,\s*#fff\)\s*!important;/)
    expect(designSystemCss).toMatch(/--topbar-backdrop-filter:\s*blur\(22px\)\s+saturate\(1\.5\)/)
    expect(designSystemCss).toMatch(/\.kreepai-app-header:not\(\.kreepai-original-header\)\s*\{[^}]*backdrop-filter:\s*var\(--topbar-backdrop-filter\)/)
    expect(css).toMatch(/\.kf-feedback-panel\.kf-feedback-message\s*\{[^}]*background:\s*var\(--topbar-surface\)\s*!important;[^}]*backdrop-filter:\s*var\(--topbar-backdrop-filter\)/)
  })
  it('keeps cancellation and destructive actions transparent with 300ms foreground feedback', () => {
    expect(designSystemCss).toContain('--button-hover-duration: .3s;')
    const textActions = designSystemCss.slice(designSystemCss.indexOf('/* 纯文本按钮 / 删除按钮'), designSystemCss.indexOf('/* 展示卡片 / 纯文本按钮'))
    expect(textActions).toContain('.btn-secondary, .btn-text, .btn-ghost, .btn-danger, .kreepai-confirm-cancel')
    expect(textActions).toMatch(/background: transparent;\s+border: 0;\s+box-shadow: none;\s+transition: color /)
    expect(textActions).toContain('--text-button-fg: var(--danger)')
    expect(textActions).toContain('--text-button-hover-fg: color-mix(in srgb, var(--danger) 75%, var(--text-2))')
    for (const state of ['hover', 'active']) {
      expect(textActions).toContain(`:not(:disabled, [aria-disabled=true]):${state}`)
    }
    expect(textActions).not.toMatch(/background(?:-color)?: (?!transparent)|--card-hover/)
    expect(designSystemCss).not.toContain('btn-text--hover-surface')
    expect(designSystemCss).toContain('box-shadow: 0 0 0 1px var(--kreepai-control-hover)')
    expect(designSystemCss).toContain('box-shadow: 0 0 0 2px var(--kreepai-blue-emphasis-hover)')
    expect(designSystemCss).not.toContain('--button-hover-fill')
    expect(designSystemCss).toMatch(/\.btn:focus-visible\s*\{[^}]*outline: 2px solid var\(--kreepai-control-focus\)/)
    expect(designSystemCss).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?transition-duration: \.01ms !important/)
  })
})
