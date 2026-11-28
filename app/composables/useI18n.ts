import { computed } from 'vue'
import { sanitizeLocale, resolveInitialLocale, type Locale } from '../utils/protocol.ts'

export const translations: Readonly<Record<Locale, Readonly<Record<string, string>>>> = Object.freeze({
  en: Object.freeze({
    brandName: 'KRISTA',
    brandTagline: 'Cooperative Consensus & Smart Contracts',
    skipToContent: 'Skip to main content',
    liveNetwork: 'Mainnet Operational',
    currentBlockLabel: 'Current Block',
    consensusStatusLabel: 'Active Era',
    nextMilestoneLabel: 'Next Milestone',
    heroBadgeTag: 'LAYER-1 COOPERATIVE BLOCKCHAIN ARCHITECTURE',
    heroTitle: 'Institutional-Grade Cooperative Consensus & Gas-Free Smart Contracts',
    heroTitleHighlight: 'Cooperative Consensus',
    heroSubtitle: 'A next-generation Layer-1 blockchain engineered with Verifiable Random Function (VRF) committee elections, Boneh-Lynn-Shacham (BLS) cryptographic threshold quorums, and deterministic gas-free MESCAL smart contracts.',
    getStarted: 'Explore Architecture',
    viewDocs: 'Read Whitepaper',
    featuresTitle: 'Core Protocol Architecture',
    featuresSubtitle: 'Three foundational engineering layers working in harmony to guarantee ASIC-resistance, cryptographic finality, and zero-gas smart contract execution.',
    adamTitle: 'ADAM Consensus',
    adamBadge: '8+2+3+2 Dual-Track (15 Seats) • 17-Algo VRF',
    adamDesc: 'A Decentralized Approach Model (ADAM) utilizes Verifiable Random Functions (VRF), a rolling-seed state machine, ADAM_VRF_KEY_MATURITY=100, and 4,200:250:10 Proportional Capital VRF Coordinator elections (ADAM_FAIR_COORD_V5 with >=55% Masternode floor) to select a 15-seat Dual-Track committee (8 Masternodes, 2 Coin-Lock, 3 Funded 10 KRISTA PoW-Lock + 2 permanent 0 KRISTA Open PoW, threshold 8) across 17 uniform single-pass algorithms and 4,080 3-algorithm permutations (Hamsi, Fugue, Shabal, Whirlpool, Haval-256, and more; X11KVS is reserved for V4 POWLKv4/SYBILV4 PoW Registration).',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'KTDIP3 • BLS12-381 • BIP324',
    poblsDesc: 'Powered by the high-performance supranational/blst library, KTDIP3 deterministic operator keys (wallet.dat mnmeta, retiring masternode.conf), and BIP324 encrypted P2P v2 transport, PoBLS activates at Block 200 alongside dynamic BLS12-381 LLMQ finality quorums (4-of-5 up to 11-of-15 rotating BFT signers, floor(2N/3)+1 under UPGRADE_HARDENING_V4, with 25s slot-aligned anti-equivocation, signer-only 1-block-lag 10% rewards, and V4 M-4 PoSe scoring: -5 signing forgiveness without LLMQ omission penalty, +5 for standby-displaced silent primary & missed coordinator).',
    mescalTitle: 'MESCAL Smart Contracts',
    mescalBadge: 'MESCAL v2 • Taproot (kt1p...) • PSBT',
    mescalDesc: 'A deterministic MESCAL v2 Taproot (kt1p... Bech32m) and CScript (CMescal) smart contract engine with predictable byte-sized fees and zero gas wars. Powered by the in-wallet 3-pane JSON/YAML visual designer and BIP174 PSBT, natively supporting Coin-Lock (250 KRISTA) and Funded PoW-Lock (10 KRISTA) miner registrations (2,880-block CLTV + 20-block wallet buffer), Block 1+ permanent 0 KRISTA Open-Entry PoW, M-of-N vaults, time-locks, linear vesting (CSV), and HTLC atomic swaps.',
    specsTitle: 'Protocol Specifications & Participation Tiers',
    specsSubtitle: 'Deterministic chain parameters, cryptographic primitives, and network participation requirements enforced at the consensus layer.',
    chainParamsTitle: 'Consensus & Chain Parameters',
    nodeTiersTitle: 'Network Participation & Collateral Tiers',
    tokenomicsTitle: 'Model D Cryptoeconomics & Reward Splits',
    tokenomicsSubtitle: 'Predictable monetary policy with zero premine, a strict 210M hard cap, 50% automatic unclaimed-seat burn, and sustainable multi-actor reward distribution.',
    calculatorTitle: 'Interactive Block Reward & Split Simulator',
    calculatorDesc: 'Simulate exact block subsidies and protocol-enforced Model D recipient splits across any block height from Genesis to long-term maturity.',
    blockHeight: 'Target Block Height',
    calcBtn: 'Calculate Splits',
    masternodeReward: 'Passive Masternode Queue (5% of Pool)',
    validatorReward: 'Block Producer (25% of Pool: 22% Staker + 3% Coord)',
    devReward: 'Developer Treasury Fund (7.0%)',
    quorumReward: 'Active LLMQ Quorum (10% Signer-Only, 1-Block Lag)',
    participantsReward: 'Cooperative Validator Committee — 15 Equal Seats (60% / 15 = 4.00%/seat)',
    blockRewardTotal: 'Total Block Subsidy',
    halvingStatus: 'Emission Epoch',
    phaseTitle: 'Mainnet Consensus Activation Roadmap',
    phaseSubtitle: 'Deterministic block-height milestones governing the progressive decentralization of the KristaTech network.',
    phase1: 'Phase 1: Genesis, KTDIP3, UPGRADE_FAIRNESS, Hardening V1–V4 & MESCAL',
    phase1Desc: 'Mainnet launch at Block 1 with zero premine, X11KVS bootstrap mining (Blocks 1–199), KTDIP3 deterministic Masternode identity (wallet.dat mnmeta, 4,200 KRISTA collateral), BIP324 P2P v2 transport, UPGRADE_FAIRNESS, UPGRADE_HARDENING_V1–V4 (Height 1: POWLKv4/SYBILV4, ADAM_VRF_KEY_MATURITY=100, nProUpRegCooldownBlocks=100, permanent 0 KRISTA Open-Entry, 25s slot-aligned anti-equivocation, 2/3+1 LLMQ BFT), and active MESCAL v2 Taproot (kt1p...) smart contracts (escrow, vesting, HTLC, Coin-Lock).',
    phase2: 'Phase 2: Unified Model D, PoMBL v12 & PoBLS LLMQ',
    phase2Desc: 'Unified Mainnet activation at Block 200: PoMBL v12 (4,080 3-algo permutations), Balanced Model D (5% Passive MN, 60%/15 [4.00%/seat: 32% MN (8) + 8% Coin-Lock (2) + 20% Open PoW (3 PoW-Lock + 2 Zero-Coin)], 25% Producer [22% Staker + 3% Coord + 100% fees], 10% Signer-Only LLMQ [4/5–11/15 BFT, 1-block lag, V4 M-4 PoSe] + 50% Unclaimed Seat Burn), ADAM_FAIR_COORD_V5 (>=55% MN floor), and Developer Treasury governance.',
    phase3: 'Phase 3: PoS 600-Confirmation Staking Maturity',
    phase3Desc: 'At Block 601, outputs matured over 600 confirmations since Block 200 UPGRADE_STAKE_MIN_DEPTH_V2 unlock full Cooperative PoS block production (22% Staker + 3% Coord + 100% fees, PoM 1.25x, PoL 3x, PoB 6x) alongside dynamic LLMQ quorum scaling.',
    phase4: 'Phase 4: Quarterly Decay Epochs & 210M Hard Cap',
    phase4Desc: 'Beginning at Block 259,202, block subsidies smoothly step down by -2.15% every 259,200 blocks (~90 days) from 17 KRISTA (Block 2+) toward the ~204.95M supply asymptote beneath the strict 210M hard cap.',
    docsSectionTitle: 'Technical Documentation & Research Library',
    docsSectionSubtitle: 'Peer-reviewable specifications, cryptographic proofs, economic models, and security audit reports for the KristaTech protocol.',
    explorer: 'Block Explorer',
    downloadWallet: 'Download Core Wallet',
    github: 'GitHub Repository',
    footerRights: 'KristaTech Network (KRISTA). Open-source decentralized infrastructure.',
    walletLogo: 'Wallet & Brand Logo',
    navFeatures: 'Architecture',
    navSpecs: 'Specifications',
    navTokenomics: 'Tokenomics',
    navRoadmap: 'Roadmap',
    navWhitepaper: 'Whitepaper',
    navDocuments: 'Documentation',
    activeMasternodes: 'Active Masternodes',
    currentSupply: 'Circulating Supply',
    networkTps: 'Throughput & Block Time',
    cryptoSecurity: 'Cryptographic Security'
  }),
  tr: Object.freeze({
    brandName: 'KRISTA',
    brandTagline: 'Kooperatif Konsensüs ve Akıllı Sözleşmeler',
    skipToContent: 'Ana içeriğe geç',
    liveNetwork: 'Mainnet Aktif',
    currentBlockLabel: 'Güncel Blok',
    consensusStatusLabel: 'Aktif Dönem',
    nextMilestoneLabel: 'Sıradaki Kilometre Taşı',
    heroBadgeTag: 'KATMAN-1 KOOPERATİF BLOKZİNCİR MİMARİSİ',
    heroTitle: 'Kurumsal Düzeyde Kooperatif Konsensüs ve Gaz Ücretsiz Akıllı Sözleşmeler',
    heroTitleHighlight: 'Kooperatif Konsensüs',
    heroSubtitle: 'Doğrulanabilir Rastgele İşlev (VRF) komite seçimleri, Boneh-Lynn-Shacham (BLS) kriptografik eşik çekilişleri ve gaz ücreti bulunmayan deterministik MESCAL akıllı sözleşmeleriyle tasarlanmış yeni nesil Katman-1 blokzincir altyapısı.',
    getStarted: 'Mimariyi İncele',
    viewDocs: 'Whitepaper Oku',
    featuresTitle: 'Çekirdek Protokol Mimarisi',
    featuresSubtitle: 'ASIC direncini, kriptografik kesinliği ve sıfır gaz ücretli akıllı sözleşme yürütmesini garanti altına almak için uyum içinde çalışan üç temel mühendislik katmanı.',
    adamTitle: 'ADAM Konsensüsü',
    adamBadge: '8+2+3+2 Çift Kulvar (15 Koltuk) • 17-Algo VRF',
    adamDesc: 'A Decentralized Approach Model (ADAM), doğrulanabilir rastgele işlevler (VRF), döngüsel tohum, ADAM_VRF_KEY_MATURITY=100 ve 4.200:250:10 Orantılı Teminat VRF (ADAM_FAIR_COORD_V5 ile >=%55 Masternode tabanı) kullanarak her turda 15 koltuklu Çift Kulvar komitesi (8 Masternode, 2 Coin-Lock, 3 Fonlu 10 KRISTA PoW-Lock + 2 kalıcı 0 KRISTA Açık PoW, eşik 8) seçer. 17 tek geçişli algoritma ve 4.080 adet 3’lü algoritma permütasyonunu (Hamsi, Fugue, Shabal, Whirlpool, Haval-256 vb.) kullanır; X11KVS yalnızca V4 POWLKv4/SYBILV4 PoW Kaydı için ayrılmıştır.',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'KTDIP3 • BLS12-381 • BIP324',
    poblsDesc: 'Yüksek performanslı supranational/blst kütüphanesi, KTDIP3 deterministik operatör anahtarları (wallet.dat mnmeta ile masternode.conf emekli) ve BIP324 şifreli P2P v2 ile güçlendirilen PoBLS, 200. blokta dinamik BLS12-381 LLMQ kesinlik quorumları (UPGRADE_HARDENING_V4 altında floor(2N/3)+1 ile 4-of-5’ten 11-of-15’e döngüsel BFT imzacıları, 25 sn slot-hizalı çifte imza koruması, yalnızca aktif imzacılara 1 blok gecikmeli %10 ödül ve V4 M-4 PoSe puanlaması: LLMQ imzalama -5 bağışlama, ihmal cezası yok; yedeğe devreden sessiz birincil ve kaçırılan koordinatör +5) ile devreye girer.',
    mescalTitle: 'MESCAL Akıllı Sözleşmeleri',
    mescalBadge: 'MESCAL v2 • Taproot (kt1p...) • PSBT',
    mescalDesc: 'Gaz açık artırması olmayan deterministik MESCAL v2 Taproot (kt1p... Bech32m) ve CScript (CMescal) akıllı sözleşme motoru. Cüzdan içi 3 panelli JSON/YAML görsel tasarımcı ve BIP174 PSBT ile 250 KRISTA Coin-Lock ve 10 KRISTA Fonlu PoW-Lock (2.880 blok CLTV + 20 blok cüzdan tamponu) madenci kayıtlarını, 1. bloktan itibaren kalıcı 0 KRISTA Açık PoW katılımını, M-of-N kasa, zaman kilidi, doğrusal hak ediş (CSV) ve HTLC atomik takaslarını destekler.',
    specsTitle: 'Protokol Teknik Özellikleri ve Katılım Katmanları',
    specsSubtitle: 'Konsensüs katmanında zorunlu kılınan deterministik zincir parametreleri, kriptografik ilkeller ve ağ katılım gereksinimleri.',
    chainParamsTitle: 'Konsensüs ve Zincir Parametreleri',
    nodeTiersTitle: 'Ağ Katılımı ve Teminat Katmanları',
    tokenomicsTitle: 'Model D Kripto-Ekonomi ve Ödül Dağılımı',
    tokenomicsSubtitle: 'Sıfır ön madencilik (0 Premine), 210 Milyon maksimum arz sınırı, çözülmemiş koltukların %50 otomatik yakımı ve çok paydaşlı sürdürülebilir ödül paylaşım modeli.',
    calculatorTitle: 'Etkileşimli Blok Ödülü ve Dağılım Simülatörü',
    calculatorDesc: 'Genesis bloğundan uzun vadeli emisyon dönemlerine kadar istediğiniz blok yüksekliğinde protokol tarafından uygulanan net Model D ödül paylarını simüle edin.',
    blockHeight: 'Hedef Blok Yüksekliği',
    calcBtn: 'Oranları Hesapla',
    masternodeReward: 'Pasif Masternode Kuyruğu (Havuzun %5’i)',
    validatorReward: 'Blok Üreticisi (Havuzun %25’i: %22 Staker + %3 Koord.)',
    devReward: 'Geliştirici Hazine Fonu (%7.0)',
    quorumReward: 'Aktif LLMQ Quorum (%10 Yalnızca İmzacı, 1 Blok Gecikmeli)',
    participantsReward: 'Kooperatif Doğrulayıcı Komitesi — 15 Eşit Koltuk (%60 / 15 = %4,00/koltuk)',
    blockRewardTotal: 'Toplam Blok Ödülü',
    halvingStatus: 'Emisyon Dönemi',
    phaseTitle: 'Mainnet Konsensüs Aktivasyon Yol Haritası',
    phaseSubtitle: 'KristaTech ağının kademeli merkeziyetsizleşmesini yöneten deterministik blok yüksekliği kilometre taşları.',
    phase1: 'Aşama 1: Genesis, KTDIP3, UPGRADE_FAIRNESS, Hardening V1–V4 ve MESCAL',
    phase1Desc: '1. blokta sıfır ön madencilik (0 Premine) ile Mainnet lansmanı, Blok 1–199 arası X11KVS başlangıç madenciliği, KTDIP3 deterministik Masternode (wallet.dat mnmeta, 4.200 KRISTA teminat), BIP324 şifreli P2P v2, UPGRADE_FAIRNESS, UPGRADE_HARDENING_V1–V4 (Yükseklik 1: POWLKv4/SYBILV4, ADAM_VRF_KEY_MATURITY=100, nProUpRegCooldownBlocks=100, kalıcı 0 KRISTA Açık Katılım, 25 sn slot-hizalı çifte imza koruması, 2/3+1 LLMQ BFT) ve aktif MESCAL v2 Taproot (kt1p...) akıllı sözleşmeleri (emanet, hak ediş, HTLC, Coin-Lock).',
    phase2: 'Aşama 2: Birleşik Model D, PoMBL v12 ve PoBLS LLMQ',
    phase2Desc: '200. blokta birleşik Mainnet aktivasyonu: PoMBL v12 (4.080 adet 3’lü algo permütasyonu), Dengeli Model D (%5 Pasif MN, %60/15 [%4,00/koltuk: %32 MN (8) + %8 Coin-Lock (2) + %20 Açık PoW (3 PoW-Lock + 2 Zero-Coin)], %25 Üretici [%22 Staker + %3 Koord. + %100 ücretler], %10 Yalnızca İmzacı LLMQ [4/5–11/15 BFT, 1 blok gecikmeli, V4 M-4 PoSe] + %50 Çözülmemiş Koltuk Yakımı), ADAM_FAIR_COORD_V5 (>=%55 MN tabanı) ve Hazine yönetişimi.',
    phase3: 'Aşama 3: PoS 600-Onay Staking Olgunluğu',
    phase3Desc: '601. blokta, Blok 200 UPGRADE_STAKE_MIN_DEPTH_V2 ile devreye giren 600-blok olgunluk eşiğini tamamlayan çıktılarla dinamik LLMQ eşliğinde tam Kooperatif PoS blok üretimi (%22 Staker + %3 Koord. + %100 ücretler, PoM 1.25x, PoL 3x, PoB 6x) başlar.',
    phase4: 'Aşama 4: Çeyreklik Emisyon Azaltımı ve 210M Arz Sınırı',
    phase4Desc: '259.202. bloktan itibaren blok ödülleri, 210 Milyon arz tavanı altındaki ~204,95M asimptota doğru her 259.200 blokta (~90 günde bir) 17 KRISTA (Blok 2+) seviyesinden yumuşak -%2,15 adımlarla azalır.',
    docsSectionTitle: 'Teknik Dokümantasyon ve Araştırma Kütüphanesi',
    docsSectionSubtitle: 'KristaTech protokolüne ait teknik şartnameler, kriptografik tasarım belgeleri, ekonomik analizler ve güvenlik denetimi raporları.',
    explorer: 'Blok Gezgini',
    downloadWallet: 'Çekirdek Cüzdanı İndir',
    github: 'GitHub Deposu',
    footerRights: 'KristaTech Ağı (KRISTA). Açık kaynaklı merkeziyetsiz blokzincir altyapısı.',
    walletLogo: 'Cüzdan ve Marka Logosu',
    navFeatures: 'Mimari',
    navSpecs: 'Teknik Özellikler',
    navTokenomics: 'Token Ekonomisi',
    navRoadmap: 'Yol Haritası',
    navWhitepaper: 'Whitepaper',
    navDocuments: 'Dokümanlar',
    activeMasternodes: 'Aktif Masternode',
    currentSupply: 'Dolaşımdaki Arz',
    networkTps: 'Kapasite ve Blok Süresi',
    cryptoSecurity: 'Kriptografik Güvenlik'
  })
})

export function translate(localeInput: unknown, key: string): string {
  if (typeof key !== 'string' || key.length === 0) {
    return ''
  }
  const safeLocale = sanitizeLocale(localeInput, 'tr')
  const dict = translations[safeLocale]
  if (Object.hasOwn(dict, key)) {
    return dict[key]
  }
  if (Object.hasOwn(translations.en, key)) {
    return translations.en[key]
  }
  return key
}

export function useI18n() {
  const isHttps =
    typeof useRequestURL === 'function'
      ? useRequestURL().protocol === 'https:'
      : import.meta.client && typeof window !== 'undefined' && window.location.protocol === 'https:'

  const rawLocaleCookie = useCookie<string>('kristatech_locale', {
    maxAge: 30 * 24 * 60 * 60, // 30 days
    sameSite: 'lax',
    path: '/',
    secure: isHttps,
    default: () => {
      if (import.meta.server) {
        const headers = useRequestHeaders(['accept-language'])
        return resolveInitialLocale(headers['accept-language'], null, 'tr')
      }
      if (import.meta.client && typeof navigator !== 'undefined') {
        return resolveInitialLocale(null, navigator.language, 'tr')
      }
      return 'tr'
    }
  })

  const safeLocale = computed<Locale>(() => sanitizeLocale(rawLocaleCookie.value, 'tr'))

  const setLocale = (nextLocale: unknown) => {
    if (nextLocale === 'en' || nextLocale === 'tr') {
      rawLocaleCookie.value = nextLocale
    }
  }

  const t = (key: string): string => translate(safeLocale.value, key)

  return {
    locale: safeLocale,
    setLocale,
    t
  }
}
