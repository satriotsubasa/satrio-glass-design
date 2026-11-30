import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// White text is set on the accent fill in two places: the primary button and the floating
// button. A brand chooses the fill so that white reads on it. That only holds if nothing under
// the text is LIGHTER than the fill, so neither may mix the fill toward white.

const css = (file: string) => readFileSync(join(__dirname, file), 'utf8')
const rule = (source: string, selector: string) => {
  const start = source.indexOf(`${selector} {`)
  return source.slice(start, source.indexOf('}', start))
}

describe.each([
  ['the primary button', 'Button.module.css', '.primary'],
  ['the floating button', 'Fab.module.css', '.fab'],
])('white text on the accent fill: %s', (_name, file, selector) => {
  const background = rule(css(file), selector)

  it('sets white text on the fill', () => {
    expect(background).toMatch(/color:\s*#fff/)
    expect(background).toContain('var(--accent-fill)')
  })

  it('never lightens the fill under the text', () => {
    expect(background).not.toMatch(/var\(--accent-fill\)\s*\d+%,\s*white/)
  })

  it('runs from the fill itself to a darker shade of it', () => {
    expect(background).toMatch(/linear-gradient\(160deg,\s*var\(--accent-fill\),\s*color-mix\(in srgb,\s*var\(--accent-fill\)\s*\d+%,\s*black\)\)/)
  })
})
