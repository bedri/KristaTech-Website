import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  sanitizeLocale,
  sanitizeTheme,
  resolveInitialLocale,
  sanitizeBlockHeight,
  calculateNextMilestone,
  calculateTotalBlockReward,
  calculateEmissionEpochLabel,
  calculateModelDSplits,
  calculateRewardAmounts,
  sanitizeMescalParams,
  generateMescalBytecode,
  describeMescalContract,
  drawUniqueCommittee,
  formatBlockDuration,
  MAX_SAFE_BLOCK_HEIGHT,
  MAX_SUPPLY_KRISTA,
  MAX_LOCKTIME_BLOCKS
} from '../app/utils/protocol.ts'

describe('Protocol & Cryptoeconomic Utilities (app/utils/protocol.ts)', () => {
  describe('sanitizeLocale & resolveInitialLocale', () => {
    it('accepts valid locales with case/whitespace normalization', () => {
      assert.equal(sanitizeLocale('tr'), 'tr')
      assert.equal(sanitizeLocale('EN'), 'en')
      assert.equal(sanitizeLocale('  Tr '), 'tr')
    })

    it('falls back safely on unsupported or malicious inputs', () => {
      assert.equal(sanitizeLocale('fr', 'tr'), 'tr')
      assert.equal(sanitizeLocale('__proto__', 'en'), 'en')
      assert.equal(sanitizeLocale('constructor', 'tr'), 'tr')
      assert.equal(sanitizeLocale('<script>alert(1)</script>', 'tr'), 'tr')
      assert.equal(sanitizeLocale(null, 'en'), 'en')
      assert.equal(sanitizeLocale(undefined, 'tr'), 'tr')
    })

    it('resolves initial locale from Accept-Language or browser language', () => {
      assert.equal(resolveInitialLocale('en-US,en;q=0.9,tr;q=0.8', null), 'en')
      assert.equal(resolveInitialLocale('tr-TR,tr;q=0.9', 'en-US'), 'tr')
      assert.equal(resolveInitialLocale(null, 'en-GB'), 'en')
      assert.equal(resolveInitialLocale('de-DE,fr;q=0.8', 'es-ES', 'tr'), 'tr')
    })
  })

  describe('sanitizeTheme', () => {
    it('allows only light and dark themes', () => {
      assert.equal(sanitizeTheme('dark'), 'dark')
      assert.equal(sanitizeTheme('LIGHT'), 'light')
      assert.equal(sanitizeTheme('invalid-theme', 'light'), 'light')
      assert.equal(sanitizeTheme(null, 'dark'), 'dark')
    })
  })

  describe('sanitizeBlockHeight', () => {
    it('clamps block heights within [1, MAX_SAFE_BLOCK_HEIGHT]', () => {
      assert.equal(sanitizeBlockHeight(1), 1)
      assert.equal(sanitizeBlockHeight(2200.9), 2200)
      assert.equal(sanitizeBlockHeight(0), 1)
      assert.equal(sanitizeBlockHeight(-500), 1)
      assert.equal(sanitizeBlockHeight(MAX_SAFE_BLOCK_HEIGHT + 99999), MAX_SAFE_BLOCK_HEIGHT)
      assert.equal(sanitizeBlockHeight(Number.NaN, 997), 997)
      assert.equal(sanitizeBlockHeight(Number.POSITIVE_INFINITY, 2200), 2200)
    })
  })

  describe('calculateNextMilestone', () => {
    it('computes Phase 1 milestone for blocks < 200', () => {
      const m = calculateNextMilestone(100, 'tr')
      assert.equal(m.target, 200)
      assert.equal(m.remaining, 100)
      assert.equal(m.progress, 50)
      assert.match(m.eraName, /Aşama 1/)
    })

    it('computes Phase 2 milestone for blocks 200..600 toward PoS 600-conf maturity at #601', () => {
      const m = calculateNextMilestone(400, 'en')
      assert.equal(m.prev, 200)
      assert.equal(m.target, 601)
      assert.equal(m.remaining, 201)
      assert.ok(m.progress >= 49 && m.progress <= 51)
      assert.match(m.eraName, /Phase 2 Active/)
    })

    it('computes Phase 3+ quarterly emission milestone dynamically for blocks >= 601', () => {
      const m = calculateNextMilestone(15000, 'tr')
      assert.equal(m.prev, 2)
      assert.equal(m.target, 259202)
      assert.equal(m.remaining, 244202)
      assert.ok(m.progress >= 2 && m.progress < 100)
      assert.match(m.eraName, /Aşama 3\+ Aktif: Tam Model D • Çeyrek #1/)
    })
  })

  describe('calculateTotalBlockReward & calculateEmissionEpochLabel', () => {
    it('returns 0 KRISTA at Genesis (block <= 1) for 0 premine enforcement', () => {
      assert.equal(calculateTotalBlockReward(1), 0)
      assert.equal(calculateTotalBlockReward(0), 0)
      assert.equal(calculateTotalBlockReward(-10), 0)
      assert.equal(calculateTotalBlockReward(Number.NaN), 0)
      assert.match(calculateEmissionEpochLabel(1, 'en'), /Genesis Block/)
    })

    it('returns unified 17 KRISTA starting at Block 2 and applies 2.15% quarterly geometric decay', () => {
      assert.equal(calculateTotalBlockReward(2), 17)
      assert.equal(calculateTotalBlockReward(200), 17)
      assert.equal(calculateTotalBlockReward(601), 17)
      assert.equal(calculateTotalBlockReward(259201), 17)
      // Quarter 2 starts at 2 + 259200 = 259202: 17 * 0.9785 = 16.6345
      assert.equal(calculateTotalBlockReward(259202), 16.6345)
      assert.match(calculateEmissionEpochLabel(100, 'tr'), /Başlangıç PoW/)
      assert.match(calculateEmissionEpochLabel(200, 'en'), /Quarter #1 \(2\.15% Decay\)/)
      assert.match(calculateEmissionEpochLabel(259202, 'en'), /Quarter #2/)
    })
  })

  describe('calculateModelDSplits & calculateRewardAmounts', () => {
    it('returns all zero splits at Genesis block 1', () => {
      const splits = calculateModelDSplits(1)
      assert.deepEqual(splits, {
        dev: 0,
        mn: 0,
        quorum: 0,
        participants: 0,
        producer: 0
      })
    })

    it('allocates 7% dev and 93% producer during Bootstrap PoW (blocks 2..199)', () => {
      const splits = calculateModelDSplits(100)
      assert.equal(splits.dev, 7.0)
      assert.equal(splits.producer, 93.0)
      assert.equal(splits.participants, 0)
      assert.equal(splits.mn, 0)
      const sum = splits.dev + splits.mn + splits.quorum + splits.participants + splits.producer
      assert.equal(parseFloat(sum.toFixed(4)), 100)

      const amounts = calculateRewardAmounts(100)
      assert.equal(amounts.total, 17)
      assert.equal(amounts.dev, 1.19)
      assert.equal(amounts.producer, 15.81)
    })

    it('activates uniform 93% KTIP-0016 Model D 10/35/35/20 (45/35/20) steady-state and M < 25 LLMQ ramp-in pool splits from block 200 onward', () => {
      const splits = calculateModelDSplits(200)
      assert.equal(splits.dev, 7.0)
      // Steady-state (M >= 25): Remaining = 93.0% (10% Passive MN + 35% Signer LLMQ + 35% ADAM Miners + 20% Producer)
      assert.equal(splits.mn, 9.3)
      assert.equal(splits.quorum, 32.55)
      assert.equal(splits.participants, 32.55)
      assert.equal(splits.producer, 18.6)
      const sum = splits.dev + splits.mn + splits.quorum + splits.participants + splits.producer
      assert.equal(parseFloat(sum.toFixed(4)), 100)

      const amounts = calculateRewardAmounts(200)
      assert.equal(amounts.total, 17)
      assert.equal(amounts.mn, 1.581)
      assert.equal(amounts.quorum, 5.5335)
      assert.equal(amounts.participants, 5.5335)
      assert.equal(amounts.producer, 3.162)
      assert.equal(amounts.dev, 1.19)

      const q2Amounts = calculateRewardAmounts(259202)
      assert.equal(q2Amounts.total, 16.6345)
      assert.equal(q2Amounts.mn, 1.547)
      assert.equal(q2Amounts.quorum, 5.4145)
      assert.equal(q2Amounts.participants, 5.4145)
      assert.equal(q2Amounts.producer, 3.094)
      assert.equal(q2Amounts.dev, 1.1644)

      // Early-MN LLMQ ramp-in (M < 25) shifts unused LLMQ share 1:1 to ADAM miners with 0% inflation
      const splitsM5 = calculateModelDSplits(200, 5)
      assert.equal(splitsM5.quorum, 6.51)
      assert.equal(splitsM5.participants, 58.59)
      assert.equal(
        parseFloat((splitsM5.dev + splitsM5.mn + splitsM5.quorum + splitsM5.participants + splitsM5.producer).toFixed(4)),
        100
      )
      const amountsM5 = calculateRewardAmounts(200, 5)
      assert.equal(amountsM5.total, 17)
      assert.equal(amountsM5.quorum, 1.1067)
      assert.equal(amountsM5.participants, 9.9603)
      assert.equal(amountsM5.mn, 1.581)
      assert.equal(amountsM5.producer, 3.162)

      const splitsM1 = calculateModelDSplits(200, 1)
      assert.equal(splitsM1.quorum, 1.302)
      assert.equal(splitsM1.participants, 63.798)
      assert.equal(
        parseFloat((splitsM1.dev + splitsM1.mn + splitsM1.quorum + splitsM1.participants + splitsM1.producer).toFixed(4)),
        100
      )
      const amountsM1 = calculateRewardAmounts(200, 1)
      assert.equal(amountsM1.total, 17)
      assert.equal(amountsM1.quorum, 0.2213)
      assert.equal(amountsM1.participants, 10.8457)
    })
  })

  describe('sanitizeMescalParams & generateMescalBytecode', () => {
    it('clamps out-of-range collateral and locktime values and strips injection characters', () => {
      const sanitized = sanitizeMescalParams({
        amount: -5000,
        locktime: 999999999,
        refundAddress: 'KTAddr123";\nOP_DRAIN_ALL<script>'
      })
      assert.equal(sanitized.amount, 1)
      assert.equal(sanitized.locktime, MAX_LOCKTIME_BLOCKS)
      assert.equal(sanitized.refundAddress, 'KTAddr123OP_DRAIN_ALLscript')
      assert.ok(!sanitized.refundAddress.includes('"'))
      assert.ok(!sanitized.refundAddress.includes('\n'))
    })

    it('generates deterministic bytecode for escrow, vesting, and token templates', () => {
      const escrowCode = generateMescalBytecode('escrow', {
        amount: MAX_SUPPLY_KRISTA + 500,
        locktime: 2880,
        refundAddress: 'KTNrvQkwv1Yo...CYv'
      })
      assert.match(escrowCode, /MESCAL v2 • Taproot P2TR \(kt1p\.\.\. Bech32m\)/)
      assert.match(escrowCode, /Template: coin-lock-miner • Output: 210000000 KRISTA/)
      assert.match(escrowCode, /<miner_pubkey_33B> OP_DROP/)
      assert.match(escrowCode, /<2880> OP_CHECKLOCKTIMEVERIFY OP_DROP/)
      assert.equal(escrowCode.includes('OP_MESCAL_HEADER'), false)

      const vestingCode = generateMescalBytecode('vesting')
      assert.match(vestingCode, /Template: linear-vesting/)
      assert.match(vestingCode, /<2880> OP_CHECKSEQUENCEVERIFY OP_DROP/)
      assert.equal(vestingCode.includes('OP_MESCAL_HEADER'), false)

      const tokenCode = generateMescalBytecode('token')
      assert.match(tokenCode, /Template: htlc-atomic-swap/)
      assert.match(tokenCode, /OP_HASH160 <secret_hash_20B> OP_EQUALVERIFY/)
      assert.equal(tokenCode.includes('OP_MESCAL_HEADER'), false)
    })
  })

  describe('drawUniqueCommittee', () => {
    it('draws exact unique committee subset without duplicates or mutating input', () => {
      const pool = ['NodeA', 'NodeB', 'NodeC', 'NodeD', 'NodeE', 'NodeF']
      const snapshot = [...pool]

      for (let i = 0; i < 50; i++) {
        const picked = drawUniqueCommittee(pool, 3)
        assert.equal(picked.length, 3)
        assert.equal(new Set(picked).size, 3)
      }

      const deterministic = drawUniqueCommittee(pool, 3, () => 0)
      assert.equal(deterministic.length, 3)
      assert.equal(new Set(deterministic).size, 3)
      assert.deepEqual(pool, snapshot)
    })

    it('deduplicates repeated candidates and clamps count bounds safely', () => {
      assert.deepEqual(drawUniqueCommittee(['A', 'B', 'A', 'C'], 0), [])
      assert.deepEqual(drawUniqueCommittee(['A', 'B', 'A', 'C'], -2), [])
      const allUnique = drawUniqueCommittee(['A', 'B', 'A', 'C', 'B'], 10)
      assert.equal(allUnique.length, 3)
      assert.equal(new Set(allUnique).size, 3)
    })
  })

  describe('formatBlockDuration & describeMescalContract', () => {
    it('formats KRISTA block locktimes into plain-language Turkish and English durations', () => {
      assert.equal(formatBlockDuration(60, 'tr'), '~30 dakika')
      assert.equal(formatBlockDuration(60, 'en'), '~30 min')
      assert.equal(formatBlockDuration(2900, 'tr'), '~24 saat')
      assert.equal(formatBlockDuration(2900, 'en'), '~24 hours')
      assert.equal(formatBlockDuration(8640, 'tr'), '~3 gün')
      assert.equal(formatBlockDuration(8640, 'en'), '~3 days')
    })

    it('produces 3 jargon-free plain-language steps for every contract template', () => {
      for (const tpl of ['escrow', 'vesting', 'token'] as const) {
        for (const loc of ['tr', 'en'] as const) {
          const summary = describeMescalContract(tpl, { amount: 250, locktime: 2900 }, loc)
          assert.ok(summary.title.length > 0)
          assert.equal(summary.steps.length, 3)
          for (const step of summary.steps) {
            assert.ok(step.label.length > 0 && step.text.length > 0)
            assert.equal(step.text.includes('OP_'), false, `${tpl}.${loc} must not contain script opcodes`)
          }
        }
      }
      const escrowTr = describeMescalContract('escrow', { amount: 250, locktime: 2900 }, 'tr')
      assert.ok(escrowTr.steps[1]?.text.includes('~24 saat'))
    })
  })
})
