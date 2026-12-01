import type { ObjectDirective } from 'vue'
import { placeFloatingPanel } from '@/utils/floating-placement'

interface Options {
  anchor?: HTMLElement | null
  /** Use a selector within the local field (for wrapped input/button triggers). */
  trigger?: string
  enabled?: boolean
  matchWidth?: boolean
  minWidth?: number
  maxWidth?: number
  dismiss?: () => void
  ready?: () => void
}

interface Layer {
  update(options: Options): void
  stop(): void
}

const layers = new WeakMap<HTMLElement, Layer>()

// 下拉选择菜单 / 浮层和反馈：使用第一设计系统的布局规则，不接管已有打开状态和选项逻辑。
export const vFloatingPanel: ObjectDirective<HTMLElement, Options> = {
  mounted(panel, { value }) {
    const doc = panel.ownerDocument
    const win = doc.defaultView!
    const visual = win.visualViewport
    let options = value
    let frame = 0
    let readyFrame = 0
    let anchor: HTMLElement | null = null
    let native = false
    let watching = false
    let revealed = false
    let lastWidth: number | undefined
    let observer: ResizeObserver | undefined

    function onEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented || !options.dismiss) return
      event.preventDefault()
      event.stopPropagation()
      if (panel.contains(doc.activeElement)) anchor?.focus({ preventScroll: true })
      options.dismiss()
    }

    function schedule() {
      if (!frame) frame = win.requestAnimationFrame(position)
    }

    function getAnchor() {
      if ('anchor' in options) return options.anchor ?? null
      if (options.trigger) return panel.parentElement?.querySelector<HTMLElement>(options.trigger) ?? null
      const sibling = panel.previousElementSibling
      if (!(sibling instanceof HTMLElement)) return null
      return sibling.matches('button,input,[role=button]') ? sibling
        : sibling.querySelector<HTMLElement>('input, button, [role=button]') ?? sibling
    }

    function position() {
      frame = 0
      if (options.enabled === false || !panel.isConnected) return
      const trigger = getAnchor()
      if (trigger !== anchor) {
        if (anchor) { observer?.unobserve(anchor); anchor.removeEventListener('keydown', onEscape) }
        anchor = trigger
        if (anchor) { observer?.observe(anchor); anchor.addEventListener('keydown', onEscape) }
      }
      if (!anchor?.isConnected) { delete panel.dataset.placement; return }
      const a = anchor.getBoundingClientRect()
      if (a.width === 0 && a.height === 0) { delete panel.dataset.placement; return }
      const left = visual?.offsetLeft ?? 0, top = visual?.offsetTop ?? 0
      const layoutWidth = doc.documentElement.clientWidth || win.innerWidth
      const width = Math.min(layoutWidth, visual?.width ?? layoutWidth)
      const height = visual?.height ?? (doc.documentElement.clientHeight || win.innerHeight)
      const viewport = { left, top, right: left + width, bottom: top + height }
      if (a.bottom <= top || a.top >= viewport.bottom || a.right <= left || a.left >= viewport.right) {
        delete panel.dataset.placement
        options.dismiss?.()
        return
      }
      const maxWidth = Math.min(Math.max(0, width - 16), options.maxWidth ?? Infinity)
      const wantedMin = Math.min(maxWidth, Math.max(0, options.minWidth ?? 0, options.matchWidth ? a.width : 0))
      panel.style.maxWidth = maxWidth + 'px'
      panel.style.minWidth = wantedMin + 'px'
      if (options.matchWidth) panel.style.width = wantedMin + 'px'
      else if (lastWidth !== undefined) panel.style.removeProperty('width')
      lastWidth = options.matchWidth ? wantedMin : undefined
      const rect = panel.getBoundingClientRect()
      const border = panel.offsetHeight - panel.clientHeight
      // 搜索选择器只滚动结果区；计入结果的自然高度，避免面板已被限高后永远判断为放得下。
      const list = panel.querySelector<HTMLElement>(':scope > .select-options')
      const listOverflow = list ? Math.max(0, Math.min(list.scrollHeight, 320) - list.clientHeight) : 0
      const naturalHeight = Math.max(rect.height, panel.scrollHeight + border) + listOverflow
      const p = placeFloatingPanel(a, viewport, rect.width, naturalHeight)
      if (!maxWidth || p.maxHeight < 2) { delete panel.dataset.placement; return }
      panel.style.left = p.left + 'px'
      panel.style.top = p.top + 'px'
      panel.style.setProperty('--kreepai-layer-max-height', p.maxHeight + 'px')
      // 可见菜单的上缘以最终受到限高的高度为准；上翻/旋转不会把面板挤到触发器上。
      panel.dataset.placement = p.side + '-' + p.align
      if (!revealed) {
        revealed = true
        // The browser finishes its own popover focusing steps after the
        // opening input event; transfer focus only after the panel is visible.
        if (options.ready) {
          readyFrame = win.requestAnimationFrame(() => {
            readyFrame = 0
            if (panel.dataset.placement && options.enabled !== false) options.ready?.()
          })
        }
      }
    }

    function activate() {
      if (watching) { position(); return }
      watching = true
      panel.dataset.kreepaiFloating = ''
      panel.addEventListener('keydown', onEscape)
      if (typeof panel.showPopover === 'function') {
        panel.setAttribute('popover', 'manual')
        try { panel.showPopover(); native = true } catch { panel.removeAttribute('popover') }
      }
      observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : undefined
      observer?.observe(panel)
      for (const child of panel.children) observer?.observe(child)
      win.addEventListener('resize', schedule)
      win.addEventListener('scroll', schedule, { capture: true, passive: true })
      visual?.addEventListener('resize', schedule)
      visual?.addEventListener('scroll', schedule)
      position()
    }

    function stop() {
      if (!watching) return
      watching = false
      revealed = false
      panel.removeEventListener('keydown', onEscape)
      anchor?.removeEventListener('keydown', onEscape)
      observer?.disconnect()
      observer = undefined
      anchor = null
      if (frame) win.cancelAnimationFrame(frame)
      if (readyFrame) win.cancelAnimationFrame(readyFrame)
      frame = 0
      readyFrame = 0
      win.removeEventListener('resize', schedule)
      win.removeEventListener('scroll', schedule, true)
      visual?.removeEventListener('resize', schedule)
      visual?.removeEventListener('scroll', schedule)
      if (native) { panel.hidePopover(); panel.removeAttribute('popover'); native = false }
      delete panel.dataset.placement
      delete panel.dataset.kreepaiFloating
    }

    function update(next: Options) {
      options = next
      if (options.enabled === false) stop()
      else if (!watching) activate()
      else schedule()
    }
    layers.set(panel, { update, stop })
    update(value)
  },
  updated(panel, { value }) { layers.get(panel)?.update(value) },
  beforeUnmount(panel) { layers.get(panel)?.stop(); layers.delete(panel) },
}
