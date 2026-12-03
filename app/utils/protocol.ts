export const SUPPORTED_LOCALES = ['tr', 'en'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const SUPPORTED_THEMES = ['light', 'dark'] as const
export type ThemeMode = (typeof SUPPORTED_THEMES)[number]

export const MAX_SAFE_BLOCK_HEIGHT = 10_000_000
export const MAX_SUPPLY_KRISTA = 210_000_000
export const MAX_LOCKTIME_BLOCKS = 5_256_000 // ~5 years at 30s/block
export const MASTERNODE_COLLATERAL = 4_200
export const MODEL_D_LLMQ_RAMP_MNS = 25

export function sanitizeLocale(input: unknown, fallback: Locale = 'tr'): Locale {
  if (typeof input === 'string') {
    const normalized = input.trim().toLowerCase()
    if (normalized === 'tr' || normalized === 'en') {
      return normalized
    }
  }
  return fallback
}

export function sanitizeTheme(input: unknown, fallback: ThemeMode = 'light'): ThemeMode {
  if (typeof input === 'string') {
    const normalized = input.trim().toLowerCase()
    if (normalized === 'light' || normalized === 'dark') {
      return normalized
    }
  }
  return fallback
}

export function resolveInitialLocale(
  acceptLanguage?: string | null,
  browserLanguage?: string | null,
  fallback: Locale = 'tr'
): Locale {
  if (typeof acceptLanguage === 'string' && acceptLanguage.trim().length > 0) {
    const primaryTag = acceptLanguage.split(',')[0]?.trim().slice(0, 2).toLowerCase()
    if (primaryTag === 'tr' || primaryTag === 'en') {
      return primaryTag
    }
  }
  if (typeof browserLanguage === 'string' && browserLanguage.trim().length > 0) {
    const primaryTag = browserLanguage.trim().slice(0, 2).toLowerCase()
    if (primaryTag === 'tr' || primaryTag === 'en') {
      return primaryTag
    }
  }
  return fallback
}

export function sanitizeBlockHeight(input: unknown, fallback = 1): number {
  const num = typeof input === 'number' ? input : Number(input)
  if (!Number.isFinite(num)) {
    return Math.max(1, Math.min(MAX_SAFE_BLOCK_HEIGHT, Math.floor(fallback)))
  }
  return Math.max(1, Math.min(MAX_SAFE_BLOCK_HEIGHT, Math.floor(num)))
}

export interface MilestoneInfo {
  target: number
  prev: number
  eraName: string
  nextName: string
  remaining: number
  progress: number
}

export function calculateNextMilestone(heightInput: unknown, localeInput: unknown = 'tr'): MilestoneInfo {
  const h = sanitizeBlockHeight(heightInput, 997)
  const isTr = sanitizeLocale(localeInput) === 'tr'

  if (h < 200) {
    return {
      target: 200,
      prev: 1,
      eraName: isTr ? 'Aşama 1: Başlangıç PoW, SegWit & MESCAL v2' : 'Phase 1: Bootstrap PoW, SegWit & MESCAL v2',
      nextName: isTr
        ? 'Aşama 2: UPGRADE_MODELD (45/35/20) + PoMBL v12 + PoBLS (Blok 200)'
        : 'Phase 2: UPGRADE_MODELD (45/35/20) + PoMBL v12 + PoBLS (Block 200)',
      remaining: 200 - h,
      progress: Math.min(100, Math.max(2, (h / 200) * 100))
    }
  }

  if (h < 601) {
    return {
      target: 601,
      prev: 200,
      eraName: isTr ? 'Aşama 2 Aktif: Model D (45/35/20) + PoMBL v12 + PoBLS' : 'Phase 2 Active: Model D (45/35/20) + PoMBL v12 + PoBLS',
      nextName: isTr ? 'Aşama 3: PoS 600-Onay Olgunluğu (Blok 601)' : 'Phase 3: PoS 600-Conf Maturity (Block 601)',
      remaining: 601 - h,
      progress: Math.min(100, Math.max(5, ((h - 200) / (601 - 200)) * 100))
    }
  }

  const quarterIndex = Math.floor((h - 2) / 259200)
  const prev = 2 + quarterIndex * 259200
  const target = prev + 259200
  return {
    target,
    prev,
    eraName: isTr
      ? `Aşama 3+ Aktif: Tam Model D • Çeyrek #${quarterIndex + 1}`
      : `Phase 3+ Active: Full Model D • Quarter #${quarterIndex + 1}`,
    nextName: isTr
      ? `Çeyrek #${quarterIndex + 2} Emisyon Geçişi (Blok ${target.toLocaleString('tr-TR')})`
      : `Quarter #${quarterIndex + 2} Emission Step (Block ${target.toLocaleString('en-US')})`,
    remaining: target - h,
    progress: Math.min(100, Math.max(2, ((h - prev) / 259200) * 100))
  }
}

const FIXED_SCALE = 1000000000000000000n // 10^18
const DECAY_NUM = 978500000000000000n // 0.9785 * 10^18

export function calculateTotalBlockReward(heightInput: unknown): number {
  const raw = typeof heightInput === 'number' ? heightInput : Number(heightInput)
  if (!Number.isFinite(raw) || raw <= 1) {
    return 0
  }
  const h = sanitizeBlockHeight(raw, 1)
  if (h <= 1) return 0

  const period = Math.floor((h - 2) / 259200)
  let factor = FIXED_SCALE
  let base = DECAY_NUM
  let exp = Math.max(0, period)
  while (exp > 0) {
    if ((exp & 1) === 1) {
      factor = (factor * base + FIXED_SCALE / 2n) / FIXED_SCALE
    }
    exp >>= 1
    if (exp > 0) {
      base = (base * base + FIXED_SCALE / 2n) / FIXED_SCALE
    }
  }
  const rawSubsidy = BigInt(17 * 1e8) * factor
  const sats = Number((rawSubsidy + FIXED_SCALE / 2n) / FIXED_SCALE)
  return Math.max(0, Math.round(sats) / 1e8)
}

export function calculateEmissionEpochLabel(heightInput: unknown, localeInput: unknown = 'tr'): string {
  const raw = typeof heightInput === 'number' ? heightInput : Number(heightInput)
  const isTr = sanitizeLocale(localeInput) === 'tr'

  if (!Number.isFinite(raw) || raw <= 1) {
    return isTr ? 'Genesis Bloğu (0 Premine)' : 'Genesis Block (0 Premine)'
  }

  const h = sanitizeBlockHeight(raw, 1)
  if (h < 200) return isTr ? 'Başlangıç PoW Dönemi (17 KRISTA)' : 'Bootstrap PoW Era (17 KRISTA)'

  const period = Math.floor((h - 2) / 259200) + 1
  return isTr
    ? `Standart Emisyon • Çeyrek #${period} (%2.15 Azalma)`
    : `Standard Emission • Quarter #${period} (2.15% Decay)`
}

export interface ModelDSplitPercentages {
  dev: number
  mn: number
  quorum: number
  participants: number
  producer: number
}

export function calculateModelDSplits(
  heightInput: unknown,
  activeMnCountInput: unknown = MODEL_D_LLMQ_RAMP_MNS
): ModelDSplitPercentages {
  const raw = typeof heightInput === 'number' ? heightInput : Number(heightInput)
  if (!Number.isFinite(raw) || raw <= 1) {
    return {
      dev: 0.0,
      mn: 0.0,
      quorum: 0.0,
      participants: 0.0,
      producer: 0.0
    }
  }

  const h = sanitizeBlockHeight(raw, 1)
  const devPercent = 7.0
  const remaining = parseFloat((100.0 - devPercent).toFixed(4))

  if (h >= 200) {
    const rawM = typeof activeMnCountInput === 'number' ? activeMnCountInput : Number(activeMnCountInput)
    const m = Number.isFinite(rawM) ? Math.max(0, Math.floor(rawM)) : MODEL_D_LLMQ_RAMP_MNS
    const effRamp = Math.max(1, Math.min(m, MODEL_D_LLMQ_RAMP_MNS))
    const quorum = parseFloat(((remaining * 0.35 * effRamp) / MODEL_D_LLMQ_RAMP_MNS).toFixed(4))
    const participants = parseFloat((remaining * 0.70 - quorum).toFixed(4))
    return {
      dev: devPercent,
      mn: parseFloat((remaining * 0.10).toFixed(4)),
      quorum,
      participants,
      producer: parseFloat((remaining * 0.20).toFixed(4))
    }
  }

  return {
    dev: devPercent,
    mn: 0.0,
    quorum: 0.0,
    participants: 0.0,
    producer: remaining
  }
}

export interface ModelDRewardAmounts {
  total: number
  dev: number
  mn: number
  quorum: number
  participants: number
  producer: number
}

export function calculateRewardAmounts(
  heightInput: unknown,
  activeMnCountInput: unknown = MODEL_D_LLMQ_RAMP_MNS
): ModelDRewardAmounts {
  const total = calculateTotalBlockReward(heightInput)
  const splits = calculateModelDSplits(heightInput, activeMnCountInput)

  return {
    total,
    dev: parseFloat((total * (splits.dev / 100)).toFixed(4)),
    mn: parseFloat((total * (splits.mn / 100)).toFixed(4)),
    quorum: parseFloat((total * (splits.quorum / 100)).toFixed(4)),
    participants: parseFloat((total * (splits.participants / 100)).toFixed(4)),
    producer: parseFloat((total * (splits.producer / 100)).toFixed(4))
  }
}

export type MescalTemplate = 'escrow' | 'vesting' | 'token'

export interface MescalParamsInput {
  amount?: unknown
  locktime?: unknown
  refundAddress?: unknown
}

export interface SanitizedMescalParams {
  amount: number
  locktime: number
  refundAddress: string
}

export function sanitizeMescalParams(input: MescalParamsInput = {}): SanitizedMescalParams {
  const rawAmount = typeof input.amount === 'number' ? input.amount : Number(input.amount)
  const amount = Number.isFinite(rawAmount)
    ? Math.max(1, Math.min(MAX_SUPPLY_KRISTA, Math.floor(rawAmount)))
    : 250

  const rawLocktime = typeof input.locktime === 'number' ? input.locktime : Number(input.locktime)
  const locktime = Number.isFinite(rawLocktime)
    ? Math.max(1, Math.min(MAX_LOCKTIME_BLOCKS, Math.floor(rawLocktime)))
    : 2900

  const rawAddress = typeof input.refundAddress === 'string' ? input.refundAddress : ''
  const cleanedAddress = rawAddress.replace(/[^a-zA-Z0-9._]/g, '').slice(0, 64)
  const refundAddress = cleanedAddress.length >= 6 ? cleanedAddress : 'KTNrvQkwv1Yo...CYv'

  return {
    amount,
    locktime,
    refundAddress
  }
}

export function generateMescalBytecode(templateInput: unknown, paramsInput: MescalParamsInput = {}): string {
  const template: MescalTemplate =
    templateInput === 'vesting' || templateInput === 'token' ? templateInput : 'escrow'
  const params = sanitizeMescalParams(paramsInput)

  if (template === 'escrow') {
    return `# MESCAL v2 • Taproot P2TR (kt1p... Bech32m) / CScript (CMescal)
# Template: coin-lock-miner • Output: ${params.amount} KRISTA
<miner_pubkey_33B> OP_DROP
<${params.locktime}> OP_CHECKLOCKTIMEVERIFY OP_DROP
OP_DUP OP_HASH160 <"${params.refundAddress}"> OP_EQUALVERIFY OP_CHECKSIG`
  }

  if (template === 'vesting') {
    return `# MESCAL v2 • Taproot P2TR (kt1p... Bech32m) / CScript (CMescal)
# Template: linear-vesting (BIP68 CSV + CLTV Refund)
OP_IF
  <2880> OP_CHECKSEQUENCEVERIFY OP_DROP
  OP_DUP OP_HASH160 <beneficiary_pkh> OP_EQUALVERIFY OP_CHECKSIG
OP_ELSE
  <${params.locktime}> OP_CHECKLOCKTIMEVERIFY OP_DROP
  OP_DUP OP_HASH160 <"${params.refundAddress}"> OP_EQUALVERIFY OP_CHECKSIG
OP_ENDIF`
  }

  return `# MESCAL v2 • Taproot P2TR (kt1p... Bech32m) / CScript (CMescal)
# Template: htlc-atomic-swap (hash-equalverify + CLTV Refund)
OP_IF
  OP_HASH160 <secret_hash_20B> OP_EQUALVERIFY
  OP_DUP OP_HASH160 <recipient_pkh> OP_EQUALVERIFY OP_CHECKSIG
OP_ELSE
  <${params.locktime}> OP_CHECKLOCKTIMEVERIFY OP_DROP
  OP_DUP OP_HASH160 <"${params.refundAddress}"> OP_EQUALVERIFY OP_CHECKSIG
OP_ENDIF`
}

/**
 * Draws `count` distinct entries from `candidates` using unbiased Fisher-Yates shuffling.
 */
export function drawUniqueCommittee<T>(
  candidates: readonly T[],
  count: number,
  randomFn: () => number = Math.random
): T[] {
  const pool = [...new Set(candidates)]
  const target = Math.max(0, Math.min(Math.floor(count), pool.length))
  for (let i = pool.length - 1; i > 0; i--) {
    const raw = randomFn()
    const unit = Number.isFinite(raw) ? Math.min(0.999999999999, Math.max(0, raw)) : 0
    const j = Math.floor(unit * (i + 1))
    const tmp = pool[i]!
    pool[i] = pool[j]!
    pool[j] = tmp
  }
  return pool.slice(0, target)
}

/**
 * Converts a KRISTA block count (30s target spacing) into a plain-language duration label.
 */
export function formatBlockDuration(blocksInput: unknown, localeInput: unknown = 'tr'): string {
  const isTr = sanitizeLocale(localeInput) === 'tr'
  const blocks = sanitizeMescalParams({ locktime: blocksInput }).locktime
  const minutes = Math.max(1, Math.round(blocks / 2))

  if (minutes < 120) {
    return isTr ? `~${minutes} dakika` : `~${minutes} min`
  }
  if (minutes < 2880) {
    const hours = Math.round(minutes / 60)
    return isTr ? `~${hours} saat` : `~${hours} hours`
  }
  const days = parseFloat((minutes / 1440).toFixed(1))
  return isTr
    ? `~${days.toLocaleString('tr-TR')} gün`
    : `~${days.toLocaleString('en-US')} days`
}

export interface MescalPlainSummary {
  title: string
  steps: Array<{ label: string; text: string }>
}

/**
 * Produces a jargon-free, everyday-language summary of a MESCAL contract template.
 */
export function describeMescalContract(
  templateInput: unknown,
  paramsInput: MescalParamsInput = {},
  localeInput: unknown = 'tr'
): MescalPlainSummary {
  const template: MescalTemplate =
    templateInput === 'vesting' || templateInput === 'token' ? templateInput : 'escrow'
  const params = sanitizeMescalParams(paramsInput)
  const isTr = sanitizeLocale(localeInput) === 'tr'
  const formattedAmount = params.amount.toLocaleString(isTr ? 'tr-TR' : 'en-US')
  const duration = formatBlockDuration(params.locktime, localeInput)
  const blockStr = params.locktime.toLocaleString(isTr ? 'tr-TR' : 'en-US')

  if (template === 'escrow') {
    return isTr
      ? {
          title: 'Madenci Kilit Kasası',
          steps: [
            { label: 'Amaç', text: `${formattedAmount} KRISTA teminatını cüzdanınızda güvenle kilitler ve madenciliğe katılmanızı sağlar.` },
            { label: 'Süre', text: `Teminatınız seçtiğiniz ${duration} (${blockStr} blok) boyunca kilitli kalır; ardından tam kontrol size döner.` },
            { label: 'Güvenlik', text: `Kilitli tutar başkasının hesabına gitmez, yalnızca belirlediğiniz iade adresinize geri açılır.` }
          ]
        }
      : {
          title: 'Miner Lock Vault',
          steps: [
            { label: 'Purpose', text: `Safely locks ${formattedAmount} KRISTA in your own wallet so you can participate in mining.` },
            { label: 'Duration', text: `Funds stay locked for ${duration} (${blockStr} blocks), then unlock back to your full control.` },
            { label: 'Safety', text: `Your coins never leave your custody and can only return to your chosen recovery address.` }
          ]
        }
  }

  if (template === 'vesting') {
    return isTr
      ? {
          title: 'Zamanlı Ödeme Planı',
          steps: [
            { label: 'Amaç', text: 'Belirlenen KRISTA tutarını kararlaştırılan tarih veya blok süresi dolmadan harcanamaz biçimde saklar.' },
            { label: 'Ödeme', text: 'Yaklaşık 24 saatlik bekleme (2.880 blok) tamamlandığında alıcı ödemeyi tek başına teslim alabilir.' },
            { label: 'İade', text: 'Plan iptal edilirse veya süre aşılırsa tutar gönderenin iade adresine güvenle geri döner.' }
          ]
        }
      : {
          title: 'Scheduled Payout Plan',
          steps: [
            { label: 'Purpose', text: 'Holds KRISTA funds safely in escrow until the agreed waiting period has elapsed.' },
            { label: 'Release', text: 'After ~24 hours (2,880 blocks), the recipient can claim the payout directly.' },
            { label: 'Refund', text: 'If the plan expires unclaimed, funds return automatically to the sender recovery address.' }
          ]
        }
  }

  return isTr
    ? {
        title: 'Aracısız Güvenli Takas',
        steps: [
          { label: 'Amaç', text: 'İki taraf arasında aracı veya borsa olmadan "ya hep ya hiç" kuralıyla güvenli varlık takası yapar.' },
          { label: 'Teslim', text: 'Gizli onay kodu girildiği anda alıcı tutarı anında kendi cüzdanına çekebilir.' },
          { label: 'İade', text: `Takas ${duration} içinde tamamlanmazsa gönderen tüm bakiyesini eksiksiz geri alır.` }
        ]
      }
    : {
        title: 'Direct Safe Swap',
        steps: [
          { label: 'Purpose', text: 'Exchanges funds between two parties with an automatic all-or-nothing rule and no middleman.' },
          { label: 'Delivery', text: 'Once the shared secret code is revealed, the recipient claims the payout immediately.' },
          { label: 'Refund', text: `If the swap is not completed within ${duration}, the sender reclaims the full amount.` }
        ]
      }
}
