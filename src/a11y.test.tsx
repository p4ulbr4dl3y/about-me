import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import axe from 'axe-core'
import App from './App'

describe('accessibility', () => {
  it('has no automatically detectable axe violations on initial render', async () => {
    document.documentElement.lang = 'ru'
    document.title = 'Егор Суровцев — ML-инженер'
    render(<App />)

    const results = await axe.run(document, {
      rules: {
        // jsdom does not compute real colors, so contrast cannot be measured here
        'color-contrast': { enabled: false },
      },
    })

    const violations = results.violations.map(
      (violation) => `${violation.id}: ${violation.help}`,
    )
    expect(violations).toEqual([])
  }, 20000)
})
