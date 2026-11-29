import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { translations, translate } from '../app/composables/useI18n.ts'

describe('Internationalization & Translation Security (app/composables/useI18n.ts)', () => {
  it('maintains 100% key parity between English (en) and Turkish (tr) dictionaries', () => {
    const enKeys = Object.keys(translations.en).sort()
    const trKeys = Object.keys(translations.tr).sort()
    assert.deepEqual(trKeys, enKeys, 'Turkish and English translation keys must match exactly')
    assert.ok(enKeys.length >= 65, 'Expected comprehensive dictionary coverage')
  })

  it('ensures every translation entry in both locales is a non-empty string', () => {
    for (const [key, value] of Object.entries(translations.en)) {
      assert.equal(typeof value, 'string', `en.${key} must be a string`)
      assert.ok(value.trim().length > 0, `en.${key} must not be empty`)
    }
    for (const [key, value] of Object.entries(translations.tr)) {
      assert.equal(typeof value, 'string', `tr.${key} must be a string`)
      assert.ok(value.trim().length > 0, `tr.${key} must not be empty`)
    }
  })

  it('translates known keys accurately and falls back safely on unknown keys', () => {
    assert.equal(translate('tr', 'brandName'), 'KRISTA')
    assert.equal(translate('en', 'brandName'), 'KRISTA')
    assert.equal(translate('tr', 'explorer'), 'Blok Gezgini')
    assert.equal(translate('en', 'explorer'), 'Block Explorer')
    assert.equal(translate('tr', 'nonExistentKey_123'), 'nonExistentKey_123')
    assert.equal(translate('tr', ''), '')
  })

  it('blocks Object.prototype property lookup (__proto__, constructor, toString)', () => {
    assert.equal(translate('tr', '__proto__'), '__proto__')
    assert.equal(translate('en', 'constructor'), 'constructor')
    assert.equal(translate('tr', 'toString'), 'toString')
    assert.equal(translate('__proto__', 'brandName'), 'KRISTA')
  })

  it('aligns bilingual protocol copy with Balanced Model D, Hardening V4, KTDIP3, BIP324 & MESCAL v2', () => {
    assert.ok(translations.en.adamBadge.includes('8+2+3+2 Dual-Track (15 Seats)'))
    assert.ok(translations.tr.adamBadge.includes('8+2+3+2 Çift Kulvar (15 Koltuk)'))

    assert.ok(translations.en.adamDesc.includes('ADAM_FAIR_COORD_V5'))
    assert.ok(translations.en.adamDesc.includes('>=55%'))
    assert.ok(translations.en.adamDesc.includes('15-seat'))
    assert.ok(translations.en.adamDesc.includes('8 Masternodes'))
    assert.ok(translations.en.adamDesc.includes('ADAM_VRF_KEY_MATURITY=100'))
    assert.ok(translations.en.adamDesc.includes('POWLKv4'))
    assert.ok(translations.en.adamDesc.includes('SYBILV4'))
    assert.ok(translations.en.adamDesc.includes('Proportional'))
    assert.ok(translations.en.adamDesc.includes('4,080'))

    assert.ok(translations.tr.adamDesc.includes('ADAM_FAIR_COORD_V5'))
    assert.ok(translations.tr.adamDesc.includes('>=%55'))
    assert.ok(translations.tr.adamDesc.includes('15 koltuklu'))
    assert.ok(translations.tr.adamDesc.includes('8 Masternode'))
    assert.ok(translations.tr.adamDesc.includes('ADAM_VRF_KEY_MATURITY=100'))
    assert.ok(translations.tr.adamDesc.includes('POWLKv4'))
    assert.ok(translations.tr.adamDesc.includes('SYBILV4'))
    assert.ok(translations.tr.adamDesc.includes('Orantılı'))
    assert.ok(translations.tr.adamDesc.includes('4.080'))

    assert.ok(translations.en.poblsDesc.includes('KTDIP3'))
    assert.ok(translations.en.poblsDesc.includes('wallet.dat'))
    assert.ok(translations.en.poblsDesc.includes('BIP324'))
    assert.ok(translations.en.poblsDesc.includes('4-of-5'))
    assert.ok(translations.en.poblsDesc.includes('11-of-15'))
    assert.ok(translations.en.poblsDesc.includes('UPGRADE_HARDENING_V4'))
    assert.ok(translations.en.poblsDesc.includes('25s'))
    assert.ok(translations.en.poblsDesc.includes('V4 M-4 PoSe'))

    assert.ok(translations.tr.poblsDesc.includes('KTDIP3'))
    assert.ok(translations.tr.poblsDesc.includes('wallet.dat'))
    assert.ok(translations.tr.poblsDesc.includes('BIP324'))
    assert.ok(translations.tr.poblsDesc.includes('4-of-5'))
    assert.ok(translations.tr.poblsDesc.includes('11-of-15'))
    assert.ok(translations.tr.poblsDesc.includes('UPGRADE_HARDENING_V4'))
    assert.ok(translations.tr.poblsDesc.includes('25 sn'))
    assert.ok(translations.tr.poblsDesc.includes('V4 M-4 PoSe'))

    assert.ok(translations.en.masternodeReward.includes('10%'))
    assert.ok(translations.en.validatorReward.includes('20%'))
    assert.ok(translations.en.validatorReward.includes('17%'))
    assert.ok(translations.en.participantsReward.includes('60% / 15'))
    assert.ok(translations.en.participantsReward.includes('15 Equal Seats'))

    assert.ok(translations.tr.masternodeReward.includes('%10'))
    assert.ok(translations.tr.validatorReward.includes('%20'))
    assert.ok(translations.tr.validatorReward.includes('%17'))
    assert.ok(translations.tr.participantsReward.includes('%60 / 15'))
    assert.ok(translations.tr.participantsReward.includes('15 Eşit Koltuk'))

    assert.ok(translations.en.mescalDesc.includes('MESCAL v2'))
    assert.ok(translations.en.mescalDesc.includes('kt1p'))
    assert.ok(translations.en.mescalDesc.includes('BIP174 PSBT'))
    assert.ok(translations.en.mescalDesc.includes('250 KRISTA'))
    assert.ok(translations.en.mescalDesc.includes('10 KRISTA'))
    assert.ok(translations.en.mescalDesc.includes('0 KRISTA'))
    assert.ok(translations.tr.mescalDesc.includes('MESCAL v2'))
    assert.ok(translations.tr.mescalDesc.includes('kt1p'))
    assert.ok(translations.tr.mescalDesc.includes('BIP174 PSBT'))
    assert.ok(translations.tr.mescalDesc.includes('250 KRISTA'))
    assert.ok(translations.tr.mescalDesc.includes('10 KRISTA'))
    assert.ok(translations.tr.mescalDesc.includes('0 KRISTA'))

    assert.ok(translations.en.phase1Desc.includes('wallet.dat'))
    assert.ok(translations.en.phase1Desc.includes('BIP324'))
    assert.ok(translations.en.phase1Desc.includes('UPGRADE_HARDENING_V1–V4'))
    assert.ok(translations.en.phase1Desc.includes('POWLKv4/SYBILV4'))
    assert.ok(translations.en.phase1Desc.includes('ADAM_VRF_KEY_MATURITY=100'))
    assert.ok(translations.en.phase1Desc.includes('nProUpRegCooldownBlocks=100'))

    assert.ok(translations.tr.phase1Desc.includes('wallet.dat'))
    assert.ok(translations.tr.phase1Desc.includes('BIP324'))
    assert.ok(translations.tr.phase1Desc.includes('UPGRADE_HARDENING_V1–V4'))
    assert.ok(translations.tr.phase1Desc.includes('POWLKv4/SYBILV4'))
    assert.ok(translations.tr.phase1Desc.includes('ADAM_VRF_KEY_MATURITY=100'))
    assert.ok(translations.tr.phase1Desc.includes('nProUpRegCooldownBlocks=100'))

    assert.ok(translations.en.phase2Desc.includes('V4 M-4 PoSe'))
    assert.ok(translations.en.phase2Desc.includes('60%/15'))
    assert.ok(translations.en.phase2Desc.includes('4/5–11/15'))
    assert.ok(translations.en.phase3Desc.includes('600'))
    assert.ok(translations.tr.phase2Desc.includes('V4 M-4 PoSe'))
    assert.ok(translations.tr.phase2Desc.includes('%60/15'))
    assert.ok(translations.tr.phase2Desc.includes('4/5–11/15'))
    assert.ok(translations.tr.phase3Desc.includes('600'))

    const serializedLower = JSON.stringify(translations).toLowerCase()
    for (const staleTerm of [
      'karekök',
      'quadratic',
      '65:16:4',
      '65:8:2',
      'cscript_sandbox',
      '2,100 krista',
      '2.100 krista',
      '18 dynamic',
      '18 dinamik',
      'v1.5.7.0',
      'v1.5.8.0',
      'adam_fair_coord_v4',
      'pre-model d',
      'model d öncesi',
      '4,800',
      '4.800',
      '5,000',
      '5.000',
      '5,001',
      '5.001',
      'spork',
      '45s anti-equivocation',
      '45 sn çifte imza',
      '7+1+3',
      '3-of-5',
      '3/5–8/15',
      '40% / 11',
      '%40 / 11',
      '25.45%',
      '%25,45',
      '3.64%',
      '%3,64',
      '11 equal seats',
      '11 eşit koltuk',
      '-5/+5 pose'
    ]) {
      assert.equal(serializedLower.includes(staleTerm), false, `Unexpected stale term in translations: ${staleTerm}`)
    }
  })
})
