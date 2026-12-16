import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import postcss from 'postcss'
import { scopeMicrofrontendCss } from '../../../scripts/microfrontend-css-scope.mjs'

const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8')
const css = read('src/styles/design-system/kreepai.css')

describe('shared Kreepai control palette', () => {
  it('keeps neutral control fills in the embedded CSS scope without recolouring SVG', () => {
    const scoped = scopeMicrofrontendCss(css, 'kreepai')
    expect(scoped).toContain('@scope (.console-kreepai-surface)')
    const root = postcss.parse(scoped)
    const tokens = new Map<string, string>()
    root.walkRules(':scope.kreepai-design-system', (rule) => {
      rule.walkDecls(/^--/, (decl) => { tokens.set(decl.prop, decl.value) })
    })
    expect(tokens.get('--kreepai-control-ink')).toBe('#000')
    expect(tokens.get('--accent')).toBe('#0088ff')
    expect(scoped).toMatch(/\.kreepai-header-controls[^{}]*svg:is\(\[data-icon-variant=filled\], \[data-icon-variant=fill\]\)\s*\{\s*color: var\(--accent\)/)
  })

  it('keeps body and text actions regular and other buttons medium in both entry points', () => {
    const faces = read('src/styles/design-system/fonts.css')
    const body = "'Inter', 'IBM Plex Sans SC'"
    expect(css).toContain(`--ff-body: ${body}, sans-serif`)
    expect(read('tailwind.config.js')).toContain(body)
    expect(read('src/styles/design-system/chart-style.ts')).toContain('IBM Plex Sans SC')
    expect(css).toContain("--ff-heading: 'Fraunces', 'Source Han Serif SC'")
    expect(css).toContain("'Kreepai Brand Caption', var(--ff-body)")
    expect(read('public/licenses/ibm-plex-sans-sc.txt')).toContain('SIL OPEN FONT LICENSE')
    for (const weight of ['Regular', 'Medium', 'SemiBold', 'Bold']) {
      const asset = `fonts/ibm-plex-sans-sc/IBMPlexSansSC-${weight}.woff2`
      expect(faces).toContain(asset)
      expect(existsSync(resolve('src/styles/design-system', asset))).toBe(true)
    }
    for (const sheet of [css, scopeMicrofrontendCss(css, 'kreepai')]) {
      expect(sheet).toContain('--button-font-weight: 500;')
      expect(sheet).toContain('--text-button-font-weight: 400;')
      expect(sheet).toMatch(/:is\(\.btn-secondary, \.btn-text, \.btn-ghost, \.btn-danger, \.kreepai-confirm-cancel\) \{\s*--button-font-weight: var\(--text-button-font-weight\);/)
      expect(sheet).toMatch(/\.kreepai-pagination button:not\(\[aria-current=page\]\) \{ --button-font-weight: var\(--text-button-font-weight\);/)
      expect(sheet).toMatch(/:where\(button,[^{}]+:where\(span,[^{}]+\{\s*font-weight: var\(--button-font-weight\) !important;/)
    }
  })

  it('shares text-only header controls without styling the menu options as triggers', () => {
    for (const sheet of [css, scopeMicrofrontendCss(css, 'kreepai')]) {
      const root = postcss.parse(sheet)
      const rules = root.nodes.flatMap(node => node.type === 'atrule' && node.name === 'scope' ? node.nodes : [node])
      const triggers = rules.find(rule => rule.type === 'rule' && rule.selector.includes('.kreepai-header-controls > a') && rule.selector.includes('.kreepai-mobile-menu-toggle'))
      expect(triggers?.toString()).toContain('--button-font-weight: var(--text-button-font-weight)')
      expect(triggers?.toString()).toContain('background: transparent')
      expect(triggers?.toString()).toContain('color: var(--text-button-fg, #000)')
      expect(triggers?.toString()).toContain('transition: color var(--button-hover-duration)')
      expect(sheet).toContain('font: var(--button-font-weight) 13px/20px var(--ff-body)')
      expect(sheet).toContain('--header-control-size: 44px')
      expect(sheet).toContain('.kreepai-header-controls [role=menu] > button[aria-current=true]')
    }
  })

  it('opts into compact row actions without changing standalone buttons and touch targets', () => {
    const scoped = scopeMicrofrontendCss(css, 'kreepai')
    expect(scoped).toMatch(/:scope\.kreepai-design-system \.compact-actions \{[^}]+flex-wrap: wrap;[^}]+gap: 4px;/)
    expect(scoped).toMatch(/\.compact-actions > :is\([^)]*\.btn-danger\):not\(\.btn-icon\) \{[^}]+padding-inline: 4px;/)
    expect(scoped).toMatch(/@media \(pointer: coarse\) \{\s*:scope\.kreepai-design-system \.compact-actions > :is\(button, \.btn\) \{ min-width: 44px; min-height: 44px;/)
    for (const file of ['views/admin/AccountsView', 'views/admin/ProxiesView', 'views/user/KeysView', 'components/admin/monitor/MonitorActionsCell']) {
      const template = read(`src/${file}.vue`)
      expect(template).toContain('class="compact-actions')
      expect(template).toContain('btn-danger')
    }
  })

  it('reserves blue surfaces and growing rings for the explicit non-arc emphasis variant', () => {
    const blueSurfaceSelectors: string[] = []
    postcss.parse(css).walkDecls('background', (decl) => {
      if (decl.value.includes('--kreepai-blue-emphasis') && decl.parent?.type === 'rule') {
        blueSurfaceSelectors.push(decl.parent.selector)
      }
    })
    expect(blueSurfaceSelectors).toHaveLength(3)
    for (const selector of blueSurfaceSelectors) {
      expect(selector).toContain('.btn-primary.btn-emphasis-blue')
      expect(selector).toContain(':not(.btn-highlight-arc, .btn-arc)')
    }
    expect(css).toMatch(/btn-highlight-arc[^{}]+\{ border-radius: 18px;/)
  })

  it('uses the neutral palette in selection, switches and copy fields without dropping the calendar source', () => {
    expect(css).toContain(':is(:checked,:indeterminate) { background: var(--kreepai-control-ink); }')
    expect(css).toContain('button[role=switch])[aria-checked=true] { background: var(--kreepai-control-ink); }')
    expect(css).toMatch(/\.kreepai-copy-field > \.btn\s*\{[^}]*border-radius: 0 18px 18px 0;[^}]*background: var\(--kreepai-control-ink\)/)
    const dateCss = read('src/components/common/date-range/date-range-picker-utils/date-range-picker.module.css')
    const source = read('vendor/date-range-picker/date-range-picker.module.css')
    expect(dateCss.startsWith(source)).toBe(true)
    expect(dateCss).toContain('--accent: var(--kreepai-control-ink, #000);')
  })
})
