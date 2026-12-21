import { t } from './i18n.js';
const TUTORIAL_STORAGE_KEY = 'moksha_tutorial_seen';
const PAAPA_STORAGE_KEY = 'moksha_paapa_seen';
const PAAPA_CARD = {
    shloka: 'काम एष क्रोध एष रजोगुणसमुद्भवः।\nमहाशनो महापाप्मा विद्ध्येनमिह वैरिणम्॥',
};
const PUNYA_STORAGE_KEY = 'moksha_punya_seen';
const PUNYA_CARD = {
    shloka: 'ते तं भुक्त्वा स्वर्गलोकं विशालं\nक्षीणे पुण्ये मर्त्यलोकं विशन्ति।',
};
const NAAMA_STORAGE_KEY = 'moksha_naama_seen';
const NAAMA_CARD = {
    shloka: 'यज्ञानां जपयज्ञोऽस्मि स्थावराणां हिमालयः।',
};
const KRIPA_STORAGE_KEY = 'moksha_kripa_seen';
const KRIPA_CARD = {
    shloka: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥',
};
const JYOTI_STORAGE_KEY = 'moksha_jyoti_seen';
const JYOTI_CARD = {
    shloka: 'तेषामेवानुकम्पार्थमहमज्ञानजं तमः।\nनाशयाम्यात्मभावस्थो ज्ञानदीपेन भास्वता॥',
};
const SHANKHA_STORAGE_KEY = 'moksha_shankha_seen';
const SHANKHA_CARD = {
    shloka: 'स घोषो धार्तराष्ट्राणां हृदयानि व्यदारयत्।\nनभश्च पृथिवीं चैव तुमुलो व्यनुनादयन्॥',
};
const CHAKRAVAATA_STORAGE_KEY = 'moksha_chakravaata_seen';
const CHAKRAVAATA_CARD = {
    shloka: 'इन्द्रियाणां हि चरतां यन्मनोऽनुविधीयते।\nतदस्य हरति प्रज्ञां वायुर्नावमिवाम्भसि॥',
};
function _readSeen(key) {
    try { return localStorage.getItem(key) === '1'; } catch (_) { return false; }
}
function _writeSeen(key) {
    try { localStorage.setItem(key, '1'); } catch (_) {}
}
const EVENT_SEEN_KEY_PREFIX = 'moksha_tutorial_event_seen_';
const TUTORIAL_EVENT_CARDS = {
    paapaMaya: {
        shloka: 'दैवी ह्येषा गुणमयी मम माया दुरत्यया।',
    },
};
const TUTORIAL_STEPS = [
    {
        id: 'move',
        shloka: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।',
        forceSpawn: null,
        dismissToComplete: false,
    },
    {
        id: 'maya',
        shloka: 'मायाजालमिदं विश्वं मोहयत्यखिलं जगत्।',
        forceSpawn: null,
        dismissToComplete: false,
    },
    {
        id: 'jaapa',
        shloka: 'नाम जपत मंगल दिसि दसहूँ।',
        forceSpawn: { type: 'naama', xRatio: 0.5, yRatio: 0.12 },
        dismissToComplete: false,
    },
    {
        id: 'tunnel',
        shloka: 'भक्त्या मामभिजानाति यावान्यश्चास्मि तत्त्वतः।',
        forceSpawn: null,
        dismissToComplete: false,
    },
    {
        id: 'praarabdha',
        shloka: 'भोगेन क्षीयते पापं, तपसा क्षीयते मलः।',
        forceSpawn: null,
        dismissToComplete: true,
    },
];
const STEP_FOCUS = {
    move:  { touch: ['arrowleft', 'arrowright'], gyro: true, player: true },
    maya:  { world: ['naama'], hud: ['naama'] },
    jaapa: { touch: ['space'], player: true, hud: ['naama'] },
};
const CTX_FOCUS = {
    paapa:       { world: ['ashuvha'], player: true, hud: ['paap'] },
    punya:       { world: ['shuvha'], touch: ['s', 'arrowdown'], hud: ['punya'] },
    naama:       { world: ['naama'], touch: ['space'], hud: ['naama'] },
    kripa:       { world: ['kripa'], hud: ['kripa'] },
    jyoti:       { world: ['jyoti'], touch: ['b'], hud: ['jyoti'] },
    shankha:     { world: ['shankha'], touch: ['y'], hud: ['shankha'] },
    chakravaata: { world: ['chakravaata'], player: true, hud: ['paap'] },
};
const CTX_AFTERGLOW_MS = 30000;
const CTX_FOCUS_GRACE_MS = 400;
const SPAWN_AFTER_CARD_MS = 1500;
const TUTORIAL_SPAWN_GAP_MS = 2500;
const _pulling = (s, type) => s.mayaPool.some(m => m.active && m.type === type && m.isPulling);
const CTX_PENDING = {
    paapa:       s => _pulling(s, 'ashuvha'),
    punya:       s => s.punyaPending || _pulling(s, 'shuvha'),
    naama:       s => !s.isNaamaJaapa && _pulling(s, 'naama'),
    kripa:       s => s.mayaPool.some(m => m.active && m.type === 'kripa'),
    jyoti:       s => !s.glowRings?.jyoti?.active,
    shankha:     s => !s.glowRings?.shankha?.active,
    chakravaata: s => s.mayaPool.some(m => m.active && m.type === 'chakravaata'),
};
export class TutorialManager {
    constructor(forceSpawnFn, canvasWidth = 480, canvasHeight = 800) {
        this._forceSpawn  = forceSpawnFn;
        this._cw          = canvasWidth;
        this._ch          = canvasHeight;
        this._step        = 0;
        this._cardVisible = false;
        this._done        = false;
        this._initialPlayerX = null;
        this._naamaJaapaUsed = false;
        this._eventCardId = null;
        this._eventSeen   = new Set();
        this._tunnelEntered  = false;
        this._waitingForAntimaCharana = false;
        this._waitingForPraarabdha = false;     
        this._ctxCard   = null;
        this._paapaSeen = _readSeen(PAAPA_STORAGE_KEY);
        this._punyaSeen = _readSeen(PUNYA_STORAGE_KEY);           
        this._naamaSeen = _readSeen(NAAMA_STORAGE_KEY);
        this._kripaSeen = _readSeen(KRIPA_STORAGE_KEY);
        this._jyotiSeen = _readSeen(JYOTI_STORAGE_KEY);
        this._shankhaSeen = _readSeen(SHANKHA_STORAGE_KEY);
        this._chakravaataSeen = _readSeen(CHAKRAVAATA_STORAGE_KEY);
        this._afterFocus = null;
        this._waitingForCtxIntro = false;
        this._spawnBlockedUntil = 0;
        this._emptySince = 0;
    }
    start(playerX) {
        this._ctxCard   = null;
        this._paapaSeen = _readSeen(PAAPA_STORAGE_KEY);
        this._punyaSeen = _readSeen(PUNYA_STORAGE_KEY);        
        this._naamaSeen = _readSeen(NAAMA_STORAGE_KEY);
        this._kripaSeen = _readSeen(KRIPA_STORAGE_KEY);
        this._jyotiSeen = _readSeen(JYOTI_STORAGE_KEY);
        this._shankhaSeen = _readSeen(SHANKHA_STORAGE_KEY);
        this._chakravaataSeen = _readSeen(CHAKRAVAATA_STORAGE_KEY);
        this._eventCardId = null;
        this._afterFocus  = null;
        this._waitingForCtxIntro = false;
        this._spawnBlockedUntil = 0;
        this._emptySince = 0;
        if (localStorage.getItem(TUTORIAL_STORAGE_KEY) === '1') {
            this._done = true;
            return;
        }
        this._initialPlayerX = playerX;
        this._done        = false;
        this._step        = 0;
        this._cardVisible = true;
    }
    triggerPaapaCard() {
        if (this._paapaSeen || this._ctxCard || this._cardVisible) return false;
        if (this._waitingForCtxIntro && !this._punyaSeen) return false;
        this._ctxCard   = 'paapa';
        this._paapaSeen = true;
        _writeSeen(PAAPA_STORAGE_KEY);
        return true;
    }
    triggerPunyaCard() {
        if (this._punyaSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard   = 'punya';
        this._punyaSeen = true;
        _writeSeen(PUNYA_STORAGE_KEY)
        return true;
    }
    triggerNaamaCard() {
        if (this._naamaSeen || this._ctxCard || this._cardVisible) return false;
        if (!this._done && !this._waitingForCtxIntro) return false;
        if (this._waitingForCtxIntro && !(this._punyaSeen && this._paapaSeen)) return false;
        this._ctxCard   = 'naama';
        this._naamaSeen = true;
        _writeSeen(NAAMA_STORAGE_KEY);
        return true;
    }
    triggerKripaCard() {
        if (this._kripaSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard   = 'kripa';
        this._kripaSeen = true;
        _writeSeen(KRIPA_STORAGE_KEY);
        return true;
    }
    triggerJyotiCard() {
        console.log('[jyoti-card]', { seen: this._jyotiSeen, ctx: this._ctxCard, vis: this._cardVisible });
        if (this._jyotiSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard   = 'jyoti';
        this._jyotiSeen = true;
        _writeSeen(JYOTI_STORAGE_KEY);
        return true;
    }
    triggerShankhaCard() {
        if (this._shankhaSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard     = 'shankha';
        this._shankhaSeen = true;
        _writeSeen(SHANKHA_STORAGE_KEY);
        return true;
    }
    triggerChakravaataCard() {
        if (this._chakravaataSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard         = 'chakravaata';
        this._chakravaataSeen = true;
        _writeSeen(CHAKRAVAATA_STORAGE_KEY);
        return true;
    }
    _isCardSeenForType(type) {
        switch (type) {
            case 'ashuvha':     return this._paapaSeen;
            case 'shuvha':      return this._punyaSeen;
            case 'naama':       return this._naamaSeen;
            case 'kripa':       return this._kripaSeen;
            case 'jyoti':       return this._jyotiSeen;
            case 'shankha':     return this._shankhaSeen;
            case 'chakravaata': return this._chakravaataSeen;
            default:            return true;
        }
    }
    canSpawnMaya(mayaPool) {
        if (this.hasActiveCard()) return false;
        if (performance.now() < this._spawnBlockedUntil) return false;
        if (!this._done && this._emptySince !== 0
            && performance.now() - this._emptySince < TUTORIAL_SPAWN_GAP_MS) return false;
        if (!this._done && this._step < TUTORIAL_STEPS.findIndex(s => s.id === 'maya')) return false;
        if (!this._done && this._waitingForCtxIntro
            && this._punyaSeen && this._paapaSeen && this._naamaSeen) return false;
        const strict = !this._done;
        for (let i = 0; i < mayaPool.length; i++) {
            const m = mayaPool[i];
            if (!m.active) continue;
            if (strict || !this._isCardSeenForType(m.type)) return false;
        }
        return true;
    }
    nextUnseenType() {
        if (this._done) return null;
        const order = ['shuvha', 'ashuvha', 'naama', 'shankha', 'jyoti', 'chakravaata', 'kripa'];
        for (const type of order) {
            if (!this._isCardSeenForType(type)) return type;
        }
        return null;
    }
    dismiss() {
        if (this._ctxCard) {
            this._afterFocus = { id: this._ctxCard, until: performance.now() + CTX_AFTERGLOW_MS, lostAt: 0 };
            this._spawnBlockedUntil = performance.now() + SPAWN_AFTER_CARD_MS;
            this._ctxCard = null;
            return;
        }
        if (this._eventCardId !== null) {
            this._eventCardId = null;
            return;
        }
        if (this._done || !this._cardVisible) return;
        const step = TUTORIAL_STEPS[this._step];
        if (step.dismissToComplete) {
            this.skip();
            return;
        }
        this._cardVisible = false;
        if (step.id === 'maya') {
            if (!this._punyaSeen || !this._paapaSeen || !this._naamaSeen) {
                this._waitingForCtxIntro = true;
            } else {
                this._onStepComplete();
            }
        }
        this._spawnBlockedUntil = performance.now() + SPAWN_AFTER_CARD_MS;
        if (step.forceSpawn) {
            const { type, xRatio, yRatio } = step.forceSpawn;
            this._forceSpawn(
                type,
                Math.round(this._cw * xRatio),
                Math.round(this._ch * yRatio)
            );
        }
    }
    skip() {
        if (this._ctxCard) { this._ctxCard = null; return; }
        if (this._eventCardId !== null) {
            this._eventCardId = null;
            return;
        }
        if (this._done) return;
        this._waitingForCtxIntro = false;
        this._done        = true;
        this._cardVisible = false;
        try {
            localStorage.setItem(TUTORIAL_STORAGE_KEY, '1');
        } catch (_) {
        }
    }
    checkCompletion(state) {
        if (this._done || this._cardVisible) return;
        if (state.mayaActive) this._emptySince = 0;
        else if (this._emptySince === 0) this._emptySince = performance.now();
        if (this._waitingForAntimaCharana) {
            if (state.antimaCharanaStarted) {
                this._waitingForAntimaCharana = false;
                this._cardVisible = true;
            }
            return;
        }
        if (this._waitingForCtxIntro) {
            if (this._punyaSeen && this._paapaSeen && this._naamaSeen && !state.mayaActive) {
                this._waitingForCtxIntro = false;
                if (TUTORIAL_STEPS[this._step].id === 'maya') this._onStepComplete();
                else this._cardVisible = true;
            }
            return;
        }
        if (this._waitingForPraarabdha) {
            if (state.praarabdha >= 1) {
                this._waitingForPraarabdha = false;
                this._cardVisible = true;
            }
            return;
        }
        switch (TUTORIAL_STEPS[this._step].id) {
            case 'move': {
                if (this._initialPlayerX === null) {
                    this._initialPlayerX = state.player.x;
                }
                if (Math.abs(state.player.x - this._initialPlayerX) >= 40) {
                    this._onStepComplete();
                }
                break;
            }
            case 'maya': {
                if (state.sanchitaNaama >= 1) {
                    this._onStepComplete();
                }
                break;
            }
            case 'jaapa': {
                if (state.isNaamaJaapa && !this._naamaJaapaUsed) {
                    this._naamaJaapaUsed = true;
                    this._onStepComplete();
                }
                break;
            }
            case 'tunnel': {
                if (state.playerInTunnel && !this._tunnelEntered) {
                this._tunnelEntered = true;
                    this._onStepComplete();
                }
                break;
            }
            case 'praarabdha':
                break;
        }
    }
    isSlowMode() {
        return (!this._done && this._cardVisible) || this._ctxCard !== null;
    }
    hasActiveCard() {
        return (!this._done && this._cardVisible) || this._ctxCard !== null;
    }
    getFocus(state) {
        if (this.hasActiveCard()) return this._cardFocus();
        if (this._afterFocus) {
            const af  = this._afterFocus;
            const now = performance.now();
            const pending = (state && CTX_PENDING[af.id]) ? CTX_PENDING[af.id](state) : true;

            if (pending) {
                af.lostAt = 0;
            } else if (af.lostAt === 0) {
                af.lostAt = now;
            }
            const finished = (af.lostAt !== 0 && now - af.lostAt > CTX_FOCUS_GRACE_MS);
            if (!finished && now < af.until) {
                return CTX_FOCUS[af.id] ?? null;
            }
            this._afterFocus = null;
        }
        if (!this._done && !this._waitingForCtxIntro) {
            const f = STEP_FOCUS[TUTORIAL_STEPS[this._step]?.id];
            if (f) return f;
        }
        return null;
    }
    _cardFocus() {
        if (this._ctxCard) return CTX_FOCUS[this._ctxCard] ?? null;
        if (this._eventCardId !== null) return null;
        if (!this._done && this._cardVisible) {
            return STEP_FOCUS[TUTORIAL_STEPS[this._step]?.id] ?? null;
        }
        return null;
    }
    allowedSpawnType() {
        if (this._done || !this._waitingForCtxIntro) return null;
        if (!this._punyaSeen) return 'shuvha';
        if (!this._paapaSeen) return 'ashuvha';
        if (!this._naamaSeen) return 'naama';
        return null;
    }
    isDone() {
        return this._done;
    }
    getCurrentCard() {
        if (!this.hasActiveCard()) return null;

        if (this._ctxCard === 'paapa') {
            return {
                shloka:        PAAPA_CARD.shloka,
                shlokaCredit:  t('tutorial.paapa.credit'),
                shlokaMeaning: t('tutorial.paapa.meaning'),
                task:          t('tutorial.paapa.task'),
                hint:          t('tutorial.paapa.hint'),
                badge:         '🥀',
                icon:          '🥀',
            };
        }
        if (this._ctxCard === 'punya') {
            return {
                shloka:        PUNYA_CARD.shloka,
                shlokaCredit:  t('tutorial.punya.credit'),
                shlokaMeaning: t('tutorial.punya.meaning'),
                task:          t('tutorial.punya.task'),
                hint:          t('tutorial.punya.hint'),
                badge:         '🌿',
                icon:          '🌿',
            };
        }        
        if (this._ctxCard === 'naama') {
            return {
                shloka:        NAAMA_CARD.shloka,
                shlokaCredit:  t('tutorial.naama.credit'),
                shlokaMeaning: t('tutorial.naama.meaning'),
                task:          t('tutorial.naama.task'),
                hint:          t('tutorial.naama.hint'),
                badge:         '🕉️',
                icon:          '🕉️',
            };
        }
        if (this._ctxCard === 'kripa') {
            return {
                shloka:        KRIPA_CARD.shloka,
                shlokaCredit:  t('tutorial.kripa.credit'),
                shlokaMeaning: t('tutorial.kripa.meaning'),
                task:          t('tutorial.kripa.task'),
                hint:          t('tutorial.kripa.hint'),
                badge:         '✋',
                icon:          '✋',
            };
        }
        if (this._ctxCard === 'jyoti') {
            return {
                shloka:        JYOTI_CARD.shloka,
                shlokaCredit:  t('tutorial.jyoti.credit'),
                shlokaMeaning: t('tutorial.jyoti.meaning'),
                task:          t('tutorial.jyoti.task'),
                hint:          t('tutorial.jyoti.hint'),
                badge:         '🪔',
                icon:          '🪔',
            };
        }
        if (this._ctxCard === 'shankha') {
            return {
                shloka:        SHANKHA_CARD.shloka,
                shlokaCredit:  t('tutorial.shankha.credit'),
                shlokaMeaning: t('tutorial.shankha.meaning'),
                task:          t('tutorial.shankha.task'),
                hint:          t('tutorial.shankha.hint'),
                badge:         '🐚',
                icon:          '🐚',
            };
        }
        if (this._ctxCard === 'chakravaata') {
            return {
                shloka:        CHAKRAVAATA_CARD.shloka,
                shlokaCredit:  t('tutorial.chakravaata.credit'),
                shlokaMeaning: t('tutorial.chakravaata.meaning'),
                task:          t('tutorial.chakravaata.task'),
                hint:          t('tutorial.chakravaata.hint'),
                badge:         '🌀',
                icon:          '🌀',
            };
        }
        if (this._eventCardId !== null) {
            const ev = TUTORIAL_EVENT_CARDS[this._eventCardId];
            return {
                shloka:        ev.shloka,
                shlokaCredit:  t(`tutorial.${this._eventCardId}.credit`),
                shlokaMeaning: t(`tutorial.${this._eventCardId}.meaning`),
                task:          t(`tutorial.${this._eventCardId}.task`),
                hint:          t(`tutorial.${this._eventCardId}.hint`),
                stepNumber:    null,
                totalSteps:    null,
                isEvent:       true,
            };
        }
        const step = TUTORIAL_STEPS[this._step];
        return {
            shloka:        step.shloka,
            shlokaCredit:  t(`tutorial.${step.id}.credit`),
            shlokaMeaning: t(`tutorial.${step.id}.meaning`),
            task:          t(`tutorial.${step.id}.task`),
            hint:          t(`tutorial.${step.id}.hint`),
            stepNumber:   this._step + 1,
            totalSteps:   TUTORIAL_STEPS.length,
        };
    }
    resize(w, h) {
        this._cw = w;
        this._ch = h;
    }
    triggerEvent(id) {
        if (!TUTORIAL_EVENT_CARDS[id]) return false;
        if (this._eventCardId !== null) return false;
        if (!this._done && this._cardVisible) return false;
        if (this._isEventSeen(id)) return false;

        this._eventCardId = id;
        this._markEventSeen(id);
        return true;
    }
    _isEventSeen(id) {
        if (this._eventSeen.has(id)) return true;
        try {
            if (localStorage.getItem(EVENT_SEEN_KEY_PREFIX + id) === '1') {
                this._eventSeen.add(id);
                return true;
            }
        } catch (_) {
        }
        return false;
    }
    _markEventSeen(id) {
        this._eventSeen.add(id);
        try {
            localStorage.setItem(EVENT_SEEN_KEY_PREFIX + id, '1');
        } catch (_) {
        }
    }
    _onStepComplete() {
        this._step++;
        this._naamaJaapaUsed = false;
        this._tunnelEntered  = false;
        this._initialPlayerX = null;

        if (this._step >= TUTORIAL_STEPS.length) {
            this.skip();
            return;
        }
        if (TUTORIAL_STEPS[this._step].id === 'tunnel') {
            this._waitingForAntimaCharana = true;
            this._cardVisible = false;
            return;
        }
        if (TUTORIAL_STEPS[this._step].id === 'praarabdha') {
            this._waitingForPraarabdha = true;
            this._cardVisible = false;
            return;
        }
        if (TUTORIAL_STEPS[this._step].id === 'jaapa'
            && (!this._punyaSeen || !this._paapaSeen || !this._naamaSeen)) {
            this._waitingForCtxIntro = true;
            this._cardVisible = false;
            return;
        }
        this._cardVisible = true;
    }
}