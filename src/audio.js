import { t, onLangChange } from './i18n.js';
const BG_MUSIC_MP3_LAYER_VOLUME = 0.01;
const RUNNING_HORSES_VOLUME = 0.16;
const JAAGRITA_SWAANSA_VOLUME = 0.22;
const SUSHUPTI_SWAANSA_VOLUME = 1.0;
const SAMARPITA_SOUND_COOLDOWN = 90;
const BG_SWAANSA_MOD_RANGE = 0.3;
const DUCK_DECAY_PER_SEC = 1.8;
const BG_MUSIC_DUCK_REDUCTION = 0.75;
const RUNNING_HORSES_DUCK_REDUCTION = 0.15;
const JAAGRITA_SWAANSA_DUCK_REDUCTION = 0.55;
const SUSHUPTI_SWAANSA_DUCK_REDUCTION = 0.20;
const DUCK_STRENGTH = new Map([
    ['poornaSamarpana',   0.60],
    ['drishtee',          0.35],
    ['andhakaara',        0.40],
    ['shuvha',            0.50],
    ['ashuvha',           0.55],
    ['jaapa',             0.55],
    ['samarpita',         0.45],
    ['naamaSamarpita',    0.55],
    ['aakarshana',        0.25],
    ['tyaaga',            0.25],
    ['punaha',            0.70],
    ['viraama',           0.20],
    ['resume',            0.15],
    ['takraava',          0.70],
    ['vijaya',            0.65],
    ['chetana',           0.65],
    ['timer',             0.30],
    ['prarabdhaBandhana', 0.40],
    ['paapaBandhana',     0.40],
    ['punyaBandhana',     0.40],
    ['bandhanaMukta',     0.35],
    ['naama',             0.45],
    ['antimaCharana',     0.35],
    ['kripa',             0.50],
    ['shankhaDhwani',     0.45],
    ['jyotiDhwani',       0.40],
    ['shankhaPrapta',     0.45],
    ['jyotiPrapta',       0.40],
]);
class AudioManager {
    constructor() {
        this.audioCtx      = null;
        this.audioUnlocked = false;
        this._isAudioPreloadDone = false;
        this._isGameFullyReady  = false;
        this.gameReadinessMode  = null;
        this.audioLoadFailures  = [];
        this.ambientLoadFailures = [];
        this._readinessTimeoutId = null;
        onLangChange(() => this._renderModeBadge());
        this._renderModeBadge();
        this.audioBuffers = {
            naamaSamarpita:     null,
            samarpita:          null,
            punarJanma:         null,
            shathendriya:       null,
            sushuptiSwaansa:     null,
            timer:              null,
            prarabdhaBandhana:  null,
            paapaBandhana:      null,
            punyaBandhana:      null,
            bandhanaMukta:       null,
            naamaDhwani:        null,
            jaapaDhwani:        null,
            aakarshana:         null,
            tyaaga:             null,
            kripaDhwani:        null,
            shankhaDhwani:      null,
            jyotiDhwani:        null,
            shankhaPrapta:      null,
            jyotiPrapta:        null,
            poornaSamarpana:     null,
            drishtee:            null,
            andhakaara:         null,
            bgMusic:            null,
            chetanaaJaagrita:     null,
            pralaya:            null,
            jaagritaSwaansa:      null,
            moksha:             null,
            antimaCharana:       null,
        };
        this._bgMasterGain            = null;
        this._bgMusicSourceNode       = null;
        this._bgMusicMp3Gain          = null;
        this._shathendriyaSourceNode  = null;
        this._shathendriyaGain        = null;
        this._jaagritaSwaansaSourceNode = null;
        this._jaagritaSwaansaGain       = null;
        this._sushuptiSwaansaSourceNode = null;
        this._sushuptiSwaansaGain       = null;
        this._bgMusicStarted = false;
        this.bgMusicMuted = false;
        this.bgMusicVolume = 1.0;
        this.swaansaPulseGlobal = 0;
        this._duckLevel = 0;
        this._lastDuckCheckTime = 0;
        this._lastSamarpitaSoundTime = 0;
        this._getGameState = null;
        this._vibrate = null;
        this._getFontsReady = null;
        this._getScaleGameDone = null;
    }
    setGameStateGetter(fn) {
        this._getGameState = fn;
    }
    setVibrateCallback(fn) {
        this._vibrate = fn;
    }
    setReadinessGetters({ getFontsReady, getScaleGameDone }) {
        this._getFontsReady    = getFontsReady;
        this._getScaleGameDone = getScaleGameDone;
    }
    init() {
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) {
                this._isAudioPreloadDone = true;
                this._checkReadiness();
                return;
            }
            this.audioCtx = new AC();
            this._loadAllAudioBuffers().then(() => {
                this._isAudioPreloadDone = true;
                this._checkReadiness();
            });
        } catch (err) {
            console.warn('⚠️ ऑडियो-प्रीलोड प्रारंभ नहीं हो सका:', err);
            this._isAudioPreloadDone = true;
            this._checkReadiness();
        }
        this._readinessTimeoutId = setTimeout(() => {
            console.warn('⚠️ तत्परता-समय-सीमा (6s) पार हो गई — Low Mode में आगे बढ़ रहे हैं');
            this._isAudioPreloadDone = true;
            this._finalizeReadiness();
        }, 6000);
    }
    notifyReadiness() {
        this._checkReadiness();
    }
    ensureAudio() {
        try {
            if (!this.audioCtx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                this.audioCtx = new AC();
                setTimeout(() => this._loadAllAudioBuffers(), 0);
            }
            if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
            this.audioUnlocked = true;
            this.startBackgroundMusic();
        } catch (err) {
            console.warn('⚠️ Audio init failed:', err);
        }
    }
    setSwaansaPulse(val) {
        this.swaansaPulseGlobal = val;
    }
    setMasterVolume(sliderVal) {
        this.bgMusicVolume = Math.max(0, Math.min(1, sliderVal / 100));
    }
    toggleBgMusic() {
        this.bgMusicMuted = !this.bgMusicMuted;
        const btn = document.getElementById('music-toggle-btn');
        if (btn) btn.textContent = this.bgMusicMuted ? '🔇' : '🔊';
        this.updateAmbientVolumes();
    }
    playSound(name) {
        if (DUCK_STRENGTH.has(name)) {
            this.duckBackgroundMusic(DUCK_STRENGTH.get(name));
        }
        const buf = this.audioBuffers;
        const ctx = this.audioCtx;
        if (!ctx) return;
        switch (name) {
            case 'shuvha':
                this._playTone(523.25, 0.07, 'triangle', 0.035, 783.99);
                this._vibrate?.(0.15, 0.10, 90);
                break;
            case 'ashuvha':
                this._playTone(155.56, 0.10, 'sawtooth', 0.03, 92.5);
                this._vibrate?.(0.50, 0.70, 160);
                break;
            case 'ashuvhaPrahaar':
                this._playTone(100, 0.2, 'square', 0.015, 140);
                this._vibrate?.(0.30, 0.20, 80);
                break;
            case 'jaapa':
                buf.jaapaDhwani
                    ? this._playBufferedSound(buf.jaapaDhwani, ctx.destination, 0.6)
                    : this._playTone(880, 0.09, 'sine', 0.03, 1320);
                this._vibrate?.(0.10, 0.05, 50);
                break;
            case 'naamaSamarpita':
                buf.naamaSamarpita
                    ? this._playBufferedSound(buf.naamaSamarpita, ctx.destination, 0.6)
                    : this._playTone(880, 0.09, 'sine', 0.03, 1320);
                this._vibrate?.(0.10, 0.05, 50);
                break;
            case 'poornaSamarpana':
                buf.poornaSamarpana
                    ? this._playBufferedSound(buf.poornaSamarpana, ctx.destination, 0.65)
                    : this._playTone(987.77, 0.14, 'sine', 0.04, 1567.98);
                this._vibrate?.(0.20, 0.25, 130);
                break;
            case 'drishtee':
                buf.drishtee
                    ? this._playBufferedSound(buf.drishtee, ctx.destination, 0.55)
                    : this._playTone(880, 0.10, 'sine', 0.03, 1318.51);
                this._vibrate?.(0.10, 0.08, 60);
                break;
            case 'andhakaara':
                buf.andhakaara
                    ? this._playBufferedSound(buf.andhakaara, ctx.destination, 0.55)
                    : this._playTone(196.00, 0.12, 'sawtooth', 0.03, 130.81);
                this._vibrate?.(0.18, 0.12, 90);
                break;
            case 'shankhaDhwani':
                buf.shankhaDhwani
                    ? this._playBufferedSound(buf.shankhaDhwani, ctx.destination, 0.65)
                    : this._playTone(523.25, 0.12, 'sine', 0.04, 783.99);
                this._vibrate?.(0.20, 0.25, 120);
                break;
            case 'shankhaPrapta':
                buf.shankhaPrapta
                    ? this._playBufferedSound(buf.shankhaPrapta, ctx.destination, 0.6)
                    : this._playTone(700, 0.10, 'sine', 0.035, 1000);
                this._vibrate?.(0.12, 0.10, 70);
                break;
            case 'jyotiDhwani':
                buf.jyotiDhwani
                    ? this._playBufferedSound(buf.jyotiDhwani, ctx.destination, 0.60)
                    : this._playTone(659.25, 0.12, 'triangle', 0.04, 987.77);
                this._vibrate?.(0.15, 0.18, 100);
                break;
            case 'jyotiPrapta':
                buf.jyotiPrapta
                    ? this._playBufferedSound(buf.jyotiPrapta, ctx.destination, 0.6)
                    : this._playTone(740, 0.10, 'triangle', 0.035, 1050);
                this._vibrate?.(0.12, 0.10, 70);
                break;
            case 'kripa':
                buf.kripaDhwani
                    ? this._playBufferedSound(buf.kripaDhwani, ctx.destination, 0.6)
                    : this._playTone(1046.50, 0.15, 'sine', 0.04, 1318.51);
                this._vibrate?.(0.15, 0.20, 80);
                break;
            case 'antimaCharana':
                if (buf.antimaCharana) {
                    const acNow  = ctx.currentTime;
                    const acSrc  = ctx.createBufferSource();
                    acSrc.buffer = buf.antimaCharana;
                    const acGain = ctx.createGain();
                    const acPeak = 0.35;
                    const acDur  = acSrc.buffer.duration;
                    acGain.gain.setValueAtTime(0.0001, acNow);
                    acGain.gain.exponentialRampToValueAtTime(acPeak, acNow + 0.08);
                    const holdTime = Math.max(acNow + 0.08, acNow + acDur - 0.15);
                    acGain.gain.setValueAtTime(acPeak, holdTime);
                    const fadeOutTime = Math.max(holdTime + 0.02, acNow + acDur - 0.02);
                    acGain.gain.exponentialRampToValueAtTime(0.0001, fadeOutTime);
                    acSrc.connect(acGain);
                    acGain.connect(ctx.destination);
                    acSrc.start(acNow);
                } else {
                    console.warn('⚠️ antimaCharana.mp3 लोड नहीं हुई — ./audio/antimaCharana.mp3 path जाँचें');
                }
                this._vibrate?.(0.25, 0.30, 140);
                break;
            case 'samarpita': {
                const nowMs = performance.now();
                if (nowMs - this._lastSamarpitaSoundTime >= SAMARPITA_SOUND_COOLDOWN) {
                    this._lastSamarpitaSoundTime = nowMs;
                    if (buf.samarpita) {
                        this._playBufferedSound(buf.samarpita, ctx.destination, 0.6);
                    } else {
                        this._playTone(659.25, 0.12, 'triangle', 0.04, 987.77);
                        setTimeout(() => this._playTone(987.77, 0.08, 'sine', 0.025, 1318.51), 55);
                    }
                }
                this._vibrate?.(0.20, 0.15, 100);
                break;
            }
            case 'aakarshana':
                buf.aakarshana
                    ? this._playBufferedSound(buf.aakarshana, ctx.destination, 0.5)
                    : this._playTone(440, 0.07, 'sine', 0.025, 660);
                this._vibrate?.(0.08, 0.05, 40);
                break;
            case 'tyaaga':
                buf.tyaaga
                    ? this._playBufferedSound(buf.tyaaga, ctx.destination, 0.5)
                    : this._playTone(392, 0.08, 'square', 0.025, 329.63);
                this._vibrate?.(0.10, 0.06, 60);
                break;
            case 'punaha':
                if (buf.punarJanma) {
                    this._playBufferedSound(buf.punarJanma, ctx.destination, 0.7);
                } else {
                    this._playTone(329.63, 0.06, 'triangle', 0.025, 523.25);
                    setTimeout(() => this._playTone(659.25, 0.07, 'triangle', 0.025, 987.77), 60);
                }
                this._vibrate?.(0.60, 0.85, 280);
                break;
            case 'takraava':
                buf.pralaya
                    ? this._playBufferedSound(buf.pralaya, ctx.destination, 0.7)
                    : this._playTone(110, 0.08, 'square', 0.03, 82.41);
                this._vibrate?.(0.60, 0.90, 220);
                break;
            case 'vijaya':
                if (buf.moksha) {
                    this._playBufferedSound(buf.moksha, ctx.destination, 0.7);
                } else {
                    this._playTone(523.25, 0.12, 'sine', 0.03, 783.99);
                    setTimeout(() => this._playTone(659.25, 0.12, 'sine', 0.03, 987.77), 70);
                    setTimeout(() => this._playTone(783.99, 0.14, 'sine', 0.03, 1174.66), 140);
                }
                this._vibrate?.(0.3, 0.3, 150);
                setTimeout(() => this._vibrate?.(0.3, 0.3, 150), 200);
                setTimeout(() => this._vibrate?.(0.4, 0.5, 300), 400);
                break;
            case 'chetana':
                if (buf.chetanaaJaagrita) {
                    const cNow  = ctx.currentTime;
                    const cSrc  = ctx.createBufferSource();
                    cSrc.buffer = buf.chetanaaJaagrita;
                    const cGain = ctx.createGain();
                    cGain.gain.setValueAtTime(0.0001, cNow);
                    cGain.gain.exponentialRampToValueAtTime(0.7, cNow + 0.05);
                    cSrc.connect(cGain);
                    cGain.connect(ctx.destination);
                    cSrc.start(cNow);
                } else {
                    console.warn('⚠️ chetanaaJaagrita.mp3 लोड नहीं हुई — ./audio/chetanaaJaagrita.mp3 path जाँचें');
                }
                break;
            case 'timer':
                if (buf.timer) {
                    this._playBufferedSound(buf.timer, ctx.destination, 0.6);
                }
                break;
            case 'prarabdhaBandhana':
                if (buf.prarabdhaBandhana) {
                    this._playBufferedSound(buf.prarabdhaBandhana, ctx.destination, 0.6);
                }
                break;
            case 'paapaBandhana':
                if (buf.paapaBandhana) {
                    this._playBufferedSound(buf.paapaBandhana, ctx.destination, 0.6);
                }
                break;
            case 'punyaBandhana':
                if (buf.punyaBandhana) {
                    this._playBufferedSound(buf.punyaBandhana, ctx.destination, 0.6);
                }
                break;
            case 'bandhanaMukta':
                if (buf.bandhanaMukta) {
                    this._playBufferedSound(buf.bandhanaMukta, ctx.destination, 0.6);
                }
                break;
            case 'naama':
                buf.naamaDhwani
                    ? this._playBufferedSound(buf.naamaDhwani, ctx.destination, 0.6)
                    : this._playTone(880, 0.09, 'sine', 0.03, 1320);
                this._vibrate?.(0.10, 0.05, 50);
                break;
            case 'viraama':
                this._playTone(220, 0.05, 'sine', 0.02, 196);
                break;
            case 'resume':
                this._playTone(196, 0.05, 'sine', 0.02, 220);
                break;
            default:
                break;
        }
    }
    duckBackgroundMusic(strength) {
        if (strength > this._duckLevel) this._duckLevel = strength;
    }
    updateDuckDecay() {
        if (!this.audioCtx) return;
        const now = this.audioCtx.currentTime;
        if (this._lastDuckCheckTime === 0) { this._lastDuckCheckTime = now; return; }
        const elapsed = now - this._lastDuckCheckTime;
        this._lastDuckCheckTime = now;
        if (this._duckLevel > 0) {
            this._duckLevel -= DUCK_DECAY_PER_SEC * elapsed;
            if (this._duckLevel < 0) this._duckLevel = 0;
        }
    }
    updateAmbientVolumes() {
        if (!this._bgMasterGain) return;
        this._bgMasterGain.gain.value = this.bgMusicMuted ? 0 : 1;
        if (this.bgMusicMuted) return;
        const dl  = this._duckLevel;
        const vol = this.bgMusicVolume;
        const bp  = this.swaansaPulseGlobal;
        const ctx = this.audioCtx;
        const bgMusicDuckMul      = 1 - (dl * BG_MUSIC_DUCK_REDUCTION);
        const shathendriyaDuckMul = 1 - (dl * RUNNING_HORSES_DUCK_REDUCTION);
        const jaagritaDuckMul      = 1 - (dl * JAAGRITA_SWAANSA_DUCK_REDUCTION);
        const sushuptiDuckMul     = 1 - (dl * SUSHUPTI_SWAANSA_DUCK_REDUCTION);
        const active = this._isActiveGameplay();
        if (this._bgMusicMp3Gain) {
            this._bgMusicMp3Gain.gain.value = BG_MUSIC_MP3_LAYER_VOLUME * bgMusicDuckMul * vol;
        }
        if (this._shathendriyaGain) {
            const target = RUNNING_HORSES_VOLUME * shathendriyaDuckMul * vol * (active ? 1 : 0);
            this._shathendriyaGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
        }
        if (this._jaagritaSwaansaGain) {
            const swaansaVol = JAAGRITA_SWAANSA_VOLUME *
                (1 - BG_SWAANSA_MOD_RANGE + bp * BG_SWAANSA_MOD_RANGE);
            const target = swaansaVol * jaagritaDuckMul * vol * (active ? 1 : 0);
            this._jaagritaSwaansaGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
        }
        if (this._sushuptiSwaansaGain) {
            const dreamVol = SUSHUPTI_SWAANSA_VOLUME *
                (1 - BG_SWAANSA_MOD_RANGE + bp * BG_SWAANSA_MOD_RANGE);
            const target = dreamVol * sushuptiDuckMul * vol * (active ? 1 : 0);
            this._sushuptiSwaansaGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
        }
    }
    startBackgroundMusic() {
        if (this._bgMusicStarted || !this.audioCtx) return;
        this._bgMusicStarted = true;
        this._bgMasterGain = this.audioCtx.createGain();
        this._bgMasterGain.gain.setValueAtTime(this.bgMusicMuted ? 0 : 1, this.audioCtx.currentTime);
        this._bgMasterGain.connect(this.audioCtx.destination);
        this._startBgMusicMp3Layer();
        this._startRunningHorsesLayer();
        const state = this._getGameState?.();
        if (!state?.chetanaaJaagrita) {
            this._startSushuptiSwaansaLayer();
        }
    }
    onChetanaaJaagrita() {
        this.stopSushuptiSwaansaLayer();
        this._startJaagritaSwaansaLayer();
    }
    stopJaagritaSwaansaLayer() {
        if (this._jaagritaSwaansaSourceNode) {
            try { this._jaagritaSwaansaSourceNode.stop(); } catch (_) {}
            this._jaagritaSwaansaSourceNode.disconnect();
            this._jaagritaSwaansaSourceNode = null;
        }
        this._jaagritaSwaansaGain = null;
    }
    startJaagritaSwaansaLayer() {
        this._startJaagritaSwaansaLayer();
    }
    startSushuptiSwaansaLayer() {
        this._startSushuptiSwaansaLayer();
    }
    stopSushuptiSwaansaLayer() {
        if (this._sushuptiSwaansaSourceNode) {
            try { this._sushuptiSwaansaSourceNode.stop(); } catch (_) {}
            this._sushuptiSwaansaSourceNode.disconnect();
            this._sushuptiSwaansaSourceNode = null;
        }
        this._sushuptiSwaansaGain = null;
    }
    _isActiveGameplay() {
        const s = this._getGameState?.();
        if (!s) return false;
        return s.isGameStarted && !s.gameOver && !s.won && !s.isPaused && !s.isShaashtraVisible && !s.tutorialCardActive;
    }
    _playTone(freq, duration = 0.08, type = 'sine', gain = 0.04, endFreq = null) {
        if (!this.audioUnlocked || !this.audioCtx) return;
        const ctx = this.audioCtx;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const amp = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq !== null) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), now + duration);
        }
        amp.gain.setValueAtTime(0.0001, now);
        amp.gain.exponentialRampToValueAtTime(gain, now + 0.01);
        amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(amp);
        amp.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.03);
    }
    _playBufferedSound(buffer, destination, gainVal = 0.6, loop = false) {
        if (!this.audioCtx || !buffer) return null;
        const ctx      = this.audioCtx;
        const source   = ctx.createBufferSource();
        source.buffer  = buffer;
        source.loop    = loop;
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(gainVal, ctx.currentTime);
        source.connect(gainNode);
        gainNode.connect(destination || ctx.destination);
        source.start(0);
        return { source, gainNode };
    }
    _checkReadiness() {
        if (this._isGameFullyReady) return;
        if(!this._isAudioPreloadDone) return;
        this._finalizeReadiness();
    }
    _finalizeReadiness() {
        if (this._isGameFullyReady) return;
        this._isGameFullyReady = true;
        this.gameReadinessMode = (this.audioLoadFailures.length === 0) ? 'high' : 'low';
        if(this.gameReadinessMode === 'high' && this.ambientLoadFailures.length === 0) {
            console.info('🟢 High Mode - all audio loaded successfully');
        }
        if (this.audioLoadFailures.length > 0) {
            console.warn('🔴 Low Mode - essential ऑडियो लोड विफल:', this.audioLoadFailures);
        }
        if (this.ambientLoadFailures.length > 0) {
            console.warn('🟡 High Mode (degraded) ambient tracks unavailable:', this.ambientLoadFailures);
        }
        if (this._readinessTimeoutId) {
            clearTimeout(this._readinessTimeoutId);
            this._readinessTimeoutId = null;
        }
        this._showReadyState();
    }
    _showReadyState() {
        const overlay  = document.getElementById('loading-overlay');
        const startBtn = document.getElementById('start-btn');
        this._readyStateShown = true;
        this._renderModeBadge();        
        if (overlay) {
            overlay.style.opacity      = '0';
            overlay.style.pointerEvents = 'none';
            setTimeout(() => { overlay.style.display = 'none'; }, 520);
        }
        if (startBtn) startBtn.disabled = false;
        const tutorialBtn = document.getElementById('tutorial-btn');
        if (tutorialBtn) tutorialBtn.disabled = false;
    }
    _renderModeBadge() {
        const badge = document.getElementById('mode-badge');
        if (!badge) return;

        if (!this._readyStateShown) {
            badge.textContent = t('hud.modeCheckingLabel');
            badge.title       = t('hud.modeCheckingTip');
            return;
        }
        const isHigh = this.gameReadinessMode === 'high';
        badge.textContent = t(isHigh ? 'hud.modeHigh'    : 'hud.modeLow');
        badge.title       = t(isHigh ? 'hud.modeHighTip' : 'hud.modeLowTip');
        badge.removeAttribute('data-i18n-title');
    }
    async _loadAllAudioBuffers() {
        if (!this.audioCtx) return;
        await Promise.all([
            this._loadCriticalAudioBuffers(),
            this._loadDeferredAudioBuffers(),
        ]);
    }
    async _loadCriticalAudioBuffers () {
        const   CRITICAL_AUDIO_MANIFEST = [
            { url: './audio/naamaSamarpita.mp3', key: 'naamaSamarpita' },
            { url: './audio/samarpita.mp3', key: 'samarpita'},
            { url: './audio/punaraJanma.mp3', key: 'punarJanma'},
            { url: './audio/shathendriya.mp3', key: 'shathendriya'},
            { url: './audio/sushuptiSwaansa.mp3', key: 'sushuptiSwaansa'},
            { url: './audio/timer.mp3', key: 'timer'},
            { url: './audio/praarabdhaBandhana.mp3', key: 'prarabdhaBandhana'},
            { url: './audio/paapaBandhana.mp3', key: 'paapaBandhana'},
            { url: './audio/punyaBandhana.mp3', key: 'punyaBandhana'},
            { url: './audio/bandhanaMukta.mp3', key: 'bandhanaMukta'},
            { url: './audio/naamaDhwani.mp3', key: 'naamaDhwani'},
            { url: './audio/jaapaDhwani.mp3', key: 'jaapaDhwani'},
            { url: './audio/aakarshana.mp3', key: 'aakarshana'},
            { url: './audio/tyaaga.mp3', key: 'tyaaga'},
            { url: './audio/kripaDhwani.mp3', key: 'kripaDhwani'},
            { url: './audio/shankhaDhwani.mp3', key: 'shankhaDhwani'},
            { url: './audio/jyotiDhwani.mp3', key: 'jyotiDhwani'},
            { url: './audio/jyotiPrapta.mp3', key: 'jyotiPrapta'},
            { url: './audio/drishtee.mp3', key: 'drishtee'},
            { url: './audio/shankhaPrapta.mp3', key: 'shankhaPrapta'},
            { url: './audio/poornaSamarpana.mp3', key: 'poornaSamarpana'},
            { url: './audio/andhakaara.mp3', key: 'andhakaara'}
        ];
        const CHUNK_SIZE = 4;
        for (let i = 0; i < CRITICAL_AUDIO_MANIFEST.length; i += CHUNK_SIZE){
            const chunk = CRITICAL_AUDIO_MANIFEST.slice(i, i + CHUNK_SIZE);
            const results = await Promise.all(
                chunk.map(({ url }) => this._loadAudioBuffer(url))
            );
            chunk.forEach(({ key }, idx) => {
                if (results[idx] !== null) {
                    this.audioBuffers[key] = results[idx];
                }
            });
            if (i + CHUNK_SIZE < CRITICAL_AUDIO_MANIFEST.length) {
                await new Promise(resolve => requestAnimationFrame(resolve));
            }
        }
        if (this._bgMusicStarted) {
            this._startRunningHorsesLayer();
            const state = this._getGameState?.();
            if(!state?.chetanaaJaagrita){
                this._startSushuptiSwaansaLayer();
            }
        }
    }
    async _loadDeferredAudioBuffers() {
        const _loadAmbient = async (url) => {
            const buf = await this._loadAudioBufferWithRetry(url, 3, 1000);
            if (!buf) this.ambientLoadFailures.push(url);
            return buf;
        };
        const [bg, chetana, pralaya, jaagritaSwaansa, moksha, antimaCharana] = await Promise.all([
            _loadAmbient('./audio/bgMusic.mp3'),
            _loadAmbient('./audio/chetanaaJaagrita.mp3'),
            _loadAmbient('./audio/pralaya.mp3'),
            _loadAmbient('./audio/jaagritaSwaansa.mp3'),
            _loadAmbient('./audio/moksha.mp3'),
            _loadAmbient('./audio/antimaCharana.mp3'),
        ]);
        Object.assign(this.audioBuffers, {
            bgMusic:        bg,
            chetanaaJaagrita: chetana,
            pralaya,
            jaagritaSwaansa,
            moksha,
            antimaCharana,
        });
        if (this._bgMusicStarted) {
            this._startBgMusicMp3Layer();
        }
    }
    async _loadAudioBufferWithRetry(url, retries = 3, delay = 1000) {
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const arrayBuffer = await response.arrayBuffer();
            return await this.audioCtx.decodeAudioData(arrayBuffer);
        } catch (err) {
            const isLastAttempt = attempt === retries;
            if (isLastAttempt) {
                console.warn(`⚠️ ऑडियो लोड विफल (${url}) — ${retries} retries exhausted:`, err);
                return null;
            }
            const backoff = delay * Math.pow(2, attempt);
            console.warn(`↩️ retry ${attempt + 1}/${retries} (${backoff}ms) — ${url}`);
            await new Promise(r => setTimeout(r, backoff));
        }
    }
    return null;
    }
    async _loadAudioBuffer(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const arrayBuffer = await response.arrayBuffer();
            return await this.audioCtx.decodeAudioData(arrayBuffer);
        } catch (err) {
            console.warn(`⚠️ ऑडियो लोड विफल (${url}):`, err);
            this.audioLoadFailures.push(url);
            return null;
        }
    }
    _startBgMusicMp3Layer() {
        if (!this._bgMasterGain || !this.audioBuffers.bgMusic || this._bgMusicSourceNode) return;

        const now = this.audioCtx.currentTime;
        this._bgMusicMp3Gain = this.audioCtx.createGain();
        this._bgMusicMp3Gain.gain.setValueAtTime(BG_MUSIC_MP3_LAYER_VOLUME, now);
        this._bgMusicMp3Gain.connect(this._bgMasterGain);

        this._bgMusicSourceNode = this.audioCtx.createBufferSource();
        this._bgMusicSourceNode.buffer = this.audioBuffers.bgMusic;
        this._bgMusicSourceNode.loop   = true;
        this._bgMusicSourceNode.connect(this._bgMusicMp3Gain);
        this._bgMusicSourceNode.start(now);
    }
    _startRunningHorsesLayer() {
        if (!this._bgMasterGain || !this.audioBuffers.shathendriya || this._shathendriyaSourceNode) return;
        const now = this.audioCtx.currentTime;
        this._shathendriyaGain = this.audioCtx.createGain();
        const initVol = this._isActiveGameplay() ? RUNNING_HORSES_VOLUME : 0;
        this._shathendriyaGain.gain.setValueAtTime(initVol, now);
        this._shathendriyaGain.connect(this._bgMasterGain);
        this._shathendriyaSourceNode = this.audioCtx.createBufferSource();
        this._shathendriyaSourceNode.buffer = this.audioBuffers.shathendriya;
        this._shathendriyaSourceNode.loop   = true;
        this._shathendriyaSourceNode.connect(this._shathendriyaGain);
        this._shathendriyaSourceNode.start(now);
    }
    _startJaagritaSwaansaLayer() {
        if (!this._bgMasterGain || !this.audioBuffers.jaagritaSwaansa || this._jaagritaSwaansaSourceNode) return;
        const now = this.audioCtx.currentTime;
        this._jaagritaSwaansaGain = this.audioCtx.createGain();
        const initVol = this._isActiveGameplay() ? JAAGRITA_SWAANSA_VOLUME : 0;
        this._jaagritaSwaansaGain.gain.setValueAtTime(initVol, now);
        this._jaagritaSwaansaGain.connect(this._bgMasterGain);
        this._jaagritaSwaansaSourceNode = this.audioCtx.createBufferSource();
        this._jaagritaSwaansaSourceNode.buffer = this.audioBuffers.jaagritaSwaansa;
        this._jaagritaSwaansaSourceNode.loop   = true;
        this._jaagritaSwaansaSourceNode.connect(this._jaagritaSwaansaGain);
        this._jaagritaSwaansaSourceNode.start(now);
    }
    _startSushuptiSwaansaLayer() {
        if (!this._bgMasterGain || !this.audioBuffers.sushuptiSwaansa || this._sushuptiSwaansaSourceNode) return;
        const now = this.audioCtx.currentTime;
        this._sushuptiSwaansaGain = this.audioCtx.createGain();
        const initVol = this._isActiveGameplay() ? SUSHUPTI_SWAANSA_VOLUME : 0;
        this._sushuptiSwaansaGain.gain.setValueAtTime(initVol, now);
        this._sushuptiSwaansaGain.connect(this._bgMasterGain);
        this._sushuptiSwaansaSourceNode = this.audioCtx.createBufferSource();
        this._sushuptiSwaansaSourceNode.buffer = this.audioBuffers.sushuptiSwaansa;
        this._sushuptiSwaansaSourceNode.loop   = true;
        this._sushuptiSwaansaSourceNode.connect(this._sushuptiSwaansaGain);
        this._sushuptiSwaansaSourceNode.start(now);
    }
}
export default new AudioManager();