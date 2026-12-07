// scripts/check-locales.mjs
// hi और en locale की keys और {placeholder} मिलाती है। अंतर पर exit code 1।
// चलाएँ: node scripts/check-locales.mjs
import fs from 'node:fs';

/** locale फ़ाइल (सिर्फ़ `export default {...};`) को बिना build के object में बदलता है */
function loadLocale(path) {
    const src = fs.readFileSync(path, 'utf8')
        .replace(/^[\s\S]*?export default/, '')   // header टिप्पणियाँ + export हटाएँ
        .replace(/;\s*$/, '');
    return new Function(`return (${src});`)();
}

const en = loadLocale('src/locales/en.js');
const hi = loadLocale('src/locales/hi.js');

/** स्ट्रिंग के सभी {token} नाम, क्रमबद्ध */
const tokens = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

/**
 * जानबूझकर खाली रखे गए मान (शास्त्र-नियम E-1: श्लोक मूल देवनागरी में रहता है,
 * इसलिए हिंदी में अलग अन्वयार्थ नहीं)। नई ऐसी key हो तो यहीं जोड़ें।
 */
const INTENTIONAL_EMPTY = {
    en: new Set(['alert.kripaSimple.subtitle']),
    hi: new Set([
        'alert.kripaSimple.subtitle',
        'tutorial.move.meaning', 'tutorial.jaapa.meaning', 'tutorial.tunnel.meaning',
        'tutorial.praarabdha.meaning', 'tutorial.paapa.meaning', 'tutorial.punya.meaning',
        'tutorial.naama.meaning', 'tutorial.kripa.meaning', 'tutorial.jyoti.meaning',
        'tutorial.shankha.meaning', 'tutorial.chakravaata.meaning', 'tutorial.paapaMaya.meaning',
    ]),
};

let failed = false;

const report = (msg) => { console.error('✗ ' + msg); failed = true; };

for (const k of Object.keys(en)) if (!(k in hi)) report(`hi में key नहीं: ${k}`);
for (const k of Object.keys(hi)) if (!(k in en)) report(`en में key नहीं: ${k}`);
for (const k of Object.keys(en)) {
    if (!(k in hi)) continue;
    if (!String(en[k]).trim() && !INTENTIONAL_EMPTY.en.has(k)) report(`en में खाली मान: ${k}`);
    if (!String(hi[k]).trim() && !INTENTIONAL_EMPTY.hi.has(k)) report(`hi में खाली मान: ${k}`);
    if (tokens(en[k]) !== tokens(hi[k])) report(`{placeholder} बेमेल: ${k}`);
}

console.log(`en: ${Object.keys(en).length} keys, hi: ${Object.keys(hi).length} keys`);
if (failed) process.exit(1);
console.log('✓ दोनों locale समान हैं।');