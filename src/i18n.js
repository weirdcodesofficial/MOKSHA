// en हमेशा लोड रहती है (default + fallback); hi आवश्यकता पड़ने पर dynamic import से आती है।
import EN from './locales/en.js';

export const LANG_STORAGE_KEY = 'moksha_lang';
export const SUPPORTED_LANGS = ['hi', 'en'];
export const DEFAULT_LANG = 'en';

let _currentLang = DEFAULT_LANG;
const _listeners = new Set();

// ── Locale tables ──
// जो भाषा लोड हो चुकी है वह यहाँ cache रहती है; दोबारा network नहीं जाता।
const _tables = { en: EN };
// en के अलावा हर भाषा का loader। नई भाषा जोड़ने पर बस यहाँ एक पंक्ति जोड़ें।
const LOADERS = {
    hi: () => import('./locales/hi.js'),
};
// locale लोड होते समय दूसरा switch रोकने के लिए
let _switching = false;

/**
 * दी गई भाषा की table लोड करता है। सफल होने पर true, विफल होने पर false।
 * कभी throw नहीं करता — offline/network error पर भी खेल चलता रहे।
 */
async function _ensureLoaded(lang) {
    if (_tables[lang]) return true;
    const loader = LOADERS[lang];
    if (!loader) return false;
    try {
       const mod = await loader();
        _tables[lang] = mod.default;
        return true;
    } catch (err) {
        console.warn(`[i18n] "${lang}" locale लोड नहीं हुई:`, err);
        return false;
    }
}

function _readStoredLang() {
    try {
        return localStorage.getItem(LANG_STORAGE_KEY);
    } catch (_) {
        return null;
    }
}

function _writeStoredLang(lang) {
    try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {
        // ignore
    }
}

function _normalizeLang(lang) {
    return SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
}

/**
 * सहेजी हुई भाषा पढ़कर उसकी locale लोड करता है।
 * लोड विफल हो तो English पर लौटता है और storage में कुछ नहीं लिखता।
 */
export async function initLang() {
    const wanted = _normalizeLang(_readStoredLang());
    _currentLang = (await _ensureLoaded(wanted)) ? wanted : DEFAULT_LANG;

    // import-समय पर बने modules (जैसे AudioManager) ने en में लिख दिया होगा;
    // सहेजी भाषा en से अलग हो तो उन्हें दोबारा बनाने का संकेत दें।
    if (_currentLang !== DEFAULT_LANG) {
        _listeners.forEach((fn) => {
            try { fn(_currentLang); } catch (_) { /* ignore */ }
        });
    }
    return _currentLang;
}

/** true अगर कोई भाषा-परिवर्तन अभी लोड हो रहा है (UI में toggle रोकने हेतु) */
export function isLangSwitching() {
    return _switching;
}

export function getLang() {
    return _currentLang;
}

/**
 * भाषा बदलता है: पहले locale लोड, फिर switch, फिर storage और listeners।
 * - लोड चलते समय आया दूसरा अनुरोध अनदेखा होता है।
 * - लोड विफल हो तो वर्तमान भाषा बनी रहती है और storage नहीं बदलता।
 * हमेशा अंत में सक्रिय भाषा लौटाता है (caller इसी से UI sync करे)।
 */
export async function setLang(lang) {
    const next = _normalizeLang(lang);
    if (next === _currentLang || _switching) return _currentLang;

    _switching = true;
    try {
        if (!(await _ensureLoaded(next))) return _currentLang;
       _currentLang = next;
        _writeStoredLang(next);
        _listeners.forEach((fn) => {
            try { fn(next); } catch (_) { /* ignore */ }
        });
    } finally {
        _switching = false;
    }
    return _currentLang;
}

export function onLangChange(fn) {
    if (typeof fn !== 'function') return () => {};
    _listeners.add(fn);
    return () => _listeners.delete(fn);
}

export function t(key, params = null) {
    let str = _tables[_currentLang]?.[key] ?? EN[key] ?? key;

    if (params) {
        str = str.replace(/\{(\w+)\}/g, (match, token) => (params[token]) !== undefined ? String(params[token]) : match);
    }
    return str;
}

export function tLines(key, params = null) {
    return t(key, params).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\n/g, '<br>');
}

export function resolveAlert(a) {
    return {
        icon:     a.icon ?? '',
        title:    a.titleKey    ? t(a.titleKey,    a.params) : (a.title    ?? ''),
        subtitle: a.subtitleKey ? t(a.subtitleKey, a.params) : (a.subtitle ?? ''),
    };
}

/**
 * [data-i18n-title] वाले सभी elements का tooltip वर्तमान भाषा में सेट करता है।
 * - title: हर element पर
 * - aria-label: सिर्फ़ <button> पर (icon-only बटन के लिए; बाकी में visible text है)
 */
export function applyTitles(root = document) {
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const text = t(el.dataset.i18nTitle);
        el.title = text;
        // icon-only controls (button, slider) के लिए aria-label भी सेट करो
        if (el.tagName === 'BUTTON' || el.tagName === 'INPUT') el.setAttribute('aria-label', text);        
    });
}