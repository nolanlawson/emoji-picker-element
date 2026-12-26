import { describe, expect, it } from 'vitest'
import tr from '../../../src/picker/i18n/tr.js'

describe('Turkish i18n', () => {
  it('uses colour shade words for skin tones', () => {
    expect(tr.skinTones).to.deep.equal([
      'Varsayılan', 'Açık', 'Orta açık', 'Orta', 'Orta koyu', 'Koyu'
    ])
  })

  it('labels custom emoji as custom, not tradition', () => {
    expect(tr.categories.custom).to.equal('Özel')
  })

  it('tells keyboard users to press Enter', () => {
    expect(tr.searchDescription).to.contain('Enter tuşuna basın')
    expect(tr.skinToneDescription).to.contain('Enter tuşuna basın')
  })
})
