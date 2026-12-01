import { readFileSync } from 'node:fs'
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
