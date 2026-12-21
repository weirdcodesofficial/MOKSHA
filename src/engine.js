import { KarmaMixin   } from './karma.js';
import { PhysicsMixin } from './physics.js';
import { StateMixin   } from './state.js';
import { t } from './i18n.js';
export const SAMAYA_PRAARAMBHIKA = 2880;
export const CHETANA_JAGRITI_THRESHOLD = 50;
export const NAAMA_JAAP_GROWTH_SPEED = 22;
export const NAAMA_JAAP_MAX_RADIUS = 1000;
export const HORSE_PULL_RANGE = 160;
export const KRIPA_NAAM_MILESTONE = 20;
export const KRIPA_SAMARPITA_MILESTONE = 30;
export const PRARABDHA_BHOG_FRAMES = 600;
export const MAX_PRARABDHA = 15;
export const CHAKRAVAATA_PLAYER_PULL_RANGE = 160;
export const CHAKRAVAATA_PLAYER_PULL_FORCE = 0.8;
export const MAYA_SIZE_TABLE = {
    naama:   { width: 36, height: 36 },
    kripa:   { width: 32, height: 32 },
    chakravaata: { width: 32, height: 32 },
    shankha: { width: 32, height: 32 },
    jyoti:   { width: 32, height: 32 },
    default: { width: 20, height: 24 },
};
export const RESOURCE_PICKUP_TABLE = {
    shankha: { icon: "🐚", color: "#7dd3fc", sound: "shankhaPrapta",
               alertKey: "shankhaPrapta", category: "achievement" },
    jyoti:   { icon: "🪔", color: "#ffe932", sound: "jyotiPrapta",
               alertKey: "jyotiPrapta",   category: "achievement" },
};
export class KarmaEngine {
    constructor() {
        this.WIDTH        = 600;
        this.HEIGHT       = 680;
        this.TUNNEL_X     = 210;
        this.TUNNEL_WIDTH = 180;
        this.player = { x: 270, y: 430, width: 60, height: 60, baseSpeed: 8 };
        this.shuvhaKarma      = 0;
        this.ashuvhaKarma     = 0;
        this.sanchitaNaama       = 0;
        this.praarabdha             = 0;
        this.praarabdhaTimer        = 0;
        this._currentGateeModifier  = 1.0;
        this.praarabdhaPenaltyMul    = 1.0;
        this._praarabdhaSpeedMul     = 1.0;
        this._praarabdhaSpeedStack   = [];
        this._praarabdhaTimerPulseAccum = 0;
        this.samarpita        = 0;
        this.punaraJanmaCount = 0;
        this.isKarmaImmune    = false;
        this.kripa            = 0;
        this.shankha          = 0;
        this.jyoti            = 0;
        this.chetanaaJaagrita = false;
        this.poornaSamarpana  = false;
        this.jaapaNaama      = "राधा";
        this.isNaamaJaapa    = false;
        this.naamaGhera      = 0;
        this.naamaJaapaPower = 0;
        this.samaya          = SAMAYA_PRAARAMBHIKA;
        this.swaansa         = 10;
        this.swaansaTimer    = 0;
        this.swaansaSamapta  = false;
        this.gameOver         = false;
        this.isPaused         = false;
        this.won              = false;
        this.isShaashtraVisible = false;
        this.wasAlreadyPaused = false;
        this.smoothSize      = 60;
        this.bodyGlowTimer   = 0;
        this.bodyGlowColor   = "#ffffff";
        this.shakeTimer      = 0;
        this.naamaGlowTimer  = 0;
        this.playerInTunnel  = false;
        this.notifyTimer     = 0;
        this.notifyText      = "";
        this.currentBorderColor = "";
        this.glowRings = {
            jyoti:  { active: false, radius: 0, speed: 18, maxRadius: 420,
                      strokeColor: "rgba(255, 233, 50, 0.85)",   lineWidthMul: 0.004,
                      shadowBlur: 28, glowColor: "#ffe932", fillColor: "rgba(255, 233, 50, 0.05)" },
            shankha:{ active: false, radius: 0, speed: 18, maxRadius: 420,
                      strokeColor: "rgba(220, 240, 255, 0.85)", lineWidthMul: 0.004,
                      shadowBlur: 28, glowColor: "#ddf0ff", fillColor: "rgba(220, 240, 255, 0.04)" },
            kripa:  { active: false, radius: 0, speed: 22, maxRadius: 420,
                      strokeColor: "rgba(255, 215, 0, 0.85)",   lineWidthMul: 0.005,
                      shadowBlur: 22, glowColor: "#ffd700", fillColor: "rgba(255, 215, 0, 0.06)" },
        };
        this.outerOrbits = [
            { count: 0, color: "#32ff32", speed:  0.8, emoji: "🌿" },
            { count: 0, color: "#ff3232", speed: -0.9, emoji: "🥀" },
            { count: 0, color: "#a78bfa", speed:  0.6, emoji: "📜", glowTimer: 0 },
            { count: 0, color: "#ffffff", speed:  1.0, emoji: "ॐ",  glowTimer: 0 },
            { count: 0, color: "#ffe9a8", speed:  0.7, emoji: "✋" },
            { count: 0, color: "#7dd3fc", speed:  0.5, emoji: "🐚" },
            { count: 0, color: "#ffe932", speed: -0.6, emoji: "🪔" },
            { count: 0, color: "#fb923c", speed:  1.1, emoji: "🙏", glowTimer: 0 },
            { count: 0, color: "#f87171", speed: -0.5, emoji: "♻️" },
        ];
        this.mayaPool       = [];
        this.particlePool   = [];
        this.glowEffectPool = [];
        this.floatingTextPool = [];
        this.stars          = [];
        this.tunnelSparkles = [];
        this.chainSlots = [
            { active: false, color: "", strength: 0, isHeavy: false },
            { active: false, color: "", strength: 0, isHeavy: false },
            { active: false, color: "", strength: 0, isHeavy: false },
        ];
        this.finalHorsePositions = [
            {x:0,y:0},{x:0,y:0},{x:0,y:0},{x:0,y:0},{x:0,y:0},{x:0,y:0},
        ];
        this.pulledHorseIndex = -1;
        this._pulledHorseX    = 0;
        this._pulledHorseY    = 0;
        this.pulledMayaType   = null;
        this._pendingGoodKarma      = false;
        this._punyaTimer            = 0;
        this._pendingGoodKarmaCount = 0;
        this._spawnTimer = 0;
        this._prevGoodKarmaForSound    = 0;
        this._prevBadKarmaForSound     = 0;
        this._prevPraarabdhaForSound    = 0;
        this._prevPoornaSamarpana       = false;
        this._prevDrishtiClear         = true;
        this._prevPulledHorseIndex     = -1;
        this._mayaConsumedWhilePulling = false;
        this._prevActiveNaamForKripa  = 0;
        this._prevSamarpitaForKripa   = 0;
        this._naamaSinceLastKripa     = 0;
        this._samarpitaSinceLastKripa = 0;
        this._timerSoundPlayed     = false;
        this._timerTickAccumulator = 0;
        this._lastPraarabdhaAlertSecond = -1;
        this._prevSamaya200       = false;
        this._prevSamaya100Guided = false;
        this._prevChetanaAlert    = false;
        this._chakravaataGuided   = false;
        this._samarpitaMilestones = new Set();
        this._oldStats = { naama:-1, punya:-1, paap:-1, praarabdha:-1, samarpita:-1,
                           punaraJanma:-1, samayaGatee:"-1", kripa:-1, chetana:"",
                           shankha:-1, drishti:"", poornaSamarpana:"", jyoti:-1, shareeraGatee:"-1" };
        this._uiScales = { naama:1, punya:1, paap:1, praarabdha:1, samarpita:1,
                           punaraJanma:1, samayaGatee:1, kripa:1, chetana:1,
                           shankha:1, drishti:1, poornaSamarpana:1, jyoti:1, shareeraGatee:1 };
        this._uiGlows  = { naama:0, punya:0, paap:0, praarabdha:0, samarpita:0,
                           punaraJanma:0, samayaGatee:0, kripa:0, chetana:0,
                           shankha:0, drishti:0, poornaSamarpana:0, jyoti:0, shareeraGatee:0 };
        this.alertQueue   = [];
        this._nextAlertId = 0;
        this._cb = {};
        this._UI = null;
    }
    setCallbacks(callbacks) {
        this._cb = callbacks;
    }
    setUI(UI) {
        this._UI = UI;
    }
    init(WIDTH, HEIGHT, TUNNEL_X, TUNNEL_WIDTH, HUD_TOP_Y = 0) {
        this.WIDTH        = WIDTH;
        this.HEIGHT       = HEIGHT;
        this.TUNNEL_X     = TUNNEL_X;
        this.TUNNEL_WIDTH = TUNNEL_WIDTH;
        this.HUD_TOP_Y    = HUD_TOP_Y;
        this.player.x = WIDTH / 2 - 30;
        this.player.y = HEIGHT - 150;
        for (let i = 0; i < 50; i++) {
            this.mayaPool.push({ active:false, x:0, y:0, width:20, height:24,
                                  type:"ashuvha", isPulling:false });
        }
        for (let i = 0; i < 50; i++) {
            this.particlePool.push({ active:false, x:0, y:0,
                                      vx:0, vy:0, radius:0, color:"#ffffff", alpha:0 });
        }
        for (let i = 0; i < 20; i++) {
            this.glowEffectPool.push({ active:false, x:0, y:0,
                                        radius:0, maxRadius:0, color:"#ffffff", alpha:0 });
        }
        for (let i = 0; i < 25; i++) {
            this.floatingTextPool.push({ active:false, x:0, y:0,
                                          text:"", color:"#ffffff", alpha:0, vy:0,
                                          isBigName:false,
                                          _cachedTextWidth:undefined, _cachedText:"" });
        }
        for (let i = 0; i < 35; i++) {
            this.stars.push({ x: Math.random() * WIDTH, y: HUD_TOP_Y + Math.random() * (HEIGHT - HUD_TOP_Y),
                               speed: Math.random() * 1.5 + 0.5,
                               size:  Math.random() * 1.0 + 0.3 });
        }
        for (let i = 0; i < 20; i++) {
            this.tunnelSparkles.push({
                x: TUNNEL_X + Math.random() * TUNNEL_WIDTH,
                y: HUD_TOP_Y + Math.random() * (HEIGHT - HUD_TOP_Y),
                speed: Math.random() * 1.2 + 0.6,
                size:  Math.random() * 1.5 + 0.5,
                alpha: Math.random() * 0.7 + 0.3,
                fadeSpeed: 0.01 + Math.random() * 0.02,
            });
        }
    }
    update(dt, keys, frameNow) {
        if (this.gameOver || this.isPaused || this.isShaashtraVisible) return;
        this._syncOrbitCounts();
        if (!this.gameOver && !this.chetanaaJaagrita &&
            this.samarpita >= CHETANA_JAGRITI_THRESHOLD) {
            this.chetanaaJaagrita = true;
            this.isKarmaImmune    = true;            
            this._cb.playSound?.('chetana');
            this._cb.stopSushuptiSwaansaLayer?.();
            this._cb.startJaagritaSwaansaLayer?.();
            this._addFloatingText("👁️", "#ffffff",
                { yOffset:-10, alpha:1.5, vy:-3, isBigName:true });
        }
        if (this.shuvhaKarma > 0 && this._prevGoodKarmaForSound === 0)
            this._cb.playSound?.('punyaBandhana');
        if (this.ashuvhaKarma > 0 && this._prevBadKarmaForSound === 0)
            this._cb.playSound?.('paapaBandhana');
        if (this.shuvhaKarma === 0 && this._prevGoodKarmaForSound > 0)
            this._cb.playSound?.('bandhanaMukta');
        if (this.ashuvhaKarma === 0 && this._prevBadKarmaForSound > 0)
            this._cb.playSound?.('bandhanaMukta');
        this._prevGoodKarmaForSound = this.shuvhaKarma;
        this._prevBadKarmaForSound  = this.ashuvhaKarma;
        if (this.praarabdha > 0 && this._prevPraarabdhaForSound === 0)
            this._cb.playSound?.('praarabdhaBandhana');
        if (this.praarabdha === 0 && this._prevPraarabdhaForSound > 0)
            this._cb.playSound?.('bandhanaMukta');
        this._prevPraarabdhaForSound = this.praarabdha;
        if (this.sanchitaNaama > this._prevActiveNaamForKripa)
            this._naamaSinceLastKripa += (this.sanchitaNaama - this._prevActiveNaamForKripa);
        this._prevActiveNaamForKripa = this.sanchitaNaama;
        while (this._naamaSinceLastKripa >= KRIPA_NAAM_MILESTONE) {
            this._naamaSinceLastKripa -= KRIPA_NAAM_MILESTONE;
            this._grantKripa(undefined, undefined, 'naam');
            if (this.outerOrbits[3]) this.outerOrbits[3].glowTimer = 60;
        }
        if (this.samarpita > this._prevSamarpitaForKripa)
            this._samarpitaSinceLastKripa += (this.samarpita - this._prevSamarpitaForKripa);
        this._prevSamarpitaForKripa = this.samarpita;
        while (this._samarpitaSinceLastKripa >= KRIPA_SAMARPITA_MILESTONE) {
            this._samarpitaSinceLastKripa -= KRIPA_SAMARPITA_MILESTONE;
            this._grantKripa(undefined, undefined, 'samarpita');
            if (this.outerOrbits[7]) this.outerOrbits[7].glowTimer = 60;
        }
        if (this.poornaSamarpana && !this._prevPoornaSamarpana) {
            this._cb.playSound?.('poornaSamarpana');
            this._addFloatingText("🙌", "#ffe9a8",
                { alpha:1.5, vy:-3, isBigName:true });
        }
        this._prevPoornaSamarpana = this.poornaSamarpana;
        const isDrishtiClear = this.ashuvhaKarma < 3;
        if (isDrishtiClear && !this._prevDrishtiClear) {
            this._cb.playSound?.('drishti');
            this._addFloatingText("☀️", "#ffe9a8", { alpha:1.5, vy:-3, isBigName:true });
        }
        if (!isDrishtiClear && this._prevDrishtiClear) {
            this._cb.playSound?.('andhakaara');
            this._addFloatingText("⚫", "#888888", { alpha:1.5, vy:-3, isBigName:true });
            if (this.jyoti > 0) {
                this._alertKey('drishti', '⚫', 'guidance', null, 'drishtiJyoti');
            } else {
                this._alertKey('drishti', '⚫', 'warning', null, 'drishtiNone');
            }
        }
        this._prevDrishtiClear = isDrishtiClear;
        if (this.samaya < 200 && this.samaya > 0 && !this.swaansaSamapta
                && !this._prevSamaya200) {
            this._prevSamaya200 = true;
            this._alertKey('samaya200', '⏳', 'guidance');
        }
        if (this.samaya < 100 && this.samaya > 0 && !this.swaansaSamapta
                && !this._prevSamaya100Guided) {
            this._prevSamaya100Guided = true;
            if (this.sanchitaNaama > 0 && this.playerInTunnel) {
                this._alertKey('samaya100Tunnel', '🌿', 'achievement');
            } else if (this.sanchitaNaama > 0) {
                this._alertKey('samaya100Path', '🌿', 'guidance');;
            } else {
                this._alertKey('samaya100NoNaam', '⚠️', 'warning');
            }
        }
        if (this.chetanaaJaagrita && !this._prevChetanaAlert) {
            this._prevChetanaAlert = true;
            this._alertKey('chetana', '👁️', 'achievement');
        }
        const SAMARPITA_MILESTONES = [10, 25, 50];
        for (const ms of SAMARPITA_MILESTONES) {
            if (this.samarpita >= ms && !this._samarpitaMilestones.has(ms)) {
                this._samarpitaMilestones.add(ms);
                this._alertKey('samarpita', '🙏', 'achievement',
                               { n: ms }, `samarpita${ms}`);
            }
        }
        {
            let chakravaataActive = false;
            const bodyCx = this.player.x + this.smoothSize / 2;
            const bodyCy = this.player.y + this.smoothSize / 2;
            for (let i = 0; i < this.mayaPool.length; i++) {
                const m = this.mayaPool[i];
                if (!m.active || m.type !== 'chakravaata') continue;
                const dist = Math.hypot(
                    (m.x + m.width  / 2) - bodyCx,
                    (m.y + m.height / 2) - bodyCy
                );
                if (dist < 220) { chakravaataActive = true; break; }
            }
            if (chakravaataActive && !this._chakravaataGuided) {
                this._chakravaataGuided = true;
                if (this.shankha > 0) {
                    this._alertKey('chakravaata', '🌪️', 'guidance', null, 'chakravaataShankha');
                } else {
                    this._alertKey('chakravaata', '🌪️', 'warning', null, 'chakravaataNone');
                }
            }
            if (!chakravaataActive) this._chakravaataGuided = false;
        }
        if (this.notifyTimer > 0) {
            this.notifyTimer -= dt;
            if (this.notifyTimer < 0) this.notifyTimer = 0;
        }
        const _sMod = Math.pow(0.7, this.ashuvhaKarma) * Math.pow(0.8, this.shuvhaKarma) * Math.pow(0.7, this.praarabdha);
        const currentSpeed = this.player.baseSpeed * _sMod * dt;
        if (keys['arrowleft']  || keys['a']) this.player.x -= currentSpeed;
        if (keys['arrowright'] || keys['d']) this.player.x += currentSpeed;
        this.player.x = Math.max(
            0, Math.min(this.WIDTH - this.player.width, this.player.x)
        );
        {
            const movingLeft  = keys['arrowleft']  || keys['a'];
            const movingRight = keys['arrowright'] || keys['d'];
            const _sMod = Math.pow(0.7, this.ashuvhaKarma) * Math.pow(0.8, this.shuvhaKarma) * Math.pow(0.7, this.praarabdha);
            const shareeraGateeVal = Math.round(_sMod * 100);
            const shareeraMovingSlow = shareeraGateeVal < 100;
            const shareeraMovingFast = shareeraGateeVal > 100;
            const newShareeraGatee = shareeraMovingSlow ? '🐌' : shareeraMovingFast ? '🏃' : '🚶';
            this._updateStatWithPulse(this._UI?.shareeraGatee, 'shareeraGatee', shareeraGateeVal, newShareeraGatee, '%');            
        }
        this.playerInTunnel = this._isPlayerInsideTunnel();
        const bodyRadius = this.smoothSize / 2;
        const cx = this.player.x + bodyRadius;
        const cy = this.player.y + bodyRadius;
        let isAlreadyPulled = false;
        this.pulledHorseIndex = -1;
        this.pulledMayaType   = null;
        this.touchedMayaType  = null;
        for (let i = 0; i < this.mayaPool.length; i++) this.mayaPool[i].isPulling = false;
        const horseCount   = 6;
        const horseSpacing = 10;
        const startX       = cx - ((horseCount - 1) * horseSpacing) / 2;
        for (let i = 0; i < this.mayaPool.length; i++) {
            let m = this.mayaPool[i]; if (!m || !m.active) continue;
            let mCx = m.x + m.width / 2; let mCy = m.y + m.height / 2;
            if (!isAlreadyPulled && !this.chetanaaJaagrita && m.y < cy - bodyRadius) {
                let closestIdx = -1; let minDistance = Infinity;
                let targetHx = 0; let targetHy = 0;
                for (let h = 0; h < horseCount; h++) {
                    let hx   = startX + h * horseSpacing;
                    let wave = Math.sin((frameNow / 70) + h) * 3;
                    let hy   = cy - bodyRadius - 45 + wave;
                    let d    = Math.hypot(hx - mCx, hy - mCy);
                    if (d < minDistance) {
                        minDistance = d; closestIdx = h;
                        targetHx = hx; targetHy = hy;
                    }
                    this.finalHorsePositions[h] = { x: hx, y: hy };
                }
                if (minDistance < HORSE_PULL_RANGE) {
                    isAlreadyPulled = true; m.isPulling = true;
                    this.pulledHorseIndex = closestIdx;
                    this.pulledMayaType   = m.type;
                    let tx = targetHx + (mCx - targetHx) * 0.45;
                    let ty = targetHy + (mCy - targetHy) * 0.45;
                    this._pulledHorseX += (tx - this._pulledHorseX) * 0.3 * dt;
                    this._pulledHorseY += (ty - this._pulledHorseY) * 0.3 * dt;
                    if (cx < mCx) this.player.x += 1.8 * dt;
                    else if (cx > mCx) this.player.x -= 1.8 * dt;
                }
            }
        }
        if (this.pulledHorseIndex !== -1 && this._prevPulledHorseIndex === -1)
            this._cb.playSound?.('aakarshana');
        else if (this.pulledHorseIndex === -1 && this._prevPulledHorseIndex !== -1) {
            if (!this._mayaConsumedWhilePulling) this._cb.playSound?.('tyaaga');
            this._mayaConsumedWhilePulling = false;
        }
        this._prevPulledHorseIndex = this.pulledHorseIndex;
        const CHAKRAVAATA_FORCE = 2.2;
        for (let ci = 0; ci < this.mayaPool.length; ci++) {
            let cy0 = this.mayaPool[ci];
            if (!cy0.active || cy0.type !== "chakravaata") continue;
            let cyCx = cy0.x + cy0.width / 2;
            let cyCy = cy0.y + cy0.height / 2;
            for (let mi = 0; mi < this.mayaPool.length; mi++) {
                let m2 = this.mayaPool[mi];
                if (!m2.active || m2 === cy0) continue;
                if (m2.type !== "shuvha" && m2.type !== "ashuvha") continue;
                m2.x += (cyCx - (m2.x + m2.width / 2)) * 0.05 * CHAKRAVAATA_FORCE * dt;
            }
            const playerDist = Math.hypot(cx - cyCx, cy - cyCy);
           if (playerDist <= CHAKRAVAATA_PLAYER_PULL_RANGE && playerDist > 0) {
                const pullStrength = (1 - playerDist / CHAKRAVAATA_PLAYER_PULL_RANGE) * CHAKRAVAATA_PLAYER_PULL_FORCE;
                this.player.x += (cyCx - cx) * pullStrength * dt;
            }
        }
        this.player.x = Math.max(
            0, Math.min(this.WIDTH - this.player.width, this.player.x)
        );
        if (this.isNaamaJaapa) {
            this.naamaGhera += NAAMA_JAAP_GROWTH_SPEED * dt;
            let takraavaMaya = false;
            for (let i = 0; i < this.mayaPool.length; i++) {
                let m = this.mayaPool[i]; if (!m.active) continue;
                let mCx  = m.x + m.width  / 2; let mCy = m.y + m.height / 2;
                let dist = Math.hypot(mCx - cx, mCy - cy);
                let explColor = m.type === 'shuvha'  ? '#32ff32'
                              : m.type === 'ashuvha' ? '#ff3232' : '#ffffff';
                if (dist <= this.naamaGhera) {
                    if (m.isPulling) this._mayaConsumedWhilePulling = true;
                    if (m.type === 'naama') {
                        this.sanchitaNaama++;
                        this._addFloatingText("ॐ", "#ffffff", { x:mCx, y:mCy });
                        this._createGainedGlow(mCx, mCy, "#ffffff");
                        this.naamaGlowTimer = 40; this._triggerGlow("#ffffff");
                        this._cb.playSound?.('naama');
                        m.active = false; continue;
                    } else if (m.type === 'shankha') {
                        this._collectResource('shankha', mCx, mCy,
                            { withGainedGlow:true, alert:false });
                        m.active = false; continue;
                    } else if (m.type === 'jyoti') {
                        this._collectResource('jyoti', mCx, mCy,
                            { withGainedGlow:true, alert:false });
                        m.active = false; continue;
                    } else if (m.type === 'kripa') {
                        this._grantKripa(mCx, mCy);
                        takraavaMaya = true; m.active = false; continue;
                    } else if (m.type === 'shuvha' || m.type === 'ashuvha' || m.type === 'chakravaata') {
                        this._createExplosion(mCx, mCy, explColor);
                        this._addFloatingText("🙏", "#fb923c", { x:mCx, y:mCy });
                        this.samarpita++; takraavaMaya = true;
                        m.active = false; continue;
                    } 
                }
            }
            if (takraavaMaya) this._cb.playSound?.('samarpita');
            if (this.naamaGhera > NAAMA_JAAP_MAX_RADIUS) {
                this.isNaamaJaapa = false; this.naamaGhera = 0;
                this._alertKey('naamaJapa', '🌿', 'achievement');
                this.naamaJaapaPower = 0;
            }
        }
        this._updateGlowRing(this.glowRings.jyoti, dt);
        this._updateGlowRing(this.glowRings.shankha, dt, (ring) => {
            let shankhaHit = false;
            for (let si = 0; si < this.mayaPool.length; si++) {
                let sm = this.mayaPool[si];
                if (!sm.active || sm.type !== "chakravaata") continue;
                let smCx = sm.x + sm.width / 2; let smCy = sm.y + sm.height / 2;
                if (Math.hypot(smCx - cx, smCy - cy) <= ring.radius) {
                    sm.active = false; this.samarpita++;
                    this._createExplosion(smCx, smCy, "#7dd3fc");
                    this._addFloatingText("🙏", "#fb923c", { x:smCx, y:smCy });
                    shankhaHit = true;
                }
            }
            if (shankhaHit) {
                this._cb.playSound?.('samarpita');
                this._alertKey('shankhaChakra', '🐚', 'achievement');
            }
        });
        this._updateGlowRing(this.glowRings.kripa, dt);
        if (this._pendingGoodKarma) {
            this._punyaTimer -= dt;
            if (this._punyaTimer <= 0) {
                let gained                    = this._pendingGoodKarmaCount;
                this._pendingGoodKarma        = false;
                this.shuvhaKarma              += gained;
                this._pendingGoodKarmaCount   = 0;
                this._addFloatingText(`+${gained} 🌿`, "#32ff32");
                this._triggerBlast("#32ff32");
                this._alertKey('punyaPrapta', '🌿', 'achievement');
            }
        }
        const ashuvhaTimeModifier  = Math.pow(0.7, this.ashuvhaKarma);
        const shuvhaTimeModifier   = Math.pow(0.8, this.shuvhaKarma);
        const karmaSpeedMul = Math.pow(1 / 0.7, this.ashuvhaKarma) * Math.pow(1 / 0.8, this.shuvhaKarma) * this._praarabdhaSpeedMul;
        this._currentGateeModifier  = karmaSpeedMul;
        const praarabdhaPenaltiMul  = 1 + this.praarabdha;        
        if (!this.swaansaSamapta) {
            const karmaSpeedMul = Math.pow(1 / 0.7, this.ashuvhaKarma) * Math.pow(1 / 0.8, this.shuvhaKarma) * this._praarabdhaSpeedMul;
            this.samaya -= 0.8 * karmaSpeedMul * dt;
            this.swaansaTimer += dt;
            if (this.swaansaTimer >= 360) {
                this.swaansaTimer -= 360;
                if (this.swaansa > 0) this.swaansa--;
            }
            const samayaDisplay  = `${Math.max(0, Math.ceil(this.samaya))}s`;
            const swaansaDisplay = `${Math.max(0, Math.ceil(this.swaansa))}`;
            if (this._UI?.samayaVal?.innerText !== samayaDisplay && this._UI?.samayaVal)
                this._UI.samayaVal.innerText = samayaDisplay;
            if (this._UI?.swaansaVal?.innerText !== swaansaDisplay && this._UI?.swaansaVal)
                this._UI.swaansaVal.innerText = swaansaDisplay;

            const samayaGateeVal = (karmaSpeedMul * 100).toFixed(0);
            const samayaMovingSlow = samayaGateeVal < 100;
            const samayaMovingFast = samayaGateeVal > 100;
            const newSamayaGatee = samayaMovingSlow ? '🧊' : samayaMovingFast ? '⚡' : '⌛';
            this._updateStatWithPulse(this._UI?.samayaGatee, 'samayaGatee', samayaGateeVal, newSamayaGatee, '%');
            if (this._UI?.samayaGatee) {
                const hasPrarabdha = this.praarabdha > 0;
                this._UI.samayaGatee.style.color      = hasPrarabdha ? '#a78bfa' : '';
                this._UI.samayaGatee.style.textShadow = hasPrarabdha ? '0 0 8px #a78bfa' : '';
            }
            if (this.samaya <= 0) {
                this.samaya = 0; this.swaansa = 0; this.swaansaSamapta = true;
                this._alertKey('brahmandaKshitija', '🕉️', 'info');
            }
        } else {
            this._checkMokhsha();
        }
        const samayaAntimaCharana = (this.samaya < 100 && this.samaya > 0 && !this.swaansaSamapta);
        const antimaCharana       = samayaAntimaCharana || this._pendingGoodKarma;
        if (samayaAntimaCharana && !this._timerSoundPlayed) {
            this._timerSoundPlayed = true;
            this._cb.playSound?.('antimaCharana');
        }
        if (antimaCharana) {
            this._timerTickAccumulator += dt;
            if (this._timerTickAccumulator >= 60) {
                this._timerTickAccumulator -= 60;
                this._cb.playSound?.('timer');
            }
        } else {
            this._timerTickAccumulator = 0;
        }
        this.stars.forEach(star => {
            if (!this.swaansaSamapta) {
                star.y += star.speed * (karmaSpeedMul + 0.1) * dt; 
                if (star.y > this.HEIGHT) { star.y = this.HUD_TOP_Y; star.x = Math.random() * this.WIDTH; }
            }
        });
        this.tunnelSparkles.forEach(sparkle => {
            if (!this.swaansaSamapta) {
                sparkle.alpha += sparkle.fadeSpeed * dt;
                if (sparkle.alpha > 0.9 || sparkle.alpha < 0.2) sparkle.fadeSpeed = -sparkle.fadeSpeed;
                if (sparkle.y < 0) {
                    sparkle.y     = this.HEIGHT;
                    sparkle.x     = this.TUNNEL_X + Math.random() * this.TUNNEL_WIDTH;
                    sparkle.alpha = Math.random() * 0.5 + 0.2;
                }
            }
        });
        for (let i = 0; i < this.particlePool.length; i++) {
            let p = this.particlePool[i]; if (!p.active) continue;
            p.x += p.vx * dt; p.y += p.vy * dt; p.alpha -= 0.03 * dt;
            if (p.alpha <= 0) p.active = false;
        }
        for (let i = 0; i < this.glowEffectPool.length; i++) {
            let g = this.glowEffectPool[i]; if (!g.active) continue;
            g.radius += 1.4 * dt; g.alpha -= 0.045 * dt;
            if (g.alpha <= 0 || g.radius >= g.maxRadius) g.active = false;
        }
        for (let i = 0; i < this.floatingTextPool.length; i++) {
            let ft = this.floatingTextPool[i]; if (!ft.active) continue;
            ft.y += ft.vy * dt; ft.alpha -= 0.015 * dt;
            if (ft.alpha <= 0) ft.active = false;
        }
        this._spawnTimer += dt;
        const spawnRate = this.swaansaSamapta ? 35 : 45;
        if (this._spawnTimer > spawnRate) {
            this._spawnTimer = 0;
            this._spawnMaya();   // karma.js
        }
        const mayaSpeed = Math.max(1.2, 4 * karmaSpeedMul);
        for (let i = 0; i < this.mayaPool.length; i++) {
            let m = this.mayaPool[i]; if (!m.active) continue;
            m.y += mayaSpeed * dt;
            if (m.y > this.HEIGHT) { m.active = false; continue; }
            const _sCircleR = this.smoothSize / 2 + 5;
            const _mCx = m.x + m.width / 2;
            const _mCy = m.y + m.height / 2;
            const _mR  = m.width / 2;
            if (Math.hypot(_mCx - cx, _mCy - cy) <= _sCircleR + _mR) {
                if (m.isPulling) this._mayaConsumedWhilePulling = true;
                if (this.isKarmaImmune && m.type !== 'naama' && m.type !== 'kripa') {
                    this._createExplosion(m.x + m.width/2, m.y + m.height/2, "#ffffff");
                    this._addFloatingText("🙏", "#fb923c", { x:m.x + m.width/2, y:m.y + m.height/2 });
                    this.samarpita++;
                    this._cb.playSound?.('samarpita');
                    m.active = false; continue;
                }
                this.shakeTimer = 8;
                this.touchedMayaType = m.type;
                this._handlePlayerMayaCollision(m, cx);
            }
        }
        if (this.shakeTimer    > 0) this.shakeTimer    -= dt;
        if (this.naamaGlowTimer > 0) this.naamaGlowTimer -= dt;
        if (this.bodyGlowTimer  > 0) this.bodyGlowTimer  -= dt;
        if (this.outerOrbits[3]?.glowTimer > 0) this.outerOrbits[3].glowTimer -= dt;
        if (this.outerOrbits[7]?.glowTimer > 0) this.outerOrbits[7].glowTimer -= dt;
        if (this.outerOrbits[2]?.glowTimer > 0) this.outerOrbits[2].glowTimer -= dt;
        if (this.praarabdhaTimer > 0) {
            this._praarabdhaTimerPulseAccum += dt;
            if (this._praarabdhaTimerPulseAccum >= 60) {
                this._praarabdhaTimerPulseAccum -= 60;
                if (this.outerOrbits[2]) this.outerOrbits[2].glowTimer = 18;
            }
            const prevPraarabdha = this.praarabdha;
            const bhogDt = dt * (this.sanchitaNaama >= 10 ? 2 : 1);
            this.praarabdhaTimer = Math.max(0, this.praarabdhaTimer - bhogDt);
            const newPraarabdha  = this.praarabdhaTimer > 0 ? Math.ceil(this.praarabdhaTimer / PRARABDHA_BHOG_FRAMES) : 0;
            if (newPraarabdha < prevPraarabdha) {
                this.praarabdha = newPraarabdha;
                const units = prevPraarabdha - newPraarabdha;
                for (let i = 0; i < units; i++) {
                    const removed = this._praarabdhaSpeedStack.shift();
                    if (removed && removed > 0) {
                        this._praarabdhaSpeedMul = Math.max(1.0, this._praarabdhaSpeedMul / removed);
                    }
                }
                if (this.praarabdha > 0) {
                    this._createExplosion(
                        this.player.x + this.player.width  / 2,
                        this.player.y + this.player.height / 2,
                        "#a78bfa"
                    );
                    this._addFloatingText("-📜", "#a78bfa", { vy: -2.5, isBigName: true });
                    this._alertKey('praarabdhaBhoga', '📜', 'info', { n: this.praarabdha });
                    this._cb.playSound?.('bandhanaMukta');
                } else {
                    this.praarabdhaTimer = 0;
                    this._createExplosion(
                        this.player.x + this.player.width  / 2,
                        this.player.y + this.player.height / 2,
                        "#e879f9"
                    );
                    this._addFloatingText(t('notify.praarabdhaMukta'), "#e879f9", { vy: -2.8, isBigName: true });
                    this._alertKey('praarabdhaMukta', '📜', 'achievement');
                    this._cb.playSound?.('bandhanaMukta');
                    this._triggerGlow("#e879f9");
                }
            }
        }
        this.smoothSize += ((this.playerInTunnel ? 30 : 60) - this.smoothSize) * 0.18 * dt;
        {
            const FADE_IN  = 12;
            const HOLD     = 108;
            const FADE_OUT = 30;
            for (let i = this.alertQueue.length - 1; i >= 0; i--) {
                const a = this.alertQueue[i];
                a.age += dt;
                if (a.age < FADE_IN) {
                    a.opacity = a.age / FADE_IN;
                } else if (a.age < FADE_IN + HOLD) {
                    a.opacity = 1;
                } else {
                    a.opacity = Math.max(0, 1 - (a.age - FADE_IN - HOLD) / FADE_OUT);
                }
                a.slideX = Math.max(0, 80 * (1 - Math.min(1, a.age / FADE_IN)));
                if (a.age >= a.maxAge) this.alertQueue.splice(i, 1);
            }
        }
        this._updateHUDAnimations(dt);
        this._updateUIStats();
    }
    toggleShaashtra() {
        if (this._UI?.viraamaOverlay?.style.display === 'flex') {
            this._UI.viraamaOverlay.style.display = 'none';
        }
        this.isShaashtraVisible = !this.isShaashtraVisible;
        if (this._UI?.shaashtraOverlay) {
            this._UI.shaashtraOverlay.style.display = this.isShaashtraVisible ? 'flex' : 'none';
        }
        if (this.isShaashtraVisible) {
            this.wasAlreadyPaused = this.isPaused;
            this.isPaused         = true;
            this._cb.playSound?.('viraama');
        } else {
            if (this.wasAlreadyPaused) {
                this.isPaused = true;
                if (this._UI?.viraamaOverlay) this._UI.viraamaOverlay.style.display = 'flex';
                this._cb.playSound?.('viraama');
            } else {
                this.isPaused = false;
                this._cb.playSound?.('resume');
            }
            this.wasAlreadyPaused = false;
        }
        this._cb.updateAmbientVolumes?.();
    }
    showEndScreen(reason = "EVALUATING") {
        if (this._UI?.viraamaOverlay) this._UI.viraamaOverlay.style.display = 'none';
        if (this._UI?.overlay)        this._UI.overlay.style.display        = 'flex';
        const S_COUNT  = "font-family:'Noto Sans Devanagari',sans-serif;color:#f87171;font-size:14px;";
        const S_CREDIT = "font-size:10px;color:#444;font-family:sans-serif;";
        const CREDIT   = `<br><br><div style="${S_CREDIT}">Developed by Weird Codes</div>`;
        const COUNT_HTML =
            `<span style="${S_COUNT}">${t('end.punarjanmaLabel')} ` +
            `<b>${this.punaraJanmaCount}</b></span>`;
        if (reason === "FORCE STOPPED") {
            if (this._UI?.punarjanmaBtn) this._UI.punarjanmaBtn.style.display = 'inline-block';
            if (this._UI?.overlayTitle) {
                this._UI.overlayTitle.innerText   = t('end.pralaya.title');
                this._UI.overlayTitle.style.fontFamily = "'Noto Sans Devanagari', sans-serif";
                this._UI.overlayTitle.style.color = "#ff3232";
            }
            if (this._UI?.overlaySubtitle) {
                this._UI.overlaySubtitle.innerHTML =
                    `<b>${t('end.pralaya.lead')}</b><br>${t('end.pralaya.line1')}<br>` +
                    `${t('end.pralaya.stats', { punya: this.shuvhaKarma, paap: this.ashuvhaKarma })}<br><br>` +
                    `${t('end.pralaya.line2')}<br>` +
                    `${t('end.pralaya.line3')}<br><br>` +
                    COUNT_HTML + CREDIT;
            }
        } else if (this.won) {
            if (this._UI?.punarjanmaBtn) this._UI.punarjanmaBtn.style.display = 'none';
            if (this._UI?.overlayTitle) {
                this._UI.overlayTitle.innerText   = t('end.moksha.title');
                this._UI.overlayTitle.style.fontFamily = "'Noto Sans Devanagari', sans-serif";
                this._UI.overlayTitle.style.color = "#ffffff";
            }
            if (this._UI?.overlaySubtitle) {
                const S_M1 = "color:#ffa600;font-family:'Orbitron','Noto Sans Devanagari',sans-serif;" +
                             "font-size:15px;font-weight:700;margin-bottom:8px;";
                const S_M2 = "color:#a78bfa;font-family:'Orbitron','Noto Sans Devanagari',sans-serif;" +
                             "font-size:11px;font-weight:600;letter-spacing:1.5px;margin-bottom:20px;";
                const S_M3 = "color:rgba(255,255,255,0.6);font-size:13px;line-height:1.6;" +
                             "display:block;max-width:90%;margin:0 auto;";                
                this._UI.overlaySubtitle.innerHTML =
                    `<div style="${S_M1}">${t('end.moksha.line1')}</div>` +
                    `<div style="${S_M2}">${t('end.moksha.line2')}</div>` +
                    `<span style="${S_M3}">` +
                    `<b>${t('end.moksha.heading')}</b><br>${t('end.moksha.line3')}</span>` +
                    `<br><br>` + COUNT_HTML + CREDIT;
            }
            this._cb.playSound?.('vijaya');
        } else {
            if (this._UI?.punarjanmaBtn) this._UI.punarjanmaBtn.style.display = 'inline-block';
            if (this._UI?.overlayTitle) {
                this._UI.overlayTitle.innerText   = t('end.rebirth.title');
                this._UI.overlayTitle.style.fontFamily = "'Noto Sans Devanagari', sans-serif";
                this._UI.overlayTitle.style.color = "#ff3232";
            }
            if (this._UI?.overlaySubtitle) {
                this._UI.overlaySubtitle.innerHTML =
                    `<b>${t('end.rebirth.lead')}</b><br>` +
                    (this.ashuvhaKarma > 0 ? `${t('end.rebirth.paap',  { n: this.ashuvhaKarma })}<br>` : '') +
                    (this.shuvhaKarma  > 0 ? `${t('end.rebirth.punya', { n: this.shuvhaKarma  })}<br>` : '') +
                    `<br>${t('end.rebirth.line1')}<br><br>` +
                    COUNT_HTML + CREDIT;
            }
        }
    }
    reset(silent = false) {
        this.praarabdha = 0; this.praarabdhaTimer = 0; this.shuvhaKarma = 0; this.ashuvhaKarma = 0;
         this.praarabdhaPenaltiMul = 1.0; this._praarabdhaSpeedMul = 1.0; this._praarabdhaSpeedStack = []; this.sanchitaNaama = 0; this.samarpita = 0; this.punaraJanmaCount = 0;        this.isKarmaImmune = false; this.kripa = 0; this.shankha = 0; this.jyoti = 0;
        this.alertQueue = []; this._nextAlertId = 0;
        if(this.outerOrbits[2]) this.outerOrbits[2].glowTimer = 0;
        this.samaya = SAMAYA_PRAARAMBHIKA; this.swaansa = 10;
        if (this._UI?.samayaVal)  this._UI.samayaVal.innerText  = `${SAMAYA_PRAARAMBHIKA}s`;
        if (this._UI?.swaansaVal) this._UI.swaansaVal.innerText = `10`;
        this.chetanaaJaagrita = false; this.poornaSamarpana = false;
        this._prevPoornaSamarpana = false; this._prevDrishtiClear = true;
        this._prevGoodKarmaForSound = 0; this._prevBadKarmaForSound = 0;
        this._prevPraarabdhaForSound = 0;
        this._prevActiveNaamForKripa = 0; this._prevSamarpitaForKripa = 0;
        this._naamaSinceLastKripa = 0; this._samarpitaSinceLastKripa = 0;
        this._prevPulledHorseIndex = -1; this._mayaConsumedWhilePulling = false;
        this._timerSoundPlayed = false; this._timerTickAccumulator = 0;
        this._lastPraarabdhaAlertSecond = -1;
        this._prevSamaya200       = false;
        this._prevSamaya100Guided = false;
        this._prevChetanaAlert    = false;
        this._chakravaataGuided   = false;
        this._samarpitaMilestones = new Set();
        this.swaansaTimer = 0; this.gameOver = false; this.isPaused = false;
        this.won = false; this.swaansaSamapta = false; this._spawnTimer = 0;
        this._pendingGoodKarma = false; this._pendingGoodKarmaCount = 0; this._punyaTimer = 0;
        this.pulledHorseIndex = -1; this._pulledHorseX = 0; this._pulledHorseY = 0;
        this.naamaGlowTimer = 0; this.bodyGlowTimer = 0; this.smoothSize = 60;
        this.isNaamaJaapa = false; this.naamaGhera = 0; this.naamaJaapaPower = 0;
        if (this.outerOrbits[3]) this.outerOrbits[3].glowTimer = 0;
        if (this.outerOrbits[7]) this.outerOrbits[7].glowTimer = 0;
        this._resetAllGlowRings();
        for (let i = 0; i < this.glowEffectPool.length;  i++) this.glowEffectPool[i].active  = false;
        for (let i = 0; i < this.particlePool.length;    i++) this.particlePool[i].active    = false;
        for (let i = 0; i < this.floatingTextPool.length; i++) this.floatingTextPool[i].active = false;
        for (let i = 0; i < this.mayaPool.length;         i++) this.mayaPool[i].active         = false;
        this._cb.stopJaagritaSwaansaLayer?.();
        this._cb.startSushuptiSwaansaLayer?.();
        this._oldStats = { poornaSamarpana:"", naama:-1, punya:-1, paap:-1,
                           praarabdha:-1, samarpita:-1, punaraJanma:-1,
                           samayaGatee:"-1", kripa:-1, chetana:"", shankha:-1, drishti:"", jyoti:-1 };
        if (this._UI?.overlay)        this._UI.overlay.style.display        = 'none';
        if (this._UI?.viraamaOverlay) this._UI.viraamaOverlay.style.display = 'none';
        this._updateUIStats();
        if (!silent) this._cb.playSound?.('punaha');
        this.player.x = this.WIDTH / 2 - 30;
        this.alertQueue = [];
        this._alertKey('punarjanmaNaya', '♻️', 'achievement');
        this.notifyTimer = 120;
        this.notifyText = `♻️ ${t('alert.punarjanmaPavitra.title')}`;
    }
    getState() {
        return {
            HUD_TOP_Y:           this.HUD_TOP_Y,
            shuvhaKarma:         this.shuvhaKarma,
            ashuvhaKarma:        this.ashuvhaKarma,
            sanchitaNaama:          this.sanchitaNaama,
            praarabdha:           this.praarabdha,
            praarabdhaTimer:      this.praarabdhaTimer,
            samarpita:           this.samarpita,
            punaraJanmaCount:    this.punaraJanmaCount,
            kripa:               this.kripa,
            shankha:             this.shankha,
            jyoti:               this.jyoti,
            chetanaaJaagrita:     this.chetanaaJaagrita,
            poornaSamarpana:      this.poornaSamarpana,
            samaya:              this.samaya,
            swaansa:             this.swaansa,
            swaansaTimer:        this.swaansaTimer,
            swaansaSamapta:      this.swaansaSamapta,
            gameOver:            this.gameOver,
            isPaused:            this.isPaused,
            won:                 this.won,
            isShaashtraVisible:    this.isShaashtraVisible,
            player:              this.player,
            smoothSize:          this.smoothSize,
            shakeTimer:          this.shakeTimer,
            bodyGlowTimer:       this.bodyGlowTimer,
            bodyGlowColor:       this.bodyGlowColor,
            naamaGlowTimer:      this.naamaGlowTimer,
            playerInTunnel:      this.playerInTunnel,
            notifyTimer:         this.notifyTimer,
            notifyText:          this.notifyText,
            isNaamaJaapa:        this.isNaamaJaapa,
            naamaGhera:          this.naamaGhera,
            mayaPool:            this.mayaPool,
            particlePool:        this.particlePool,
            glowEffectPool:      this.glowEffectPool,
            floatingTextPool:    this.floatingTextPool,
            stars:               this.stars,
            tunnelSparkles:      this.tunnelSparkles,
            outerOrbits:         this.outerOrbits,
            glowRings:           this.glowRings,
            alertQueue:          this.alertQueue,
            chainSlots:          this.chainSlots,
            finalHorsePositions: this.finalHorsePositions,
            pulledHorseIndex:    this.pulledHorseIndex,
            _pulledHorseX:       this._pulledHorseX,
            _pulledHorseY:       this._pulledHorseY,
        };
    }
}
Object.assign(KarmaEngine.prototype, PhysicsMixin, KarmaMixin, StateMixin);