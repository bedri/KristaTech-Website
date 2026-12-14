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

  it('aligns bilingual protocol copy with Core v2.6.0.0 (KTIP-0016, KTIP-0015, BASE_NETWORK, UPGRADE_MODELD & MESCAL v2)', () => {
    assert.ok(translations.en.adamBadge.includes('10-Seat (5 Coin-Lock + 5 Free)'))
    assert.ok(translations.tr.adamBadge.includes('10 Koltuk (5 Coin-Lock + 5 Ücretsiz)'))

    assert.ok(translations.en.adamDesc.includes('KTIP-0016'))
    assert.ok(translations.en.adamDesc.includes('ADAM_MN_COORD_V6'))
    assert.ok(translations.en.adamDesc.includes('10-seat'))
    assert.ok(translations.en.adamDesc.includes('5 Coin-Lock'))
    assert.ok(translations.en.adamDesc.includes('ADAM_VRF_KEY_MATURITY=100'))
    assert.ok(translations.en.adamDesc.includes('15–19 bit'))
    assert.ok(translations.en.adamDesc.includes('cap 150'))
    assert.ok(translations.en.adamDesc.includes('240-block lease'))
    assert.ok(translations.en.adamDesc.includes('4,080'))

    assert.ok(translations.tr.adamDesc.includes('KTIP-0016'))
    assert.ok(translations.tr.adamDesc.includes('ADAM_MN_COORD_V6'))
    assert.ok(translations.tr.adamDesc.includes('10 koltuklu'))
    assert.ok(translations.tr.adamDesc.includes('5 Coin-Lock'))
    assert.ok(translations.tr.adamDesc.includes('ADAM_VRF_KEY_MATURITY=100'))
    assert.ok(translations.tr.adamDesc.includes('15–19 bit'))
    assert.ok(translations.tr.adamDesc.includes('150 kapasiteli'))
    assert.ok(translations.tr.adamDesc.includes('240 blok kiralama'))
    assert.ok(translations.tr.adamDesc.includes('4.080'))

    assert.ok(translations.en.poblsDesc.includes('KTDIP3'))
    assert.ok(translations.en.poblsDesc.includes('wallet.dat'))
    assert.ok(translations.en.poblsDesc.includes('BIP324'))
    assert.ok(translations.en.poblsDesc.includes('UPGRADE_MODELD'))
    assert.ok(translations.en.poblsDesc.includes('4-of-5'))
    assert.ok(translations.en.poblsDesc.includes('11-of-15'))
    assert.ok(translations.en.poblsDesc.includes('25s'))
    assert.ok(translations.en.poblsDesc.includes('35%'))
    assert.ok(translations.en.poblsDesc.includes('KTLQ'))
    assert.ok(translations.en.poblsDesc.includes('KTIP-0015'))
    assert.ok(translations.en.poblsDesc.includes('rewarddb'))

    assert.ok(translations.tr.poblsDesc.includes('KTDIP3'))
    assert.ok(translations.tr.poblsDesc.includes('wallet.dat'))
    assert.ok(translations.tr.poblsDesc.includes('BIP324'))
    assert.ok(translations.tr.poblsDesc.includes('UPGRADE_MODELD'))
    assert.ok(translations.tr.poblsDesc.includes('4-of-5'))
    assert.ok(translations.tr.poblsDesc.includes('11-of-15'))
    assert.ok(translations.tr.poblsDesc.includes('25 sn'))
    assert.ok(translations.tr.poblsDesc.includes('%35'))
    assert.ok(translations.tr.poblsDesc.includes('KTLQ'))
    assert.ok(translations.tr.poblsDesc.includes('KTIP-0015'))
    assert.ok(translations.tr.poblsDesc.includes('rewarddb'))

    assert.ok(translations.en.masternodeReward.includes('10%'))
    assert.ok(translations.en.masternodeReward.includes('rewarddb'))
    assert.ok(translations.en.quorumReward.includes('35%'))
    assert.ok(translations.en.quorumReward.includes('KTLQ'))
    assert.ok(translations.en.validatorReward.includes('20%'))
    assert.ok(translations.en.validatorReward.includes('17%'))
    assert.ok(translations.en.participantsReward.includes('35%+ / 10'))
    assert.ok(translations.en.participantsReward.includes('3.50%'))
    assert.ok(translations.en.participantsReward.includes('5 Coin-Lock'))
    assert.ok(translations.en.participantsReward.includes('5 Free'))

    assert.ok(translations.tr.masternodeReward.includes('%10'))
    assert.ok(translations.tr.masternodeReward.includes('rewarddb'))
    assert.ok(translations.tr.quorumReward.includes('%35'))
    assert.ok(translations.tr.quorumReward.includes('KTLQ'))
    assert.ok(translations.tr.validatorReward.includes('%20'))
    assert.ok(translations.tr.validatorReward.includes('%17'))
    assert.ok(translations.tr.participantsReward.includes('%35+ / 10'))
    assert.ok(translations.tr.participantsReward.includes('%3,50'))
    assert.ok(translations.tr.participantsReward.includes('5 Coin-Lock'))
    assert.ok(translations.tr.participantsReward.includes('5 Ücretsiz'))

    assert.ok(translations.en.mescalDesc.includes('MESCAL v2'))
    assert.ok(translations.en.mescalDesc.includes('kt1q'))
    assert.ok(translations.en.mescalDesc.includes('kt1p'))
    assert.ok(translations.en.mescalDesc.includes('OP_CHECKSIGADD'))
    assert.ok(translations.en.mescalDesc.includes('BIP174 PSBT'))
    assert.ok(translations.en.mescalDesc.includes('250 KRISTA'))
    assert.ok(translations.en.mescalDesc.includes('0 KRISTA'))

    assert.ok(translations.tr.mescalDesc.includes('MESCAL v2'))
    assert.ok(translations.tr.mescalDesc.includes('kt1q'))
    assert.ok(translations.tr.mescalDesc.includes('kt1p'))
    assert.ok(translations.tr.mescalDesc.includes('OP_CHECKSIGADD'))
    assert.ok(translations.tr.mescalDesc.includes('BIP174 PSBT'))
    assert.ok(translations.tr.mescalDesc.includes('250 KRISTA'))
    assert.ok(translations.tr.mescalDesc.includes('0 KRISTA'))

    assert.ok(translations.en.phase1Desc.includes('BASE_NETWORK'))
    assert.ok(translations.en.phase1Desc.includes('wallet.dat'))
    assert.ok(translations.en.phase1Desc.includes('BIP324'))
    assert.ok(translations.en.phase1Desc.includes('OP_RETURN <"KTBRN">'))
    assert.ok(translations.en.phase1Desc.includes('15–19 bit'))
    assert.ok(translations.en.phase1Desc.includes('KTIP-0015'))
    assert.ok(translations.en.phase1Desc.includes('rewarddb'))

    assert.ok(translations.tr.phase1Desc.includes('BASE_NETWORK'))
    assert.ok(translations.tr.phase1Desc.includes('wallet.dat'))
    assert.ok(translations.tr.phase1Desc.includes('BIP324'))
    assert.ok(translations.tr.phase1Desc.includes('OP_RETURN <"KTBRN">'))
    assert.ok(translations.tr.phase1Desc.includes('15–19 bit'))
    assert.ok(translations.tr.phase1Desc.includes('KTIP-0015'))
    assert.ok(translations.tr.phase1Desc.includes('rewarddb'))

    assert.ok(translations.en.phase2Desc.includes('UPGRADE_MODELD'))
    assert.ok(translations.en.phase2Desc.includes('KTIP-0016'))
    assert.ok(translations.en.phase2Desc.includes('45/35/20'))
    assert.ok(translations.en.phase2Desc.includes('4/5–11/15'))
    assert.ok(translations.en.phase2Desc.includes('KTLQ'))
    assert.ok(translations.en.phase3Desc.includes('600'))
    assert.ok(translations.en.phase3Desc.includes('PoL 3x'))

    assert.ok(translations.tr.phase2Desc.includes('UPGRADE_MODELD'))
    assert.ok(translations.tr.phase2Desc.includes('KTIP-0016'))
    assert.ok(translations.tr.phase2Desc.includes('%45/%35/%20'))
    assert.ok(translations.tr.phase2Desc.includes('4/5–11/15'))
    assert.ok(translations.tr.phase2Desc.includes('KTLQ'))
    assert.ok(translations.tr.phase3Desc.includes('600'))
    assert.ok(translations.tr.phase3Desc.includes('PoL 3x'))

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
      'v2.3.0.0',
      'v2.3.1.0',
      '71008',
      '71009',
      '50/30/20',
      '%50/%30/%20',
      '6 coin-lock',
      '4 free',
      '4 ücretsiz',
      'cap 240',
      '240 kapasite',
      '3.00%/seat',
      '%3,00/koltuk',
      'adam_fair_coord_v4',
      'adam_fair_coord_v5',
      '>=55%',
      '>=%55',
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
      '8+2+3+2',
      '15-seat',
      '15 koltuk',
      '15 equal seats',
      '15 eşit koltuk',
      '60% / 15',
      '%60 / 15',
      '60%/15',
      '%60/15',
      'option a',
      'seçenek a',
      'pow-lock',
      '10 krista',
      'v4 m-4 pose',
      'upgrade_hardening',
      'upgrade_fairness',
      'upgrade_stake_min_depth',
      'powlkv4',
      'sybilv4',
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
