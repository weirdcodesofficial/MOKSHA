/**
 * ============================================================
 * src/main.js — मोक्ष Orchestrator (ES6 Module)
 * ============================================================
 *
 * यह फ़ाइल तीनों modules को एक साथ जोड़ती है:
 *   AudioManager  (audio.js  — global IIFE)
 *   KarmaEngine   (engine.js — ES6 class)
 *   Renderer      (render.js — ES6 module)
 *
 * यहाँ रहने वाली चीज़ें:
 *   • Canvas + context setup
 *   • UI DOM references
 *   • Event listeners (keyboard, gamepad, buttons, wheel)
 *   • scaleGame() / debounce()
 *   • Gamepad module (pollGamepad, vibrateGamepad, etc.)
 *   • Shaashtra navigation (toggleShaashtra, updateShaashtraPage)
 *   • draw() — engine.getState() + Renderer calls
 *   • gameLoop() — रा॒फ़ loop
 *   • Start-screen poller
 *
 * ============================================================
 */
import { initLang, setLang, getLang, t, tLines, onLangChange, applyTitles } from './i18n.js';
import { Renderer }     from './render.js';
import { KarmaEngine, SAMAYA_PRAARAMBHIKA }  from './engine.js';
import Audio from './audio.js';
import { TutorialManager } from './tutorial.js';
import { renderShaashtraPage } from './shaashtra.js';
import { TouchControls, GyroscopeControls } from './touch.js';
const AM = Audio;
// ====================== CANVAS SETUP ======================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d', {
    alpha: false,            // compositing cost बचाएँ
    willReadFrequently: false // getImageData() नहीं — GPU path
});

const WIDTH        = 600;
const HEIGHT       = 680;
const TUNNEL_WIDTH = 180;
const TUNNEL_X     = (WIDTH - TUNNEL_WIDTH) / 2;

// HUD_TOP_Y — HUD अब gameContainer के बाहर है — canvas पूरा top:0 से शुरू
const HUD_TOP_Y = 0;

// ====================== UI ELEMENT REFERENCES ======================
const UI = {
    container:       document.getElementById('gameContainer'),
    naama:           document.getElementById('naama'),
    punya:           document.getElementById('punya'),
    paap:            document.getElementById('paap'),
    praarabdha:       document.getElementById('praarabdha'),
    samarpita:       document.getElementById('samarpita'),
    punaraJanma:     document.getElementById('punaraJanma'),
    kripa:           document.getElementById('kripa'),
    shankha:         document.getElementById('shankha'),
    jyoti:           document.getElementById('jyoti'),
    drishti:         document.getElementById('drishti'),
    poornaSamarpana:  document.getElementById('poornaSamarpana'),
    chetana:         document.getElementById('chetana'),
    samayaVal:       document.getElementById('ui-samaya-val'),
    swaansaVal:      document.getElementById('ui-swaansa-val'),
    samayaGatee:     document.getElementById('samaya-gatee'),
    shareeraGatee:   document.getElementById('shareera-gatee'),
    alertBox:        document.getElementById('alert-box'),
    overlay:         document.getElementById('screen-overlay'),
    overlayTitle:    document.getElementById('overlay-title'),
    overlaySubtitle: document.getElementById('overlay-subtitle'),
    viraamaOverlay:  document.getElementById('viraama-overlay'),
    shaashtraOverlay:  document.getElementById('shaashtra-overlay'),
    punarjanmaBtn:   document.getElementById('punarjanma-btn'),
};

// ====================== ENGINE INIT ======================
const engine = new KarmaEngine();
window._engine = engine; // debug only

// inject callbacks
engine.setCallbacks({
    playSound:                (n)    => AM?.playSound(n),
    vibrateGamepad:           (w, s, d) => vibrateGamepad(w, s, d),
    updateAmbientVolumes:     ()     => AM?.updateAmbientVolumes(),
    stopSushuptiSwaansaLayer:  ()     => AM?.stopSushuptiSwaansaLayer(),
    startJaagritaSwaansaLayer:  ()     => AM?.startJaagritaSwaansaLayer(),
    stopJaagritaSwaansaLayer:   ()     => AM?.stopJaagritaSwaansaLayer(),
    startSushuptiSwaansaLayer: ()     => AM?.startSushuptiSwaansaLayer(),
});
engine.setUI(UI);
engine.init(WIDTH, HEIGHT, TUNNEL_X, TUNNEL_WIDTH, HUD_TOP_Y);

// ====================== TUTORIAL INIT ======================
const tutorial = new TutorialManager(
    (...args) => {
        // forced spawn से पहले बाकी सक्रिय माया हटाएँ — एक समय में एक वस्तु
        for (const m of engine.mayaPool) m.active = false;
        engine._forceSpawnMaya?.(...args);
    },
    WIDTH,
    HEIGHT
);

// 🪔 एक-एक करके दीक्षा — spawn से पहले tutorial की अनुमति ली जाए
engine._tutorialSpawnGate = (pool) => tutorial.canSpawnMaya(pool);

engine._tutorialPickType = () => tutorial.nextUnseenType();

// ====================== RENDERER INIT ======================
Renderer.init(ctx, WIDTH, HEIGHT);

// ====================== GAME-LOOP STATE ======================
let isGameStarted   = false;
let lastTime        = 0;
let frameNow        = 0;
let keys            = {};
const touch         = new TouchControls(keys);
const gyro          = new GyroscopeControls(keys);

// ── Gyro ↔ touch steering toggle (gyro default on supported devices) ──
const _touchSteerPair = () => document.getElementById('touch-steer-pair');
const _gyroBtn        = () => document.getElementById('gyro-btn');
let _preferGyroSteering = true;

function _syncSteeringUI() {
    const btn = _gyroBtn();
    const steerPair = _touchSteerPair();
    if (!touch.isActive() || !gyro.isSupported()) return;

    if (btn) {
        btn.style.display = 'flex';
        btn.title = _preferGyroSteering ? t('gyro.switchTouch') : t('gyro.title');
        btn.classList.toggle('gyro-active', _preferGyroSteering && gyro.isActive());
    }
    if (steerPair) steerPair.style.display = _preferGyroSteering ? 'none' : 'flex';
}

function _enableTouchSteering() {
    _preferGyroSteering = false;
    gyro.stop();
    _syncSteeringUI();
}

async function _enableGyroSteering() {
    if (!gyro.isSupported()) return false;
    _preferGyroSteering = true;
    const granted = await gyro.requestPermission();
    if (!granted) {
        _preferGyroSteering = false;
        gyro.stop();
    }
    _syncSteeringUI();
    return granted;
}

async function _initDefaultGyroSteering() {
    if (!touch.isActive() || !gyro.isSupported() || !_preferGyroSteering) return;
    await _enableGyroSteering();
}

if (touch.isActive() && gyro.isSupported()) {
    _syncSteeringUI();
    // Android — permission dialog नहीं; tilt default से चालू
    if (typeof DeviceOrientationEvent?.requestPermission !== 'function') {
        _initDefaultGyroSteering();
    }
}

let isFontsReady    = false;
let isScaleGameDone = false;

// ====================== SHAASHTRA STATE ======================
let currentShaashtraPage = 1;
// 🛠️ key-repeat बिना continuous scroll (dpad-stick जैसी consistency)
let shaashtraKeyState = { up: false, down: false };
const shaashtraBody = document.getElementById('shaashtra-body'); // one time cashe

// ====================== GAMEPAD MODULE ======================
const GAMEPAD_DEADZONE  = 0.18;
const GAMEPAD_BUTTON = {
    Y: 0, B: 1, X: 2, A: 3,
    LB: 4, RB: 5, LT: 6, RT: 7,
    BACK: 8, START: 9,
    DPAD_UP: 12, DPAD_DOWN: 13, DPAD_LEFT: 14, DPAD_RIGHT: 15,
};

let gamepadIndex    = null;
let gpButtonStates  = {};
let startScreenGpState = { start: false, back: false };

/** Synthetic keyboard event dispatch (DRY — gamepad→keyboard bridge) */
function dispatchKey(type, key) {
    window.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true, cancelable: true }));
}

/** Haptic feedback — Web Gamepad API */
function vibrateGamepad(weakMagnitude, strongMagnitude, duration) {
    const MIN_STRONG = 0.18;
    strongMagnitude = Math.max(strongMagnitude, MIN_STRONG * (strongMagnitude > 0 ? 1 : 0));
    if (gamepadIndex === null) return;
    const gp = navigator.getGamepads()[gamepadIndex];
    if (gp?.vibrationActuator?.playEffect) {
        gp.vibrationActuator.playEffect('dual-rumble', {
            startDelay: 0, duration,
            weakMagnitude, strongMagnitude,
        }).catch(() => {});
    }
}

/** discrete button → keyboard (edge-triggered) */
function handleDiscreteButton(gp, buttonIndex, keyName) {
    const isPressed  = !!(gp.buttons[buttonIndex]?.pressed);
    const wasPressed = !!gpButtonStates[buttonIndex];
    if (isPressed && !wasPressed) dispatchKey('keydown', keyName);
    if (!isPressed && wasPressed) dispatchKey('keyup', keyName);
    gpButtonStates[buttonIndex] = isPressed;
}

/** edge-triggered helper for any boolean condition */
function handleShaashtraDirection(stateKey, isActiveNow, onRise) {
    const wasActive = !!gpButtonStates[stateKey];
    if (isActiveNow && !wasActive) onRise();
    gpButtonStates[stateKey] = isActiveNow;
}

/** शास्त्र-नेविगेशन (shared between pollGamepad + pollGamepadOnStartScreen) */
function handleShaashtraGamepadNav(gp) {
    const stickX    = gp.axes[0] || 0;
    const stickY    = gp.axes[1] || 0;
    const dpadLeft  = !!gp.buttons[GAMEPAD_BUTTON.DPAD_LEFT]?.pressed;
    const dpadRight = !!gp.buttons[GAMEPAD_BUTTON.DPAD_RIGHT]?.pressed;
    const dpadUp    = !!gp.buttons[GAMEPAD_BUTTON.DPAD_UP]?.pressed;
    const dpadDown  = !!gp.buttons[GAMEPAD_BUTTON.DPAD_DOWN]?.pressed;

    const left  = (stickX < -GAMEPAD_DEADZONE) || dpadLeft;
    const right = (stickX > GAMEPAD_DEADZONE)  || dpadRight;

    handleShaashtraDirection('shaashtra_left',      left,    () => dispatchKey('keydown', 'ArrowLeft'));
    handleShaashtraDirection('shaashtra_right',     right,   () => dispatchKey('keydown', 'ArrowRight'));
    handleShaashtraDirection('shaashtra_dpad_up',   dpadUp,  () => dispatchKey('keydown', 'PageUp'));
    handleShaashtraDirection('shaashtra_dpad_down', dpadDown,() => dispatchKey('keydown', 'PageDown'));

    // Analog stick → smooth scroll (collision-free)
    if (stickY < -GAMEPAD_DEADZONE || stickY > GAMEPAD_DEADZONE) {
        const body = document.getElementById('shaashtra-body');
        if (body) body.scrollTop += stickY * 6 * 2;
    }
}

/** Main gamepad poll — हर frame gameLoop() में बुलाया जाता है */
function pollGamepad() {
    if (gamepadIndex === null) {
        const pads = navigator.getGamepads();
        for (let i = 0; i < pads.length; i++) {
            if (pads[i]) { gamepadIndex = pads[i].index; break; }
        }
        if (gamepadIndex === null) return;
    }
    const gp = navigator.getGamepads()[gamepadIndex];
    if (!gp) { gamepadIndex = null; return; }

    const stickX    = gp.axes[0] || 0;
    const dpadLeft  = !!gp.buttons[GAMEPAD_BUTTON.DPAD_LEFT]?.pressed;
    const dpadRight = !!gp.buttons[GAMEPAD_BUTTON.DPAD_RIGHT]?.pressed;

// ── Tutorial dismiss — START button (edge-triggered, सर्वोच्च priority) ──
    const _tStartPressed = !!gp.buttons[GAMEPAD_BUTTON.START]?.pressed;
    if (_tStartPressed && !gpButtonStates['_tut_start'] && (!tutorial.isDone() || tutorial.hasActiveCard())) {
        tutorial.dismiss();
    }
    gpButtonStates['_tut_start'] = _tStartPressed;

    if (engine.isShaashtraVisible) {
        handleShaashtraGamepadNav(gp);
        keys['arrowleft'] = false; keys['arrowright'] = false;
    } else {
        // Movement
        // Gyro active होने पर merge: gamepad ≥ priority; neutral zone में gyro state intact
        const gpLeft  = (stickX < -GAMEPAD_DEADZONE) || dpadLeft;
        const gpRight = (stickX > GAMEPAD_DEADZONE)  || dpadRight;
        keys['arrowleft']  = gpLeft  || (gyro.isActive() && keys['arrowleft']);
        keys['arrowright'] = gpRight || (gyro.isActive() && keys['arrowright']);
        // Discrete buttons
        handleDiscreteButton(gp, GAMEPAD_BUTTON.RT,    ' ');   // नाम-जाप
        handleDiscreteButton(gp, GAMEPAD_BUTTON.X,     's');   // वैराग्य
        handleDiscreteButton(gp, GAMEPAD_BUTTON.RB,    'arrowup'); // नाम-समर्पण
        handleDiscreteButton(gp, GAMEPAD_BUTTON.LB,    'q');   // छोड़ें
        handleDiscreteButton(gp, GAMEPAD_BUTTON.LT,    'r');   // पुनः आरंभ
        handleDiscreteButton(gp, GAMEPAD_BUTTON.START, 'f');   // स्तम्भन
        handleDiscreteButton(gp, GAMEPAD_BUTTON.Y,     'y');   // शंख
        handleDiscreteButton(gp, GAMEPAD_BUTTON.B,     'b');   // ज्योति
    }
    handleDiscreteButton(gp, GAMEPAD_BUTTON.BACK, 'Escape'); // शास्त्र
}

// ====================== SHAASHTRA UI ======================

function updateShaashtraPage() {
    const lang  = getLang();
    const TOTAL = 3;

    // ── सामग्री भरें — पहली बार, और भाषा बदलने पर दोबारा ──
    // dataset.lang से जाँचते हैं कि यह page पहले से इसी भाषा में तो नहीं;
    // वरना हर nav-click पर व्यर्थ innerHTML लिखना पड़ता।
    for (let p = 1; p <= TOTAL; p++) {
        const el = document.getElementById(`shaashtra-page-${p}`);
        if (el && el.dataset.lang !== lang) {
            el.innerHTML   = renderShaashtraPage(p - 1, lang);   // 0-based index
            el.dataset.lang = lang;
        }
    }    
    for (let p = 1; p <= 3; p++) {
        document.getElementById(`shaashtra-page-${p}`)?.classList.remove('active');
    }
    document.getElementById(`shaashtra-page-${currentShaashtraPage}`)?.classList.add('active');
    const navBtn = document.getElementById('shaashtra-nav-btn');
    if (navBtn) {
        const key = currentShaashtraPage < TOTAL ? 'shaashtra.next' : 'shaashtra.prev';
        navBtn.textContent = t(key, { page: currentShaashtraPage, total: TOTAL });        
    }
}

/**
 * शास्त्र toggle — engine state + DOM overlay एक साथ update।
 * (DRY: ESC key, shaashtra-help-btn, shaashtra-close-btn तीनों यही बुलाते हैं)
 */
function toggleShaashtra() {
    engine.toggleShaashtra(); // engine internal state update
    if (engine.isShaashtraVisible) {
        touch.block('shaashtra');
        // overlay DOM
        currentShaashtraPage = 1; updateShaashtraPage();
        // keys reassign नहीं — TouchControls reference safe रहे
        Object.keys(keys).forEach(k => { keys[k] = false; });
        touch.clearAll();
    } else {
        touch.unblock('shaashtra');
        Object.keys(keys).forEach(k => { keys[k] = false; });
        touch.clearAll();
        // engine.toggleShaashtra() already restores pause state correctly.
        // Only reset lastTime when the game is actually unpaused.
        if (!engine.isPaused) {
            lastTime = performance.now(); // Shaashtra में बिताया time → dt spike रोकें
        }
    }
}

// ====================== CONTINUOUS SHAASHTRA SCROLL ======================
// Fix A (Issue #64): Separate RAF loop हटाया — gameLoop() में integrate किया।
// shaashtraBody (line 165 cache) → gameLoop → scrollTop update, 0 extra RAF overhead।

// ====================== UTILITY ======================
function debounce(func, delay) {
    let timeoutId;
    return function() { clearTimeout(timeoutId); timeoutId = setTimeout(func, delay); };
}

// ====================== SCALE GAME ======================
function scaleGame() {
    // visualViewport.height URL-bar को exclude करता है (mobile Chrome/Safari)
    const availH  = window.visualViewport?.height ?? window.innerHeight;
    // HUD अब scale-independent है — canvas को बचा हुआ height मिलता है
    const hudEl   = document.getElementById('ui-overlay');
    const hudH    = hudEl ? hudEl.offsetHeight : 0;
    const canvasH = 680;
    // touch controls की height भी घटाएँ — canvas उनके ऊपर fit हो
    const touchEl = document.getElementById('touch-controls');
    const touchH  = (touchEl && touchEl.style.display !== 'none')
        ? touchEl.offsetHeight : 0;
    const s       = Math.min(window.innerWidth / 600, (availH - hudH - touchH) / canvasH) * 0.90;
    const outerEl = document.getElementById('moksha-outer');
    if (outerEl) {
        outerEl.style.transform    = `scale(${s})`;
        outerEl.style.marginBottom = `${canvasH * (s - 1)}px`; // dead space collapse
    }
    // पुराना inline transform clear करें — अब #moksha-outer scale करता है
    if (UI.container) UI.container.style.transform = '';
    isScaleGameDone = true;
    AM?.notifyReadiness?.();
}
scaleGame();
const debouncedScale = debounce(scaleGame, 200);
window.addEventListener('resize', debouncedScale);
// mobile URL-bar show/hide पर resize fire नहीं होता — visualViewport use करें
window.visualViewport?.addEventListener('resize', debouncedScale);
window.addEventListener('orientationchange', () => setTimeout(scaleGame, 300));

// ====================== EVENT LISTENERS ======================

// ── Wheel (shaashtra scroll) ──
window.addEventListener('wheel', (e) => {
    if (!engine.isShaashtraVisible) return;
    e.preventDefault();
    const body = document.getElementById('shaashtra-body');
    if (body) body.scrollTop += e.deltaY; // direct — collision-free
}, { passive: false });

// ── Keyboard ──
window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();

    if (!isGameStarted && key !== 'escape' && !engine.isShaashtraVisible) return;
    AM?.ensureAudio();

    if (['arrowup','arrowdown','arrowleft','arrowright',' ','q','f','r','escape','enter','pageup','pagedown'].includes(key)) {
        e.preventDefault();
    }

    // ── Tutorial dismiss / skip ──
    if (key === 'enter') { tutorial.dismiss(); return; }
    if (key === 'escape') {
        if (!tutorial.isDone() || tutorial.hasActiveCard()) { tutorial.skip(); return; }
        toggleShaashtra(); return;
    }
    


    if (engine.isShaashtraVisible) {
        const body = document.getElementById('shaashtra-body');
        if (key === 'arrowleft'  && currentShaashtraPage > 1) { currentShaashtraPage--; updateShaashtraPage(); if (body) body.scrollTop = 0; }
        if (key === 'arrowright' && currentShaashtraPage < 3) { currentShaashtraPage++; updateShaashtraPage(); if (body) body.scrollTop = 0; }
        if (key === 'arrowup')   shaashtraKeyState.up   = true;
        if (key === 'arrowdown') shaashtraKeyState.down = true;
        if (key === 'pageup')   { if (body) body.scrollTop -= body.clientHeight * 0.9; }
        if (key === 'pagedown') { if (body) body.scrollTop += body.clientHeight * 0.9; }
        return;
    }

    keys[key] = true;

    // ── Tutorial card visible → action keys block (Bug fix) ──
    if (tutorial.hasActiveCard()) return;
    
    // ── Engine actions from keydown ──
    if (key === 'r') {
        engine.reset();
        tutorial.start(engine.player.x);
        lastTime = performance.now();
        return;
    }
    if (key === 'q') { engine.actionPralaya(); return; }
    if (key === 'f') { engine.actionPause(); return; }
    if (key === ' ') { engine.actionNaamaJaapa(); return; }
    if (key === 'y') { engine.actionShankha(); return; }
    if (key === 'b') { engine.actionJyoti(); return; }
    if (key === 'arrowup' || key === 'w') { engine.actionNaamaSamarpan(); return; }
    if (key === 'arrowdown' || key === 's') { engine.actionVairaagya(); return; }
});

window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    keys[key] = false;
    if (key === 'arrowup')   shaashtraKeyState.up   = false;
    if (key === 'arrowdown') shaashtraKeyState.down = false;
});

window.addEventListener('blur', () => {
    // keys reassign नहीं — TouchControls reference safe रहे
    Object.keys(keys).forEach(k => { keys[k] = false; });
    touch.clearAll();
    gyro.clearState();   // stale tilt flags reset — blur पर gyro sync
});
window.addEventListener('pointerdown', () => AM?.ensureAudio(), { passive: true });

// ── Tutorial card — tap/click to dismiss ──
// Ghost click guard: game start के 600ms बाद ही canvas click allow करें
let _tutorialClickReady = false;
canvas.addEventListener('click', (e) => {
    if ((!tutorial.isDone() || tutorial.hasActiveCard()) && _tutorialClickReady) {
        // canvas CSS-scale को compensate करें — client coords → canvas coords
        const rect  = canvas.getBoundingClientRect();
        const scaleX = canvas.width  / rect.width;
        const scaleY = canvas.height / rect.height;
        const cx = (e.clientX - rect.left)  * scaleX;
        const cy = (e.clientY - rect.top)   * scaleY;

        // ✕ छोड़ें — skip button hit-test
        const sb = Renderer._tutorialSkipBounds;
        if (sb && cx >= sb.x && cx <= sb.x + sb.w && cy >= sb.y && cy <= sb.y + sb.h) {
            tutorial.skip();
        } else {
            tutorial.dismiss();
        }
    }
});

// ── Mobile AudioContext unlock — पहले touch पर resume ──
canvas.addEventListener('touchstart', () => {
    if (AM?.ctx?.state === 'suspended') AM.ctx.resume();
}, { once: true, passive: true });

// ── Gamepad connect / disconnect ──
window.addEventListener('gamepadconnected', (e) => {
    gamepadIndex = e.gamepad.index;
    gpButtonStates = {};
    //console.log(`🎮 Gamepad जुड़ा: ${e.gamepad.id}`);
    engine._alertKey('gamepad', '🎮', 'achievement');
});
window.addEventListener('gamepaddisconnected', (e) => {
    if (gamepadIndex === e.gamepad.index) {
        gamepadIndex = null;
        keys['arrowleft'] = false; keys['arrowright'] = false;
    }
});

// ── Visibility change → auto pause ──
document.addEventListener('visibilitychange', () => {
    if (document.hidden && isGameStarted &&
        !engine.gameOver && !engine.won &&
        !engine.isPaused && !engine.isShaashtraVisible) {
        engine.isPaused = true;
        if (UI.viraamaOverlay) UI.viraamaOverlay.style.display = 'flex';
        AM?.playSound('viraama');
        Object.keys(keys).forEach(k => { keys[k] = false; });
        touch.clearAll();
        gyro.clearState();   // tab hidden पर gyro flags sync
        engine._alertKey('paused', '⏸️', 'guidance');
        AM?.updateAmbientVolumes();
    }
});

// ── Button click handlers ──
document.getElementById('resume-btn')?.addEventListener('click', () => {
    engine.actionResume(); lastTime = performance.now();
});
document.getElementById('restart-btn')?.addEventListener('click', () => {
    UI.viraamaOverlay.style.display = 'none';
    engine.reset(); lastTime = performance.now();
});
// ── पुनर्जन्म बटन (end screen) — प्रलय/पुनर्जन्म के बाद नया चक्र ──
document.getElementById('punarjanma-btn')?.addEventListener('click', () => {
    engine.reset(); lastTime = performance.now();
});

// ── गृह बटन (स्तम्भन overlay) — एक क्लिक में मुख्य पृष्ठ पर लौटना ──
// यह मोक्ष या पुनर्जन्म नहीं है: प्रारब्ध नहीं बढ़ता, कर्म-फल सहेजा नहीं जाता।
document.getElementById('home-btn')?.addEventListener('click', goHome);

document.getElementById('quit-btn')?.addEventListener('click', () => {
    UI.viraamaOverlay.style.display = 'none';
    engine.actionPralaya();
});

// ── होम-स्क्रीन: चल रहा खेल छोड़कर मुख्य पृष्ठ पर लौटें ──
function goHome() {
    if (!isGameStarted) return;

    // 1. game-loop रोकें
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }

    // 2. flags — ⚠️ engine.reset() से पहले, ताकि नई ambient layers gain=0 से शुरू हों
    isGameStarted       = false;
    _tutorialClickReady = false;

    // 3. input साफ़ करें + touch controls छिपाएँ
    Object.keys(keys).forEach(k => { keys[k] = false; });
    touch.clearAll();
    gyro.clearState();
    touch.block('start');
    touch.unblock('tutorial');   // tutorial-card के बीच में निकले तो blocker न अटके

    // 4. engine पूर्ण reset (silent — होम पर 'punaha' ध्वनि नहीं)
    engine.reset(true);

    // 5. audio — loop रुक गया है, इसलिए एक बार हाथ से mute-gate लागू करें
    AM?.updateAmbientVolumes();

    // 6. start-screen वापस + gamepad poller दोबारा चालू
    //    (poller isGameStarted पर खुद बंद हो चुका है — duplicate नहीं बनेगा)
    _showStartScreen();
    startScreenGpState.start = true;   // START बटन दबा हो तो तुरंत game शुरू न हो
    requestAnimationFrame(pollGamepadOnStartScreen);
}
document.getElementById('home-btn-end')?.addEventListener('click', goHome);
document.getElementById('home-btn-end')?.addEventListener('click', goHome);
document.getElementById('music-toggle-btn')?.addEventListener('click', () => {
    AM?.ensureAudio(); AM?.toggleBgMusic();
});
document.getElementById('shaashtra-help-btn')?.addEventListener('click', () => {
    AM?.ensureAudio(); toggleShaashtra();
});
document.getElementById('shaashtra-close-btn')?.addEventListener('click', () => {
    toggleShaashtra();
});
document.getElementById('shaashtra-nav-btn')?.addEventListener('click', () => {
    currentShaashtraPage = currentShaashtraPage < 3 ? currentShaashtraPage + 1 : 1;
    updateShaashtraPage();
    const body = document.getElementById('shaashtra-body');
    if (body) body.scrollTop = 0;
});
document.getElementById('music-volume-slider')?.addEventListener('input', (e) => {
    if (AM) {
        AM.bgMusicVolume = parseFloat(e.target.value) / 100;
        AM.updateAmbientVolumes();
    }
});

// ── Gyroscope button — tilt ↔ touch steering toggle (Issue #28/#77) ──
document.getElementById('gyro-btn')?.addEventListener('click', async () => {
    AM?.ensureAudio();

    if (_preferGyroSteering) {
        // gyro mode — पहला tap: ◀ ▶ touch steering
        _enableTouchSteering();
        if (isGameStarted) engine._alertKey('gyroStopped', '🌀', 'info');
        return;
    }

    // touch mode — दूसरा tap: gyro वापस
    const granted = await _enableGyroSteering();
    if (granted) {
        if (isGameStarted) engine._alertKey('gyroEnabled', '🌀', 'achievement');
    } else if (isGameStarted) {
        engine._alertKey('gyroDenied', '🌀', 'warning');
    }
});

// ====================== DRAW FUNCTION ======================
// engine.getState() से सभी visual state पढ़ता है।
// Renderer utility functions + direct ctx draws — सब यहाँ।

// ── Tutorial HUD focus — DOM stat-line (#naama, #punya …) पर .tut-focus-hud ──
const HUD_FOCUS_IDS = ['naama', 'punya', 'paap', 'praarabdha', 'samarpita',
                       'kripa', 'shankha', 'jyoti', 'chetana', 'drishti'];
let _hudFocusSig = '';

/** tutorial.getFocus() को दिया जाने वाला snapshot — हर frame वही object, नई allocation नहीं */
const _focusState = { mayaPool: null, isNaamaJaapa: false, glowRings: null, punyaPending: false };

/**
 * HUD के लक्ष्य stat-line हाइलाइट करें। हर frame बुलाना सुरक्षित है —
 * सूची न बदले तो DOM नहीं छुआ जाता।
 * @param {string[]} ids — UI object के नाम
 */
function _applyHudFocus(ids = []) {
    const sig = ids.join(',');
    if (sig === _hudFocusSig) return;
    _hudFocusSig = sig;
    for (const id of HUD_FOCUS_IDS) {
        UI[id]?.classList.toggle('tut-focus-hud', ids.includes(id));
    }
}

function draw() {
    const st = engine.getState();

    Renderer.drawScene({
        // ── Canvas dimensions & Vedic constants ──
        WIDTH, HEIGHT, TUNNEL_X, TUNNEL_WIDTH,
        SAMAYA_PRAARAMBHIKA,
        frameNow,

        // ── Engine state (सम्पूर्ण snapshot) ──
        ...st,

        // ── Private → public name mapping ──
        // render.js इन्हें underscore-prefix के बिना expect करता है
        pulledHorseX:          engine._pulledHorseX,
        pulledHorseY:          engine._pulledHorseY,
        pendingGoodKarma:      engine._pendingGoodKarma,
        punyaTimer:            engine._punyaTimer,
        pendingGoodKarmaCount: engine._pendingGoodKarmaCount,
    });

    // ── Tutorial focus — लक्ष्य वस्तुओं की हाइलाइट (scene के ऊपर, card के नीचे) ──
    // start-screen / game-over / जीत में नहीं। card खुला हो तो getFocus() खुद null देता है।
    // ⚠️ गेम शुरू होने से पहले getFocus() 'move' लौटाएगा — इसीलिए isGameStarted की जाँच ज़रूरी है।
    _focusState.mayaPool     = st.mayaPool;
    _focusState.isNaamaJaapa = st.isNaamaJaapa;
    _focusState.glowRings    = st.glowRings;
    _focusState.punyaPending = !!engine._pendingGoodKarma;   // 3-सेकंड पुण्य-काउंटर चालू?
    const focus = (isGameStarted && !engine.gameOver && !engine.won)
        ? tutorial.getFocus(_focusState)
        : null;
    touch.syncWithTutorial(tutorial.hasActiveCard());     // कार्ड के समय controls preview-मोड में
    touch.setFocus(focus?.touch ?? [], !!focus?.gyro);   // DOM touch बटन
    _applyHudFocus(focus?.hud ?? []);                     // DOM HUD stat-line
    // 🔍 अस्थायी जाँच — काम होने पर हटाएँ
    if (focus !== window._dbgFocus) { window._dbgFocus = focus; console.log('[focus]', focus); }
    if (focus) {
        // canvas वस्तुएँ — drawTutorialFocus को केवल ज़रूरी फ़ील्ड चाहिए
        Renderer.drawTutorialFocus({
            mayaPool:     st.mayaPool,
            player:       st.player,
            smoothSize:   st.smoothSize,
            ashuvhaKarma: st.ashuvhaKarma,
            TUNNEL_X, TUNNEL_WIDTH, frameNow,
        }, focus);
    }

    // ── Tutorial card overlay — game scene के ऊपर ──
    if (tutorial.hasActiveCard()) {
        Renderer.drawTutorialCard(ctx, tutorial.getCurrentCard());
    }
}

// ====================== Tutorial: एक समय में एक वस्तु (सुरक्षा-जाल) ======================
// tutorial.canSpawnMaya() से बाहर के spawn-रास्तों से भी एक से ज़्यादा माया न दिखे।
// नियम: update से पहले जो सक्रिय थी वह रहती है; update में नई जुड़ी अतिरिक्त माया हटती है।

/** engine.update से पहले: हर सक्रिय माया पर निशान लगाएँ (नई allocation नहीं) */
function _markActiveMaya() {
    for (const m of engine.mayaPool) m._wasActive = m.active;
}

/** engine.update के बाद: एक से ज़्यादा सक्रिय हों तो अतिरिक्त (नई) माया हटाएँ */
function _enforceSingleMaya() {
    let kept = null;
    // पहले पुरानी (update से पहले भी सक्रिय) माया रखें
    for (const m of engine.mayaPool) {
        if (m.active && m._wasActive) { kept = m; break; }
    }
    for (const m of engine.mayaPool) {
        if (!m.active) continue;
        if (!kept) { kept = m; continue; }                 // कोई पुरानी नहीं थी → पहली नई रखें
        if (m !== kept) {
            m.active = false;
            // 🔍 अस्थायी जाँच — कौन-सा spawn-रास्ता गेट से बाहर है, यह यहीं दिखेगा
            console.warn('[tutorial] अतिरिक्त माया हटाई:', m.type);
        }
    }
}

// ====================== Tutorial: spawn का क्रम (punya → paapa → naama) ======================
// इंजन गलत प्रकार की माया spawn करे तो उसी जगह सही प्रकार की माया रख दें।

/** engine.update से पहले: हर सक्रिय माया पर निशान (नई allocation नहीं) */
function _snapshotActiveForOrder() {
    for (const m of engine.mayaPool) m._orderWasActive = m.active;
}

/**
 * engine.update के बाद: इसी frame में आई नई माया गलत प्रकार की हो तो बदलें।
 * @param {string} allowed — tutorial.allowedSpawnType()
 */
function _enforceSpawnOrder(allowed) {
    for (const m of engine.mayaPool) {
        if (!m.active || m._orderWasActive || m.type === allowed) continue;
        // 🔍 अस्थायी जाँच — काम होने पर हटाएँ। यह बताती है कि इंजन कितनी बार गलत चुनता है
        console.warn('[tutorial] क्रम-विरुद्ध माया बदली:', m.type, '→', allowed);
        const x = Math.round(m.x), y = Math.round(m.y);
        m.active = false;
        engine._forceSpawnMaya?.(allowed, x, y);
    }
}

// ====================== GAME LOOP ======================
lastTime = performance.now();

function gameLoop(ts) {
    pollGamepad();

    // ── Fix A (Issue #64): शास्त्र-scroll — एक ही RAF loop में ──
    // Separate continuousShaashtraScrollLoop RAF हटाया — shaashtraBody line 165 पर cached है
    if (engine.isShaashtraVisible && shaashtraBody) {
        if (shaashtraKeyState.up)   shaashtraBody.scrollTop -= 6;
        if (shaashtraKeyState.down) shaashtraBody.scrollTop += 6;
    }

    if (!engine.isPaused && !engine.gameOver && !engine.won && !engine.isShaashtraVisible && !tutorial.hasActiveCard()) {
        const rawDt = Math.min((ts - lastTime) / (1000 / 60), 2);
        const dt = rawDt;
        frameNow += (ts - lastTime);
        // tutorial completion हर frame check करें
        tutorial.checkCompletion({
            player:         engine.player,
            sanchitaNaama:     engine.sanchitaNaama,
            isNaamaJaapa:   engine.isNaamaJaapa,
            playerInTunnel: engine.playerInTunnel,
            praarabdha:     engine.praarabdha,
            antimaCharanaStarted: engine.samaya < 100 && engine.samaya > 0 && !engine.swaansaSamapta,
            mayaActive:     !tutorial.isDone() && engine.mayaPool.some(m => m.active),   // ctx-परिचय के अंत की शर्त
        });
        // tutorial card visible होने पर touch controls hide
        touch.syncWithTutorial(tutorial.hasActiveCard());
        const _single = !tutorial.isDone();     // क्रमिक tutorial: एक समय में एक वस्तु
        if (_single) _markActiveMaya();
        const _allowedType = tutorial.allowedSpawnType();   // null = कोई रोक नहीं
        if (_allowedType) _snapshotActiveForOrder();
        engine.update(dt, keys, frameNow);
        if (_allowedType) _enforceSpawnOrder(_allowedType);
        if (_single) _enforceSingleMaya();
        // 🔍 अस्थायी जाँच — काम होने पर हटाएँ
        if (engine.pulledMayaType !== window._dbgPMT) {
            window._dbgPMT = engine.pulledMayaType;
            console.log('[pull]', window._dbgPMT,
                '| punyaSeen:', tutorial._punyaSeen,
                '| ctxCard:', tutorial._ctxCard,
                '| cardVisible:', tutorial._cardVisible,
                '| ls:', localStorage.getItem('moksha_punya_seen'));
        }

        // खिंचाव या सीधी टक्कर — जो भी हुआ, उसी माया का card
        const _cardType = engine.pulledMayaType ?? engine.touchedMayaType;
                
        // 🥀 पहली बार पाप-माया खिंची → संदर्भ-दीक्षा (एक बार, स्थायी)
        if (engine.pulledMayaType === 'ashuvha' && tutorial.triggerPaapaCard()) {
            touch.syncWithTutorial(true);   // card खुलते ही touch controls छिपें
        }
        // 🌿 पहली बार पुण्य-माया खिंची → संदर्भ-दीक्षा (एक बार, स्थायी)
               if (engine.mayaPool.some(m => m.active && m.type === 'shuvha' && m.isPulling)
            && tutorial.triggerPunyaCard()) {
            touch.syncWithTutorial(true);
        }        
        // 📿 पहली बार नाम-माया खिंची → संदर्भ-दीक्षा (एक बार; क्रमिक tutorial चालू हो तो नहीं)
        if (engine.pulledMayaType === 'naama' && tutorial.triggerNaamaCard()) {
            touch.syncWithTutorial(true);
        }
        // ✋ पहली बार कृपा-माया खिंची → संदर्भ-दीक्षा (एक बार, स्थायी)
        if (engine.pulledMayaType === 'kripa' && tutorial.triggerKripaCard()) {
            touch.syncWithTutorial(true);
        }
        // 🪔 पहली बार ज्योति-माया खिंची → संदर्भ-दीक्षा (एक बार, स्थायी)
        if (engine.pulledMayaType === 'jyoti' && tutorial.triggerJyotiCard()) {
            touch.syncWithTutorial(true);
        }        
        // 🐚 पहली बार शंख-माया खिंची → संदर्भ-दीक्षा (एक बार, स्थायी)
        if (engine.pulledMayaType === 'shankha' && tutorial.triggerShankhaCard()) {
            touch.syncWithTutorial(true);
        }        
        // 🌀 पहली बार चक्रवात का सामना → संदर्भ-दीक्षा (एक बार, स्थायी)
        if (engine.pulledMayaType === 'chakravaata' && tutorial.triggerChakravaataCard()) {
            touch.syncWithTutorial(true);
        }        
    }

    // ── Fix B (Issue #64): Audio updates — draw() से यहाँ move ──
    // draw() pure visual रहे; duck decay pause में भी चलनी चाहिए — इसलिए
    // update block के बाहर रखा (हर frame run — paused state में भी)
    const _sp = (Math.sin((engine.swaansaTimer / 360) * Math.PI * 2 - Math.PI / 2) + 1) / 2;
    AM?.setSwaansaPulse?.(_sp);
    AM?.updateDuckDecay?.();
    AM?.updateAmbientVolumes?.();

    // lastTime हमेशा update — pause/tutorial/shaashtra किसी में भी spike न आए
    lastTime = ts;
    draw();
    _rafId = requestAnimationFrame(gameLoop);
}

// ====================== VISIBILITY API — Tab hidden पर rAF रोकें ======================
let _rafId = null;

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // tab छुपा — rAF cancel करें (battery + GPU बचाएँ)
        if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    } else {
        // tab वापस आया — dt spike रोकें, loop restart करें
        lastTime = performance.now();
        if (isGameStarted && _rafId === null) {
            _rafId = requestAnimationFrame(gameLoop);
        }
    }
});

// ====================== START SCREEN ======================

const startBtn = document.getElementById('start-btn');
const languageToggle = document.getElementById('language-toggle');
const tutorialBtn = document.getElementById('tutorial-btn');

/** start-screen को DOM में रखें, सिर्फ़ दिखाएँ/छिपाएँ — ताकि home पर लौट सकें */
function _hideStartScreen() {
    const el = document.getElementById('start-screen');
    if (el) el.style.display = 'none';
}
function _showStartScreen() {
    const el = document.getElementById('start-screen');
    if (el) el.style.display = 'flex';
}
function applyStartScreenLanguage() {
    const language = getLang();
    const isEnglish = language === 'en';

    const title = document.getElementById('start-title');
    const description = document.getElementById('start-description');
    const hindiLabel = document.getElementById('hindi-language-label');
    const englishLabel = document.getElementById('english-language-label');
    const status = document.getElementById('language-choice-status');
    const metaDescription = document.querySelector('meta[name="description"]');

    document.documentElement.lang = language;
    document.title = t('start.pageTitle');

    if (title) title.textContent = t('start.title');
    if (description) description.innerHTML = tLines('start.description');
    if (startBtn) startBtn.textContent = t('start.button');
    if (tutorialBtn) tutorialBtn.textContent = t('start.tutorialButton');
    if (status) status.textContent = t('start.status');

    languageToggle?.setAttribute('aria-label', t('start.switchLabel'));
    metaDescription?.setAttribute('content', t('start.pageDescription'));
    hindiLabel?.classList.toggle('active', !isEnglish);
    englishLabel?.classList.toggle('active', isEnglish);
    updateShaashtraPage(); // शास्त्र content भी language के अनुसार update करें
    const restartHintEl  = document.getElementById('restart-hint-text');
    if (restartHintEl) restartHintEl.textContent = t('end.restartHint');
    const punarjBtnEl    = document.getElementById('punarjanma-btn');
    if (punarjBtnEl) punarjBtnEl.textContent = t('end.punarjanmaBtn');

    // ── Pause (स्तम्भन) overlay — भाषा के अनुसार update ──
    const viraamaTitle  = document.querySelector('.viraama-content h2');
    const resumeBtn     = document.getElementById('resume-btn');
    const restartBtnEl  = document.getElementById('restart-btn');
    const quitBtn       = document.getElementById('quit-btn');
    if (viraamaTitle) viraamaTitle.textContent = t('viraama.title');
    if (resumeBtn)    resumeBtn.textContent    = t('viraama.resume');
    if (restartBtnEl) restartBtnEl.textContent = t('viraama.restart');
    if (quitBtn)      quitBtn.textContent      = t('viraama.quit');
    const homeBtn    = document.getElementById('home-btn');
    const homeBtnEnd = document.getElementById('home-btn-end');
    if (homeBtn)    homeBtn.textContent    = t('viraama.home');
    if (homeBtnEnd) homeBtnEnd.textContent = '🏠 ' + t('viraama.home');    

    // ── Shaashtra overlay header — भाषा के अनुसार update ──
    const shaashtraH2 = document.querySelector('#shaashtra-overlay .shaashtra-header h2');
    const shaashtraP  = document.querySelector('#shaashtra-overlay .shaashtra-header p');
    if (shaashtraH2) shaashtraH2.textContent = t('shaashtra.title');
    if (shaashtraP)  shaashtraP.textContent  = t('shaashtra.subtitle');

    // ── Loading overlay text — भाषा के अनुसार update ──
    const loadingText = document.getElementById('loading-overlay-text');
    if (loadingText) loadingText.textContent = t('loading.text');

    // ── Gyroscope button title — भाषा के अनुसार update ──
    const gyroBtnEl = document.getElementById('gyro-btn');
    if (gyroBtnEl && touch.isActive() && gyro.isSupported()) {
        gyroBtnEl.title = _preferGyroSteering ? t('gyro.switchTouch') : t('gyro.title');
    }
}

/**
 * सहेजी भाषा का locale लोड होने के बाद ही खेल शुरू करो।
 * (iife बिल्ड में top-level await नहीं चलता, इसलिए async फ़ंक्शन में लपेटा गया)
 */
async function bootstrapMoksha() {
    try {
        await initLang();   // सहेजी भाषा की table लोड (hi हो तो dynamic import)

        // ⚠️ नीचे का top-level कोड locale लोड होने से पहले चल चुका होता है (तब getLang() = 'en')।
        // इसलिए असली भाषा आने पर UI को यहीं दोबारा sync करें।
        applyTitles();
        if (languageToggle) languageToggle.checked = (getLang() === 'hi'); // ON = हिंदी
        applyStartScreenLanguage();
    } finally {
        // सही भाषा तैयार (या लोड विफल → English fallback): start-screen दिखाएँ
        document.documentElement.classList.remove('i18n-pending');
    }
}
bootstrapMoksha();

// ── Tooltips (title / aria-label) की भाषा ──
applyTitles();                        // page load पर सही भाषा में सेट करो
onLangChange(() => applyTitles());    // हर भाषा-बदलाव पर दोबारा सेट करो

if(languageToggle) languageToggle.checked = (getLang() === 'hi'); // ON = हिंदी (दाईं ओर)
applyStartScreenLanguage();   // अंतिम sync bootstrapMoksha() में, locale लोड होने के बाद

languageToggle?.addEventListener('change', async () => {
    languageToggle.disabled = true;   // locale लोड होते समय दोहरा toggle रोकें
    await setLang(languageToggle.checked ? 'hi' : 'en');
    // लोड विफल हुआ हो तो checkbox वर्तमान (असली) भाषा पर लौट आता है
    languageToggle.checked = (getLang() === 'hi');
    languageToggle.disabled = false;
    applyStartScreenLanguage();
});

// ── bfcache restore पर पुनः sync ────────────────────────────
// back/forward navigation में page memory से लौटता है — कोई script
// दोबारा नहीं चलती, पर browser checkbox की state restore कर देता है।
// storage ही सत्य है — checkbox को उसके अधीन लाएँ।
window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;            // सामान्य load — boot-sync ने सँभाल लिया
    if (languageToggle) languageToggle.checked = (getLang() === 'hi');
    applyStartScreenLanguage();
});

// Start-screen gamepad poller (game शुरू होने से पहले)
function pollGamepadOnStartScreen() {
    if (isGameStarted) return; // यह poller अपना काम पूरा कर चुका

    const pads = navigator.getGamepads();
    let gp = null;
    for (let i = 0; i < pads.length; i++) { if (pads[i]) { gp = pads[i]; break; } }

    if (gp) {
        const startBtnGp   = gp.buttons[GAMEPAD_BUTTON.START];
        const startPressed  = !!(startBtnGp?.pressed);
        const startRise     = startPressed && !startScreenGpState.start;
        startScreenGpState.start = startPressed;

        if (startRise && !engine.isShaashtraVisible) {
            gpButtonStates[GAMEPAD_BUTTON.START] = true;
            startBtn?.click();
        }

        const backBtnGp  = gp.buttons[GAMEPAD_BUTTON.BACK];
        const backPressed = !!(backBtnGp?.pressed);
        const backRise    = backPressed && !startScreenGpState.back;
        startScreenGpState.back = backPressed;
        if (backRise) dispatchKey('keydown', 'Escape');

        if (engine.isShaashtraVisible) handleShaashtraGamepadNav(gp);
}

    requestAnimationFrame(pollGamepadOnStartScreen);
}
requestAnimationFrame(pollGamepadOnStartScreen);

// ── Start button ──
startBtn?.addEventListener('click', () => {
    if (isGameStarted) return;
    AM?.ensureAudio();
    touch.unblock('start');   // start-screen हटा — controls दिखाएँ
    isGameStarted = true;
    _hideStartScreen();
    _initDefaultGyroSteering(); // iOS — user-gesture पर tilt default चालू
    // ── प्रथम जन्म alert — Issue #73 ──
    engine._alertKey('prathamaJanma', '🌅', 'achievement');
    engine.notifyTimer = 120;
    engine.notifyText  = t('notify.prathamaJanma');
    // गुरु-दीक्षा — पहली बार खेलने पर tutorial शुरू
    tutorial.start(engine.player.x);
    lastTime = performance.now();
    // Ghost click guard — 600ms बाद canvas click enable
    setTimeout (() => {_tutorialClickReady = true;}, 600);
    _rafId = requestAnimationFrame(gameLoop);
});

// ── Tutorial button — गुरु-दीक्षा reset करके game शुरू करें ──
tutorialBtn?.addEventListener('click', () => {
    if (isGameStarted) return;
    AM?.ensureAudio();
    touch.unblock('start');   // start-screen हटा — controls दिखाएँ
    // localStorage key हटाएँ — TutorialManager.start() इसे check करता है
    try { localStorage.removeItem('moksha_tutorial_seen');} catch (_) {}
    try { localStorage.removeItem('moksha_paapa_seen');} catch (_) {}
    try { localStorage.removeItem('moksha_punya_seen');} catch (_) {}
    try { localStorage.removeItem('moksha_naama_seen');} catch (_) {}
    try { localStorage.removeItem('moksha_kripa_seen');} catch (_) {}
    try { localStorage.removeItem('moksha_jyoti_seen');} catch (_) {}
    try { localStorage.removeItem('moksha_shankha_seen');} catch (_) {} 
    try { localStorage.removeItem('moksha_chakravaata_seen');} catch (_) {}   
    isGameStarted = true;
    _hideStartScreen();
    _initDefaultGyroSteering(); // iOS — user-gesture पर tilt default चालू
    // ── प्रथम जन्म alert — Issue #73 ──
    engine._alertKey('prathamaJanma', '🌅', 'achievement');
    engine.notifyTimer = 120;
    engine.notifyText  = t('notify.prathamaJanma');
    // tutorial.start() अब localStorage clear होने के बाद — guaranteed fresh tutorial
    tutorial.start(engine.player.x);
    lastTime = performance.now();
    setTimeout(() => { _tutorialClickReady = true; }, 600);
    _rafId = requestAnimationFrame(gameLoop);
});

// ====================== AUDIO MANAGER WIRING ======================
// AudioManager में game state getter inject करें
AM?.setGameStateProvider?.(() => ({
    isGameStarted,
    gameOver:        engine.gameOver,
    won:             engine.won,
    isPaused:        engine.isPaused,
    isShaashtraVisible: engine.isShaashtraVisible,
    chetanaaJaagrita: engine.chetanaaJaagrita,
}));
// पुराना API compatibility
AM?.setGameStateGetter?.(() => ({
    isGameStarted,
    gameOver:        engine.gameOver,
    won:             engine.won,
    isPaused:        engine.isPaused,
    tutorialCardActive: tutorial.hasActiveCard(),
    isShaashtraVisible: engine.isShaashtraVisible,
    chetanaaJaagrita: engine.chetanaaJaagrita,
}));
AM?.setVibrateGamepad?.(vibrateGamepad);
AM?.setVibrateCallback?.(vibrateGamepad);
AM?.setReadinessGetters?.({
    getFontsReady:    () => isFontsReady,
    getScaleGameDone: () => isScaleGameDone,
}); 

document.fonts.ready.then(() => {
    isFontsReady = true;
    AM?.notifyReadiness?.();
    AM?.checkReadiness?.(); // old API compatibility
});

// scaleGame() के बाद readiness notify
// (scaleGame() पहले ही ऊपर call हो चुका है — AM?.setScaleDone() वहाँ बुलाया)

// ── AudioManager init ──
AM?.init?.();
