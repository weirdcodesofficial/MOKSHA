// scripts/split-locales.mjs
// एक-बार की script: src/i18n.js के STRINGS को src/locales/{hi,en}.js में बाँटती है।
// चलाएँ: node scripts/split-locales.mjs   (प्रोजेक्ट root से)
import fs from 'node:fs';

const I18N_PATH = 'src/i18n.js';
const lines = fs.readFileSync(I18N_PATH, 'utf8').split('\n');

// ── सुरक्षा-जाँच: अपेक्षित संरचना न मिले तो कुछ न बदलें ──
const expect = (idx, re, what) => {
    if (!re.test(lines[idx] ?? '')) {
        console.error(`✗ पंक्ति ${idx + 1} पर "${what}" नहीं मिला: ${JSON.stringify(lines[idx])}`);
        process.exit(1);
    }
};
expect(4,   /^const STRINGS = \{/, 'const STRINGS = {');
expect(5,   /^\s*hi:\s*\{/,        'hi: {');
expect(282, /^\s*\},/,             'hi का समापन');
expect(283, /^\s*en:\s*\{/,        'en: {');
expect(554, /^\s*\},/,             'en का समापन');
expect(555, /^\};/,                'STRINGS का समापन');

/** body (अंदर की पंक्तियाँ) से locale module का पाठ बनाता है */
const build = (label, body) =>
    `// src/locales/${label}.js — ${label === 'hi' ? 'हिंदी' : 'English'} locale\n` +
    `// Key-set दोनों locale में समान रहना चाहिए: node scripts/check-locales.mjs\n` +
    `export default {\n${body.join('\n')}\n};\n`;

fs.mkdirSync('src/locales', { recursive: true });
fs.writeFileSync('src/locales/hi.js', build('hi', lines.slice(6, 282)));    // पंक्ति 7..282
fs.writeFileSync('src/locales/en.js', build('en', lines.slice(284, 554)));  // पंक्ति 285..554

// ── i18n.js से पंक्ति 5..556 (पूरा STRINGS) हटाएँ ──
lines.splice(4, 552);
fs.writeFileSync(I18N_PATH, lines.join('\n'));
console.log('✓ src/locales/hi.js, src/locales/en.js बने; i18n.js से STRINGS हटा।');