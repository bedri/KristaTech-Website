import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const rootDir = resolve(import.meta.dirname, '..')
const appVue = readFileSync(resolve(rootDir, 'app/app.vue'), 'utf8')
const indexVue = readFileSync(resolve(rootDir, 'app/pages/index.vue'), 'utf8')
const mainCss = readFileSync(resolve(rootDir, 'app/assets/css/main.css'), 'utf8')
const nuxtConfig = readFileSync(resolve(rootDir, 'nuxt.config.ts'), 'utf8')

describe('Template Security, Accessibility & Brand Compliance (app/app.vue & app/pages/index.vue)', () => {
  it('contains zero dangerous DOM sinks (v-html, innerHTML, outerHTML, document.write, eval)', () => {
    const dangerousPatterns = [
      /\bv-html\b/,
      /\.innerHTML\b/,
      /\.outerHTML\b/,
      /\bdocument\.write\s*\(/,
      /\beval\s*\(/,
      /\bsetHTMLUnsafe\s*\(/
    ]
    for (const pattern of dangerousPatterns) {
      assert.doesNotMatch(appVue, pattern, `app/app.vue must not match ${pattern}`)
      assert.doesNotMatch(indexVue, pattern, `app/pages/index.vue must not match ${pattern}`)
    }
  })

  it('enforces rel="noopener noreferrer" on every external target="_blank" link', () => {
    for (const [name, content] of [
      ['app/app.vue', appVue],
      ['app/pages/index.vue', indexVue]
    ] as const) {
      const anchorTags = content.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []
      assert.ok(anchorTags.length > 0, `Expected external links in ${name}`)
      for (const tag of anchorTags) {
        assert.match(
          tag,
          /rel="noopener noreferrer"/,
          `External link in ${name} is missing rel="noopener noreferrer": ${tag}`
        )
      }
    }
  })

  it('marks all decorative inline SVGs with aria-hidden="true"', () => {
    for (const [name, content] of [
      ['app/app.vue', appVue],
      ['app/pages/index.vue', indexVue]
    ] as const) {
      const svgTags = content.match(/<svg\b[^>]*>/g) || []
      assert.ok(svgTags.length > 0, `Expected inline SVGs in ${name}`)
      for (const tag of svgTags) {
        assert.match(tag, /aria-hidden="true"/, `SVG in ${name} is missing aria-hidden="true": ${tag}`)
      }
    }
  })

  it('includes accessible skip link, focusable main landmark, and color-scheme metadata', () => {
    assert.match(appVue, /href="#main-content"/)
    assert.match(appVue, /<main[\s\S]*?id="main-content"[\s\S]*?tabindex="-1"/)
    assert.match(appVue, /name:\s*'color-scheme'/)
    assert.match(appVue, /content:\s*'light dark'/)
  })

  it('preserves logo brand hex colors (#7695CD and #F5897C) and reduced-motion fallbacks in CSS', () => {
    assert.match(mainCss, /#7695cd/i)
    assert.match(mainCss, /#f5897c/i)
    assert.match(mainCss, /@media\s*\(prefers-reduced-motion:\s*reduce\)/)
    assert.match(mainCss, /@supports\s+not\s*\(scrollbar-color:\s*auto\)/)
  })

  it('keeps fonts self-hosted without third-party font imports and gates Nuxt DevTools by explicit opt-in', () => {
    assert.equal(mainCss.includes('fonts.googleapis.com'), false)
    assert.equal(mainCss.includes('fonts.gstatic.com'), false)
    assert.match(nuxtConfig, /NUXT_DEVTOOLS\s*===\s*'true'/)
  })

  it('uses slot-indexed key on BLS Threshold Lottery committee pills to prevent duplicate-key DOM orphaning', () => {
    assert.match(indexVue, /v-for="\(node,\s*idx\)\s+in\s+selectedCommittee"\s+[^>]*:key="idx"/)
    assert.doesNotMatch(indexVue, /v-for="node in selectedCommittee"[\s\S]{0,80}:key="node"/)
  })

  it('keeps MESCAL technical CScript code collapsed behind a progressive <details> disclosure', () => {
    assert.match(indexVue, /<details\s+class="mescal-code-details/)
  })

  it('aligns app templates with Core v2.6.0.0, KTIP-0016, KTIP-0015, SegWit/Taproot, KTDIP3, BIP324 & MESCAL v2 without stale protocol specs', () => {
    const combinedMarkup = `${appVue}\n${indexVue}`
    for (const stalePattern of [
      /karekök/i,
      /quadratic/i,
      /65:16:4/,
      /65:8:2/,
      /Asset Minting/i,
      /OP_MESCAL_HEADER/,
      /v1\.5\.7\.0/,
      /v1\.5\.8\.0/,
      /v2\.0\.0\.1/,
      /v2\.3\.0\.0/,
      /v2\.3\.1\.0/,
      /v2\.5\.0\.0/,
      /71001/,
      /71008/,
      /71009/,
      /3\/5–8\/15/,
      /3-of-5/,
      /35 \/ 40 \/ 15 \/ 10/,
      /50\/30\/20/,
      /%50\/%30\/%20/,
      /6 Coin-Lock/i,
      /4 Free/i,
      /4 Ücretsiz/i,
      /cap 240/i,
      /240 kapasite/i,
      /25\.45%/,
      /25,45/,
      /40%\/11/,
      /%40\/11/,
      /60%\/15/,
      /%60\/15/,
      /9-Tab/i,
      /9 Sekme/i,
      /7\+1\+3/,
      /8\+2\+3\+2/,
      /15[ -]Seat/i,
      /15 Koltuk/i,
      /ADAM_FAIR_COORD_V4/,
      /ADAM_FAIR_COORD_V5/,
      /V4 M-4 PoSe/,
      /PoW-Lock/i,
      /250 \/ 10/,
      /Option A/i,
      /Seçenek A/i,
      /UPGRADE_HARDENING/,
      /UPGRADE_FAIRNESS/,
      /UPGRADE_STAKE_MIN_DEPTH/,
      /KTIP 01–14/,
      /Pre-Model D/i,
      /Model D Öncesi/i,
      /4[.,]800/,
      /5[.,]000(?!0)/,
      /5[.,]001/,
      /spork/i
    ]) {
      assert.doesNotMatch(combinedMarkup, stalePattern, `Markup must not contain stale spec: ${stalePattern}`)
    }

    for (const requiredTerm of [
      'v2.6.0.0',
      'Proto 71012',
      '45/35/20',
      'KTIP-0016',
      'KTIP-0015',
      'rewarddb',
      'ADAM_MN_COORD_V6',
      '4/5–11/15',
      'KTLQ',
      'OP_RETURN <"KTBRN">',
      'OP_CHECKSIGADD',
      'kt1q',
      'kt1p',
      'MORE ▾',
      'Pin advanced tabs to top bar',
      'BIP324',
      'wallet.dat',
      'KTIP 01–16',
      'PoL 3x'
    ]) {
      assert.ok(combinedMarkup.includes(requiredTerm), `Expected required protocol term in markup: ${requiredTerm}`)
    }
  })
})
