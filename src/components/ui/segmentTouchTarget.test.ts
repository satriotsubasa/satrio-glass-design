import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('SegmentedControl on a touch screen', () => {
  it('gives each segment the 44px a thumb needs, and only there', () => {
    const css = readFileSync(join(__dirname, 'SegmentedControl.module.css'), 'utf8')
    expect(css).toMatch(/@media \(pointer: coarse\) \{ \.seg \{ min-height: 44px; \} \}/)
    expect(css.split('@media (pointer: coarse)')[0]).not.toMatch(/\.seg \{[^}]*min-height/)
  })
})
