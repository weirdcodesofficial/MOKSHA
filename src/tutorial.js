/**
 * ============================================================
 * src/tutorial.js — मोक्ष TutorialManager
 * ============================================================
 *
 * गुरु-दीक्षा प्रणाली — नए खिलाड़ी को 5 चरणों में
 * Vedic mechanics सिखाती है।
 *
 * ── Architecture ────────────────────────────────────────────
 *  • engine.js / state.js को IMPORT नहीं करती।
 *  • engine state को बाहर से snapshot के रूप में पढ़ती है
 *    (checkCompletion(state) call via main.js)।
 *  • _forceSpawnMaya callback → main.js से inject होता है।
 *  • localStorage key: 'moksha_tutorial_seen'
 *
 * ── Steps ───────────────────────────────────────────────────
 *  0: move      — पंखुड़ी हिलाओ
 *  1: maya      — naama माया पहचानो
 *  2: jaapa     — नाम-जाप करो (ENTER)
 *  3: tunnel    — भक्ति-मार्ग में जाओ
 *  4: praarabdha — प्रारब्ध ज्ञान (info card, dismiss = complete)
 *
 * ── main.js में उपयोग ────────────────────────────────────────
 *  import { TutorialManager } from './tutorial.js';
 *  const tutorial = new TutorialManager(engine._forceSpawnMaya.bind(engine));
 *  tutorial.start(engine.player.x);
 *
 *  // gameLoop में:
 *  tutorial.checkCompletion(engine.getRenderState());
 *  const dtMod = tutorial.isSlowMode() ? dt * 0.3 : dt;
 *
 *  // draw() में:
 *  if (tutorial.hasActiveCard()) Renderer.drawTutorialCard(ctx, tutorial.getCurrentCard());
 *
 *  // ENTER keydown:
 *  tutorial.dismiss();
 *
 *  // ESC keydown (tutorial skip):
 *  if (!tutorial.isDone()) { tutorial.skip(); return; }
 * ============================================================
 */
import { t } from './i18n.js';
// ── localStorage key ─────────────────────────────────────────
const TUTORIAL_STORAGE_KEY = 'moksha_tutorial_seen';
/** पाप-माया की संदर्भ-दीक्षा — एक बार ही दिखे (मुख्य tutorial से स्वतंत्र) */
const PAAPA_STORAGE_KEY = 'moksha_paapa_seen';

/** पाप-माया card — श्लोक मूल देवनागरी में, कभी अनूदित नहीं (नियम E-1) */
const PAAPA_CARD = {
    shloka: 'काम एष क्रोध एष रजोगुणसमुद्भवः।\nमहाशनो महापाप्मा विद्ध्येनमिह वैरिणम्॥',
};

/** पुण्य-माया की संदर्भ-दीक्षा — एक बार ही दिखे (मुख्य tutorial से स्वतंत्र) */
const PUNYA_STORAGE_KEY = 'moksha_punya_seen';

/** पुण्य-माया card — श्लोक मूल देवनागरी में, कभी अनूदित नहीं (नियम E-1) — गीता ९.२१ */
const PUNYA_CARD = {
    shloka: 'ते तं भुक्त्वा स्वर्गलोकं विशालं\nक्षीणे पुण्ये मर्त्यलोकं विशन्ति।',
};

/** नाम-माया की संदर्भ-दीक्षा — एक बार ही दिखे (मुख्य tutorial से स्वतंत्र) */
const NAAMA_STORAGE_KEY = 'moksha_naama_seen';

/** नाम-माया card — श्लोक मूल देवनागरी में, कभी अनूदित नहीं (नियम E-1) — गीता १०.२५ (अंश) */
const NAAMA_CARD = {
    shloka: 'यज्ञानां जपयज्ञोऽस्मि स्थावराणां हिमालयः।',
};

/** कृपा-माया की संदर्भ-दीक्षा — एक बार ही दिखे (मुख्य tutorial से स्वतंत्र) */
const KRIPA_STORAGE_KEY = 'moksha_kripa_seen';

/** कृपा-माया card — श्लोक मूल देवनागरी में, कभी अनूदित नहीं (नियम E-1) — गीता १८.६६ */
const KRIPA_CARD = {
    shloka: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥',
};

/** ज्योति-माया की संदर्भ-दीक्षा — एक बार ही दिखे (मुख्य tutorial से स्वतंत्र) */
const JYOTI_STORAGE_KEY = 'moksha_jyoti_seen';

/** ज्योति-माया card — श्लोक मूल देवनागरी में, कभी अनूदित नहीं (नियम E-1) — गीता १०.११ */
const JYOTI_CARD = {
    shloka: 'तेषामेवानुकम्पार्थमहमज्ञानजं तमः।\nनाशयाम्यात्मभावस्थो ज्ञानदीपेन भास्वता॥',
};

/** शंख-माया की संदर्भ-दीक्षा — एक बार ही दिखे (मुख्य tutorial से स्वतंत्र) */
const SHANKHA_STORAGE_KEY = 'moksha_shankha_seen';

/** शंख-माया card — श्लोक मूल देवनागरी में, कभी अनूदित नहीं (नियम E-1) — गीता १.१९ */
const SHANKHA_CARD = {
    shloka: 'स घोषो धार्तराष्ट्राणां हृदयानि व्यदारयत्।\nनभश्च पृथिवीं चैव तुमुलो व्यनुनादयन्॥',
};

/** चक्रवात की संदर्भ-दीक्षा — एक बार ही दिखे (मुख्य tutorial से स्वतंत्र) */
const CHAKRAVAATA_STORAGE_KEY = 'moksha_chakravaata_seen';

/** चक्रवात card — श्लोक मूल देवनागरी में, कभी अनूदित नहीं (नियम E-1) — गीता २.६७ */
const CHAKRAVAATA_CARD = {
    shloka: 'इन्द्रियाणां हि चरतां यन्मनोऽनुविधीयते।\nतदस्य हरति प्रज्ञां वायुर्नावमिवाम्भसि॥',
};

function _readSeen(key) {
    try { return localStorage.getItem(key) === '1'; } catch (_) { return false; }
}
function _writeSeen(key) {
    try { localStorage.setItem(key, '1'); } catch (_) { /* private mode — ignore */ }
}

// ── Event-triggered cards ────────────────────────────────────
// क्रमिक steps से अलग: किसी घटना (event) पर, हर खिलाड़ी को केवल एक बार।
// हर event का अपना localStorage key — ताकि tutorial पूरा/skip होने पर भी
// यह कार्ड पहली बार अवश्य दिखे।
const EVENT_SEEN_KEY_PREFIX = 'moksha_tutorial_event_seen_';

// कार्ड का पाठ (credit/meaning/task/hint) i18n.js में tutorial.<id>.* से आता है।
const TUTORIAL_EVENT_CARDS = {
    paapaMaya: {
        shloka: 'दैवी ह्येषा गुणमयी मम माया दुरत्यया।',   // गीता ७.१४ (पूर्वार्ध)
    },
};

// ── Step definitions ─────────────────────────────────────────
// हर step में:
//   id           — unique identifier
//   forceSpawn   — { type, xRatio, yRatio } | null
//                  xRatio/yRatio: canvas के fraction में position
//                  (0.5, 0.4 = canvas center से थोड़ा ऊपर)
//   dismissToComplete — true: dismiss ही completion है (step 4)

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
        forceSpawn: null,   // कार्ड बंद होने पर परिचय-चरण शुरू होता है: punya → paapa → naama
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
        dismissToComplete: true,   // dismiss = tutorial complete
    },
];

// ── Focus नक्शा — action phase में कौन-सी वस्तु हाइलाइट हो ──────────────
// touch : touch बटन की data-key (नाम-जप का बटन data-key="space" है, ' ' नहीं)
// gyro  : true → #gyro-btn भी हाइलाइट
// player: true → खिलाड़ी की देह पर वलय
// world : mayaPool के type — इन माया-वस्तुओं पर वलय
// hud   : HUD stat-line के id (main.js की ui object के नाम: naama, punya, paap …)
const STEP_FOCUS = {
    move:  { touch: ['arrowleft', 'arrowright'], gyro: true, player: true },
    maya:  { world: ['naama'], hud: ['naama'] },
    jaapa: { touch: ['space'], player: true, hud: ['naama'] },   // नाम-जप = Space
};

// संदर्भ-card (_ctxCard id) → dismiss के बाद की afterglow
const CTX_FOCUS = {
    paapa:       { world: ['ashuvha'], player: true, hud: ['paap'] },
    punya:       { world: ['shuvha'], touch: ['s', 'arrowdown'], hud: ['punya'] },   // वैराग्य = S / ↓ / गेमपैड X
    naama:       { world: ['naama'], touch: ['space'], hud: ['naama'] },
    kripa:       { world: ['kripa'], hud: ['kripa'] },
    jyoti:       { world: ['jyoti'], touch: ['b'], hud: ['jyoti'] },
    shankha:     { world: ['shankha'], touch: ['y'], hud: ['shankha'] },
    chakravaata: { world: ['chakravaata'], player: true, hud: ['paap'] },   // टकराव → अशुभ कर्म +1
};

/** सुरक्षा-सीमा (ms): क्रिया कभी न हो (जैसे वैकल्पिक शंख) तो भी हाइलाइट इतने बाद बंद */
const CTX_AFTERGLOW_MS = 30000;

/** "लंबित" संकेत इतनी देर लगातार false रहे, तभी क्रिया पूर्ण मानें (एक-frame के झटके से बचाव) */
const CTX_FOCUS_GRACE_MS = 400;

/** कार्ड बंद होने के बाद अगली वस्तु spawn होने से पहले का ठहराव (ms); 0 = बंद */
const SPAWN_AFTER_CARD_MS = 1500;

/** क्रमिक tutorial में: स्क्रीन खाली होने के बाद अगली माया आने से पहले का न्यूनतम अंतर (ms); 0 = बंद */
const TUTORIAL_SPAWN_GAP_MS = 2500;

// संदर्भ-card के बाद: जब तक यह true लौटाए, क्रिया लंबित है → हाइलाइट रहे।
// s = main.js का focus-snapshot: { mayaPool, isNaamaJaapa, glowRings, punyaPending }
const _pulling = (s, type) => s.mayaPool.some(m => m.active && m.type === type && m.isPulling);
const CTX_PENDING = {
    paapa:       s => _pulling(s, 'ashuvha'),                       // खिंचाव चलने तक
    punya:       s => s.punyaPending || _pulling(s, 'shuvha'),      // 3-सेकंड काउंटर / खिंचाव
    naama:       s => !s.isNaamaJaapa && _pulling(s, 'naama'),      // जाप होने तक
    kripa:       s => s.mayaPool.some(m => m.active && m.type === 'kripa'),
    jyoti:       s => !s.glowRings?.jyoti?.active,                  // ज्योति (B) सक्रिय होने तक
    shankha:     s => !s.glowRings?.shankha?.active,                // शंख (Y) सक्रिय होने तक
    chakravaata: s => s.mayaPool.some(m => m.active && m.type === 'chakravaata'),
};

// ── TutorialManager ──────────────────────────────────────────

export class TutorialManager {

    /**
     * @param {Function} forceSpawnFn — engine._forceSpawnMaya.bind(engine)
     *        signature: (type, x, y) → void
     * @param {number}   canvasWidth  — canvas pixel width
     * @param {number}   canvasHeight — canvas pixel height
     */
    constructor(forceSpawnFn, canvasWidth = 480, canvasHeight = 800) {
        /** inject किया गया spawn callback */
        this._forceSpawn  = forceSpawnFn;
        this._cw          = canvasWidth;
        this._ch          = canvasHeight;

        /** current step index (0–4) */
        this._step        = 0;

        /** क्या card अभी visible है (action phase = false) */
        this._cardVisible = false;

        /** tutorial पूरा हुआ या skip हुआ */
        this._done        = false;

        /** step 0 के action phase में initial player X latch */
        this._initialPlayerX = null;

        /** step 2 के लिए — naam-jaap latch flag */
        this._naamaJaapaUsed = false;

        /** event card: अभी खुली card की id (null = कोई नहीं) */
        this._eventCardId = null;

        /** इस session में दिखाई जा चुकी event cards (localStorage का in-memory cache) */
        this._eventSeen   = new Set();

        /** step 3 के लिए — tunnel latch flag */
        this._tunnelEntered  = false;
        /** step 3 के लिए — antimaCharana शुरू होने की प्रतीक्षा */
        this._waitingForAntimaCharana = false;
        /** step 4 के लिए — पहला प्रारब्ध मिलने की प्रतीक्षा */
        this._waitingForPraarabdha = false;     

        /** संदर्भ-card — null | 'paapa'। steps से स्वतंत्र, _done होने पर भी चल सकता है */
        this._ctxCard   = null;
        this._paapaSeen = _readSeen(PAAPA_STORAGE_KEY);
        this._punyaSeen = _readSeen(PUNYA_STORAGE_KEY);           
        this._naamaSeen = _readSeen(NAAMA_STORAGE_KEY);
        this._kripaSeen = _readSeen(KRIPA_STORAGE_KEY);
        this._jyotiSeen = _readSeen(JYOTI_STORAGE_KEY);
        this._shankhaSeen = _readSeen(SHANKHA_STORAGE_KEY);
        this._chakravaataSeen = _readSeen(CHAKRAVAATA_STORAGE_KEY);

        /** संदर्भ-card बंद होने के बाद की afterglow — null | { id, until } */
        this._afterFocus = null;

        /** move के बाद: punya → paapa की दीक्षा चल रही है, 'maya' card अभी रुका है */
        this._waitingForCtxIntro = false;

        /** इस समय (performance.now) तक कोई नई वस्तु spawn नहीं होगी */
        this._spawnBlockedUntil = 0;

        /** स्क्रीन कब खाली हुई (performance.now); 0 = अभी माया मौजूद है */
        this._emptySince = 0;
    }

    // ── Public API ───────────────────────────────────────────

    /**
     * Tutorial शुरू करो।
     * localStorage check → already seen है तो immediately done।
     * @param {number} playerX — initial player X (step 0 baseline)
     */
    start(playerX) {
        this._ctxCard   = null;
        this._paapaSeen = _readSeen(PAAPA_STORAGE_KEY);
        this._punyaSeen = _readSeen(PUNYA_STORAGE_KEY);        
        this._naamaSeen = _readSeen(NAAMA_STORAGE_KEY);
        this._kripaSeen = _readSeen(KRIPA_STORAGE_KEY);
        this._jyotiSeen = _readSeen(JYOTI_STORAGE_KEY);
        this._shankhaSeen = _readSeen(SHANKHA_STORAGE_KEY);
        this._chakravaataSeen = _readSeen(CHAKRAVAATA_STORAGE_KEY);
        // engine.reset() के बाद कोई अधूरा event card न बचे
        this._eventCardId = null;
        this._afterFocus  = null;   // पुरानी हाइलाइट न बचे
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
        this._cardVisible = true;   // पहला card तुरंत दिखाओ
    }
    /**
     * पहली बार पाप-माया खिंचने पर बुलाएँ (हर frame सुरक्षित — idempotent)।
     * @returns {boolean} — true: card अभी खुला (caller touch-sync करे)
     */
    triggerPaapaCard() {
        if (this._paapaSeen || this._ctxCard || this._cardVisible) return false;
        // परिचय-चरण में क्रम: punya पहले। उससे पहले की paapa पर कार्ड नहीं।
        if (this._waitingForCtxIntro && !this._punyaSeen) return false;
        this._ctxCard   = 'paapa';
        this._paapaSeen = true;
        _writeSeen(PAAPA_STORAGE_KEY);   // तुरंत लिखें — बीच में tab बंद हो तो भी एक बार
        return true;
    }

    /**
     * पहली बार पुण्य-माया खिंचने पर बुलाएँ (हर frame सुरक्षित — idempotent)।
     * दूसरा संदर्भ-card खुला हो तो false लौटता है और "देखा हुआ" चिह्नित नहीं करता,
     * इसलिए अगले खिंचाव पर यह कार्ड फिर आएगा।
     * @returns {boolean} — true: card अभी खुला (caller touch-sync करे)
     */
    triggerPunyaCard() {
        if (this._punyaSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard   = 'punya';
        this._punyaSeen = true;
        _writeSeen(PUNYA_STORAGE_KEY);   // तुरंत लिखें — बीच में tab बंद हो तो भी एक बार
        return true;
    }

    /**
     * पहली बार नाम-माया खिंचने पर बुलाएँ (हर frame सुरक्षित — idempotent)।
     * क्रमिक tutorial चालू हो तब भी खुलता है (action phase में); क्रमिक card खुला हो तो नहीं।
     * दूसरा संदर्भ-card खुला हो तो भी false, और "देखा हुआ" चिह्नित नहीं होता
     * (अगले खिंचाव पर फिर प्रयास होगा)।
     * @returns {boolean} — true: card अभी खुला (caller touch-sync करे)
     */
    triggerNaamaCard() {
        if (this._naamaSeen || this._ctxCard || this._cardVisible) return false;
        // क्रमिक tutorial में naama का संदर्भ-card तभी, जब punya → paapa हो चुके
        // (यानी ctx-परिचय चल रहा हो)। maya चरण की जबरन naama पर यह कार्ड नहीं खुलेगा।
        if (!this._done && !this._waitingForCtxIntro) return false;
        // परिचय-चरण में क्रम: punya → paapa → naama। उससे पहले की naama पर कार्ड नहीं।
        if (this._waitingForCtxIntro && !(this._punyaSeen && this._paapaSeen)) return false;
        this._ctxCard   = 'naama';
        this._naamaSeen = true;
        _writeSeen(NAAMA_STORAGE_KEY);   // तुरंत लिखें — बीच में tab बंद हो तो भी एक बार
        return true;
    }

    /**
     * पहली बार कृपा-माया खिंचने पर बुलाएँ (हर frame सुरक्षित — idempotent)।
     * दूसरा संदर्भ-card या क्रमिक card खुला हो तो false लौटता है और "देखा हुआ"
     * चिह्नित नहीं करता, इसलिए अगले खिंचाव पर यह कार्ड फिर आएगा।
     * @returns {boolean} — true: card अभी खुला (caller touch-sync करे)
     */
    triggerKripaCard() {
        if (this._kripaSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard   = 'kripa';
        this._kripaSeen = true;
        _writeSeen(KRIPA_STORAGE_KEY);   // तुरंत लिखें — बीच में tab बंद हो तो भी एक बार
        return true;
    }

    /**
     * पहली बार ज्योति-माया खिंचने पर बुलाएँ (हर frame सुरक्षित — idempotent)।
     * दूसरा संदर्भ-card या क्रमिक card खुला हो तो false लौटता है और "देखा हुआ"
     * चिह्नित नहीं करता, इसलिए अगले खिंचाव पर यह कार्ड फिर आएगा।
     * @returns {boolean} — true: card अभी खुला (caller touch-sync करे)
     */
    triggerJyotiCard() {
        console.log('[jyoti-card]', { seen: this._jyotiSeen, ctx: this._ctxCard, vis: this._cardVisible });
        if (this._jyotiSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard   = 'jyoti';
        this._jyotiSeen = true;
        _writeSeen(JYOTI_STORAGE_KEY);   // तुरंत लिखें — बीच में tab बंद हो तो भी एक बार
        return true;
    }

    /**
     * पहली बार शंख-माया खिंचने पर बुलाएँ (हर frame सुरक्षित — idempotent)।
     * दूसरा संदर्भ-card या क्रमिक card खुला हो तो false लौटता है और "देखा हुआ"
     * चिह्नित नहीं करता, इसलिए अगले खिंचाव पर यह कार्ड फिर आएगा।
     * @returns {boolean} — true: card अभी खुला (caller touch-sync करे)
     */
    triggerShankhaCard() {
        if (this._shankhaSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard     = 'shankha';
        this._shankhaSeen = true;
        _writeSeen(SHANKHA_STORAGE_KEY);   // तुरंत लिखें — बीच में tab बंद हो तो भी एक बार
        return true;
    }

    /**
     * पहली बार चक्रवात का सामना होने पर बुलाएँ (हर frame सुरक्षित — idempotent)।
     * दूसरा संदर्भ-card या क्रमिक card खुला हो तो false लौटता है और "देखा हुआ"
     * चिह्नित नहीं करता, इसलिए अगले अवसर पर यह कार्ड फिर आएगा।
     * @returns {boolean} — true: card अभी खुला (caller touch-sync करे)
     */
    triggerChakravaataCard() {
        if (this._chakravaataSeen || this._ctxCard || this._cardVisible) return false;
        this._ctxCard         = 'chakravaata';
        this._chakravaataSeen = true;
        _writeSeen(CHAKRAVAATA_STORAGE_KEY);   // तुरंत लिखें — बीच में tab बंद हो तो भी एक बार
        return true;
    }

    // ── Spawn gate (एक-एक करके दीक्षा) ───────────────────────

    /**
     * माया-प्रकार की संदर्भ-दीक्षा अब तक देखी जा चुकी है?
     * जिस प्रकार का कोई card नहीं, उसे "देखा हुआ" मानें (gate न रोके)।
     * @param {string} type — माया का प्रकार
     * @returns {boolean}
     */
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

    /**
     * नई माया spawn करने की अनुमति है?
     *  • क्रमिक tutorial चालू (!_done): स्क्रीन पर कोई भी माया सक्रिय हो तो false
     *    — एक समय में केवल एक माया, किसी भी प्रकार की।
     *  • tutorial पूरा: केवल तब false जब ऐसी माया सक्रिय हो जिसका
     *    संदर्भ-card अभी नहीं देखा गया (अगली दीक्षा पिछली के बाद)।
     *  • कोई card खुला हो तो हर हाल में false।
     * @param {Array<{active:boolean,type:string}>} mayaPool — engine.mayaPool
     * @returns {boolean}
     */
    canSpawnMaya(mayaPool) {
        if (this.hasActiveCard()) return false;
        if (performance.now() < this._spawnBlockedUntil) return false;   // कार्ड बंद होने के बाद का ठहराव
        // क्रमिक tutorial: स्क्रीन खाली होने के बाद अगली माया आने में कुछ देर — पकड़ना आसान रहे
        if (!this._done && this._emptySince !== 0
            && performance.now() - this._emptySince < TUTORIAL_SPAWN_GAP_MS) return false;
        // क्रमिक tutorial में 'maya' कार्ड बंद होने से पहले कोई माया spawn नहीं।
        // (उसके बाद की पहली naama forceSpawn से आती है, जो इस गेट से गुज़रती ही नहीं)
        if (!this._done && this._step < TUTORIAL_STEPS.findIndex(s => s.id === 'maya')) return false;

        // punya + paapa की दीक्षा पूरी, पर jaapa-card अभी खुला नहीं: कोई नई वस्तु नहीं
        if (!this._done && this._waitingForCtxIntro
            && this._punyaSeen && this._paapaSeen && this._naamaSeen) return false;

        // क्रमिक tutorial चालू (!_done): कोई भी माया सक्रिय हो तो नई नहीं।
        // tutorial पूरा: केवल अनदेखे-card वाली माया सक्रिय हो तो नई नहीं।
        const strict = !this._done;
        for (let i = 0; i < mayaPool.length; i++) {
            const m = mayaPool[i];
            if (!m.active) continue;
            if (strict || !this._isCardSeenForType(m.type)) return false;
        }
        return true;
    }

    /**
     * क्रमिक tutorial चालू हो तो अगला अनदेखा माया-प्रकार लौटाता है
     * (पुण्य → पाप → नाम → शंख → ज्योति → चक्रवात → कृपा)। नहीं तो null।
     * @returns {string|null}
     */
    nextUnseenType() {
        if (this._done) return null;
        const order = ['shuvha', 'ashuvha', 'naama', 'shankha', 'jyoti', 'chakravaata', 'kripa'];
        for (const type of order) {
            if (!this._isCardSeenForType(type)) return type;
        }
        return null;
    }

    /**
     * ENTER / click पर call करो।
     * Card dismiss होती है → force spawn (if needed) → action phase।
     * Step 4 में dismiss = skip()।
     */
    dismiss() {
        if (this._ctxCard) {
            // कार्ड बंद → संबंधित वस्तु कुछ देर चमके
            // lostAt: "लंबित" संकेत कब से false है (0 = अभी true)
            this._afterFocus = { id: this._ctxCard, until: performance.now() + CTX_AFTERGLOW_MS, lostAt: 0 };
            this._spawnBlockedUntil = performance.now() + SPAWN_AFTER_CARD_MS;   // कार्ड बंद → कुछ देर नया spawn नहीं
            this._ctxCard = null;
            return;
        }
        // event card खुली हो तो पहले वही बंद हो (क्रमिक tutorial अछूता रहे)
        if (this._eventCardId !== null) {
            this._eventCardId = null;
            return;
        }

        if (this._done || !this._cardVisible) return;

        const step = TUTORIAL_STEPS[this._step];

        // dismissToComplete step — dismiss ही end है
        if (step.dismissToComplete) {
            this.skip();
            return;
        }

        // card hide करो → action phase शुरू
        this._cardVisible = false;

        // ── maya चरण: card बंद होते ही punya → paapa → naama की दीक्षा शुरू ──
        if (step.id === 'maya') {
            if (!this._punyaSeen || !this._paapaSeen || !this._naamaSeen) {
                this._waitingForCtxIntro = true;
            } else {
                this._onStepComplete();   // तीनों पहले देखी जा चुकी हैं — सीधे jaapa card
            }
        }
        this._spawnBlockedUntil = performance.now() + SPAWN_AFTER_CARD_MS;   // forceSpawn इससे अछूता है

        // forced spawn trigger
        if (step.forceSpawn) {
            const { type, xRatio, yRatio } = step.forceSpawn;
            this._forceSpawn(
                type,
                Math.round(this._cw * xRatio),
                Math.round(this._ch * yRatio)
            );
        }

        // step 0 के action phase के लिए initial X अभी set हो
        // (slow-mode में movement ignore करने के लिए card phase में latch नहीं करते)
        // _initialPlayerX already set in start() — fine
    }

    /**
     * ESC पर या step 4 dismiss पर call करो।
     * localStorage write → tutorial done।
     */
    skip() {
        if (this._ctxCard) { this._ctxCard = null; return; } // ✕ — सिर्फ़ यही card, मुख्य tutorial नहीं
        // ESC पर event card खुली हो तो केवल उसे बंद करो;
        // क्रमिक tutorial को skip/सहेजना नहीं है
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
            // Private browsing / storage blocked — silently ignore
        }
    }

    /**
     * हर frame gameLoop में call करो (card visible न हो तो action check)।
     * @param {Object} state — engine.getRenderState() snapshot
     *   ज़रूरी fields: player.x, sanchitaNaama, isNaamaJaapa, playerInTunnel
     */
    checkCompletion(state) {
        if (this._done || this._cardVisible) return;

        // स्क्रीन खाली होने का क्षण दर्ज करें (spawn-अंतर के लिए)
        if (state.mayaActive) this._emptySince = 0;
        else if (this._emptySince === 0) this._emptySince = performance.now();
        // ── antima-charana-wait: antimaCharana शुरू हो तो tunnel card दिखाएँ ──
        if (this._waitingForAntimaCharana) {
            if (state.antimaCharanaStarted) {
                this._waitingForAntimaCharana = false;
                this._cardVisible = true;
            }
            return;
        }
        // ── ctx-intro-wait: punya और paapa दोनों की दीक्षा हो चुकी + स्क्रीन खाली → jaapa card ──
        if (this._waitingForCtxIntro) {
            if (this._punyaSeen && this._paapaSeen && this._naamaSeen && !state.mayaActive) {
                this._waitingForCtxIntro = false;
                // maya चरण का अंत → jaapa card; (पुराने रास्ते में step पहले ही jaapa होता है)
                if (TUTORIAL_STEPS[this._step].id === 'maya') this._onStepComplete();
                else this._cardVisible = true;
            }
            return;
        }
        // ── praarabdha-wait: पहला प्रारब्ध मिलने पर ही card दिखाएँ ──
        if (this._waitingForPraarabdha) {
            if (state.praarabdha >= 1) {
                this._waitingForPraarabdha = false;
                this._cardVisible = true;
            }
            return;
        }

        switch (TUTORIAL_STEPS[this._step].id) {

            case 'move': {
                // player ने ≥ 40px horizontal movement किया
                if (this._initialPlayerX === null) {
                    this._initialPlayerX = state.player.x;
                }
                if (Math.abs(state.player.x - this._initialPlayerX) >= 40) {
                    this._onStepComplete();
                }
                break;
            }

            case 'maya': {
                // naama collect हुआ → sanchitaNaama ≥ 1
                if (state.sanchitaNaama >= 1) {
                    this._onStepComplete();
                }
                break;
            }

            case 'jaapa': {
                // naam-jaap कभी भी true हुआ (latch)
                if (state.isNaamaJaapa && !this._naamaJaapaUsed) {
                    this._naamaJaapaUsed = true;
                    this._onStepComplete();
                }
                break;
            }

            case 'tunnel': {
                // card dismiss के बाद — tunnel में है तो complete
                if (state.playerInTunnel && !this._tunnelEntered) {
                this._tunnelEntered = true;
                    this._onStepComplete();
                }
                break;
            }

            case 'praarabdha':
                // dismiss-only step — checkCompletion यहाँ कभी नहीं चलता
                // (_cardVisible = true रहेगा dismiss तक)
                break;
        }
    }

    /**
     * Slow-mode check — card visible होने पर dt × 0.3।
     * @returns {boolean}
     */
    isSlowMode() {
        return (!this._done && this._cardVisible) || this._ctxCard !== null;
    }

    /**
     * Render check — क्या card draw करनी है।
     * @returns {boolean}
     */
    hasActiveCard() {
        return (!this._done && this._cardVisible) || this._ctxCard !== null;
    }

    /**
     * इस क्षण कौन-सी वस्तुएँ हाइलाइट हों (action phase / afterglow)।
     * कार्ड खुला हो तो null — तब touch बटन वैसे भी छिपे रहते हैं।
     * @returns {{touch?:string[], gyro?:boolean, player?:boolean, world?:string[]}|null}
     */
    getFocus(state) {
        // कार्ड खुला है → उसी कार्ड के लक्ष्य अभी से दिखें (dismiss से पहले ही)
        if (this.hasActiveCard()) return this._cardFocus();

        // संदर्भ-card के बाद — क्रिया होने तक (घटना-आधारित, इसलिए step-focus से पहले)
        if (this._afterFocus) {
            const af  = this._afterFocus;
            const now = performance.now();
            // state न मिले (या शर्त परिभाषित न हो) तो केवल सुरक्षा-सीमा लागू
            const pending = (state && CTX_PENDING[af.id]) ? CTX_PENDING[af.id](state) : true;

            if (pending) {
                af.lostAt = 0;
            } else if (af.lostAt === 0) {
                af.lostAt = now;                      // ढील की घड़ी शुरू
            }
            const finished = (af.lostAt !== 0 && now - af.lostAt > CTX_FOCUS_GRACE_MS);

            if (!finished && now < af.until) {
                return CTX_FOCUS[af.id] ?? null;
            }
            this._afterFocus = null;   // क्रिया पूर्ण (या सीमा पूरी) → step-focus लौटे
        }
        // क्रमिक step का कर्म-चरण (ctx-परिचय के दौरान नहीं — तब punya/paapa की बारी है)
        if (!this._done && !this._waitingForCtxIntro) {
            const f = STEP_FOCUS[TUTORIAL_STEPS[this._step]?.id];
            if (f) return f;
        }
        return null;
    }

    /**
     * अभी खुले कार्ड के लक्ष्य। dismiss के बाद वही focus step-focus / afterglow में
     * आगे चलता है, इसलिए highlight बीच में टूटती नहीं।
     * @returns {Object|null}
     */
    _cardFocus() {
        if (this._ctxCard) return CTX_FOCUS[this._ctxCard] ?? null;
        if (this._eventCardId !== null) return null;        // event card का कोई लक्ष्य नहीं
        if (!this._done && this._cardVisible) {
            return STEP_FOCUS[TUTORIAL_STEPS[this._step]?.id] ?? null;
        }
        return null;
    }

    /**
     * क्रमिक tutorial के परिचय-चरण में इस क्षण spawn होने योग्य एकमात्र प्रकार।
     * क्रम: punya (shuvha) → paapa (ashuvha) → naama। null = कोई रोक नहीं।
     * main.js इसी से इंजन के गलत spawn को सही प्रकार से बदलता है।
     * @returns {string|null}
     */
    allowedSpawnType() {
        if (this._done || !this._waitingForCtxIntro) return null;
        if (!this._punyaSeen) return 'shuvha';
        if (!this._paapaSeen) return 'ashuvha';
        if (!this._naamaSeen) return 'naama';
        return null;
    }

    /**
     * Tutorial complete/skipped है?
     * @returns {boolean}
     */
    isDone() {
        return this._done;
    }

    /**
     * Renderer के लिए current card data।
     * @returns {Object|null}
     */
    getCurrentCard() {
        if (!this.hasActiveCard()) return null;

        if (this._ctxCard === 'paapa') {
            return {
                shloka:        PAAPA_CARD.shloka,
                shlokaCredit:  t('tutorial.paapa.credit'),
                shlokaMeaning: t('tutorial.paapa.meaning'),
                task:          t('tutorial.paapa.task'),
                hint:          t('tutorial.paapa.hint'),
                badge:         '🥀',   // step-counter की जगह
                icon:          '🥀',   // 🕉️ की जगह
            };
        }
        if (this._ctxCard === 'punya') {
            return {
                shloka:        PUNYA_CARD.shloka,
                shlokaCredit:  t('tutorial.punya.credit'),
                shlokaMeaning: t('tutorial.punya.meaning'),
                task:          t('tutorial.punya.task'),
                hint:          t('tutorial.punya.hint'),
                badge:         '🌿',   // step-counter की जगह
                icon:          '🌿',   // 🕉️ की जगह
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
                badge:         '✋',   // step-counter की जगह
                icon:          '✋',   // 🕉️ की जगह
            };
        }
        if (this._ctxCard === 'jyoti') {
            return {
                shloka:        JYOTI_CARD.shloka,
                shlokaCredit:  t('tutorial.jyoti.credit'),
                shlokaMeaning: t('tutorial.jyoti.meaning'),
                task:          t('tutorial.jyoti.task'),
                hint:          t('tutorial.jyoti.hint'),
                badge:         '🪔',   // step-counter की जगह
                icon:          '🪔',   // 🕉️ की जगह
            };
        }
        if (this._ctxCard === 'shankha') {
            return {
                shloka:        SHANKHA_CARD.shloka,
                shlokaCredit:  t('tutorial.shankha.credit'),
                shlokaMeaning: t('tutorial.shankha.meaning'),
                task:          t('tutorial.shankha.task'),
                hint:          t('tutorial.shankha.hint'),
                badge:         '🐚',   // step-counter की जगह
                icon:          '🐚',   // 🕉️ की जगह
            };
        }
        if (this._ctxCard === 'chakravaata') {
            return {
                shloka:        CHAKRAVAATA_CARD.shloka,
                shlokaCredit:  t('tutorial.chakravaata.credit'),
                shlokaMeaning: t('tutorial.chakravaata.meaning'),
                task:          t('tutorial.chakravaata.task'),
                hint:          t('tutorial.chakravaata.hint'),
                badge:         '🌀',   // step-counter की जगह
                icon:          '🌀',   // 🕉️ की जगह
            };
        }
        // ── event card (क्रमिक steps से स्वतंत्र) ──
        if (this._eventCardId !== null) {
            const ev = TUTORIAL_EVENT_CARDS[this._eventCardId];
            return {
                shloka:        ev.shloka,
                shlokaCredit:  t(`tutorial.${this._eventCardId}.credit`),
                shlokaMeaning: t(`tutorial.${this._eventCardId}.meaning`),
                task:          t(`tutorial.${this._eventCardId}.task`),
                hint:          t(`tutorial.${this._eventCardId}.hint`),
                stepNumber:    null,   // event card का कोई क्रम नहीं
                totalSteps:    null,
                isEvent:       true,
            };
        }

        const step = TUTORIAL_STEPS[this._step];
        return {
            shloka:        step.shloka,
            shlokaCredit:  t(`tutorial.${step.id}.credit`),
            shlokaMeaning: t(`tutorial.${step.id}.meaning`),   // hi में खाली
            task:          t(`tutorial.${step.id}.task`),
            hint:          t(`tutorial.${step.id}.hint`),
            stepNumber:   this._step + 1,          // 1-indexed (display)
            totalSteps:   TUTORIAL_STEPS.length,
        };
    }

    /**
     * Canvas dimensions update करो (resize पर)।
     * @param {number} w
     * @param {number} h
     */
    resize(w, h) {
        this._cw = w;
        this._ch = h;
    }

    // ── Event cards (किसी घटना पर, केवल पहली बार) ─────────────

    /**
     * किसी घटना (जैसे पाप-माया का प्रथम आकर्षण) पर कार्ड दिखाने का प्रयास।
     * हर frame बुलाना सुरक्षित है — कार्ड केवल एक बार खुलेगा।
     *
     * नहीं खुलेगी (और "देखी हुई" चिह्नित नहीं होगी) यदि:
     *  • id अज्ञात है
     *  • कोई event card पहले से खुला है
     *  • क्रमिक tutorial का card अभी खुला है (अगले अवसर पर दिखेगी)
     *  • यह कार्ड पहले देखी जा चुकी है
     *
     * @param {string} id — TUTORIAL_EVENT_CARDS की key (जैसे 'paapaMaya')
     * @returns {boolean} true यदि कार्ड अभी खुली
     */
    triggerEvent(id) {
        if (!TUTORIAL_EVENT_CARDS[id]) return false;
        if (this._eventCardId !== null) return false;
        if (!this._done && this._cardVisible) return false;
        if (this._isEventSeen(id)) return false;

        this._eventCardId = id;
        this._markEventSeen(id);   // खुलते ही चिह्नित — reload पर दोहराव नहीं
        return true;
    }

    /**
     * यह event card पहले देखी जा चुकी है?
     * @param {string} id
     * @returns {boolean}
     */
    _isEventSeen(id) {
        if (this._eventSeen.has(id)) return true;
        try {
            if (localStorage.getItem(EVENT_SEEN_KEY_PREFIX + id) === '1') {
                this._eventSeen.add(id);
                return true;
            }
        } catch (_) {
            // storage blocked — in-memory Set से इसी session में एक बार रहेगा
        }
        return false;
    }

    /**
     * event card को "देखी हुई" चिह्नित करो (memory + localStorage)।
     * @param {string} id
     */
    _markEventSeen(id) {
        this._eventSeen.add(id);
        try {
            localStorage.setItem(EVENT_SEEN_KEY_PREFIX + id, '1');
        } catch (_) {
            // Private browsing / storage blocked — silently ignore
        }
    }

    // ── Private ──────────────────────────────────────────────

    /**
     * Step complete → अगला step की card दिखाओ।
     * Last step complete हो तो skip()।
     */
    _onStepComplete() {
        this._step++;

        // latch flags reset
        this._naamaJaapaUsed = false;
        this._tunnelEntered  = false;
        this._initialPlayerX = null;

        if (this._step >= TUTORIAL_STEPS.length) {
            // सभी steps हो गए
            this.skip();
            return;
        }
        // ── tunnel step — antimaCharana शुरू होने तक card मत दिखाओ ──
        // शास्त्र: "यदा ते मोहकलिलं बुद्धिर्व्यतितरिष्यति" — पात्रता पहले, दीक्षा बाद।
        if (TUTORIAL_STEPS[this._step].id === 'tunnel') {
            this._waitingForAntimaCharana = true;
            this._cardVisible = false;
            return;
        }
        
        // ── praarabdha step — तुरंत card नहीं, पहले प्रारब्ध मिलने की प्रतीक्षा ──
        // शास्त्र: "प्रारब्धं भुज्यते एव" — जब बोझ पड़े, तभी ज्ञान सार्थक है।
        if (TUTORIAL_STEPS[this._step].id === 'praarabdha') {
            this._waitingForPraarabdha = true;
            this._cardVisible = false;  // card छिपी रहेगी
            return;
        }

        // ── jaapa चरण से पहले (maya चरण पूरा होने के बाद): punya → paapa की दीक्षा ──
        // maya कार्ड हमेशा पहले आता है। दोनों कार्ड पहले देखे जा चुके हों तो परिचय छूट जाता है।
        if (TUTORIAL_STEPS[this._step].id === 'jaapa'
            && (!this._punyaSeen || !this._paapaSeen || !this._naamaSeen)) {
            this._waitingForCtxIntro = true;
            this._cardVisible = false;   // jaapa card अभी नहीं
            return;
        }

        // अगले step का card दिखाओ
        this._cardVisible = true;
    }
}
