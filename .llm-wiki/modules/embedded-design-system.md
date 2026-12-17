---
title: Kreepai Shared Design System
updated: 2026-12-17
sources:
  - frontend/src/components/icons/
  - frontend/public/licenses/sf-symbols.txt
  - frontend/public/licenses/ibm-plex-sans-sc.txt
  - frontend/public/licenses/resource-han-rounded.txt
  - frontend/src/styles/design-system/
  - frontend/tailwind.config.js
  - frontend/src/components/layout/AuthLayout.vue
  - frontend/src/components/layout/ConsolePublicHeader.vue
  - frontend/src/components/layout/AppHeader.vue
  - frontend/src/components/common/LocaleSwitcher.vue
  - frontend/src/components/common/
  - frontend/src/styles/design-system/chart-style.ts
  - frontend/src/components/charts/
  - frontend/src/components/user/dashboard/UserDashboardCharts.vue
  - frontend/src/views/admin/DashboardView.vue
  - frontend/src/utils/page-loading.ts
  - frontend/src/utils/shift5.ts
  - frontend/src/styles/design-system/motion.css
  - frontend/src/App.vue
  - frontend/src/router/index.ts
  - frontend/src/api/client.ts
  - frontend/src/components/admin/settings/AdminAccessKeysSettings.vue
  - frontend/src/components/admin/settings/RegistrationEmailBlacklistEditor.vue
  - frontend/src/components/account/GrokModelDiagnosticsPanel.vue
  - frontend/src/components/account/EditAccountModal.vue
  - frontend/src/components/admin/account/AccountTableFilters.vue
  - frontend/src/views/user/MCPView.vue
  - frontend/src/views/auth/MCPOAuthAuthorizeView.vue
---

## 页面加载、占位图与菜单文字

入口 `frontend/src/App.vue`。`App.vue` 在嵌入整页准备时调用宿主回调。路由守卫在开始等待时判断是否从一个认证模式切换到另一个。常驻 `AuthLayout` 只为局部表单绘制点阵，回调页不会同时叠加全局与表单指示。支付、验证和公告复用 `LoadingSpinner`。表格、统计、无结果及错误面板用 `EmptyIllustration`，保留操作与状态文案。

浅色页面点阵为黑色，按钮内继承文字色。下拉菜单和选择列表内的标签、分组、说明与选中项均为 400，嵌套文字同样适用。触发器按按钮类别使用 400 或 500。SVG 的轮廓和填充状态沿用原组件。

# Shared visual layer

`styles/design-system/kreepai.css` and its self-hosted fonts are owned by the AI application and imported by both `main.ts` and the independent MFE entry. Tailwind uses the same Apple primary palette and font roles in both builds. Native `index.html`/owned embedded surfaces carry `kreepai-design-system`; the MFE compiler scopes the shared rules to those surfaces and overlays. `runtime/` owns mounting, routing, API/Host integration and page geometry only. Vue, existing menus, permissions, forms and business handlers remain in place.

The adapter defines the four first-design-system font roles (Fraunces / Source Han Serif SC headings; Inter / IBM Plex Sans SC body) and Courier Prime numeric/code role. Fonts and OFL licenses are self-hosted inside this artifact with hashed URLs, not borrowed from Host source or its deployment directory. Attribution is retained in the asset directory. AWS Typography was read directly: monospace data categories and 14/20 body, 12/16 help, and heading hierarchy are distinguished from local overrides.

## Covered responsibility boundaries

- Shared buttons: 32px desktop / 44px coarse pointer, neutral/default-arc, 8px ordinary black emphasis, explicit18px highlighted confirmation arcs, red transparent delete, static pressed geometry, visible keyboard focus and original disabled/busy state.
- Inputs, neutral select triggers and dropdowns, read-only focus, pagination, switch/checkbox state, shared status badges, dialogs, toasts and inline 16px DotMatrix waiting.
- Neutral 18px first-level cards at 250 gray and white nested cards. Account table wrappers are transparent layout, not an extra module depth; account cards stay gray. Original long-value badges and usage logic are not removed.
- Account action row keeps original callbacks/confirmations while adopting shared geometry and delete semantics.
- AuthLayout keeps one parent across login/register/forgot-password in both builds, switching only the form; persistent API errors use the original error message. It provides the existing authentication slots in the design system's split layout, with a single-column form below 860px and zero whole-panel corners. It does not implement SSO, change login fields/providers, submit test credentials or rewrite OAuth callback configuration.
- External subscription cards retain all provider schemes, original credentials behavior and original balance/quota calculations.
- Admin dashboard summary icons are neutral, numeric values retain their independent font role, and the original refresh handler stays in its original page control.
- User dashboard summary cards, recent usage rows and quick actions use the same neutral icon frame, monospaced numeric role, white nested surface and gray hover surface. Existing route actions, conditional batch-image entry, chart aggregation and usage data remain with their original owners.

Semantic Chinese comments mark the template and CSS boundaries. All generated stylesheet rules remain under the Kreepai native CSS scope; explicit root-plus-boundary specificity overrides upstream component-scoped styles without changing Host styles. The scope is not a JavaScript or security sandbox. The embedded layout is light, matching the current Host; the native dark preference retains the application’s existing slate tokens as an explicit local compatibility treatment, rather than a new global design-system theme.

## Page controls

Released on 2026-12-04 from `46cc7b773` on standalone and Console. [Release receipt](/Users/hinaw/console-kreeper/.llm-wiki/guides/console-20261204-kreepai-controls-release.json)

Account setup, group copying, settings, consent, email templates, audit filters and redemption history use the shared anchored Select. Region headers and disabled entries are skipped during keyboard navigation. Home and End move to the first and last enabled options when the list has focus. In the search field they move the text cursor. The access-key policy editor uses labeled checkboxes for group IDs and platforms, retaining the typed arrays and fieldset disabling.

## Current design-system revision

Public and authenticated topbars use `.kreepai-header-controls` for their action groups. This covers both home layouts, key usage, model plaza and legal documents. Triggers use transparent surfaces, 13px/20px text at weight 400 and 32px height. Narrow screens reduce text insets while coarse pointers keep 44px minimum targets. `LocaleSwitcher` shows the current language code with its original arrow and opens the shared menu. Opening the menu explicitly focuses the trigger for WebKit. Choosing the current language closes it without reloading. Public headers with an action group stay outside the Shift5 body clip so their visible buttons can receive input during page entry. Keep menu items, static balances, avatars and body calls to action separate from trigger styles. See [Console header ownership](console-microfrontend.md#original-navigation-and-header-controls).

Both entry points use the local [button rules](/Users/hinaw/agent-skills/custom/kreeper-first-design-system/references/buttons.md) and [typography rules](/Users/hinaw/agent-skills/custom/kreeper-first-design-system/references/typography.md). The application owns its modal animation, navigation and API contracts.

- `fonts.css` registers the four original IBM Plex Sans SC WOFF2 faces. Tailwind, shared UI and Chart.js use the same body family. The native sidebar caption uses the dedicated six-character brand subset. Both artifacts include the IBM and Resource Han licenses in `public/licenses/`. The existing heading and monospace roles are unchanged.
- Buttons and their labels default to weight 500, including filled actions, active page numbers and view switches. Plain text actions, including topbar triggers, red delete or revoke actions, cancel and inactive page numbers, use body weight 400. In both themes the secondary, ghost, text, pagination and cancel commands keep a transparent surface. Only foreground color changes over 300ms. Removal and revocation use the shared red foreground. Disabled controls and keyboard focus keep their own feedback. Menus, selected dates, brand imagery, status colors and graphical controls keep their own state styles.
- Apply `.compact-actions` to related row or card actions. The gap and each adjoining text inset are 4px, giving 12px between desktop labels. Touch targets take at least 44×44px and can wrap. Ordinary modal action rows use an 8px column gap. Keep standalone button padding independent of compact groups.

- `kreepai.css` owns Apple info/accent0088FF, success34C759, warningFF8D28, dangerFF383C and inactive8E8E93. Shared state/information badges retain raw semantic foregrounds and15% mixing against the application surface. Tailwind primary and the original accent stay available to existing SVG, charts, semantic colours and app-specific content. Control fills and focus use separate tokens; native dark mode uses a light neutral focus indicator.
- Ordinary emphasis is black/white with 8px corners; high-emphasis confirmation arcs remain 18px and use the same black fill. Both keep a 1px ring through 300ms ease feedback and separate keyboard focus. Only `btn-primary btn-emphasis-blue` opts into the blue fill and expanding ring. Each page may use this style once. AI routes do not apply it automatically. Red transparent delete/revoke and modal/refresh behavior are unchanged.
- Native checkbox/radio inputs draw16px circles,6px white dots and200ms internal scaling. Checkbox mixed remains an8×2px bar. Native name/value, multiple selection, deselection, indeterminate, disabled, labels and Space remain intact; reduced motion cancels scale/transition and forced colors restores native appearance. Selected, mixed and enabled controls use black; the existing application theme and widget/ARIA behavior are unchanged. No new HeroUI/React dependencies.
- DataTable draws a continuousF2F2F7 header band,8/12/12 inner spacing and18px wrapper corners; its existing ResizeObserver tracks the real header height. Data surfaces alternate against white/FAFAFA carriers; row hover keeps the same surface, sticky columns keep1px separators and original sorting/selection/virtualization. The pure TablePageLayout wrapper introduces no extra card depth. Native dark mode retains slate surfaces and a separate dark header token.
- Connected copy fields keep one32px row/44px coarse-pointer row,18px outer corners and square seams; black copy surface, hover only changes color and fixed1px border, without primary expansion or inset light. MCP endpoint uses this shared field with the original clipboard handler. Refresh uses the updated transparent/accent surface with original request gating and rotation.

The shared CSS also normalizes focused input/selector borders, active page controls, and legacy solid blue utility surfaces on buttons and button-shaped white-label links. Calendar controls map the neutral colour in the existing per-widget CSS adaptation, not in the vendored CSS prefix or React code. No Host stylesheet, SVG component, asset, or renderer changes; the app's existing topbar/side rail Fill colours and brand data continue to use their original tokens.

The review also checked the current scrollbar centering/mobile-gutter and submenu ownership against the app's existing implementation; those already match the relevant behavior. Showcase-only GoldenAssetCard/Roboto/AntV specimens are not inserted into product flows. Existing AWS-category charts retain their explicit chart contract. Functional artwork follows the user's explicit SF Symbols decision described below; source and distributable notices retain its separate artwork/wrapper terms.

Verification and production boundaries are owned by [authority](../../agent.md#新版设计系统接入2026-11-02已发布).

## SF Symbols integration

The user and admin dashboard entries use the Regular `GaugeWithNeedle` / `GaugeWithNeedleFill` pair. Model Plaza uses `SparklesRectangleStack` / `SparklesRectangleStackFill` in the application header and the outline in the standalone home navigation. The existing route selection controls Fill, with Apple blue for the active symbol. The dashboard cards and Model Plaza body keep their business icons.

`components/icons/sf-symbols.ts` maps 89 functional aliases to 80 Regular default/Fill pairs backed by 160 original exports in `sf-symbols.json`. The pinned source is `bradleyhodges/sfsymbols@2a0100e93e11a22ea0ff5e0530efd10e2cf0d243`. Each export retains its original viewBox, paths, fillOpacity, source URL and SHA-256. The source and distribution notices are in `THIRD_PARTY_NOTICES.md` and `public/licenses/sf-symbols.txt`.

The user's project-specific scope is SF only in sidebar and topbar. `SfIcon.vue` owns the real Regular default/Fill renderer for AppHeader, AppSidebar, LocaleSwitcher and the AnnouncementBell topbar trigger. `Icon.vue` is restored byte-for-byte to the pre-SF component and remains the ordinary business-page renderer, with its original names, stroke geometry and sizes. Business inline SVGs, modal content, summary cards, action controls and feedback retain their pre-SF artwork. The announcement modal uses ordinary Icon/inline SVG; only its header trigger uses SfIcon. Shared button/table/form styling remains on the current design-system revision.

`SidebarIcon.vue` publishes a functional leaf container with VNode mount/update/unmount hooks. The container's descendants render through the AI runtime's own `render`, so a separate Host Vue renderer never receives AI template refs or setup lifecycle state. The leaf reads its nearest native/Host button's `aria-expanded` or `aria-current=page`, subscribes only to those attributes, updates its symbol name on prop changes, and disconnects/unmounts its owned subtree on disposal. This keeps the original React-owned menu DOM, route/permission tree and Motion implementation. A collapsed active parent stays default; its true expansion switches Fill. The exported leaf is an inline-flex 16px box, and its SVG explicitly fills that box with inherited color. It never carries `console-kreepai-surface`: that class is an application/Teleport root, whose scoped body typography would override Host muted/hover/selected colors. Geometry does not depend on scoped-style IDs from another Vue runtime or Tailwind rules outside the MFE scope. Variants still follow aria state, never hover/focus. The same callback is published through the existing Console navigation bridge.

AppHeader's mobile control follows drawer state, and the AnnouncementBell topbar trigger follows its modal. Default/Fill changes only for actual navigation/expansion state; hover/focus only changes color. The original RefreshButton Lucide paths and loading rotation, AutoRefreshButton artwork, InfoNotice circular exclamation, feedback circle/white marks and date trigger CalendarDays are restored. `SfSymbolReact.tsx` is removed because the React date bridge again uses its original Lucide export; date Motion, draft/commit and timezone behavior are unchanged.

Verification and release boundaries belong to [authority](../../agent.md#sf仅限侧栏顶栏2026-11-04). Tests retain real SF resource and cross-runtime menu state coverage, and verify that ordinary Icon/refresh/notices use their original artwork and request semantics. The restored aria-hidden notice decoration is excluded from business-message text assertions. Exact source comparison against the pre-SF revision and an allowlist of navigation-only SF consumers supplement runtime checks.

## Upstream 0.2.19 form and connection details

`AdminAccessKeysSettings` uses shared notices, status badges and two-level surfaces. Permission names and identifiers wrap independently; the native checkbox values, restrictive defaults, group selections, full-access phrase confirmation, locale reset, step-up and once-only secret visibility remain owned by the original handlers. Ordinary field/permission grids switch to two columns only when the settings content container reaches640px. Native `select.input[multiple]` is excluded from the34/44px single-line height rule and retains at least132px, original multiple selection and keyboard behavior. Checkbox labels retain32px desktop/44px coarse-pointer hit areas without enlarging the16px input.

`InfoNotice` accepts optional `tone: info | warning | danger | success`, defaulting to info. Actual errors have `role=alert`; other tones retain `role=status`, with explicit text and the original circular exclamation decoration. Tone surfaces use15% warning/danger/success fills; foreground body text inherits the application theme. Existing informational consumers keep their default presentation. `kreepai-detail-panel` owns the18px nested white surface and width/wrapping constraints in both native and scoped MFE CSS.

`MCPView` reuses EmptyState, DotMatrix waiting, inline errors and scope/access/status badges. Endpoint copy retains the original clipboard handler in the shared connected copy field. The address/copy row keeps aligned32/44px geometry; long names and authorization actions wrap. The consent view keeps full client/redirect/resource text visible and shared warning/error surfaces; native boolean permission selects, conservative user/read-only defaults and server redirect validation are unchanged. Revoke still requires the original dialog and server confirmation.

The two Grok OAuth/API-key model sections use the shared RouteSwitch with their original whitelist/mapping state. The switch exposes tablist/tab/aria-selected, keyboard navigation and reduced-motion behavior; diagnostics stay between the switch and the active editor. `GrokModelDiagnosticsPanel` uses neutral nested surface, current catalog status badges and warning/error notices. Request/target columns switch at460px of actual diagnostics content. Long model IDs and endpoints wrap, and expanded content/focus is not hidden by the outer panel. Historical catalogs, missing mappings and failed/configured-fallback attempts retain their existing distinct messages and sync behavior. Account secondary-filter counts reuse the information badge without changing filter events.

Behavior regression entry points are the dedicated AdminAccessKeys, MCP consent/connection, Grok diagnostics/edit-modal, AccountTableFilters and RouteSwitch test suites. Style assertions now refer to shared surface ownership and tab selection semantics; authorization and API payload assertions remain. Verification/deployment boundaries belong to [Project Authority](../../agent.md#前端细节设计对齐2026-11-02已发布).

## Upstream 0.2.23 registration email blacklist editor

`components/admin/settings/RegistrationEmailBlacklistEditor.vue` is the design-system mapping for the upstream registration email blacklist feature. The settings row keeps the existing registration form separation and all API, draft, confirmation, batch-disable and locale behavior; only its visual responsibility is normalized. The title is a semantic heading, the count is an information status badge, loading uses the shared DotMatrix loader, and load/parse/limit/disable feedback uses `InfoNotice` with its actual danger or warning tone.

The editable and matched-user lists use `kreepai-detail-panel` as the nested white surface with a local scroll boundary. List removal uses the shared transparent red delete icon button with the desktop32px/coarse44px geometry. The “disable users” confirmation uses the black high-emphasis arc. Long email values remain Courier Prime, input fields remain shared `.input`, and the existing BaseDialog/ConfirmDialog motion and focus behavior are untouched. The component adds only existing design-system categories and marks template/style boundaries with Chinese responsibility comments; it does not introduce a new visual type or alter production state.

The source change is committed in 5acb68f5f and included in the native and Console Kreepai releases. `eslint` for the component, `vue-tsc`, native production build, and scoped MFE build plus namespace verification pass. At that revision four focused tests failed on animated dialog removal timing. The full frontend suite passed on 2026-12-16.

## Low-frequency route and operations surface audit

The current frontend audit closes high-confidence design-system drift on the less frequently visited routes without changing route, API, permission, data, provider or payment behavior. `KeyUsageView` now uses shared `.input`, `.btn`, `.card`, status badges and semantic quota colors; decorative input rings, glass result panels, SVG ring gradients, glow/pulse status dots, shimmer skeletons and repeated colored icon frames are removed. `SetupWizardView` uses a white page, shared first-level card, neutral nested summaries, `InfoNotice` error/success feedback and the shared loader. `LegalDocumentView`, `NotFoundView`, `CustomPageView`, `PaymentResultView`, `PaymentQRCodeView` and `RedeemView` use the shared loader/card/notice or neutral numeric surface while retaining their original markdown, iframe, payment/provider, balance and navigation behavior.

`ModelPlaza` filter actions and standalone navigation now use shared button geometry; descriptions, errors, empty states and platform sections use shared surfaces. Platform colors remain only where they carry platform identity or pricing data meaning. `ChannelMonitorView` and `ChannelStatusV2View` remove old rounded-3xl/ring/backdrop shells while retaining RouteSwitch, filters, charts, refresh and dialog behavior. Operations chart cards, alert/settings cards and the initial dashboard placeholder use the same flat `.card`/`kreepai-detail-panel` surface contract. RiskControl and AuditLog page/detail loading use the shared DotMatrix loader. Standard refresh icon rotation, chart/provider/brand colors, payment status semantics and modal flyout shadows remain scoped exceptions rather than being globally replaced.

The audit is committed in 5acb68f5f518f9ea49923de4c2512cdacbc699d3 and is deployed to the native application and the Console Kreepai MFE. The second pass normalizes the low-frequency surfaces without changing provider, payment or refresh semantics. Lint, typecheck, native build, scoped microfrontend build and namespace verification pass. Full Vitest is 413 files and 3304 tests with 3300 passing and 4 known upstream animated-dialog DOM timing assertions. Runtime and Console static publication checks are recorded in the release receipts. Browser visual acceptance, authenticated production acceptance and full restore startup remain outside this evidence.

## Dashboard request recovery

`views/admin/DashboardView.vue` keeps a persistent, accessible error notice and an in-page retry action when its initial snapshot request fails or omits required statistics. It never substitutes invented zero values. A successful retry restores the existing charts and metrics; a later refresh failure retains the last successful data. An `online` event retries only a failed, idle dashboard. Unmount removes that listener and invalidates outstanding response sequences, preventing stale requests from updating the disposed page. Authentication, query parameters, snapshot endpoints and permissions remain owned by the original API/client.

The notice uses the existing neutral card, semantic error icon and ordinary secondary button, with wrapping text and keyboard operation; it adds no new design-system visual type. Dashboard tests cover initial failure, retry, online recovery/listener cleanup, stale chart responses and preserving successful data.

## Charts and data integrity

`styles/design-system/chart-style.ts` supplies explicit per-instance Chart.js styling to the existing usage/distribution/dashboard, operational, channel-monitor and payment chart instances in both builds. The shared AWS ordered palette applies to categorical data; semantic dataset colors retain their meaning. Input arrays are not mutated. No global plugin registration or mutation of `Chart.defaults` is used.

The plugin applies the body font to labels and tooltips, Courier Prime to numeric ticks, 12/16 chart text and neutral grids. It remeasures live charts when the self-hosted numeric font is ready. Reduced-motion preference changes disable animation live; restoring motion reinstates raw `chart.config.options.animation`, never the resolved options Proxy. Listener ownership is tracked per chart and removed on destroy.

Categorical series follow the directly verified AWS order (up to the existing 12-series user trend); Apple semantic status/progress colors are not replaced. Shared donut charts display at most five slices: first four entries in the original metric ordering plus the summed tail labelled “其他 (N)”. Complete table rows, ordering, totals and drilldown handlers are preserved. The visible explanatory note distinguishes chart aggregation from business records; five-or-fewer and empty inputs do not invent data. Model distribution panels use their own available width to stack the donut above the table; minimum readable cell widths and padding prevent numeric overlap, with horizontal scrolling confined to the complete table. Canvas elements have accessible image labels; broader chart accessibility is not inferred from that alone.

Official sources read for this adaptation: [Data visualization colors](https://cloudscape.design/foundation/visual-foundation/data-vis-colors/) and [Typography](https://cloudscape.design/foundation/visual-foundation/typography/), with the ordered color values checked against `@cloudscape-design/design-tokens`. The local first-design-system contract still owns font families, module depth, geometry and 260px trend height. This does not claim every specialized chart is visually audited.

## Native shell details

`frontend/src/styles/design-system/sidebar-motion.css`在原AI作用域内显式居中16px图标与20px文字行框；收起父项的透明Motion箭头退出网格流，保留原淡出/位移，避免生成第二行。原32px行、SF默认/Fill、跨Vue图标叶子和权限/路由保持。 验证与发布状态由[项目权威](../../agent.md)维护，脱敏[发布回执](../guides/sidebar-alignment-release-20261106.json)记录本次双入口范围。

The native shell uses 264/72px sidebar tracks and a 64px glass header. `AppSidebar` now passes its original role/feature-filtered tree into the same `KreeperSidebarMenu` and React Motion source as Console. The local structural menu type avoids adding Naive UI; `motion/react` uses the existing runtime. Shared projection, subtree transitions, group labels, icon tracks and keyboard handling are retained, while standalone owns navigation, theme and mobile state. The brand glass, subdued corner version, body-font header title and continuous mobile-menu SVG match Console; desktop native scrolling and the 300px mobile drawer keep their respective gutters. Business content uses the original AI 16/24/32px responsive padding and fills its available width without a 1360px cap. Named `kreepai-content` containers apply the original 768/1024px thresholds to actual content width; native and embedded AppLayout share the same content class. Console uses the Shell application-owned content mode with zero extra Host padding, maximum width or centering margin. QingZhou content defaults do not define global design-system geometry for other applications. Original role/feature-filtered menu groups remain; filtering uses their labels/paths and preserves children. At <=768px the original mobile drawer takes over, with 300px width and a backdrop above the header. The account/locale/subscription menus share a per-header mutual-exclusion state, with keyboard Escape/focus cleanup. The original backend language reload behavior remains.

Native `styles/design-system/native.css` and `PageScrollbar.vue` reserve the desktop 16px rail with an 8px centered thumb; <=768px removes both rail and slot. Native document scrolling is retained. Embedded mode does not mount this rail or import native document CSS; Host owns scrolling. Scroll drag/cancel/unmount listeners are cleaned up.

Shared selectors cover the actual Select Teleport portal, not only a historical class: 16px panel/12px padding/8px rows, 40px desktop rows; original search/keyboard handlers are unchanged. Original modal locking/focus is kept above the 130px header stack via z1000. Narrow toasts cannot exceed the viewport. Shared inline waiting uses the small DotMatrix rather than request-specific spinner icons.

## Request-gated loading and motion

The application-owned `utils/page-loading.ts` and `utils/shift5.ts` are imported by the ordinary App/router/API path, so standalone and MFE builds use one preparation lifecycle. Router navigation resets the prior transition, starts a new load token and prepares the content scope; failed/error navigation cancels only its current token. `api/client.ts` wraps the real Axios adapter with `trackPageRequest`, releasing each tracked request on success or failure. Later refresh/polling does not start a page entrance by itself.

`App.enterRoute` waits for Vue and selects the actual authentication/content root for `runShift5Enter`. The entrance waits for tracked requests, Vue/paint quietness and the existing font/media readiness boundary, then checks requests again. It ends the DotMatrix wait and yields a paint before starting the inherited Shift5 sequence. Reduced motion still waits for readiness and finishes without the reveal movement. New navigation and App teardown reset transition state; stale tokens cannot finish a newer load. Native and compiled-MFE slow-response timing is verified: no Shift5 animation starts during the wait, and the small DotMatrix is absent when189ms cover/1008ms block reveal starts. Unit checks cover failed requests and superseded load tokens. Provider-specific retries and physical mobile hardware remain separate acceptance items.

`NavigationProgress.vue` now reads `pageLoading` and the shared visible-region positioning helper. `AuthLayout` combines that state with the original navigation state; its DotMatrix/inert region is the right form pane. App keeps the authentication parent across modes and requests `animate=false` there. Native navigation belongs to the native layout; Console navigation belongs to Host. Neither should be treated as a child page's loading/animation target. Browser checks confirm native authentication modes retain the identical aside DOM with no reveal movement; compiled MFE readiness uses the Host content region and excludes its persistent navigation.

The existing design-system timings, DotMatrix size and visual categories remain authoritative. `SettingsView.selectSettingsTab` retains local `activeTab` through horizontal `RouteSwitch` selection, resets the prior transition, starts a settings-scoped page load against `.settings-main`, updates the tab, then runs Shift5 after Vue updates. App's whole-route preparing gate excludes this target, preserving the horizontal section navigation. The loading-position helper checks `.settings-main` before the Host layout fallback, keeping the indicator in the changing section. Responsive/control ownership is documented in the [detail review](ai-design-review.md#settings-responsive-layout-and-controls); section-only animation receipts confirm the persistent section navigation receives no Shift5 animation.

## Verification boundary

### Scoped route overlay and Host scrolling

The microfrontend CSS adapter maps the body-mounted Shift5 overlay to `:scope.qz-shift5-route-transition` after document-root geometry is removed. The overlay is its own scope root; an ordinary descendant selector leaves it static and appends a full page of temporary document flow. `positionContentOverlay` clips its explicit geometry to the visible content/viewport intersection below the Host header, including full-scope embedded entrances. This preserves native body scrolling, the Shell's sticky navigation and the existing animation timings. The regression uses the actual motion stylesheet and checks fixed positioning plus the reduced-motion rule; compiled browser acceptance additionally measures body/Shell heights and navigation bounds during immediate scrolling. Standalone application publication is a separate operation from a Console MFE release.

Use the original Vitest/jsdom configuration, typecheck, standalone build and MFE build. Real compiled-ESM checks must cover populated accounts, long amounts, dropdowns/dialogs, touch/keyboard, anonymous and ordinary-user navigation, route switching and cleanup. Shared layer coverage does not prove every specialized route, chart/brand treatment, payment or OAuth flow has been reviewed. Production deployment and real authentication are independent gates.

## See Also

- [Console adapter](console-microfrontend.md)
- [Frontend](frontend.md)
- [Wiki Index](../_index.md)

认证整页分栏采用0圆角专项，不能继承18px卡片角；品牌、输入与按钮仍保持各自圆角。持久外壳、二级模式导航与右侧局部点阵由[Console模块](console-microfrontend.md#persistent-embedded-authentication-shell)维护，canonical认证/loading/motion规范和完整示范同步。


## Native and Console detail review

The [2026-10-19 detail review](ai-design-review.md) corrects original control placement, nested navigation, branding, account-logo editing and semantic badge colors, then extends shared primitives to original per-page controls. Ordinary8px and explicit arc18px controls are distinct; the earlier blanket18px mapping was incomplete. Review evidence and release identifiers belong to authority.

## Detail contracts

Button and focus behavior follows the [current design-system revision](#current-design-system-revision). StandardRefresh retains its own SVG motion. RouteSwitch owns240ms following surface, local horizontal overflow and keyboard selection; settings/monitor/model panels preserve their original state models. InfoNotice keeps the20px circular symbol and10/12 inset; its default info tone remains status, while warning/success preserve status and actual danger errors use alert. Identity avatars reuse stable six-color mapping. Sticky table boundaries are1px separators without gradients; popup/tooltip shadows are independent. Raw route/auth matrices explicitly use accent rather than inherited body gray. See [the seventeen-point review](ai-design-review.md#seventeen-point-detail-review-2026-10-19).

## Date and overlay adapters

`components/common/date-range/` executes copied first-design-system React runtime/CSS/motion tokens via `SystemDateRangePicker.vue`; original source/license retained under frontend/vendor/date-range-picker. DateRangePicker supplies original8 localized shortcuts and original query payload. Operations adds time fields beside that natural-day picker and preserves ISO event order. App-only placement reveals calendars via actual native scrolling ancestor (Console body or standalone document), leaving persistent Shell outside the content animation. Select separates pending from selected feedback, anchors to realbutton rect and shifts its readable panel inside viewport; TablePageLayout has auto vertical gutter. Native/MFE import the same source. Source-copy AST/contract and actual popup interaction/geometry are distinct validation.

## Complete time-filter composition

`components/common/DateRangeFields.vue` composes the canonical `date-range/SystemDateRangePicker.vue` with optional original wall-clock inputs and independently clearable endpoints. Calendar Apply updates start/end before one change event; Cancel does not emit a query. Local `YYYY-MM-DD` is parsed at local midnight, not through UTC date-only parsing. Existing minutes, open endpoints, preset payloads, external dialog confirmation and business-specific ISO conversion stay with the caller. The copied React/CSS/motion tokens and MIT attribution are unchanged source assets, not a second Vue calendar implementation.

Relative minute/hour/day windows use the existing RouteSwitch indicator and original model values. Existing dashboard/user/usage wrappers continue to preserve their own quick ranges. Shared calendar owners include AuditLogView, OpsSystemLogTable, RiskControlView, AdminAffiliateRecordsTable, KeyUsageView and prompt-audit EventWorkspace/FilterDeleteDialog. OpsDashboardHeader keeps the original custom-range confirmation and clock composition; OpsAlertEventsCard (current/history) and OpsOpenAITokenStatsCard use the same range-switch category. The [review inventory](ai-design-review.md#time-filter-inventory-and-monitor-controls) records the boundaries. Expiration, scheduled publication and editable profile dates remain record fields rather than query filters.

MonitorHero uses RouteSwitch for 7/15/30 days and standard RefreshButton for its existing refresh event. AutoRefreshButton reserves the full selected countdown label using an aria-hidden grid cell and tabular numbers; the visible countdown is overlaid in the same cell, preventing tick-dependent resizing without duplicate accessible text. Native and embedded builds share these owners; the Host adds no time-query semantics.

## Logo URL field typography

SettingsView's Logo CDN URL input and custom Logo URL textarea both explicitly use the existing `font-mono` role (self-hosted Courier Prime) for machine-readable address values. Their label spans retain the normal body role, and existing size/line height, editability, binding and line-splitting behavior stay unchanged. Native and embedded builds consume the same template and shared font rule; no blanket textarea or global-input override is introduced.

## Default public homepage

HomeView's default marketing branch uses page `--bg`, neutral first-level card surfaces and actual-content container queries. The original24px inset/1152px maximum remain application choices; the Host does not impose QingZhou content sizing. Hero columns switch at720px of actual content, and feature cards use240px minimums with narrow single-column wrapping. Card hover/leave use the shared250ms neutral shadow with unchanged geometry/background. Three42px/12px icon frames contain neutral currentColor SVGs; <=640px frames become38px while retaining12px corners.

The terminal demonstration is the existing dark code category: solid#1e1e1e/#eee,18px radius and12.5px Courier Prime, no perspective, translation, base shadow, traffic-light decorations or neon syntax colors. Existing command/response text and line/cursor animations remain; reduced motion exposes every line immediately. HTTP200 alone retains the design-system success encoding. Page and card backgrounds use no gradients.

Provider cards use the four official local assets in `frontend/src/assets/provider-logos/`, with URLs and SHA256 provenance in SOURCES.md. Imported PNGs may inline as Vite data URLs; SVGs are immutable bundled files. All render32px with intrinsic proportions, no letter placeholders or runtime external requests. Official artwork colors/embedded gradients remain inside the brand images, separate from neutral page/card CSS. Provider capability uses information badges, rather than a healthy-state claim or blue outline/ring.

Only the default branch is restyled. Custom HTML/URL and compact-home precedence, existing settings/auth initialization, model-plaza gating, document/GitHub links and login/user/admin CTA destinations remain original. Native standalone controls remain standalone; embedded mode retains Host navigation. The global Console home entry belongs to [Host route contract](/Users/hinaw/console-kreeper/.llm-wiki/architecture/route-and-shell-contract.md#global-console-homepage-entry).

## Operations time-filter responsive layout

OpsSystemLogTable separates its original relative RouteSwitch and DateRangeFields into a time-filter grid using360px minimum tracks bounded by100% of the actual card. Other query fields use180px minimum tracks; no viewport-based five-column assumption includes the retained sidebars. The relative values, clocks, open endpoints and explicit Search handler remain original. The time-field cell establishes its own inline-size container; the date trigger is bounded by100cqi of that cell rather than the previous short placeholder's animated root width. React can still observe the intrinsic button and animate the original single surface/root width. At narrow widths the RouteSwitch alone can scroll horizontally; no options are removed.

DateRangeFields supplies the existing localized select-date-range label as its placeholder. Shared calendar CSS keeps32px desktop/44px coarse minimum heights, but uses auto height for the trigger and root with6px vertical padding. Full long date words may wrap without protruding from a fixed-height button; original React/CSS prefix, observers, spring parameters, panel geometry, keyboard and Apply/Cancel semantics remain. The same reviewed calendar adaptation is synchronized to the canonical reusable CSS/specification; QingZhou's historical source snapshot/native deployment is not changed by this AI rollout.

OpsDashboardHeader groups selectors, its unified OpsTimeRangePicker and original actions in a content-container grid. Below720px they stack; from720px selectors/actions share one row while the picker has a full row; from1120px the groups may share a row. The picker owns the original five relative queries and custom local-minute composition inside one standard calendar surface; there is no separate relative RouteSwitch or custom-time dialog.

## Operations controls and surface depth

The header/overview is one first-level `card` using `--card`; its health, metric and system submodules explicitly use `--bg` with18px corners. Transparent layout wrappers do not add a depth. Legacy white/ring/shadow on the parent and gray backgrounds on these submodules no longer reverse the design-system hierarchy. Detail actions keep their original callbacks and shared ordinary-button styles without former link underline/blue/bold utilities.

The shared native-checkbox rule explicitly draws16px/4px controls rather than relying on browser `appearance:auto`, which can ignore corners. Native checked/indeterminate/disabled state, labels and Vue models remain authoritative; accent/white marks, neutral unchecked border, no mouse focus halo and2px keyboard outline follow the existing checkbox contract. Forced-color mode restores native appearance. System-log runtime fields use180px minimum tracks, its boolean labels/actions wrap at actual module width, and coarse-pointer labels retain44px targets. Changes remain in the AI template/shared stylesheet and are consumed by both deployment forms; the Host adds no visual override.

## Unified operations time picker and original menus

OpsTimeRangePicker supplies the original5m/30m/1h/6h/24h options to the standard calendar's preset rail, with local start/end clocks rendered inside that same panel. Original Apply commits one change; Cancel/Escape/outside dismissal discard the draft. Relative presets still emit the original rolling time_range, while calendar or clock edits emit custom ISO endpoints before the parent timeRange change. Exact range comparison distinguishes minute presets on the same day. Committed custom clocks reopen unchanged; inverted/empty drafts cannot apply. The root/trigger keep their original Motion implementation, month ref bridge and intrinsic measurement. Narrow footer layout gives the full date/time summary a separate row from actions.

The canonical reusable calendar owns optional formatRangeLabel/isSameRange/renderRangeControls/onPresetSelect/canApplyRange hooks, each disabled by omission. They contain no application queries or timezone conversion. Original reference/CSS prefix/spring tokens stay intact; the reviewed default-path AST contract strips only these hooks plus the existing month ref bridge. Existing natural-day consumers are unchanged. The separate realtime QPS/TPS window remains independent from the historical query.

AccountActionMenu removes its redundant Logo command; EditAccountModal retains the original Logo configuration. LocaleSwitcher options use a2px grid gap, and AppHeader's account chevron follows only dropdownOpen with its200ms rotation/low-motion end state. MonitorCard always uses ProviderBrandIcon: explicit monitor Logo URL first, name-based provider recognition next, then the platform/model fallback. This consumes public monitor/settings metadata and never fetches protected account credentials. PixelAPI's official site favicon is bundled as a shared fallback, with source/hash in provider-logos/SOURCES.md; explicit monitor/account logos retain priority.


## Popup positioning and onboarding scope

AI's anchored overlays share the first-design-system placement function and `v-floating-panel`. They prefer below-center, flip upward when there is more usable space, align to the actual trigger near horizontal edges, and cap the panel inside the visual viewport. Scroll/resize/content changes remeasure. Current browsers use manual popover only for the top layer; business open/close, original actions, i18n, and app-owned scope stay with each control. Body portals under Console still target its AI overlay root; native top-layer selects inside a modal can remain in that modal's focus scope. The shared directive owns the opening fade, so migrated menus do not also run the former Vue dropdown transition on the same node. The readable 200px select minimum is capped by the viewport; remote searches, IME, typed values, disabled rows and key handling are retained.

The direct migration covers shared Select/ProxySelector, channel multi-filters, language/account/version/subscription/help and model info, account tools and row actions, admin search/filter and group menus, and the batch-image selectors. Existing chart-specific hover labels, legacy native form controls outside those fields, calendar/confirmation lifecycle, and business buttons with specialized semantics remain separate. Secondary commands, cancel and AppHeader triggers follow the [shared button rules](#current-design-system-revision). Both builds share the same UI source. See the [project record](../../agent.md) for deployment status.

Driver appends its popover before creating its first SVG overlay. onPopoverRender moves the popover into the MFE overlay root; onHighlighted also moves that later-created overlay. Before each later highlight, the old popover is synchronously returned to body because Driver replaces it using body.removeChild; the replacement immediately re-enters scope in its render callback. Native mode keeps its original parent. Three sidebar step targets map to Host data-console-route attributes; page field targets and original actions are unchanged. Cross-project teardown destroys the driver before disposing Pinia/removing overlays, releasing body classes and keyboard/click listeners. Same-app navigation keeps the interactive flow. This fixes replay from AppHeader without introducing a second guide implementation.

MonitorHero uses the shared success/warning StatusBadge and original overall labels. MonitorCard uses a neutral250ms card shadow; background, dimensions and position do not change on hover/focus. The header balance adopts the original user-table body numeral styling (the original text-sm/font-medium role and normal letter spacing), removing its forced monospace/negative tracking. These native owners are consumed by standalone and Console; the Host adds no body stylesheet.

## Shared feedback and permanently disabled onboarding

The prior Driver replay/scope implementation above is historical and is superseded. AppLayout removes all tour startup and AppHeader removes replay; useOnboardingTour is an inert compatibility API independent of localStorage. No user preference or reset can start a tour. Existing store/data-tour cleanup remains compatible but cannot create a driver.

Toast maps existing appStore.toasts into shared FeedbackMessages (nonmodal, existing timers/close). BaseDialog uses the supplied Headless/Motion FeedbackSurface with original business slots, widths and closing flags. Vue retains content ownership and React owns the animated surface; stable per-module title IDs, topmost Escape, focus restore and animation exit release are verified. SettingsView changes preloaded tabs directly; PluginsView uses InfoNotice, and the checkbox neutral border follows border-strong. Canonical docs/assets/showcase are synchronized; native and Console consume this same frontend. Full implementation and deployment evidence are recorded in [authority](../../agent.md#反馈源码统一与永久关闭引导2026-10-20当前已部署).

## Login validation and message painting

LoginView uses novalidate to suppress the browser's unstyleable native validation bubble. Its existing validateForm still gates email, password, captcha and agreement before auth calls; validationToastMessage continues to create the original feedback. Accessible inline errors expose the same messages through aria-invalid/describedby. LoginAgreementPrompt removes stale utility overrides and uses the existing native checkbox contract; acceptance/rejection and storage revision logic remain original.

FeedbackMessages uses a20px filled Apple semantic circle and white mark. Message stacks retain16px paint padding around the animated panels inside their scrolling boundary; panel edges remain16px from the viewport. This prevents rectangular clipping of motion/shadows, while preserving nonmodal behavior, original dismiss timers and optional actions. Shared canonical/QZ copies match, except AI retains its existing LoadingSpinner import. The Host's private brand font preload is independent of this app's body fonts. Runtime and rollback evidence belong to [authority](../../agent.md#登录校验与反馈绘制修正2026-10-20当前已部署).

## Design-sync production release 2026-10-22

The 2026-10-22 release restored confirmation motion only. The current AI contract below supersedes its ordinary-modal motion; its recorded button treatment is a historical release baseline superseded by Current design-system revision; the Naive provider belongs to the canonical reusable system, while AI keeps its existing Headless lifecycle. Main-action hover uses the 32px/32% white inner-light layer with 400ms entry/exit; ordinary/default-arc hover retains the gray inset treatment and text-2. The feedback stack/material, default white-background design-system logo and desktop SVG empty/result states are sourced from the shared design-system assets. Native product logos and route/business behavior remain app-owned.

The pushed frontend commit `2091a0f0eb6ae8ff0d87b5c0c5125de4fa70c42a` was embedded into the application image without changing the `0.2.16` product version or backend source. Runtime image/container identity, nine local routes, public health/home/login, unchanged PostgreSQL/Redis and volumes, database/appdata backups and rollback tag are recorded in [project authority](../../agent.md#设计系统反馈修复部署2026-10-22已部署). Public HTTP checks are not production authenticated visual acceptance.


## Account-page review and native modal motion

All modal `FeedbackSurface` instances use opacity and scale(.95→1), entering250ms easeOut and leaving200ms easeIn; the backdrop only fades. `BaseDialog` defaults to `fade-scale`, and modal surfaces enforce this even for historical callers requesting `source`. Perspective, rotation, blur and spring remain exclusive to the nonmodal upper-right `FeedbackMessages` stack. Modal panels use the existing18px card surface, border and flyout shadow. Headless still owns focus, topmost Escape, scroll locking and exit cleanup; Vue keeps forms, original widths, async actions and events. This is the user's AI-specific motion restoration, not a new global animation category.

AccountActionMenu joins the existing16px dropdown surface with12px padding,8px/40px neutral items and8px anchor gap. Real menu measurement, viewport clamping, conditional credential operations and callbacks remain original. Account scheduling uses the existing accessible `Toggle`,40×23px track/17px thumb, with the original disabled state and server callback.

DataTable's desktop/card defaults, AvailableChannelsTable's two responsive branches and the empty user-subscriptions page all use `EmptyState`. It centers the supplied160×100px transparent SVG and12.5/20 body text, while retaining translated titles/descriptions and caller actions. Loading and failures remain distinct states. These shared owners are included in both native and MFE builds; compiled MFE validation is separate from deployment.

## 透明磨砂顶栏

`frontend/src/styles/design-system/kreepai.css`仅在原生`.kreepai-app-header:not(.kreepai-original-header)`局部覆盖透明表面，明暗主题均沿用22px模糊；无滤镜时回退当前主题页面面。侧栏品牌渐变、公开首页与认证整页布局保持；嵌入操作组仍为contents，由Host承担顶栏。

共用材质合同由`kreeper-first-design-system/references/topbar.md`维护；源码/浏览器与发布状态分别由[项目权威](../../agent.md)记录。

发布身份、回滚和生产验收边界由[项目权威](../../agent.md)与[共享回执](/Users/hinaw/console-kreeper/.llm-wiki/guides/frosted-release-20261113.json)维护，不能把CSS夹具视作已登录业务验收。
