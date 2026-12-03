import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// Accent text sits on a tint of the accent in four places. The tint darkens the ground under
// the text, so the text is drawn in `--accent-ink`, a darker accent, and that has to be readable
// on the tint over every light card surface.

const css = (file: string) => readFileSync(join(__dirname, file), 'utf8')
const tokens = readFileSync(join(__dirname, '../../styles/tokens.css'), 'utf8')

type Rgb = [number, number, number]
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb
const mix = (a: Rgb, b: Rgb, share: number): Rgb => a.map((value, i) => value * share + b[i] * (1 - share)) as Rgb
const luminance = (colour: Rgb) => {
  const [r, g, b] = colour.map((value) => {
    const c = value / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: Rgb, b: Rgb) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

describe('accent text on its own tint', () => {
  it.each([
    ['an accent chip', 'Chip.module.css', '.accent {'],
    ['a tonal button', 'Button.module.css', '.tonal {'],
    ['a selected filter chip', 'FilterChip.module.css', '.chipActive {'],
    ['a selected chip in a group', 'ChipGroup.module.css', '.active {'],
  ])('%s is drawn in the ink, not the accent itself', (_name, file, selector) => {
    const source = css(file)
    const start = source.indexOf(selector)
    expect(source.slice(start, source.indexOf('}', start))).toMatch(/color:\s*var\(--accent-ink, var\(--accent\)\)/)
  })

  it('reads at 4.5 to 1 on the tint, over the lightest and the most tinted light card', () => {
    const accent = rgb(/--accent:\s*(#[0-9a-f]{6})/i.exec(tokens)![1])
    const share = Number(/--accent-ink:\s*color-mix\(in srgb, var\(--accent\) (\d+)%, black\)/.exec(tokens)![1]) / 100
    const ink = mix(accent, [0, 0, 0], share)
    for (const surface of ['#fffaf6', '#f6ece5']) {
      // 18% is the strongest tint the four rules use.
      expect(contrast(ink, mix(accent, rgb(surface), 0.18)), surface).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('is the accent itself in the dark theme, where the accent is already light', () => {
    expect(tokens).toMatch(/--accent: #ffb4a5;\s*--accent-ink: var\(--accent\);/)
  })
})
