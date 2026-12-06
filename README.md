# @satrio/glass-design

satrio glass — the shared design language for Satrio Tsubasa's apps: tokens, materials, motion,
components, and the policy tests that enforce them across every consumer.

## What this is

One design system consumed by every app instead of forked per-app. It ships CSS custom-property
tokens (type ramp, spacing, a four-tier blur ladder, purpose-split easings/durations), the
materials and motion built on top of them (`.glass`/`.glass-strong`/`.panel-material`, theme
cross-fade, icon-shape clips), ~30 generic UI components (buttons, fields, sheets, chips, lists,
settings furniture, toast, tooltips, `KeyValue`'s labelled facts), a small set of decoupled providers (motion
config, icon weight, error boundary), and — the part that actually keeps apps from drifting apart
again — a runnable policy test suite (`@satrio/glass-design/testing`) that each consumer wires into
its own vitest run to enforce the same rules the package enforces on itself. The gallery in this
repo (`src/docs`) is both the visual QA surface and this package's docs, deployed at
`design.satrio.io`.

Headings come in two levels: `PageHeader` renders the page title as an `h1` (one per page), and
`SectionHeader` renders an in-page section title as an `h2` (a page can have many). Same slot API
(`eyebrow`/`title`/`subheading`/`action`), different heading level and type step.

## Install

No npm registry — installed as a git dependency, pinned to a tag:

```
npm i github:satriotsubasa/satrio-glass-design#v1.17.0
```

Type sizes are written in rem instead of px. At a 16px root every step is the size it was (body 15px, callout 13px, caption 12px); at a larger browser or phone text size the whole ramp grows with it. Spacing tokens are unchanged.


A pill takes its radius from `--radius-pill` everywhere in the kit; 999px was typed in about twenty rules. Nothing looks different.


The edge of a text field, select and search field reads `--control-border`, falling back to `--separator`. Nothing changes until an app sets the token; an app that wants its fields to have a more visible edge can now do so without touching other hairlines.


Touch, focus and contrast fixes from an accessibility audit.

- Touch screens: Button (sm, md), FilterChip, ChipGroup, NumberStepper, the SearchField clear button and the ReorderList move buttons take a tap over at least 44px. What is drawn does not change.
- Keyboard focus is the accent at full strength on every control. The faded 60% outline and the 22% shadow ring used alone are gone; text fields and selects add a 1.5px accent edge.
- Tone chips (income, expense, warning) draw their text in a darker ink, as the accent chip does: new tokens --income-ink, --expense-ink, --warning-ink.
- Sheets and the modal size themselves by the visible height (dvh). On a phone a sheet that ends in plain content clears the home indicator; a sheet with an action dock marks the dock with data-sheet-dock.
- Menu: Tab closes the popover, it opens upward when there is no room below, it scrolls when taller than the screen, and the sheet form takes the arrow keys.
- SegmentedControl draws its focus ring inside the segment, where the scrolling track cannot clip it. PillRail fades at its end. A long SettingRow description wraps.


**Upgrading to 1.13:** one visible change on touch screens, no API change.

- **`SegmentedControl`**: on a touch screen each segment is at least 44px tall, the size a thumb
  needs. It was 31px. With a mouse or trackpad it is unchanged.
- **Releasing**: `npm run release -- <version> <notes file>` runs the checks, bumps the version,
  the lock file and this README's install line, commits, tags and pushes.


**Upgrading to 1.12:** one visible change, one new token, no API change.

- **`--accent-ink`**: the colour of accent text that sits on its own tint. `Chip` (accent),
  `Button` (tonal), a selected `FilterChip` and a selected `ChipGroup` item now use it. In the
  light theme it is the accent mixed 28% toward black, because the tint darkens the ground under
  the text and the accent itself read at about 3.6 to 1 there. In the dark theme it is the accent,
  unchanged. It follows whatever `--accent` a brand sets; a brand may also set it outright.

**Upgrading to 1.11:** one visible change, no API change.

- **`Button` (primary) and `Fab`**: the gradient under their white label now runs from
  `--accent-fill` to a shade 12% darker. It used to run from a tint 18% toward white, which made
  the light corner the hardest place to read the label (3.0 to 1 on the stock accent). The fill
  is now the lightest thing under the text, so a brand whose `--accent-fill` passes against white
  gets buttons that pass everywhere. Buttons look slightly deeper; nothing else moves.

**Upgrading to 1.10:** one addition, one layout change that only shows where a control did not fit.

- **`Field`** gains `required?: boolean`: an asterisk after the label, for a field the form's
  submit button waits for. It is drawn by CSS with an empty text alternative, so the label's
  text and the control's accessible name are unchanged. Set `aria-required` on the control
  yourself, as with `aria-describedby`.
- **`SegmentedControl`** no longer grows past its container. The track stops at 100% of the
  space it is given and its segments scroll inside it (no scrollbar is drawn). Where the options
  fit, nothing changes; where they did not, the control used to push the page sideways.

**Upgrading to 1.9:** additive only.

- **`SectionHeader`** gains `size?: 'title' | 'headline'`. `title` (default) is the 22px step it
  always was. `headline` is 17px, for a section inside a card or under a `PageHeader`, so a page
  title and a section title stop looking the same. Still an `h2`.
- **`PageHeader`** gains `back?: { label, onClick }`: an `IconButton` before the title, for a
  page reached from another. Without it the header is laid out exactly as before.

**Upgrading to 1.8:** additive only.

- **`Menu`**, with **`MenuItem`** and **`MenuRow`**, is an overflow menu: a short list of actions
  for the thing in front of you. On a phone it is an action sheet. From 640px, when you pass the
  trigger as `anchorRef`, it is a popover under that trigger that dims nothing: Escape or a press
  outside closes it, the arrow keys move through it, and focus returns to the trigger.
  `MenuItem` (`label`, `icon`, `trailing`, `tone="danger"`, `loading`, `disabled`) runs
  `onSelect` and closes the menu, unless `keepOpen`. `MenuRow` holds a label and a control such
  as a `Toggle`, and never closes it. Use it in place of a `Modal` of stacked buttons.

**Upgrading to 1.7:** additive only. Nothing changes until you use it.

- **`Button`** gains `size="tap"` (44px; `md` stays 42px), `round` (pill ends, a circle with
  `iconOnly`) and `variant="link"` (text only, accent-coloured, sized by its text).
- **`ButtonLink`** is an `<a>` with the Button look, for a navigation that should read as a
  button. It has no `disabled` or `loading`.
- **`IconButton`** (`label`, `icon`, `size` 32 | 36 | 44, `variant`, `round`) is a button that is
  only an icon. `label` is required and is its accessible name. Whatever size is drawn, it takes
  a tap over at least 44px.
- **`Pressable`** is a tap target with no look of its own (`as="a"` for a link, `press` of
  `compact`, `large` or `none`): a real button, the inherited font and colour, the house press
  scale and the focus ring. Use it for rows, tiles and cards that do something when pressed.
- **Font roles.** `--font-numeric` (amounts, counts, stat values) and `--font-meta` (chips,
  eyebrows) are what the components read now. Both default to `--font-mono`, so nothing moves.
  They are brandable: set either to `var(--font-sans)` in your brand file to take that role out
  of mono. `.mono` follows `--font-numeric`.

**Upgrading to 1.6:** new tokens, and one colour change you will see.

- **`--danger` and `--expense` are one colour now.** Both alias the new `--negative`
  (`#b4232a` light, `#ff7a8a` dark), a cooler red that sits apart from the brand fill. The old
  values were `#d0342c` / `#c0392b` (light) and `#ff6b6b` / `#ff8f7a` (dark). A brand file that
  sets `--danger` or `--expense` itself is unaffected. To restyle both, set `--negative`.
- **The scrim behind a `Sheet` is 0.40 black**, as it already was behind a `Modal` (was 0.35).

Everything else is additive and changes nothing until you use it:

- Type: `--fs-display` / `--lh-display` / `--tracking-display` (one hero figure per screen, 44px
  down to 32px on a narrow phone), `--fw-regular` / `-medium` / `-semibold` / `-bold`.
- Spacing and shape: `--space-05` (4px), `--space-15` (12px), `--space-6` (48px), `--radius-pill`.
- Sizes: `--tap-min`, `--row-height`, `--nav-height`, `--content-max`, `--control-sm/md/lg`,
  `--tile-sm/md/lg`, `--icon-sm/md/lg`.
- Layers: `--z-sticky`, `--z-rail`, `--z-nav`, `--z-fab`, `--z-overlay`, `--z-sheet`,
  `--z-dialog`, `--z-popover`, `--z-toast`. The components use them; so should your chrome.
- Colour and state: `--data-1` to `--data-6` and `--data-other` (chart series, per theme),
  `--fill-subtle` / `--fill-hover` / `--fill-pressed`, `--accent-tint`, `--ring`, `--scrim`,
  `--elev-menu`, `--elev-fab`.

`--negative` and the `--data-*` palette are brandable (`BRAND_TOKENS`); the rest are structure.

**Upgrading to 1.5:** an accessibility pass on `Sheet` and `Modal`, plus two stylesheet defaults.
Four changes are visible without you doing anything:

- **`Sheet` draws a Close button.** A sheet with a `title` on the default variant gets a 44x44
  Close button in its top corner. It calls `onClose`, so a discard guard still runs. Untitled
  sheets and `variant="full"` get none, because their hosts lay out their own header. Override
  either way with the new `closeButton?: boolean`. If a titled sheet already has its own Close or
  Cancel in the header, pass `closeButton={false}` or drop yours. It is the last tab stop.
- **Closing gives the page back sooner.** The backdrop stops taking taps the moment the exit
  starts, and the exit spring settles earlier, so the first tap after closing a sheet lands.
- **Pinch zoom works while a sheet is open.** The backdrop and the sheet still cannot pan the page
  behind.
- **Focus goes back to the opener.** `Sheet` and `Modal` return focus to the element that had it
  when they opened, and a sheet whose content focuses itself on mount keeps that focus.

`global.css` also gains two zero-specificity defaults: form controls inherit `font-family`, and
`.icon-shape` is rounded (26%) under the default shape. Any class that sets its own family or
radius still wins. If your brand layer carried either rule as a workaround, delete it.

**1.4.1:** additive only — `KeyValue` gains `inset?: boolean` (default `false`, unchanged). With
`inset`, it takes the same padding token `StatCard` uses, so a bare fact and a carded metric placed
in one grid or row share a left edge and a top line instead of being offset by the card's inset.
Padding only: the value stays sans and untabulated.

**Upgrading to 1.4:** mostly a motion pass, with two additions. New: `Tooltip` (+ the required
`TooltipProvider`, see below), `Stagger`, and an opt-in `draggable` mode on `ReorderList`. Three
changes are visible without you doing anything:

- **Hover and colour transitions are now on their own curve** (`--ease-hover` at `--dur-hover`,
  150ms) instead of the enter/exit curve at the press duration. Hovers read very slightly softer;
  press feedback is untouched.
- **The modal now materialises** — its blur ramps up with opacity and scale instead of the glass
  appearing fully-formed. Enter only, and skipped entirely under Reduce Transparency.
- **The skeleton sheen moved to a transform.** It looked the same and now costs nothing to
  animate; it used to repaint every frame, in bulk, during load.

`--ease-drawer` was **removed**. It had no users here or in any consuming app, and drawer travel is
the Sheet's job — which does it with a velocity-carrying spring a fixed curve cannot match. If you
somehow referenced it, use `--ease-move` or a spring.

**Upgrading to 1.3:** additive only — `KeyValue` and `PageHeader` are new, and `ListRow`'s
`titleWrap` and `EmptyState`'s `size` both default to today's behaviour, so a consumer that passes
neither renders exactly as it did on 1.2. One caveat that is not a rendering change: appending a
rule to a CSS module re-hashes every scoped class in that module, so the `class` attribute *string*
on `ListRow`'s title and `EmptyState`'s root differs from 1.2 even though computed styles are
identical. If your suite snapshots class attributes, regenerate those snapshots. Assert against the
imported `styles.*` value instead of a literal hash — hashed module classes were never a stable
public surface, which is why this kit's own tests do it that way.

Peer dependencies you must already have (or add): `react@^19`, `react-dom@^19`,
`framer-motion@^12`, `@phosphor-icons/react@^2.1.0`. `vitest@>=3.0.0` is an optional peer — add it
if you wire the policy tests (below).

Consumers are Vite apps. Several components import `*.module.css`, so your `tsconfig`'s
`compilerOptions.types` needs `"vite/client"` (or a `vite-env.d.ts` with
`/// <reference types="vite/client" />`) — this repo's own `tsconfig.app.json` and
`src/vite-env.d.ts` do exactly that, and all three intended consumer apps already have it.

## Consumer wiring

Import order matters — fonts, then the system's global stylesheet, then your app's own brand
overrides last so they win the cascade:

```ts
// main.tsx / entry point
import '@satrio/glass-design/fonts'
import '@satrio/glass-design/styles/global.css' // pulls in tokens.css
import './brand.css' // your palette — copy from '@satrio/glass-design/styles/brand-template.css'
import '@satrio/glass-design/styles/backdrops.css' // optional: the 4-way backdrop system
```

Import `backdrops.css` **last**, after your own `brand.css` — the same "system, then brand, then
anything optional" order as the rest of this block. Skipping the import changes nothing: the
whole backdrop system is opt-in, so an app that never adds this line, and never stamps
`<html data-backdrop>`, behaves exactly as it did before this stylesheet existed. See
[Backdrops](#backdrops) below for the contract.

Mount the provider stack once, at the app root — this is exactly the stack this repo's own docs
shell (`src/docs/App.tsx`) wraps itself in, composed only from package exports + `react-hot-toast`
(a dependency of this package, but add it to your own app's `package.json` too so your import of
`Toaster` resolves without relying on hoisting):

```tsx
import {
  AppMotionConfig,
  IconProvider,
  IconShapeDefs,
  ErrorBoundary,
  TooltipProvider,
} from '@satrio/glass-design'
import { Toaster } from 'react-hot-toast'

export default function App() {
  return (
    <ErrorBoundary>
      <AppMotionConfig animations={appAnimations}> {/* 'all' | 'reduced' | 'none', from your settings store */}
        <IconProvider weight={iconWeight}> {/* your app's Phosphor icon weight */}
          <TooltipProvider> {/* required by Tooltip — see below */}
            <IconShapeDefs />
            {/* your app */}
            <Toaster position="bottom-center" />
          </TooltipProvider>
        </IconProvider>
      </AppMotionConfig>
    </ErrorBoundary>
  )
}
```

To *fire* a toast, import `toast` from the `@satrio/glass-design/toast` subpath rather than the
root barrel — non-UI code (stores, hooks, effects) then reaches the helper without pulling the
component tree:

```ts
import { toast } from '@satrio/glass-design/toast'
```

The package declares `sideEffects` in its manifest, so the root barrel is tree-shakeable: importing
a handful of members from `@satrio/glass-design` does not drag the rest of the barrel — its CSS or
its third-party dependencies — into your entry chunk. A component reached only through your own
`lazy()` boundary is dropped from the eager bundle even though the import statement still comes
from the barrel. Measured effect of declaring `sideEffects` alone, consumer source unchanged: an
entry chunk went from 76,513 to 60,470 bytes gzip (−21%). No consumer needs a deep import for
bundle-size reasons.

### Pre-paint theme stamping

The theme (light/dark/black) must be stamped onto `<html>` **before first paint**, or the page
flashes the wrong theme on load — a module import runs too late for this, so it has to be an
inline script in `index.html`, duplicating (not importing) whatever mapping your own theme control
uses. Adapt this repo's own stamp (`index.html`, paired with `src/docs/ThemeControl.tsx`'s
`applyDocsTheme`) to your app's storage key and theme-mode mapping, and keep the two in sync
whenever either changes:

```html
<script>
  ;(function () {
    try {
      var mode = localStorage.getItem('YOUR-STORAGE-KEY') || 'system'
      if (mode === 'system')
        mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      var root = document.documentElement
      root.dataset.theme = mode === 'black' ? 'dark' : mode
      if (mode === 'black') root.dataset.themeMode = 'black'
      root.style.colorScheme = mode === 'light' ? 'light' : 'dark'
    } catch (e) {}
  })()
</script>
```

If your CSP disallows inline scripts, hash this exact script's content (see `public/_headers` in
this repo for the pattern) rather than adding `'unsafe-inline'`.

## Field / forms wiring

`Field` renders `hint` and `error` together, hint first, so the format rule stays visible after
validation fires rather than being replaced by it. `error` renders into a `role="alert"` live
region, which is assertive — set it only on submit or blur, never per keystroke, or it interrupts
a screen reader on every character typed.

When `Field` is given `htmlFor`, it publishes `${htmlFor}-hint` / `${htmlFor}-error` ids on the
hint/error text it renders — but it does not wire them anywhere itself (`children` is often a
wrapper around the real control, so `Field` cloning it would describe the wrapper instead). **The
caller owns the control and must add the wiring**, same as it already owns `aria-invalid`:

```tsx
<Field label="Amount" htmlFor="amount" hint="Enter a positive number" error={amountError}>
  <TextInput id="amount" invalid={!!amountError} aria-describedby="amount-hint amount-error" />
</Field>
```

Always list both ids in `aria-describedby`, even when only one of `hint`/`error` is set for this
render — the id for the absent one simply does not exist yet, and screen readers ignore an
idref that resolves to nothing. See `src/docs/Gallery.tsx`'s "Field, TextInput, Textarea, Select"
section for every combination wired this way.

Also move focus to the first invalid control on submit. Safari/VoiceOver do not reliably announce
a `role="alert"` node that is inserted already containing its text — moving focus there makes the
message audible via the `aria-describedby` description regardless, and is good form-UX besides.

## Tooltips

`TooltipProvider` is mounted once (above) and is **not optional** — it is what makes a *second*
tooltip open instantly. The first tip in a group waits out a delay so that brushing past a control
never flashes one; once a tip has been shown, moving along a toolbar opens the neighbours with no
delay at all. Per-tooltip providers would each keep their own timer and re-pay that delay at every
icon, which is exactly the sluggishness the component exists to avoid.

```tsx
<Tooltip content="Copy link">
  <Button variant="ghost" iconOnly aria-label="Copy link"><LinkIcon /></Button>
</Tooltip>
```

Two rules the component cannot enforce for you:

- **A tooltip may only repeat or name what is reachable another way.** It never appears for touch
  users and never for someone who does not hover, so anything that exists *only* in a tooltip is
  hidden from them.
- **An icon-only control still needs its own accessible name.** The tip becomes the control's
  *description*, not its label — as in the snippet above, keep the `aria-label`.

The tip opens on keyboard focus as well as hover, scales out of its trigger rather than its own
centre, and follows both reduced-motion tiers.

## Brand layer

Palette, accents, surface tints, corner radii, and material thickness are re-skinned per app via a
small `brand.css` against a fixed token allowlist — without forking `tokens.css`. Read
[`docs/brand-layer.md`](./docs/brand-layer.md) before writing one: it covers the allowlist, the
import-order mechanism, and the a11y "collapse-tail" rule that `runBrandPolicy` enforces. A
copy-ready starting point ships at `@satrio/glass-design/styles/brand-template.css`.

## Backdrops

`@satrio/glass-design/styles/backdrops.css` is a new, optional subpath export: a four-way
background system driven by `<html data-backdrop>`, shipped together with its own legibility
layer so the two can never be taken apart. It changes nothing for an app that does not import it.

### The contract

`<html data-backdrop="mesh" | "aurora" | "wallpaper">` selects a preset. **Attribute absence is
`minimal`** — the stock accent-tinted `--backdrop` every app already has. No rule in the
stylesheet ever names `'minimal'`, so a build that never leaves it renders byte-identically to
one that never imported `backdrops.css` at all.

### The presets

- **`mesh`** and **`aurora`** are token-derived recipes: every layer is a `color-mix()` over
  `--accent`, `--accent-fill`, `--income`, `--expense` and `--bg`, tuned separately for light,
  dark and black. Because they read your palette tokens rather than literal colours, they
  re-skin with your `brand.css` for free — no preset-specific override needed.
- **`wallpaper`** paints a single image you supply through `--backdrop-image` (declared in
  `tokens.css`, defaulting to `none` — see [`docs/brand-layer.md`](./docs/brand-layer.md)). The
  value must be a bare `<image>` — a `url()`, an `image-set()`, or `none` — because the preset
  substitutes it straight into a `background` **shorthand**; anything carrying its own
  position/size/repeat there makes the whole declaration invalid at computed-value time, and the
  layer falls back to a flat `--bg` wash. URLs must be root-absolute, absolute, or `data:` — a
  relative `url()` inside a custom property is not reliably rebased across browsers, so the
  package never guesses (or ships) an asset path. `wallpaper` is a single, theme-agnostic rule:
  redeclare `--backdrop-image` under your own `:root[data-theme='dark']` scope in `brand.css` to
  swap the image per theme, the same way every other themed token in the system works.

### Wiring a picker

The package ships the **data** for a picker, not a DOM helper — you stamp the attribute
yourself, the same way this repo's own gallery demo does:

```tsx
import { BACKDROP_PRESET_OPTIONS, SegmentedControl, type BackdropPreset } from '@satrio/glass-design'

function BackdropPicker({ value, onChange }: { value: BackdropPreset; onChange: (v: BackdropPreset) => void }) {
  return (
    <SegmentedControl
      options={BACKDROP_PRESET_OPTIONS}
      value={value}
      onChange={(next) => {
        onChange(next)
        if (next === 'minimal') delete document.documentElement.dataset.backdrop
        else document.documentElement.dataset.backdrop = next
      }}
      ariaLabel="Backdrop preset"
    />
  )
}
```

`'minimal'` must **remove** the attribute rather than write the literal value `'minimal'` — that
is the one behavioural contract the data alone doesn't enforce for you.

### The legibility layer ships with it, by design

A busy backdrop without a legibility layer is a regression factory: every heading, caption and
floating icon button that used to sit on a flat gradient now sits on a photo or a saturated
sweep. So the first rule in `backdrops.css` is `@import './legibility.css'`, and the package
exports only the one stylesheet — `./styles/legibility.css` is deliberately absent from `package.json`'s
`exports`, so there is no supported way to take the presets without the protection. A test in
this repo fails the build if the two are ever separated.

The layer has three moving parts:

- An inherited `text-shadow` on `main` / `.backdrop-scope` (a light glow behind dark text, a dark
  shadow behind light text), **bounded** by a reset that zeroes it back to `none` on `.glass`,
  `.glass-strong`, `.panel-material`, `.dash-card`, `input` and `textarea` — so card-borne text
  and ordinary form fields stay stock.
- **`.backdrop-chrome`** — stamp it on a floating tonal/ghost icon-only button that sits straight
  on the page background, and it gets the nav pill's own material (`--nav-bg`, the chrome blur
  tier, the glass hairline) so it cannot dissolve into the image. It stands down for
  `[aria-pressed='true']`: if your toggle flips to an opaque filled variant, set `aria-pressed`
  alongside it, or the chrome paints over the fill.
- **`.backdrop-scope`** — the primary opt-in for an on-backdrop page root, not a fallback: the
  package ships no `<main>` of its own (its gallery page root carries this class for exactly that
  reason), so any app shell that doesn't wrap its whole page in a semantic `<main>` needs it too.

### Accessibility

- **Reduce Transparency** flattens every preset to a plain `--bg` wash *and* stands the whole
  legibility layer down with it — there is no image left to protect against.
- **Increase Contrast** is the opposite trade: the image keeps painting, so the shadows **stay**
  (they only add contrast) while `.backdrop-chrome` and the other translucent fills go opaque.
- **`data-colorful-interface="off"`** still beats every preset, and now stands the legibility
  layer down too.

### What stays in your app

The package ships the CSS contract and the picker's data — nothing that touches the DOM. The
following are deliberately not shipped:

1. The wallpaper image files themselves, and the `--backdrop-image` declarations that point at
   them per theme in your `brand.css`.
2. The settings key, its persistence, and its normalization — an unknown stored value must fall
   back to `minimal`.
3. The picker UI — feed it `BACKDROP_PRESET_OPTIONS`.
4. The pre-paint boot stamp in `index.html` — a module import runs too late for this, the same
   constraint the pre-paint theme stamp above documents, including its CSP-hash caveat if your
   app hashes inline scripts:

   ```html
   <script>
     ;(function () {
       try {
         var backdrop = localStorage.getItem('YOUR-BACKDROP-KEY')
         if (backdrop && backdrop !== 'minimal') document.documentElement.dataset.backdrop = backdrop
       } catch (e) {}
     })()
   </script>
   ```
5. If your app precaches assets with a service worker (e.g. `vite-plugin-pwa`/Workbox), your own
   precache manifest for the wallpaper images — a default Workbox glob typically covers only
   `js`/`css`/`html` and silently skips image extensions, so an uncached wallpaper 404s offline
   unless you add it explicitly (Workbox's `includeAssets`, or your tool's equivalent).
6. Any app-specific at-rest material exception your own sticky chrome needs — a control that was
   "transparent at rest" in the flat-gradient world may need a faint `--surface` backing once a
   busy preset sits behind it. That is a named, per-app idiom the package deliberately does not
   own, in the same shape `.backdrop-chrome` already uses: a base rule, an `@media (prefers-
   reduced-transparency: reduce)` twin, and an `@media (prefers-contrast: more)` twin.

## Policy tests

`@satrio/glass-design/testing` exports four test factories. Each registers its own
`describe`/`it` suite, so call them at the top level of a vitest file in your app (`vitest` is an
optional peer — add it as a devDependency).

Every path option is a plain string, resolved against `process.cwd()` (the directory you run
vitest from) when relative. Pass paths as strings — do **not** wrap them in
`fileURLToPath(new URL(<string literal>, import.meta.url))`: under a `jsdom`/`happy-dom` test
environment Vite and vitest rewrite that literal expression into an `http://` dev-server URL and
`fileURLToPath` throws `The URL must be of scheme file`. For the kit's own `tokens.css`, import the
exported `TOKENS_CSS_PATH` instead of hand-writing a `node_modules/…` path.

```ts
// src/styles/glassPolicy.test.ts
import {
  runBrandPolicy,
  runPressStatePolicy,
  runTokenUsagePolicy,
  runInputZoomPolicy,
  TOKENS_CSS_PATH,
} from '@satrio/glass-design/testing'

// Only BRAND_TOKENS may be overridden, and every collapse-managed token you override must
// re-assert the a11y collapse tail.
runBrandPolicy({
  brandCssPath: 'src/styles/brand.css',
  // tokensCssPath is optional — defaults to the package's own tokens.css
})

// Every :hover sits inside @media (hover: hover), is paired with an :active press state, no
// translateY(1px) press states survive, and only the declared modules define .fab.
runPressStatePolicy({
  cssRoots: ['src/features', 'src/components'],
  fabModules: [], // list your OWN local Fab.module.css paths, if you have any (most apps: none)
})

// Every var(--fs|lh|tracking|space|dur|ease|blur-*) used under srcRoots must be defined in
// tokens.css or your own brand.css.
runTokenUsagePolicy({
  srcRoots: ['src'],
  tokenCssPaths: [TOKENS_CSS_PATH, 'src/styles/brand.css'],
})

// Every font-size in your raw <input>/<textarea> CSS floors at 16px (iOS Safari's focus-zoom
// threshold) via max(16px, var(--fs-*)).
runInputZoomPolicy({
  cssPaths: ['src/features/auth/LoginPage.module.css'],
  rawInputAllowlist: [], // grows only with a documented non-input font-size
})
```

See each factory's JSDoc in `src/testing/*.ts` for the full option list (`composedModifiers`,
`minModules`/`minPressSubjects` floors, etc.).

## Docs app

The gallery in `src/docs` is this package's own docs and visual-QA surface, and the app the policy
tests above run against as their own dogfood target.

```
npm run dev      # vite dev server for the gallery
npm run build    # tsc -b && vite build → dist/ (deployed to design.satrio.io)
npm run preview  # serve the production build locally
npm test         # full vitest suite, including this package's own policy self-enforcement
```

**Every component change updates the gallery (`src/docs/Gallery.tsx`) in the same commit.** The
gallery is the canonical catalogue — there is no separate docs source to fall out of sync.

## Adoption order

1. **finance.satrio.io** — adopted. The design system's origin (its `tokens.css` began as a copy of
   satrio.io's), so re-pointing it at this package was close to a file move; its existing scan
   tests kept the migration honest.
2. **satrio.io** (the portfolio site) — adopted. It keeps its cool palette and iOS-blue dark mode
   via its own `brand.css` rather than unifying on finance's warm palette; see
   [`docs/brand-layer.md`](./docs/brand-layer.md) for how a per-theme override interacts with the
   a11y collapse tail.
3. New sites start straight at `npm install` + a thin shell.

Both consumer adoptions fed fixes back upstream, which is the intended direction: a problem found in
one app becomes a guard every app inherits.
