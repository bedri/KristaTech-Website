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
    adamDesc: 'A Decentralized Approach Model (ADAM) utilizes Verifiable Random Functions (VRF), a rolling-seed state machine, and 4,200:250:10 Proportional Capital VRF Coordinator elections (ADAM_FAIR_COORD_V4, ≥75% Masternode floor) to select a 7+1+3 Dual-Track committee (7 Masternodes, 1 strictly isolated Coin-Lock, 2 Funded 10 KRISTA PoW-Lock + 1 permanent 0 KRISTA Open PoW) across 17 uniform single-pass algorithms and 4,080 3-algorithm permutations (Hamsi, Fugue, Shabal, Whirlpool, Haval-256, and more; X11KVS is reserved for PoW Registration).',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'KTDIP3 • BLS12-381 • BIP324',
    poblsDesc: 'Powered by the high-performance supranational/blst library, KTDIP3 deterministic operator keys (wallet.dat mnmeta, retiring masternode.conf), and BIP324 encrypted P2P v2 transport, PoBLS activates at Block 5,000 alongside dynamic BLS12-381 LLMQ finality quorums (3-of-5 up to 8-of-15 rotating BFT signers, with signer-only 1-block-lag 10% rewards and -5/+5 PoSe scoring).',
    mescalTitle: 'MESCAL Smart Contracts',
    mescalBadge: 'MESCAL v2 • Taproot (kt1p...) • PSBT',
    mescalDesc: 'A deterministic MESCAL v2 Taproot (kt1p... Bech32m) and CScript (CMescal) smart contract engine with predictable byte-sized fees and zero gas wars. Powered by the in-wallet 3-pane JSON/YAML visual designer and BIP174 PSBT, natively supporting Coin-Lock (250 KRISTA) and Funded PoW-Lock (10 KRISTA) miner registrations (2,880-block CLTV + 20-block wallet buffer), Block 2,500+ permanent 0 KRISTA Open-Entry PoW, M-of-N vaults, time-locks, linear vesting (CSV), and HTLC atomic swaps.',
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
    phase1Desc: 'Mainnet launch at Block 1 with zero premine, X11KVS bootstrap mining (Blocks 1–199), KTDIP3 deterministic Masternode identity (wallet.dat mnmeta, 4,200 KRISTA collateral), BIP324 P2P v2 transport, UPGRADE_FAIRNESS, and active MESCAL v2 Taproot (kt1p...) smart contracts (escrow, vesting, HTLC, Coin-Lock).',
    phase2: 'Phase 2: PoS & ADAM Consensus Integration',
    phase2Desc: 'Activation of Proof of Stake (PoS) block production alongside Cooperative ADAM (25% Producer [20% Staker + 5% Coord + fees] / 75% Active Validator Committee equal-pay split) with VRF 11-validator elections across 17 uniform algorithms at Block 200.',
    phase3: 'Phase 3: PoMBL v12 Multi-Algorithm Permutations',
    phase3Desc: 'Activation of Proof of Multi-Block Linkage (PoMBL v12) at Block 4,800 with 4,080 distinct 3-algorithm permutations (17×16×15) for ASIC/FPGA resistance following 0 KRISTA Open-Entry PoW seat #10 at Block 2,500.',
    phase4: 'Phase 4: Model D Equal-Pay Splits & PoBLS LLMQ Finality',
    phase4Desc: 'Full activation of the Model D economic engine (35% Passive MN, 40%/11 Equal-Pay Validator Committee [25.45% MN + 3.64% Coin-Lock + 10.91% Open PoW], 15% Producer [12% Staker with 600-conf maturity from Block 5,001+ + 3% Coord + 100% fees], 10% Signer-Only Dynamic LLMQ [3/5–8/15, 1-block lag, -5/+5 PoSe] + 50% Unclaimed Seat Burn) at Block 5,000.',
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
    adamDesc: 'A Decentralized Approach Model (ADAM), doğrulanabilir rastgele işlevler (VRF), döngüsel tohum ve 4.200:250:10 Orantılı Teminat VRF (ADAM_FAIR_COORD_V4, en az %75 Masternode tabanıyla) ile her turda 7+1+3 Dual-Track komitesi (7 Masternode, 1 izole Coin-Lock, 2 Fonlu 10 KRISTA PoW-Lock + 1 kalıcı 0 KRISTA Açık PoW) seçer. 17 tek geçişli algoritma ve 4.080 adet 3’lü algoritma permütasyonunu (Hamsi, Fugue, Shabal, Whirlpool, Haval-256 vb.) kullanır; X11KVS yalnızca PoW Kaydı için ayrılmıştır.',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'KTDIP3 • BLS12-381 • BIP324',
    poblsDesc: 'Yüksek performanslı supranational/blst kütüphanesi, KTDIP3 deterministik operatör anahtarları (wallet.dat mnmeta ile masternode.conf emekli) ve BIP324 şifreli P2P v2 ile güçlendirilen PoBLS, 5.000. blokta dinamik BLS12-381 LLMQ kesinlik quorumları (3/5’ten 8/15’e döngüsel BFT imzacıları; yalnızca aktif imzacılara 1 blok gecikmeli %10 ödül ve -5/+5 PoSe puanlaması) ile devreye girer.',
    mescalTitle: 'MESCAL Akıllı Sözleşmeleri',
    mescalBadge: 'MESCAL v2 • Taproot (kt1p...) • PSBT',
    mescalDesc: 'Gaz açık artırması olmayan deterministik MESCAL v2 Taproot (kt1p... Bech32m) ve CScript (CMescal) akıllı sözleşme motoru. Cüzdan içi 3 panelli JSON/YAML görsel tasarımcı ve BIP174 PSBT ile 250 KRISTA Coin-Lock ve 10 KRISTA Fonlu PoW-Lock (2.880 blok CLTV + 20 blok cüzdan tamponu) madenci kayıtlarını, 2.500. bloktan itibaren kalıcı 0 KRISTA Açık PoW katılımını, M-of-N kasa, zaman kilidi, doğrusal hak ediş (CSV) ve HTLC atomik takaslarını destekler.',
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
    phase1Desc: '1. blokta sıfır ön madencilik (0 Premine) ile Mainnet lansmanı, Blok 1–199 arası X11KVS başlangıç madenciliği, KTDIP3 deterministik Masternode (wallet.dat mnmeta, 4.200 KRISTA teminat), BIP324 şifreli P2P v2, UPGRADE_FAIRNESS ve aktif MESCAL v2 Taproot (kt1p...) akıllı sözleşmeleri (emanet, hak ediş, HTLC, Coin-Lock).',
    phase2: 'Aşama 2: PoS ve ADAM Konsensüs Entegrasyonu',
    phase2Desc: '200. blokta Hisse Kanıtı (PoS) blok üretimi ile VRF döngüsel tohum, 17 tek geçişli algoritmalı 11 doğrulayıcı komite seçimleri ve %25 Üretici [%20 Staker + %5 Koord. + ücretler] / %75 Aktif Komite (koltuk başı eşit) paylaşımını içeren ADAM protokolünün devreye alınması.',
    phase3: 'Aşama 3: PoMBL v12 Çoklu Algoritma Permütasyonları',
    phase3Desc: '2.500. blokta 0 KRISTA Açık PoW #10 koltuğunun ardından, 4.800. blokta ASIC/FPGA direnci için 4.080 benzersiz 3’lü algoritma permütasyonuyla (17×16×15) PoMBL v12 mekanizmasının aktif edilmesi.',
    phase4: 'Aşama 4: Model D Eşit Paylaşım ve PoBLS LLMQ Kesinliği',
    phase4Desc: '5.000. blokta Model D ödül dağılımının (%35 Pasif MN, %40/11 Eşit Ücretli Komite [%25,45 MN + %3,64 Coin-Lock + %10,91 Açık PoW], %15 Üretici [%12 Staker (Blok 5.001+ 600 blok olgunluk) + %3 Koord. + %100 ücretler], %10 Yalnızca İmzacı Dinamik LLMQ [3/5–8/15, 1 blok gecikmeli, -5/+5 PoSe] + %50 Çözülmemiş Koltuk Yakımı) devreye alınması.',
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
