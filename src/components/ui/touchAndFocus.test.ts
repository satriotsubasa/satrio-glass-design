import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = (file: string) => readFileSync(join(__dirname, file), 'utf8')
const styles = (file: string) => readFileSync(join(__dirname, '../../styles', file), 'utf8')
const coarse = (file: string) => css(file).split('@media (pointer: coarse)')[1] ?? ''

describe('controls drawn under 44px, on a touch screen', () => {
  it.each([
    ['Button.module.css', '.sm::after, .md::after'],
    ['FilterChip.module.css', '.chip::after'],
    ['ChipGroup.module.css', '.chip::after'],
    ['NumberStepper.module.css', '.button::after'],
    ['SearchField.module.css', '.clear::after'],
    ['ReorderList.module.css', '.moveBtn::after'],
  ])('%s grows the area that takes the tap, without changing what is drawn', (file, selector) => {
    expect(coarse(file)).toContain(`${selector} { content: ''; position: absolute;`)
    expect(coarse(file)).not.toMatch(/(min-)?height: \d/)
  })
})

describe('the keyboard focus ring', () => {
  it('is the accent at full strength everywhere, never a faded one', () => {
    for (const file of ['FilterChip', 'ChipGroup', 'NumberStepper', 'SearchField', 'Toggle', 'Pressable', 'Menu', 'control', 'Select']) {
      const source = css(`${file}.module.css`)
      expect(source, file).not.toMatch(/outline: 2px solid color-mix/)
      expect(source, file).not.toMatch(/focus-visible \{\s*outline: none/)
      expect(source, file).toMatch(/focus-visible \{\s*outline: (2|1\.5)px solid var\(--accent\)/)
    }
    expect(styles('global.css')).toMatch(/:focus-visible \{\s*outline: 2px solid var\(--accent\);/)
  })
})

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

describe('a tone chip', () => {
  const tokens = styles('tokens.css')
  it.each([
    ['income', /--income:\s*(#[0-9a-f]{6})/i],
    ['expense', /--negative:\s*(#[0-9a-f]{6})/i],
    ['warning', /--warning:\s*(#[0-9a-f]{6})/i],
  ])('%s text reads at 4.5 to 1 on its own tint, over the most tinted light card', (tone, hex) => {
    expect(css('Chip.module.css')).toContain(`color: var(--${tone}-ink, var(--${tone}));`)
    const colour = rgb(hex.exec(tokens)![1])
    const share = Number(new RegExp(`--${tone}-ink: color-mix\\(in srgb, var\\(--${tone}\\) (\\d+)%, black\\)`).exec(tokens)![1]) / 100
    for (const surface of ['#fffaf6', '#f6ece5']) {
      expect(contrast(mix(colour, [0, 0, 0], share), mix(colour, rgb(surface), 0.16)), surface).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('the edge of a field', () => {
  it.each(['control', 'Select', 'SearchField'])('%s can be re-pointed by an app, and is the separator when it is not', (file) => {
    expect(css(`${file}.module.css`)).toContain('border: 0.5px solid var(--control-border, var(--separator))')
  })
})

describe('a pill', () => {
  it('takes its radius from the token, never a typed 999px', () => {
    const { readdirSync } = require('node:fs') as typeof import('node:fs')
    const typed = readdirSync(__dirname)
      .filter((file) => file.endsWith('.css') && file !== 'ProgressBar.module.css') // its end-cap geometry is written against 999px
      .filter((file) => /border(-[a-z]+)*-radius:\s*999px/.test(css(file)))
    expect(typed).toEqual([])
  })
})
