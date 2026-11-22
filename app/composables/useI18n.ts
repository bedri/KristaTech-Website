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
    adamBadge: '7+1+3 Dual-Track • 17-Algo VRF',
    adamDesc: 'A Decentralized Approach Model (ADAM) utilizes Verifiable Random Functions (VRF), a rolling-seed state machine, and 4,200:250:10 Fair Quadratic Stake-Weighted Coordinator elections (with a ≥75% Masternode floor) to select a 7+1+3 Dual-Track committee (7 Masternodes, 1 strictly isolated Coin-Lock, 3 Open PoW) across 17 uniform single-pass algorithms and 4,080 3-algorithm permutations (Hamsi, Fugue, Shabal, Whirlpool, Haval-256, and more; X11KVS is reserved for PoW Registration).',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'supranational/blst • BLS12-381',
    poblsDesc: 'Powered by the high-performance supranational/blst library and KTDIP3 deterministic operator keys, PoBLS activates at Block 5,000 alongside dynamic BLS12-381 LLMQ finality quorums (3-of-5 up to 8-of-15 rotating BFT signers, with signer-only 1-block-lag rewards).',
    mescalTitle: 'MESCAL Smart Contracts',
    mescalBadge: 'Zero-Gas Visual Sandbox VM',
    mescalDesc: 'A deterministic, gas-free visual smart contract execution environment for predictable digital agreements. Supports native Coin-Lock (250 KRISTA) and Funded PoW-Lock (10 KRISTA) miner registrations (2,880-block CLTV, 2,900-block wallet buffer), 0 KRISTA Open-Entry PoW from Block 2,500, multi-party escrow, linear vesting, and HTLC swaps directly inside the Core wallet.',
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
    masternodeReward: 'Passive Masternode Queue (35% of Pool)',
    validatorReward: 'Block Producer (15% of Pool: 12% Staker + 3% Coord)',
    devReward: 'Developer Treasury Fund (7.0%)',
    quorumReward: 'Active LLMQ Quorum (10% Signer-Only, 1-Block Lag)',
    participantsReward: 'Cooperative Validator Committee — 11 Equal Seats (40% / 11)',
    blockRewardTotal: 'Total Block Subsidy',
    halvingStatus: 'Emission Epoch',
    phaseTitle: 'Mainnet Consensus Activation Roadmap',
    phaseSubtitle: 'Deterministic block-height milestones governing the progressive decentralization of the KristaTech network.',
    phase1: 'Phase 1: Genesis, KTDIP3, UPGRADE_FAIRNESS & MESCAL',
    phase1Desc: 'Mainnet launch at Block 1 with zero premine, X11KVS bootstrap mining (Blocks 1–199), KTDIP3 deterministic Masternode identity (4,200 KRISTA collateral), UPGRADE_FAIRNESS, and active MESCAL smart contracts (escrow, vesting, HTLC, Coin-Lock).',
    phase2: 'Phase 2: PoS & ADAM Consensus Integration',
    phase2Desc: 'Activation of Proof of Stake (PoS) block production alongside Cooperative ADAM (25% Producer [20% Staker + 5% Coord + fees] / 75% Active Validator Committee equal-pay split) with VRF 11-validator elections across 17 uniform algorithms at Block 200.',
    phase3: 'Phase 3: PoMBL v12 Multi-Algorithm Permutations',
    phase3Desc: 'Activation of Proof of Multi-Block Linkage (PoMBL v12) at Block 4,800 with 4,080 distinct 3-algorithm permutations (17×16×15) for ASIC/FPGA resistance following 0 KRISTA Open-Entry PoW seat #10 at Block 2,500.',
    phase4: 'Phase 4: Model D Equal-Pay Splits & PoBLS LLMQ Finality',
    phase4Desc: 'Full activation of the Model D economic engine (35% Passive MN, 40%/11 Equal-Pay Validator Committee [25.45% MN + 3.64% Coin-Lock + 10.91% Open PoW], 15% Producer [12% Staker + 3% Coord + fees], 10% Signer-Only Dynamic LLMQ [3/5–8/15, 1-block lag] + 50% Unclaimed Seat Burn) at Block 5,000.',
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
    adamBadge: '7+1+3 Dual-Track • 17 Algo VRF',
    adamDesc: 'A Decentralized Approach Model (ADAM), doğrulanabilir rastgele işlevler (VRF), döngüsel tohum ve 4.200:250:10 Adil Karekök Koordinatör VRF (en az %75 Masternode tabanıyla) ile her turda 7+1+3 Dual-Track komitesi (7 Masternode, 1 izole Coin-Lock, 3 Açık PoW) seçer. 17 tek geçişli algoritma ve 4.080 adet 3’lü algoritma permütasyonunu (Hamsi, Fugue, Shabal, Whirlpool, Haval-256 vb.) kullanır; X11KVS yalnızca PoW Kaydı için ayrılmıştır.',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'supranational/blst • BLS12-381',
    poblsDesc: 'Yüksek performanslı supranational/blst kütüphanesi ve KTDIP3 deterministik operatör anahtarlarıyla güçlendirilen PoBLS, 5.000. blokta dinamik BLS12-381 LLMQ kesinlik quorumları (3/5’ten 8/15’e döngüsel BFT imzacıları; yalnızca aktif imzacılara 1 blok gecikmeli ödül) ile devreye girer.',
    mescalTitle: 'MESCAL Akıllı Sözleşmeleri',
    mescalBadge: 'Sıfır Gaz Ücretli Görsel Sandbox VM',
    mescalDesc: 'Öngörülebilir dijital anlaşmalar için gaz ücreti olmayan deterministik görsel akıllı sözleşme katmanı. Doğrudan çekirdek cüzdan içinden 250 KRISTA Coin-Lock ve 10 KRISTA PoW-Lock (2.880 blok CLTV, 2.900 blok cüzdan tamponu) madenci kayıtlarını, 2.500. bloktan itibaren 0 KRISTA Açık PoW katılımını, emanet (escrow), hak ediş (vesting) ve HTLC takasını destekler.',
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
    masternodeReward: 'Pasif Masternode Kuyruğu (Havuzun %35’i)',
    validatorReward: 'Blok Üreticisi (Havuzun %15’i: %12 Staker + %3 Koord.)',
    devReward: 'Geliştirici Hazine Fonu (%7.0)',
    quorumReward: 'Aktif LLMQ Quorum (%10 Yalnızca İmzacı, 1 Blok Gecikmeli)',
    participantsReward: 'Kooperatif Doğrulayıcı Komitesi — 11 Eşit Koltuk (%40 / 11)',
    blockRewardTotal: 'Toplam Blok Ödülü',
    halvingStatus: 'Emisyon Dönemi',
    phaseTitle: 'Mainnet Konsensüs Aktivasyon Yol Haritası',
    phaseSubtitle: 'KristaTech ağının kademeli merkeziyetsizleşmesini yöneten deterministik blok yüksekliği kilometre taşları.',
    phase1: 'Aşama 1: Genesis, KTDIP3, UPGRADE_FAIRNESS ve MESCAL',
    phase1Desc: '1. blokta sıfır ön madencilik (0 Premine) ile Mainnet lansmanı, Blok 1–199 arası X11KVS başlangıç madenciliği, KTDIP3 deterministik Masternode (4.200 KRISTA teminat), UPGRADE_FAIRNESS ve aktif MESCAL akıllı sözleşmeleri (emanet, hak ediş, HTLC, Coin-Lock).',
    phase2: 'Aşama 2: PoS ve ADAM Konsensüs Entegrasyonu',
    phase2Desc: '200. blokta Hisse Kanıtı (PoS) blok üretimi ile VRF döngüsel tohum, 17 tek geçişli algoritmalı 11 doğrulayıcı komite seçimleri ve %25 Üretici [%20 Staker + %5 Koord. + ücretler] / %75 Aktif Komite (koltuk başı eşit) paylaşımını içeren ADAM protokolünün devreye alınması.',
    phase3: 'Aşama 3: PoMBL v12 Çoklu Algoritma Permütasyonları',
    phase3Desc: '2.500. blokta 0 KRISTA Açık PoW #10 koltuğunun ardından, 4.800. blokta ASIC/FPGA direnci için 4.080 benzersiz 3’lü algoritma permütasyonuyla (17×16×15) PoMBL v12 mekanizmasının aktif edilmesi.',
    phase4: 'Aşama 4: Model D Eşit Paylaşım ve PoBLS LLMQ Kesinliği',
    phase4Desc: '5.000. blokta Model D ödül dağılımının (%35 Pasif MN, %40/11 Eşit Ücretli Komite [%25,45 MN + %3,64 Coin-Lock + %10,91 Açık PoW], %15 Üretici [%12 Staker + %3 Koord. + ücretler], %10 Yalnızca İmzacı Dinamik LLMQ [3/5–8/15, 1 blok gecikmeli] + %50 Çözülmemiş Koltuk Yakımı) devreye alınması.',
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
  const rawLocaleCookie = useCookie<string>('kristatech_locale', {
    maxAge: 30 * 24 * 60 * 60, // 30 days
    sameSite: 'lax',
    path: '/',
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
