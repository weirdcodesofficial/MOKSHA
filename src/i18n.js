import EN from './locales/en.js';
export const LANG_STORAGE_KEY = 'moksha_lang';
export const SUPPORTED_LANGS = ['hi', 'en'];
export const DEFAULT_LANG = 'en';
let _currentLang = DEFAULT_LANG;
const _listeners = new Set();
const _tables = { en: EN };
const LOADERS = {
    hi: () => import('./locales/hi.js'),
};
let _switching = false;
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
    }
}
function _normalizeLang(lang) {
    return SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
}
export async function initLang() {
    const wanted = _normalizeLang(_readStoredLang());
    _currentLang = (await _ensureLoaded(wanted)) ? wanted : DEFAULT_LANG;
    if (_currentLang !== DEFAULT_LANG) {
        _listeners.forEach((fn) => {
            try { fn(_currentLang); } catch (_) {}
        });
    }
    return _currentLang;
}
export function isLangSwitching() {
    return _switching;
}
export function getLang() {
    return _currentLang;
}
export async function setLang(lang) {
    const next = _normalizeLang(lang);
    if (next === _currentLang || _switching) return _currentLang;
    _switching = true;
    try {
        if (!(await _ensureLoaded(next))) return _currentLang;
       _currentLang = next;
        _writeStoredLang(next);
        _listeners.forEach((fn) => {
            try { fn(next); } catch (_) {}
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
export function applyTitles(root = document) {
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const text = t(el.dataset.i18nTitle);
        el.title = text;
        if (el.tagName === 'BUTTON' || el.tagName === 'INPUT') el.setAttribute('aria-label', text);        
    });
}