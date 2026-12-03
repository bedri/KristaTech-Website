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
    adamBadge: '10-Seat (5 Coin-Lock + 5 Free) • 17-Algo VRF',
    adamDesc: 'A Decentralized Approach Model (ADAM) enforces KTIP-0016 3-tier role separation (strictly excluding 4,200 KRISTA Masternodes from minerPool) alongside an MN-only VRF Coordinator (ADAM_MN_COORD_V6, ADAM_VRF_KEY_MATURITY=100, 45s XOR fallback) and a 10-seat non-MN miner committee (5 Coin-Lock 250 KRISTA CLTV with 100+ conf inputs + 5 permanent Free Entry 0 KRISTA seats using adaptive 15–19 bit HashX11KVS, 20-block challenge freshness, 240-block lease, cap 150, bidirectional spillover, threshold 5→3) across 17 uniform single-pass algorithms and 4,080 3-algorithm permutations (Hamsi, Fugue, Shabal, Whirlpool, Haval-256, and more).',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'KTDIP3 • O(1) BLST LLMQ • BIP324',
    poblsDesc: 'Powered by supranational/blst, KTDIP3 deterministic operator keys (wallet.dat mnmeta), and BIP324 encrypted P2P v2 transport, PoBLS activates at Block 200 (UPGRADE_MODELD) with O(1) 99-byte aggregated BLS12-381 LLMQ finality quorums (5→9→11→15 Masternodes, floor(2N/3)+1 from 4-of-5 to 11-of-15, 25s slot-aligned anti-equivocation), 35% signer-only lag-1 "KTLQ" receipts (Block 201+; scaling M/25 when M < 25 with 0% inflation) accrued in KTIP-0015 rewarddb, and updated MN PoSe scoring (-5 recovery for verified signers & active coordinator, 0 LLMQ omission penalty, +5 only for missed primary coordinator, 120-block revive cooldown).',
    mescalTitle: 'MESCAL Smart Contracts',
    mescalBadge: 'MESCAL v2 • SegWit & Taproot (kt1p...)',
    mescalDesc: 'A deterministic MESCAL v2 engine with full BIP-141/341 SegWit (kt1q...), native witness Taproot (kt1p... Bech32m), Tapscript OP_CHECKSIGADD multi-sig, and CScript (CMescal) delivering predictable byte-sized fees without gas wars. Powered by the in-wallet 3-pane JSON/YAML visual designer and BIP174 PSBT, natively supporting 250 KRISTA Coin-Lock registrations (2,880-block CLTV + 20-block wallet buffer), Block 1+ permanent 0 KRISTA Free Entry PoW, M-of-N vaults, time-locks, linear vesting (CSV), and HTLC atomic swaps.',
    specsTitle: 'Protocol Specifications & Participation Tiers',
    specsSubtitle: 'Deterministic chain parameters, cryptographic primitives, and network participation requirements enforced at the consensus layer.',
    chainParamsTitle: 'Consensus & Chain Parameters',
    nodeTiersTitle: 'Network Participation & Collateral Tiers',
    tokenomicsTitle: 'Model D Cryptoeconomics & Reward Splits',
    tokenomicsSubtitle: 'Predictable monetary policy with zero premine, a strict 210M hard cap, KTIP-0016 45/35/20 Model D splits (with M < 25 early-MN LLMQ ramp-in), zero-UTXO OP_RETURN <"KTBRN"> burns, and KTIP-0015 rewarddb auto-flush.',
    calculatorTitle: 'Interactive Block Reward & Split Simulator',
    calculatorDesc: 'Simulate exact block subsidies and protocol-enforced Model D recipient splits across any block height from Genesis to long-term maturity.',
    blockHeight: 'Target Block Height',
    calcBtn: 'Calculate Splits',
    masternodeReward: 'Passive Masternode Queue (10% of Pool • rewarddb)',
    validatorReward: 'Block Producer (20% of Pool: 17% Staker + 3% MN Coord)',
    devReward: 'Developer Treasury Fund (7.0% • 240-Block Epoch)',
    quorumReward: 'Active LLMQ Quorum (35% Signer-Only, M/25 Ramp, Lag-1 KTLQ)',
    participantsReward: 'ADAM 10-Seat Miner Committee (35%+ / 10 = 3.50%/seat: 5 Coin-Lock + 5 Free)',
    blockRewardTotal: 'Total Block Subsidy',
    halvingStatus: 'Emission Epoch',
    phaseTitle: 'Mainnet Consensus Activation Roadmap',
    phaseSubtitle: 'Deterministic block-height milestones governing the progressive decentralization of the KristaTech network.',
    phase1: 'Phase 1: BASE_NETWORK — SegWit/Taproot, KTDIP3, Adaptive PoW & rewarddb',
    phase1Desc: 'Consolidated BASE_NETWORK rules from Block 1: zero premine, X11KVS bootstrap mining (1–199), full BIP-141/341 SegWit (kt1q...) & native witness Taproot (kt1p...), BIP-152 v2 wtxid compact blocks, UTXO Hygiene (OP_RETURN <"KTBRN"> zero-UTXO burn, 240-block epoch base treasury), Adaptive Registration PoW (15–19 bit HashX11KVS, 20-block challenge, 240-block lease, cap 150), KTDIP3 (wallet.dat mnmeta, 4,200 KRISTA), BIP324 P2P v2, KTIP-0015 rewarddb auto-flush (4.20 KRISTA threshold, 24h), and MESCAL v2.',
    phase2: 'Phase 2: UPGRADE_MODELD — KTIP-0016 3-Tier Roles & 45/35/20 Model D',
    phase2Desc: 'Consolidated UPGRADE_MODELD activation at Block 200: PoMBL v12 (4,080 3-algo permutations), KTIP-0016 3-tier role separation (4,200 MN / 250 Coin-Lock / 0 Free Entry) & 45/35/20 net splits (10% Passive MN + 35% Signer-Only O(1) BLS LLMQ [4/5–11/15 BFT, M/25 ramp when M < 25, lag-1 KTLQ at Block 201], 35%+ 10-seat ADAM Miners [5 Coin-Lock + 5 Free = 3.50%/seat steady-state, threshold 5→3], 20% Producer [17% Staker + 3% MN Coord + 100% fees]), ADAM_MN_COORD_V6 MN-only Coordinator (45s fallback), and 50/50 OP_RETURN <"KTBRN"> Burn / Accrued Treasury.',
    phase3: 'Phase 3: PoS 600-Confirmation Staking Maturity (Live PoL 3x)',
    phase3Desc: 'At Block 601, outputs matured over 600 confirmations under UPGRADE_MODELD Stake Min Depth v2 unlock full Cooperative PoS block production (17% immediate Staker + 100% tx fees + 3% accrued MN Coord via rewarddb, Live self-renewing PoL 3x) alongside dynamic LLMQ quorum scaling.',
    phase4: 'Phase 4: Quarterly Decay Epochs & 210M Hard Cap',
    phase4Desc: 'Beginning at Block 259,202, block subsidies smoothly step down by -2.15% every 259,200 blocks (~90 days) from 17 KRISTA (Block 2+) toward the ~204.95M supply asymptote beneath the strict 210M hard cap, with proportional KTIP-0015 rewarddb auto-flush threshold scaling.',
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
    adamBadge: '10 Koltuk (5 Coin-Lock + 5 Ücretsiz) • 17-Algo VRF',
    adamDesc: 'A Decentralized Approach Model (ADAM), KTIP-0016 3 katmanlı rol ayrımını (4.200 KRISTA Masternode’ları minerPool dışına çıkararak), yalnızca MN tabanlı VRF Koordinatörünü (ADAM_MN_COORD_V6, ADAM_VRF_KEY_MATURITY=100, 45 sn XOR yedek devri) ve 10 koltuklu MN-dışı madenci komitesini (100+ onaylı girdili 5 Coin-Lock 250 KRISTA CLTV + uyarlanabilir 15–19 bit HashX11KVS, 20 blok tazelik, 240 blok kiralama ve 150 kapasiteli 5 kalıcı Ücretsiz 0 KRISTA koltuğu; çift yönlü taşma, eşik 5→3) 17 tek geçişli algoritma ve 4.080 adet 3’lü permütasyonla (Hamsi, Fugue, Shabal, Whirlpool, Haval-256 vb.) çalıştırır.',
    poblsTitle: 'Proof of BLS (PoBLS)',
    poblsBadge: 'KTDIP3 • O(1) BLST LLMQ • BIP324',
    poblsDesc: 'Yüksek performanslı supranational/blst kütüphanesi, KTDIP3 deterministik operatör anahtarları (wallet.dat mnmeta) ve BIP324 şifreli P2P v2 ile güçlendirilen PoBLS, 200. blokta (UPGRADE_MODELD) O(1) 99 baytlık birleşik BLS12-381 LLMQ kesinlik quorumları (5→9→11→15 MN, floor(2N/3)+1 ile 4-of-5’ten 11-of-15’e, 25 sn slot-hizalı çifte imza koruması), KTIP-0015 rewarddb’de biriken 1 blok gecikmeli yalnızca imzacıya %35 "KTLQ" makbuzu (Blok 201+; M < 25 iken %0 enflasyonla M/25 kademeli geçiş) ve güncellenmiş MN PoSe puanlamasıyla (doğrulanmış imzacılar ve aktif koordinatör için -5 iyileşme, LLMQ ihmal cezası 0, yalnızca kaçırılan birincil koordinatöre +5, 120 blok diriltme beklemesi) devreye girer.',
    mescalTitle: 'MESCAL Akıllı Sözleşmeleri',
    mescalBadge: 'MESCAL v2 • SegWit & Taproot (kt1p...)',
    mescalDesc: 'Tam BIP-141/341 SegWit (kt1q...), yerel tanık Taproot (kt1p... Bech32m), Tapscript OP_CHECKSIGADD çoklu imza ve CScript (CMescal) ile gaz açık artırması olmadan öngörülebilir ücretler sunan deterministik MESCAL v2 motoru. Cüzdan içi 3 panelli JSON/YAML görsel tasarımcı ve BIP174 PSBT ile 250 KRISTA Coin-Lock kayıtlarını (2.880 blok CLTV + 20 blok cüzdan tamponu), 1. bloktan itibaren kalıcı 0 KRISTA Ücretsiz PoW katılımını, M-of-N kasa, zaman kilidi, doğrusal hak ediş (CSV) ve HTLC atomik takaslarını destekler.',
    specsTitle: 'Protokol Teknik Özellikleri ve Katılım Katmanları',
    specsSubtitle: 'Konsensüs katmanında zorunlu kılınan deterministik zincir parametreleri, kriptografik ilkeller ve ağ katılım gereksinimleri.',
    chainParamsTitle: 'Konsensüs ve Zincir Parametreleri',
    nodeTiersTitle: 'Ağ Katılımı ve Teminat Katmanları',
    tokenomicsTitle: 'Model D Kripto-Ekonomi ve Ödül Dağılımı',
    tokenomicsSubtitle: 'Sıfır ön madencilik (0 Premine), 210 Milyon arz sınırı, KTIP-0016 %45/%35/%20 Model D payları (M < 25 erken MN LLMQ kademeli geçişi dahil), sıfır-UTXO OP_RETURN <"KTBRN"> yakımı ve KTIP-0015 rewarddb otomatik aktarımı.',
    calculatorTitle: 'Etkileşimli Blok Ödülü ve Dağılım Simülatörü',
    calculatorDesc: 'Genesis bloğundan uzun vadeli emisyon dönemlerine kadar istediğiniz blok yüksekliğinde protokol tarafından uygulanan net Model D ödül paylarını simüle edin.',
    blockHeight: 'Hedef Blok Yüksekliği',
    calcBtn: 'Oranları Hesapla',
    masternodeReward: 'Pasif Masternode Kuyruğu (Havuzun %10’u • rewarddb)',
    validatorReward: 'Blok Üreticisi (Havuzun %20’si: %17 Staker + %3 MN Koord.)',
    devReward: 'Geliştirici Hazine Fonu (%7.0 • 240-Blok Dönem)',
    quorumReward: 'Aktif LLMQ Quorum (%35 Yalnızca İmzacı, M/25 Kademeli, Gecikmeli KTLQ)',
    participantsReward: 'ADAM 10 Koltuklu Madenci Komitesi (%35+ / 10 = %3,50/koltuk: 5 Coin-Lock + 5 Ücretsiz)',
    blockRewardTotal: 'Toplam Blok Ödülü',
    halvingStatus: 'Emisyon Dönemi',
    phaseTitle: 'Mainnet Konsensüs Aktivasyon Yol Haritası',
    phaseSubtitle: 'KristaTech ağının kademeli merkeziyetsizleşmesini yöneten deterministik blok yüksekliği kilometre taşları.',
    phase1: 'Aşama 1: BASE_NETWORK — SegWit/Taproot, KTDIP3, Uyarlanabilir PoW ve rewarddb',
    phase1Desc: '1. bloktan itibaren konsolide BASE_NETWORK kuralları: sıfır ön madencilik, X11KVS başlangıç madenciliği (1–199), tam BIP-141/341 SegWit (kt1q...) ve yerel tanık Taproot (kt1p...), BIP-152 v2 wtxid kompakt bloklar, UTXO Hijyeni (OP_RETURN <"KTBRN"> sıfır-UTXO yakım, 240 blok dönemlik temel hazine), Uyarlanabilir Kayıt PoW (15–19 bit HashX11KVS, 20 blok tazelik, 240 blok kiralama, 150 kapasite), KTDIP3 (wallet.dat mnmeta, 4.200 KRISTA), BIP324 P2P v2, KTIP-0015 rewarddb otomatik aktarım (4,20 KRISTA eşiği, 24 saat) ve MESCAL v2.',
    phase2: 'Aşama 2: UPGRADE_MODELD — KTIP-0016 3 Katmanlı Roller ve %45/%35/%20 Model D',
    phase2Desc: '200. blokta konsolide UPGRADE_MODELD aktivasyonu: PoMBL v12 (4.080 adet 3’lü algo permütasyonu), KTIP-0016 3 katmanlı rol ayrımı (4.200 MN / 250 Coin-Lock / 0 Ücretsiz) ve %45/%35/%20 net dağılım (%10 Pasif MN + %35 Yalnızca İmzacı O(1) BLS LLMQ [4/5–11/15 BFT, M < 25 iken M/25 kademeli geçiş, 201. blokta gecikmeli KTLQ], %35+ 10 koltuklu ADAM Madencileri [5 Coin-Lock + 5 Ücretsiz = %3,50/koltuk denge durumu, eşik 5→3], %20 Üretici [%17 Staker + %3 MN Koord. + %100 ücretler]), ADAM_MN_COORD_V6 yalnızca MN Koordinatörü (45 sn yedek) ve %50/%50 OP_RETURN <"KTBRN"> Yakım / Birikimli Hazine.',
    phase3: 'Aşama 3: PoS 600-Onay Staking Olgunluğu (Canlı PoL 3x)',
    phase3Desc: '601. blokta, UPGRADE_MODELD Stake Min Depth v2 kapsamında 600-onay olgunluğunu tamamlayan çıktılarla dinamik LLMQ eşliğinde tam Kooperatif PoS blok üretimi (%17 anında Staker + %100 işlem ücretleri + rewarddb’de biriken %3 MN Koord., kendini yenileyen Canlı PoL 3x) başlar.',
    phase4: 'Aşama 4: Çeyreklik Emisyon Azaltımı ve 210M Arz Sınırı',
    phase4Desc: '259.202. bloktan itibaren blok ödülleri, 210 Milyon arz tavanı altındaki ~204,95M asimptota doğru her 259.200 blokta (~90 günde bir) 17 KRISTA (Blok 2+) seviyesinden -%2,15 azalırken KTIP-0015 rewarddb otomatik aktarım eşiği de orantılı olarak güncellenir.',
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
