import { createMenuNav } from './gamepadNav.js';
import { initLang, setLang, getLang, t, tLines, onLangChange, applyTitles } from './i18n.js';
import { Renderer }     from './render.js';
import { KarmaEngine, SAMAYA_PRAARAMBHIKA }  from './engine.js';
import Audio from './audio.js';
import { TutorialManager } from './tutorial.js';
import { renderShaashtraPage } from './shaashtra.js';
import { TouchControls, GyroscopeControls } from './touch.js';
const byId      = (id) => document.getElementById(id);
const clickId   = (id) => () => byId(id)?.click();
const clickItem = (el) => el?.click();
const toggleHelp = () => toggleShaashtra();

function cardButton(name, onClick) {
    return {
        closest: () => null,
        classList: {
            add:    () => { Renderer._tutorialFocus = name; },
            remove: () => { Renderer._tutorialFocus = null; },
        },
        click: onClick,
    };
}
const cardContinue = cardButton('continue', () => tutorial.dismiss());
const cardSkip     = cardButton('skip',     () => tutorial.skip());
const { A, B, BACK, START, LT } = { A: 0, B: 1, BACK: 8, START: 9, LT: 6 };

const menuNav = createMenuNav([
    {
        name: 'shaashtra',
        isOpen: () => engine.isShaashtraVisible,
        onFrame: handleShaashtraGamepadNav,
        actions: { [A]: clickId('shaashtra-nav-btn'), [B]: toggleHelp, [BACK]: toggleHelp },
    },
    {
        name: 'tutorial',
        isOpen: () => isGameStarted && tutorial.hasActiveCard(),
        items: () => tutorial.getCurrentCard()?.resolved ? [cardContinue] : [cardContinue, cardSkip],
        initial: cardContinue,
        actions: { [A]: clickItem, [START]: () => tutorial.dismiss(), [BACK]: toggleHelp },
    },
    {
        name: 'end',
        isOpen: () => isGameStarted && byId('screen-overlay')?.style.display === 'flex',
        items: () => [byId('punarjanma-btn'), byId('home-btn-end')],
        actions: { [A]: clickItem, [BACK]: toggleHelp, [LT]: () => dispatchKey('keydown', 'r') },
    },
    {
        name: 'pause',
        isOpen: () => isGameStarted && engine.isPaused && !engine.gameOver,
        items: () => [...document.querySelectorAll('.viraama-content button')],
        actions: { [A]: clickItem, [BACK]: toggleHelp, [B]: clickId('resume-btn'), [START]: clickId('resume-btn') },
    },
    {
        name: 'home',
        isOpen: () => !isGameStarted && !startBtn.disabled,
        items: () => [languageToggle, startBtn, tutorialBtn],
        initial: document.getElementById('start-btn'),
        actions: { [A]: clickItem, [BACK]: toggleHelp, [START]: clickId('start-btn') },
    },
]);
const AM = Audio;
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d', {
    alpha: false,
    willReadFrequently: false
});
const WIDTH        = 600;
const HEIGHT       = 680;
const TUNNEL_WIDTH = 180;
const TUNNEL_X     = (WIDTH - TUNNEL_WIDTH) / 2;
const HUD_TOP_Y = 0;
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
const engine = new KarmaEngine();
window._engine = engine;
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
const tutorial = new TutorialManager(
    (...args) => {
        for (const m of engine.mayaPool) m.active = false;
        engine._forceSpawnMaya?.(...args);
    },
    WIDTH,
    HEIGHT
);
engine._tutorialSpawnGate = (pool) => tutorial.canSpawnMaya(pool);
engine._tutorialPickType = () => tutorial.nextUnseenType();
Renderer.init(ctx, WIDTH, HEIGHT);
let isGameStarted   = false;
let lastTime        = 0;
let frameNow        = 0;
let keys            = {};
const touch         = new TouchControls(keys);
const gyro          = new GyroscopeControls(keys);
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
    if (typeof DeviceOrientationEvent?.requestPermission !== 'function') {
        _initDefaultGyroSteering();
    }
}
let isFontsReady    = false;
let isScaleGameDone = false;
let currentShaashtraPage = 1;
let shaashtraKeyState = { up: false, down: false };
const shaashtraBody = document.getElementById('shaashtra-body');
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
function dispatchKey(type, key) {
    window.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true, cancelable: true }));
}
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
function handleDiscreteButton(gp, buttonIndex, keyName) {
    const isPressed  = !!(gp.buttons[buttonIndex]?.pressed);
    const wasPressed = !!gpButtonStates[buttonIndex];
    if (isPressed && !wasPressed) dispatchKey('keydown', keyName);
    if (!isPressed && wasPressed) dispatchKey('keyup', keyName);
    gpButtonStates[buttonIndex] = isPressed;
}
function handleShaashtraDirection(stateKey, isActiveNow, onRise) {
    const wasActive = !!gpButtonStates[stateKey];
    if (isActiveNow && !wasActive) onRise();
    gpButtonStates[stateKey] = isActiveNow;
}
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
    if (stickY < -GAMEPAD_DEADZONE || stickY > GAMEPAD_DEADZONE) {
        const body = document.getElementById('shaashtra-body');
        if (body) body.scrollTop += stickY * 6 * 2;
    }
}

const PAUSE_STICK_THRESHOLD = 0.5;
const pauseButtons = [...document.querySelectorAll('.viraama-content button')];
let pauseFocusIndex = -1;

function setPauseFocus(index) {
    const count = pauseButtons.length;
    pauseFocusIndex = (index + count) % count;
    pauseButtons.forEach((btn, i) => btn.classList.toggle('gp-focus', i === pauseFocusIndex));
}

function clearPauseFocus() {
    if (pauseFocusIndex === -1) return;
    pauseButtons.forEach(btn => btn.classList.remove('gp-focus'));
    pauseFocusIndex = -1;
}

function handlePauseGamepadNav(gp) {
    const pressed = (i) => !!gp.buttons[i]?.pressed;
    const stickX  = gp.axes[0] || 0;
    const stickY  = gp.axes[1] || 0;
    const prev = pressed(GAMEPAD_BUTTON.DPAD_LEFT) || pressed(GAMEPAD_BUTTON.DPAD_UP)
        || stickX < -PAUSE_STICK_THRESHOLD || stickY < -PAUSE_STICK_THRESHOLD;
    const next = pressed(GAMEPAD_BUTTON.DPAD_RIGHT) || pressed(GAMEPAD_BUTTON.DPAD_DOWN)
        || stickX > PAUSE_STICK_THRESHOLD || stickY > PAUSE_STICK_THRESHOLD;

    if (pauseFocusIndex === -1) setPauseFocus(0);

    handleShaashtraDirection('pause_prev', prev, () => setPauseFocus(pauseFocusIndex - 1));
    handleShaashtraDirection('pause_next', next, () => setPauseFocus(pauseFocusIndex + 1));
    const CONFIRM_INDEX = 0;
    const backDown      = pressed(GAMEPAD_BUTTON.BACK);
    const confirmDown   = pressed(CONFIRM_INDEX);

    gpButtonStates[GAMEPAD_BUTTON.BACK] = backDown;
    gpButtonStates[CONFIRM_INDEX]       = confirmDown;

    handleShaashtraDirection('pause_select', backDown || confirmDown,
        () => pauseButtons[pauseFocusIndex].click());
    handleDiscreteButton(gp, GAMEPAD_BUTTON.START, 'f');
}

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

    const isPauseMenuOpen = engine.isPaused && !engine.gameOver && !engine.isShaashtraVisible;
    if (!isPauseMenuOpen) clearPauseFocus();
    if (menuNav.update(gp)) {
        gp.buttons.forEach((b, i) => { gpButtonStates[i] = b.pressed; });
        keys['arrowleft'] = false; keys['arrowright'] = false;
        return;
    }

    const gpLeft  = (stickX < -GAMEPAD_DEADZONE) || dpadLeft;
    const gpRight = (stickX > GAMEPAD_DEADZONE)  || dpadRight;
    keys['arrowleft']  = gpLeft  || (gyro.isActive() && keys['arrowleft']);
    keys['arrowright'] = gpRight || (gyro.isActive() && keys['arrowright']);
    handleDiscreteButton(gp, GAMEPAD_BUTTON.RT,    ' ');
    handleDiscreteButton(gp, GAMEPAD_BUTTON.X,     's');
    handleDiscreteButton(gp, GAMEPAD_BUTTON.RB,    'arrowup');
    handleDiscreteButton(gp, GAMEPAD_BUTTON.LB,    'q');
    handleDiscreteButton(gp, GAMEPAD_BUTTON.LT,    'r');
    handleDiscreteButton(gp, GAMEPAD_BUTTON.START, 'f');
    handleDiscreteButton(gp, GAMEPAD_BUTTON.Y,     'y');
    handleDiscreteButton(gp, GAMEPAD_BUTTON.B,     'b');
    handleShaashtraDirection(GAMEPAD_BUTTON.BACK,
        !!gp.buttons[GAMEPAD_BUTTON.BACK]?.pressed, toggleShaashtra);
}
function updateShaashtraPage() {
    const lang  = getLang();
    const TOTAL = 3;
    for (let p = 1; p <= TOTAL; p++) {
        const el = document.getElementById(`shaashtra-page-${p}`);
        if (el && el.dataset.lang !== lang) {
            el.innerHTML   = renderShaashtraPage(p - 1, lang);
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
function toggleShaashtra() {
    engine.toggleShaashtra();
    if (engine.isShaashtraVisible) {
        touch.block('shaashtra');
        currentShaashtraPage = 1; updateShaashtraPage();
        Object.keys(keys).forEach(k => { keys[k] = false; });
        touch.clearAll();
    } else {
        touch.unblock('shaashtra');
        Object.keys(keys).forEach(k => { keys[k] = false; });
        touch.clearAll();
        if (!engine.isPaused) {
            lastTime = performance.now();
        }
    }
}
function debounce(func, delay) {
    let timeoutId;
    return function() { clearTimeout(timeoutId); timeoutId = setTimeout(func, delay); };
}
function scaleGame() {
    const availH  = window.visualViewport?.height ?? window.innerHeight;
    const hudEl   = document.getElementById('ui-overlay');
    const hudH    = hudEl ? hudEl.offsetHeight : 0;
    const canvasH = 680;
    const touchEl = document.getElementById('touch-controls');
    const touchH  = (touchEl && touchEl.style.display !== 'none')
        ? touchEl.offsetHeight : 0;
    const s       = Math.min(window.innerWidth / 600, (availH - hudH - touchH) / canvasH) * 0.90;
    const outerEl = document.getElementById('moksha-outer');
    if (outerEl) {
        outerEl.style.transform    = `scale(${s})`;
        outerEl.style.marginBottom = `${canvasH * (s - 1)}px`;
    }
    if (UI.container) UI.container.style.transform = '';
    isScaleGameDone = true;
    AM?.notifyReadiness?.();
}
scaleGame();
const debouncedScale = debounce(scaleGame, 200);
window.addEventListener('resize', debouncedScale);
window.visualViewport?.addEventListener('resize', debouncedScale);
window.addEventListener('orientationchange', () => setTimeout(scaleGame, 300));
window.addEventListener('wheel', (e) => {
    if (!engine.isShaashtraVisible) return;
    e.preventDefault();
    const body = document.getElementById('shaashtra-body');
    if (body) body.scrollTop += e.deltaY;
}, { passive: false });
window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (!isGameStarted && key !== 'escape' && !engine.isShaashtraVisible) return;
    AM?.ensureAudio();
    if (['arrowup','arrowdown','arrowleft','arrowright',' ','q','f','r','escape','enter','pageup','pagedown'].includes(key)) {
        e.preventDefault();
    }
    if (key === 'enter') { tutorial.dismiss(); return; }
    if (key === 'escape') {
        if (!tutorial.isDone() || tutorial.hasActiveCard()) { tutorial.skip(); return; }
        toggleShaashtra(); return;
    }
    const isPauseMenuOpen = engine.isPaused && !engine.gameOver && !engine.isShaashtraVisible;
    if (!isPauseMenuOpen) clearPauseFocus();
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
    if (tutorial.hasActiveCard()) return;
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
    Object.keys(keys).forEach(k => { keys[k] = false; });
    touch.clearAll();
    gyro.clearState();
});
window.addEventListener('pointerdown', () => AM?.ensureAudio(), { passive: true });
let _tutorialClickReady = false;
canvas.addEventListener('click', (e) => {
    if ((!tutorial.isDone() || tutorial.hasActiveCard()) && _tutorialClickReady) {
        const rect  = canvas.getBoundingClientRect();
        const scaleX = canvas.width  / rect.width;
        const scaleY = canvas.height / rect.height;
        const cx = (e.clientX - rect.left)  * scaleX;
        const cy = (e.clientY - rect.top)   * scaleY;
        const sb = Renderer._tutorialSkipBounds;
        if (sb && cx >= sb.x && cx <= sb.x + sb.w && cy >= sb.y && cy <= sb.y + sb.h) {
            tutorial.skip();
        } else {
            tutorial.dismiss();
        }
    }
});
canvas.addEventListener('touchstart', () => {
    if (AM?.ctx?.state === 'suspended') AM.ctx.resume();
}, { once: true, passive: true });
window.addEventListener('gamepadconnected', (e) => {
    gamepadIndex = e.gamepad.index;
    gpButtonStates = {};
    engine._alertKey('gamepad', '🎮', 'achievement');
});
window.addEventListener('gamepaddisconnected', (e) => {
    if (gamepadIndex === e.gamepad.index) {
        gamepadIndex = null;
        keys['arrowleft'] = false; keys['arrowright'] = false;
    }
});
document.addEventListener('visibilitychange', () => {
    if (document.hidden && isGameStarted &&
        !engine.gameOver && !engine.won &&
        !engine.isPaused && !engine.isShaashtraVisible) {
        engine.isPaused = true;
        if (UI.viraamaOverlay) UI.viraamaOverlay.style.display = 'flex';
        AM?.playSound('viraama');
        Object.keys(keys).forEach(k => { keys[k] = false; });
        touch.clearAll();
        gyro.clearState();
        engine._alertKey('paused', '⏸️', 'guidance');
        AM?.updateAmbientVolumes();
    }
});
document.getElementById('resume-btn')?.addEventListener('click', () => {
    engine.actionResume(); lastTime = performance.now();
});
document.getElementById('restart-btn')?.addEventListener('click', () => {
    UI.viraamaOverlay.style.display = 'none';
    engine.reset(); lastTime = performance.now();
});
document.getElementById('punarjanma-btn')?.addEventListener('click', () => {
    engine.reset(); lastTime = performance.now();
});
document.getElementById('home-btn')?.addEventListener('click', goHome);

document.getElementById('quit-btn')?.addEventListener('click', () => {
    UI.viraamaOverlay.style.display = 'none';
    engine.actionPralaya();
});
function goHome() {
    if (!isGameStarted) return;
    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    isGameStarted       = false;
    _tutorialClickReady = false;
    Object.keys(keys).forEach(k => { keys[k] = false; });
    touch.clearAll();
    gyro.clearState();
    touch.block('start');
    touch.unblock('tutorial');
    engine.reset(true);
    AM?.updateAmbientVolumes();
    _showStartScreen();
    startScreenGpState.start = true;
    startScreenGpState.confirm = true;
    homeFocusIndex = -1;
    startScreenGpState.back  = true;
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
document.getElementById('gyro-btn')?.addEventListener('click', async () => {
    AM?.ensureAudio();

    if (_preferGyroSteering) {
        _enableTouchSteering();
        if (isGameStarted) engine._alertKey('gyroStopped', '🌀', 'info');
        return;
    }
    const granted = await _enableGyroSteering();
    if (granted) {
        if (isGameStarted) engine._alertKey('gyroEnabled', '🌀', 'achievement');
    } else if (isGameStarted) {
        engine._alertKey('gyroDenied', '🌀', 'warning');
    }
});
const HUD_FOCUS_IDS = ['naama', 'punya', 'paap', 'praarabdha', 'samarpita',
                       'kripa', 'shankha', 'jyoti', 'chetana', 'drishti'];
let _hudFocusSig = '';
const _focusState = { mayaPool: null, isNaamaJaapa: false, glowRings: null, punyaPending: false };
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
        WIDTH, HEIGHT, TUNNEL_X, TUNNEL_WIDTH,
        SAMAYA_PRAARAMBHIKA,
        frameNow,
        ...st,
        pulledHorseX:          engine._pulledHorseX,
        pulledHorseY:          engine._pulledHorseY,
        pendingGoodKarma:      engine._pendingGoodKarma,
        punyaTimer:            engine._punyaTimer,
        pendingGoodKarmaCount: engine._pendingGoodKarmaCount,
    });
    _focusState.mayaPool     = st.mayaPool;
    _focusState.isNaamaJaapa = st.isNaamaJaapa;
    _focusState.glowRings    = st.glowRings;
    _focusState.punyaPending = !!engine._pendingGoodKarma;
    const focus = (isGameStarted && !engine.gameOver && !engine.won)
        ? tutorial.getFocus(_focusState)
        : null;
    touch.syncWithTutorial(tutorial.hasActiveCard());
    touch.setFocus(focus?.touch ?? [], !!focus?.gyro);
    _applyHudFocus(focus?.hud ?? []);
    if (focus !== window._dbgFocus) { window._dbgFocus = focus; console.log('[focus]', focus); }
    if (focus) {
        Renderer.drawTutorialFocus({
            mayaPool:     st.mayaPool,
            player:       st.player,
            smoothSize:   st.smoothSize,
            ashuvhaKarma: st.ashuvhaKarma,
            TUNNEL_X, TUNNEL_WIDTH, frameNow,
        }, focus);
    }
    if (tutorial.hasActiveCard()) {
        Renderer.drawTutorialCard(ctx, tutorial.getCurrentCard());
    }
}
function _markActiveMaya() {
    for (const m of engine.mayaPool) m._wasActive = m.active;
}
function _enforceSingleMaya() {
    let kept = null;
    for (const m of engine.mayaPool) {
        if (m.active && m._wasActive) { kept = m; break; }
    }
    for (const m of engine.mayaPool) {
        if (!m.active) continue;
        if (!kept) { kept = m; continue; }
        if (m !== kept) {
            m.active = false;
            console.warn('[tutorial] अतिरिक्त माया हटाई:', m.type);
        }
    }
}
function _snapshotActiveForOrder() {
    for (const m of engine.mayaPool) m._orderWasActive = m.active;
}
function _enforceSpawnOrder(allowed) {
    for (const m of engine.mayaPool) {
        if (!m.active || m._orderWasActive || m.type === allowed) continue;
        console.warn('[tutorial] क्रम-विरुद्ध माया बदली:', m.type, '→', allowed);
        const x = Math.round(m.x), y = Math.round(m.y);
        m.active = false;
        engine._forceSpawnMaya?.(allowed, x, y);
    }
}
lastTime = performance.now();
function gameLoop(ts) {
    pollGamepad();
    if (!isGameStarted) return;
    if (engine.isShaashtraVisible && shaashtraBody) {
        if (shaashtraKeyState.up)   shaashtraBody.scrollTop -= 6;
        if (shaashtraKeyState.down) shaashtraBody.scrollTop += 6;
    }
    if (!engine.isPaused && !engine.gameOver && !engine.won && !engine.isShaashtraVisible && !tutorial.hasActiveCard()) {
        const rawDt = Math.min((ts - lastTime) / (1000 / 60), 2);
        const dt = rawDt;
        frameNow += (ts - lastTime);
        tutorial.checkCompletion({
            player:         engine.player,
            sanchitaNaama:     engine.sanchitaNaama,
            isNaamaJaapa:   engine.isNaamaJaapa,
            playerInTunnel: engine.playerInTunnel,
            praarabdha:     engine.praarabdha,
            antimaCharanaStarted: engine.samaya < 100 && engine.samaya > 0 && !engine.swaansaSamapta,
            mayaActive:     !tutorial.isDone() && engine.mayaPool.some(m => m.active),
        });
        touch.syncWithTutorial(tutorial.hasActiveCard());
        const _single = !tutorial.isDone();
        if (_single) _markActiveMaya();
        const _allowedType = tutorial.allowedSpawnType();
        if (_allowedType) _snapshotActiveForOrder();
        engine.update(dt, keys, frameNow);
        if (_allowedType) _enforceSpawnOrder(_allowedType);
        if (_single) _enforceSingleMaya();
        if (engine.pulledMayaType !== window._dbgPMT) {
            window._dbgPMT = engine.pulledMayaType;
            console.log('[pull]', window._dbgPMT,
                '| punyaSeen:', tutorial._punyaSeen,
                '| ctxCard:', tutorial._ctxCard,
                '| cardVisible:', tutorial._cardVisible,
                '| ls:', localStorage.getItem('moksha_punya_seen'));
        }
        const _cardType = engine.pulledMayaType ?? engine.touchedMayaType;
        if (engine.pulledMayaType === 'ashuvha' && tutorial.triggerPaapaCard()) {
            touch.syncWithTutorial(true)
        }
               if (engine.mayaPool.some(m => m.active && m.type === 'shuvha' && m.isPulling)
            && tutorial.triggerPunyaCard()) {
            touch.syncWithTutorial(true);
        }        
        if (engine.pulledMayaType === 'naama' && tutorial.triggerNaamaCard()) {
            touch.syncWithTutorial(true);
        }
        if (engine.pulledMayaType === 'kripa' && tutorial.triggerKripaCard()) {
            touch.syncWithTutorial(true);
        }
        if (engine.pulledMayaType === 'jyoti' && tutorial.triggerJyotiCard()) {
            touch.syncWithTutorial(true);
        }        
        if (engine.pulledMayaType === 'shankha' && tutorial.triggerShankhaCard()) {
            touch.syncWithTutorial(true);
        }        
        if (engine.pulledMayaType === 'chakravaata' && tutorial.triggerChakravaataCard()) {
            touch.syncWithTutorial(true);
        }        
    }
    const _sp = (Math.sin((engine.swaansaTimer / 360) * Math.PI * 2 - Math.PI / 2) + 1) / 2;
    AM?.setSwaansaPulse?.(_sp);
    AM?.updateDuckDecay?.();
    AM?.updateAmbientVolumes?.();
    lastTime = ts;
    draw();
    _rafId = requestAnimationFrame(gameLoop);
}
let _rafId = null;
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    } else {
        lastTime = performance.now();
        if (isGameStarted && _rafId === null) {
            _rafId = requestAnimationFrame(gameLoop);
        }
    }
});
const startBtn = document.getElementById('start-btn');
const languageToggle = document.getElementById('language-toggle');
const tutorialBtn = document.getElementById('tutorial-btn');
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
    updateShaashtraPage();
    const restartHintEl  = document.getElementById('restart-hint-text');
    if (restartHintEl) restartHintEl.textContent = t('end.restartHint');
    const punarjBtnEl    = document.getElementById('punarjanma-btn');
    if (punarjBtnEl) punarjBtnEl.textContent = t('end.punarjanmaBtn');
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
    const shaashtraH2 = document.querySelector('#shaashtra-overlay .shaashtra-header h2');
    const shaashtraP  = document.querySelector('#shaashtra-overlay .shaashtra-header p');
    if (shaashtraH2) shaashtraH2.textContent = t('shaashtra.title');
    if (shaashtraP)  shaashtraP.textContent  = t('shaashtra.subtitle');
    const loadingText = document.getElementById('loading-overlay-text');
    if (loadingText) loadingText.textContent = t('loading.text');
    const gyroBtnEl = document.getElementById('gyro-btn');
    if (gyroBtnEl && touch.isActive() && gyro.isSupported()) {
        gyroBtnEl.title = _preferGyroSteering ? t('gyro.switchTouch') : t('gyro.title');
    }
}
async function bootstrapMoksha() {
    try {
        await initLang();
        applyTitles();
        if (languageToggle) languageToggle.checked = (getLang() === 'hi');
        applyStartScreenLanguage();
    } finally {
        document.documentElement.classList.remove('i18n-pending');
    }
}
bootstrapMoksha();
applyTitles();
onLangChange(() => applyTitles());

if(languageToggle) languageToggle.checked = (getLang() === 'hi');
applyStartScreenLanguage();

languageToggle?.addEventListener('change', async () => {
    languageToggle.disabled = true;
    await setLang(languageToggle.checked ? 'hi' : 'en');
    languageToggle.checked = (getLang() === 'hi');
    languageToggle.disabled = false;
    applyStartScreenLanguage();
});
window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    if (languageToggle) languageToggle.checked = (getLang() === 'hi');
    applyStartScreenLanguage();
});

const HOME_CONFIRM_INDEX   = 0;
const HOME_STICK_THRESHOLD = 0.5;
const homeItems = [languageToggle, startBtn, tutorialBtn].filter(Boolean);
let homeFocusIndex = -1;

function setHomeFocus(index) {
    const count = homeItems.length;
    homeFocusIndex = (index + count) % count;
    homeItems.forEach((el, i) => {
        const target = el === languageToggle ? el.closest('.language-switch') : el;
        target?.classList.toggle('gp-focus', i === homeFocusIndex);
    });
}

function handleHomeGamepadNav(gp) {
    const pressed = (i) => !!gp.buttons[i]?.pressed;
    const stickX  = gp.axes[0] || 0;
    const stickY  = gp.axes[1] || 0;
    const prev = pressed(GAMEPAD_BUTTON.DPAD_UP) || pressed(GAMEPAD_BUTTON.DPAD_LEFT)
        || stickY < -HOME_STICK_THRESHOLD || stickX < -HOME_STICK_THRESHOLD;
    const next = pressed(GAMEPAD_BUTTON.DPAD_DOWN) || pressed(GAMEPAD_BUTTON.DPAD_RIGHT)
        || stickY > HOME_STICK_THRESHOLD || stickX > HOME_STICK_THRESHOLD;
    const confirmDown = pressed(HOME_CONFIRM_INDEX);
    const confirmRise = confirmDown && !startScreenGpState.confirm;
    startScreenGpState.confirm = confirmDown;

    if (homeFocusIndex === -1) setHomeFocus(homeItems.indexOf(startBtn));

    handleShaashtraDirection('home_prev', prev, () => setHomeFocus(homeFocusIndex - 1));
    handleShaashtraDirection('home_next', next, () => setHomeFocus(homeFocusIndex + 1));

    if (confirmRise) {
        gpButtonStates[HOME_CONFIRM_INDEX] = true;
        homeItems[homeFocusIndex].click();
    }
}

function pollGamepadOnStartScreen() {
    if (isGameStarted) return;
    const gp = [...navigator.getGamepads()].find(Boolean);
    if (gp) {
        gp.buttons.forEach((b, i) => { gpButtonStates[i] = b.pressed; });
        menuNav.update(gp);
    }
    requestAnimationFrame(pollGamepadOnStartScreen);
}
requestAnimationFrame(pollGamepadOnStartScreen);
startBtn?.addEventListener('click', () => {
    if (isGameStarted) return;
    AM?.ensureAudio();
    touch.unblock('start');
    isGameStarted = true;
    _hideStartScreen();
    _initDefaultGyroSteering();
    engine._alertKey('prathamaJanma', '🌅', 'achievement');
    engine.notifyTimer = 120;
    engine.notifyText  = t('notify.prathamaJanma');
    tutorial.start(engine.player.x);
    lastTime = performance.now();
    setTimeout (() => {_tutorialClickReady = true;}, 600);
    _rafId = requestAnimationFrame(gameLoop);
});
tutorialBtn?.addEventListener('click', () => {
    if (isGameStarted) return;
    AM?.ensureAudio();
    touch.unblock('start');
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
    _initDefaultGyroSteering();
    engine._alertKey('prathamaJanma', '🌅', 'achievement');
    engine.notifyTimer = 120;
    engine.notifyText  = t('notify.prathamaJanma');
    tutorial.start(engine.player.x);
    lastTime = performance.now();
    setTimeout(() => { _tutorialClickReady = true; }, 600);
    _rafId = requestAnimationFrame(gameLoop);
});
AM?.setGameStateProvider?.(() => ({
    isGameStarted,
    gameOver:        engine.gameOver,
    won:             engine.won,
    isPaused:        engine.isPaused,
    isShaashtraVisible: engine.isShaashtraVisible,
    chetanaaJaagrita: engine.chetanaaJaagrita,
}));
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
    AM?.checkReadiness?.();
});
AM?.init?.();
