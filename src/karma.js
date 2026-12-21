import { SAMAYA_PRAARAMBHIKA, MAYA_SIZE_TABLE, RESOURCE_PICKUP_TABLE, PRARABDHA_BHOG_FRAMES, MAX_PRARABDHA } from './engine.js';
import { t } from './i18n.js';
const SAMARPANA_ANTIMA_SAMAYA = 100;
export const KarmaMixin = {
    _syncOrbitCounts() {
        this.outerOrbits[0].count = this.shuvhaKarma;
        this.outerOrbits[1].count = this.ashuvhaKarma;
        this.outerOrbits[2].count = this.praarabdha;
        this.outerOrbits[3].count = this.sanchitaNaama;
        this.outerOrbits[4].count = this.kripa;
        this.outerOrbits[5].count = this.shankha;
        this.outerOrbits[6].count = this.jyoti;
        this.outerOrbits[7].count = this.samarpita;
        this.outerOrbits[8].count = this.punaraJanmaCount;
    },
    _checkMokhsha() {
        if (
            this.shuvhaKarma    === 0 &&
            this.ashuvhaKarma   === 0 &&
            !this._pendingGoodKarma   &&
            this.praarabdha      === 0 &&
            this.chetanaaJaagrita      &&
            this.poornaSamarpana
        ) {
            if (this._UI?.samayaVal)  this._UI.samayaVal.innerText  = t('end.moksha.samayaLabel');            if (this._UI?.swaansaVal) this._UI.swaansaVal.innerText = `0`;
            if (!this.gameOver) {
                this.gameOver = true;
                this.won      = true;
                this.showEndScreen();
            }
            return;
        }
        const isApavitra = (this.shuvhaKarma > 0 || this.ashuvhaKarma > 0);
        const earnsKripaOnRebirth = (
            this.sanchitaNaama >= 20 || this.samarpita >= 30 || this.chetanaaJaagrita
        );
        const _hadPendingKarma = this._pendingGoodKarma;
        if (this._pendingGoodKarma) {
            this._pendingGoodKarma      = false;
            this._punyaTimer            = 0;
            this._pendingGoodKarmaCount = 0;
        }
        const hasSanchitaKarma = (this.shuvhaKarma > 0 || this.ashuvhaKarma > 0 || _hadPendingKarma);
        const prevPraarabdha    = this.praarabdha;
        if (hasSanchitaKarma) {
            this.praarabdha = Math.min(MAX_PRARABDHA, this.praarabdha + 1);
        }
        const actualAdded = this.praarabdha - prevPraarabdha;
        if (actualAdded > 0) {
            this.praarabdhaTimer += PRARABDHA_BHOG_FRAMES;
            this._addFloatingText(`+1 📜`, "#a78bfa");
        }
        if (hasSanchitaKarma && actualAdded === 0) {
            this._alertKey('errPraarabdhaMax', '⚠️', 'warning', { n: MAX_PRARABDHA });
        }
        if (prevPraarabdha === 0) {
            this.praarabdhaPenaltiMul = Math.max(0.01, this._currentGateeModifier);
        }
        if (actualAdded > 0) {
            const _thisJanmaMul = Math.pow(1 / 0.7, this.ashuvhaKarma)
                                * Math.pow(1 / 0.8, this.shuvhaKarma);
            this._praarabdhaSpeedStack.push(_thisJanmaMul);
            this._praarabdhaSpeedMul *= _thisJanmaMul;
        }
        this.ashuvhaKarma = 0; this.shuvhaKarma = 0;        this.punaraJanmaCount++;
        this._triggerBlast("#f87171");
        this.samaya          = SAMAYA_PRAARAMBHIKA;
        this.swaansa         = 10;
        this.swaansaSamapta  = false;
        this._timerTickAccumulator = 0;
        this._timerSoundPlayed     = false;
        this._prevSamaya200       = false;
        this._prevSamaya100Guided = false;
        this.isNaamaJaapa    = false;
        this.naamaGhera      = 0;
        this.naamaJaapaPower = 0;
        this.isKarmaImmune  = this.chetanaaJaagrita;
        this.poornaSamarpana = false;
        if (isApavitra) {
            this._alertKey('punarjanmaApavitra', '♻️', 'warning');
            this.notifyText = `♻️ ${t('alert.punarjanmaApavitra.title')}`;
        } else {
            this._alertKey('punarjanmaPavitra', '♻️', 'guidance');
            this.notifyText = `♻️ ${t('alert.punarjanmaPavitra.title')}`;
        }
        this.notifyTimer = 120;
        if (earnsKripaOnRebirth) {
            this.kripa++;
            this._createGainedGlow(
                this.player.x + this.player.width  / 2,
                this.player.y + this.player.height / 2,
                "#ffe9a8"
            );
            this._addFloatingText("✋", "#ffe9a8", { alpha:1.3, vy:-1.6, isBigName:true });
            if (this.sanchitaNaama  >= 20) this._addFloatingText("ॐ", "#ffffff", { alpha:1.5, vy:-2.2, isBigName:true });
            if (this.samarpita   >= 30) this._addFloatingText("🙏", "#fb923c", { alpha:1.5, vy:-2.2, isBigName:true });
            this._alertKey('kripaAtirikta', '✋', 'guidance');
            this._triggerGlow("#ffe9a8");
            this._cb.playSound?.('kripa');
        }
        this._cb.playSound?.('punaha');
    },
    _spawnXPos(tunnelProb = 0) {
        if (Math.random() < tunnelProb) {
            return this.TUNNEL_X + Math.random() * (this.TUNNEL_WIDTH - 20);
        }
        const leftMax  = this.TUNNEL_X - 10;
        const rightMin = this.TUNNEL_X + this.TUNNEL_WIDTH + 10;
        const leftW    = Math.max(0, leftMax - 40);
        const rightW   = Math.max(0, (this.WIDTH - 40) - rightMin);
        const total    = leftW + rightW;
        if (total <= 0) return Math.random() * (this.WIDTH - 110) + 40;
        if (Math.random() < leftW / total) {
            return 40 + Math.random() * leftW;
        }
        return rightMin + Math.random() * rightW;
    },
    _spawnMaya() {
        if (this._tutorialSpawnGate && !this._tutorialSpawnGate(this.mayaPool)) return;
        const rand = Math.random();
        let type = "ashuvha"; let xPos;
        const kripaFactor     = this.kripa * 0.05;
        const shuvhaThreshold = Math.max(0.10, 0.425 - (kripaFactor * 1.5));
        const freedFromPaapa  = 0.425 - shuvhaThreshold;
        const punyaProb       = 0.425 + freedFromPaapa * 0.4;
        const naamaThreshold  = shuvhaThreshold + punyaProb;
        if      (rand > 0.985)           { type = "kripa";       xPos = this._spawnXPos(0.15); }
        else if (rand > 0.97)            { type = "chakravaata"; xPos = this._spawnXPos(0.15); }
        else if (rand > 0.945)           { type = "shankha";     xPos = this._spawnXPos(0.15); }
        else if (rand > 0.92)            { type = "jyoti";       xPos = this._spawnXPos(0.15); }
        else if (rand > naamaThreshold)  { type = "naama";       xPos = this._spawnXPos(1.0);  }
        else if (rand > shuvhaThreshold) { type = "shuvha";      xPos = this._spawnXPos(0.15); }
        else                             { type = "ashuvha";     xPos = this._spawnXPos(0.15); }
        const _tutType = this._tutorialPickType?.() ?? null;
        if (_tutType) {
            type = _tutType;
            xPos = this._spawnXPos(type === "naama" ? 1.0 : 0.15);
        }
        for (let i = 0; i < this.mayaPool.length; i++) {
            if (!this.mayaPool[i].active) {
                const sizeInfo = MAYA_SIZE_TABLE[type] || MAYA_SIZE_TABLE.default;
                this.mayaPool[i].active   = true;
                this.mayaPool[i].x        = xPos;
                this.mayaPool[i].y        = -(this.HUD_TOP_Y ?? 0) - 30;
                this.mayaPool[i].width    = sizeInfo.width;
                this.mayaPool[i].height   = sizeInfo.height;
                this.mayaPool[i].type     = type;
                this.mayaPool[i].isPulling = false;
                break;
            }
        }
    },
    _forceSpawnMaya(type, x, y) {
        const sizeInfo = MAYA_SIZE_TABLE[type] || MAYA_SIZE_TABLE.default;
        for (let i = 0; i < this.mayaPool.length; i++) {
            if (!this.mayaPool[i].active) {
                this.mayaPool[i].active    = true;
                this.mayaPool[i].x         = x;
                this.mayaPool[i].y        = -(this.HUD_TOP_Y ?? 0) - 30;
                this.mayaPool[i].width     = sizeInfo.width;
                this.mayaPool[i].height    = sizeInfo.height;
                this.mayaPool[i].type      = type;
                this.mayaPool[i].isPulling = false;
                break;
            }
        }
    },
    _handlePlayerMayaCollision(m, cx) {
        if (m.type === "naama") {
            this.sanchitaNaama++;
            this._addFloatingText("ॐ", "#ffffff");
            this.naamaGlowTimer = 40;
            this._triggerGlow("#ffffff");
            this._cb.playSound?.('naama');
            this._alertKey('naamaSumirana', '🌿', 'info');
            if (this.playerInTunnel) {
                if (this.shuvhaKarma > 0 && this.sanchitaNaama >= 1) {
                    this.sanchitaNaama--; this.shuvhaKarma--; this.samarpita++;
                    this._addFloatingText("🌿🌸", "#32ff32");
                    this._triggerGlow("#32ff32");
                    this._cb.playSound?.('samarpita');
                    this._cb.playSound?.('bandhanaMukta');
                    this.shuvhaKarma === 0
                        ? this._alertKey('bandhanaPunyaMukta', '🌿', 'achievement')
                        : this._alertKey('bandhanaPunyaShesha', '🌿', 'guidance',
                                         { n: this.shuvhaKarma });
                } else if (this.ashuvhaKarma > 0 && this.sanchitaNaama >= 5) {
                    this.sanchitaNaama -= 5; this.ashuvhaKarma--; this.samarpita++;
                    this._addFloatingText("🥀🔥", "#ff3232");
                    this._triggerGlow("#ff3232");
                    this._cb.playSound?.('samarpita');
                    this._cb.playSound?.('bandhanaMukta');
                    this.ashuvhaKarma === 0
                        ? this._alertKey('bandhanaPaapaMukta', '🥀', 'achievement')
                        : this._alertKey('bandhanaPaapaShesha', '🥀', 'guidance',
                                         { n: this.ashuvhaKarma });
                }
            }
        } else if (m.type === "kripa") {
            this._grantKripa(m.x, m.y);
        } else if (m.type === "shankha") {
            this._collectResource('shankha', m.x, m.y);
        } else if (m.type === "jyoti") {
            this._collectResource('jyoti', m.x, m.y);
        } else if (m.type === "chakravaata") {
            const chakravaataCx = m.x + m.width / 2;
            const pushDir   = (cx < chakravaataCx) ? -1 : 1;
            this.player.x   = Math.max(0, Math.min(
                this.WIDTH - this.player.width,
                this.player.x + pushDir * 200
            ));
            this._addFloatingText("🌪️", "#aaaaaa", { x: m.x + m.width / 2, y: m.y });
            this._cb.vibrateGamepad?.(0.4, 0.6, 180);
            this._alertKey('vikshepa', '🌪️', 'warning');
            return;
        } else if (m.type === "shuvha") {
            if (this.sanchitaNaama >= 1) {
                this.sanchitaNaama--; this.samarpita++;
                this._createExplosion(m.x + m.width / 2, m.y + m.height / 2, "#ffffff");
                this._addFloatingText("🙏", "#fb923c", { x: m.x + m.width / 2, y: m.y });
                this._cb.playSound?.('samarpita');
                m.active = false; return;
            } else if (!this._pendingGoodKarma) {
                this._pendingGoodKarma = true;
                this._punyaTimer       = 180;
            }
            this._pendingGoodKarmaCount++;
            this._cb.playSound?.('shuvha');
        } else if (m.type === "ashuvha") {
            if (this.sanchitaNaama >= 5) {
                this.sanchitaNaama -= 5; this.samarpita++;
                this._createExplosion(m.x + m.width / 2, m.y + m.height / 2, "#ffffff");
                this._addFloatingText("🙏", "#fb923c", { x: m.x + m.width / 2, y: m.y });
                this._cb.playSound?.('samarpita');
                m.active = false; return;
            } else {
                this.ashuvhaKarma++;
                this._createExplosion(m.x + m.width / 2, m.y + m.height / 2, "#ffffff");
                this._addFloatingText("🥀", "#ff3232", { x: m.x + m.width / 2, y: m.y });
                this._triggerBlast("#ff3232");
                this._cb.playSound?.('ashuvhaPrahaar');
                this._alertKey('ashuvha', '🥀', 'warning');
            }
        }
        m.active = false;
    },
    _grantKripa(x, y, reason = null) {
        const freedKarma = this.shuvhaKarma + this.ashuvhaKarma;
        const hadKarma   = freedKarma > 0;
    if (this.chetanaaJaagrita) {
        this.kripa++;
    } else if (hadKarma) {
        if (this.kripa > 0) this.kripa--;
        this.samarpita   += freedKarma;
        this.shuvhaKarma  = 0;
        this.ashuvhaKarma = 0;
    } else {
        this.kripa++;
    }
        const px = x ?? (this.player.x + this.player.width  / 2);
        const py = y ?? (this.player.y + this.player.height / 2);
        this._createGainedGlow(px, py, "#ffe9a8");
        if (reason === 'naam')
            this._addFloatingText("✋ॐ",  "#ffffff", { x:px, y:py, alpha:1.5, vy:-2.2, isBigName:true });
        else if (reason === 'samarpita')
            this._addFloatingText("✋🙏", "#fb923c", { x:px, y:py, alpha:1.5, vy:-2.2, isBigName:true });
        else
            this._addFloatingText("✋",   "#ffe9a8", { x:px, y:py, alpha:1.3, vy:-1.6, isBigName:true });
        if (hadKarma) {
            const bandhanX = this.player.x + this.player.width  / 2;
            const bandhanY = this.player.y + this.player.height / 2 + 50;
            this._createExplosion(bandhanX, bandhanY, "#ffe9a8");
            this._addFloatingText(`+${freedKarma} 🙏`, "#ffe9a8", { x:bandhanX, y:bandhanY - 20 });
        }
        this._triggerGlow("#ffe9a8");
        this._cb.playSound?.('kripa');
        this._alertKey(hadKarma ? 'kripaSamarpita' : 'kripaSimple',
                       '✋', 'achievement');
        this.glowRings.kripa.active = true;
        this.glowRings.kripa.radius = 0;
    },
    _collectResource(type, x, y, opts = {}) {
        const info = RESOURCE_PICKUP_TABLE[type];
        if (!info) return;
        if (type === "shankha") this.shankha++;
        else if (type === "jyoti") this.jyoti++;
        this._addFloatingText(info.icon, info.color, { x, y });
        if (opts.withGainedGlow) this._createGainedGlow(x, y, info.color);
        this._triggerGlow(info.color);
        this._cb.playSound?.(info.sound);
        if (opts.alert !== false) {
            this._alertKey(info.alertKey, info.icon, info.category);
        }
    },
    actionNaamaJaapa() {
        if (this.gameOver || this.isPaused) return;
        if (this.sanchitaNaama >= 1 && !this.isNaamaJaapa) {
            this.naamaJaapaPower = this.sanchitaNaama;
            this.sanchitaNaama--;
            this.isNaamaJaapa = true;
            this.naamaGhera   = this.smoothSize / 2;
            this._cb.playSound?.('jaapa');
            const bigActive = this.floatingTextPool.some(ft => ft.active && ft.isBigName);
            if (!bigActive) {
                this._addFloatingText(this.jaapaNaama, "#ffff00", {
                    x:      this.WIDTH / 2,
                    y:      100,
                    alpha:  1.5,
                    vy:     -0.8,
                    isBigName: true,
                });
            }
        } else if (this.sanchitaNaama === 0 && !this.isNaamaJaapa) {
            this._alertKey('errNaamaAbsent', '❌', 'warning');
            this._cb.playSound?.('ashuvha');
        }
    },
    actionShankha() {
        if (this.gameOver || this.isPaused) return;
        if (this.shankha > 0) {
            this.shankha--;
            this.glowRings.shankha.active = true;
            this.glowRings.shankha.radius = 0;
            this._cb.playSound?.('shankhaDhwani');
            this._alertKey('shankhaNaada', '🐚', 'achievement');
        } else {
            this._alertKey('errShankhaAbsent', '❌', 'warning');
            this._cb.playSound?.('ashuvha');
        }
    },
    actionJyoti() {
        if (this.gameOver || this.isPaused) return;
        if (this.jyoti > 0) {
            this.jyoti--;
            this.glowRings.jyoti.active = true;
            this.glowRings.jyoti.radius = 0;
            this._cb.playSound?.('jyotiDhwani');
            this._alertKey('jyotiJali', '🪔', 'achievement');
        } else {
            this._alertKey('errJyotiAbsent', '❌', 'warning');
            this._cb.playSound?.('ashuvha');
        }
    },
    _isBandhanaMukta() {
        return this.shuvhaKarma  === 0 &&
               this.ashuvhaKarma === 0 &&
               this.praarabdha   === 0 &&
               !this._pendingGoodKarma;
    },
    actionNaamaSamarpan() {
        if (this.gameOver || this.isPaused) return;
        if (this.samaya >= SAMARPANA_ANTIMA_SAMAYA) {
            this._alertKey('errSamarpanaPhase', '❌', 'warning');
            this._cb.playSound?.('ashuvha'); return;
        }
        if (!this._isBandhanaMukta()) {
            this._alertKey('errSamarpanaBandhana', '❌', 'warning');
            this._cb.playSound?.('ashuvha'); return;
        }
        if (this.sanchitaNaama < 1) {
            this._alertKey('errSamarpanaNoNaam', '❌', 'warning');
            this._cb.playSound?.('ashuvha'); return;
        }
        if (!this.playerInTunnel) {
            this._alertKey('errSamarpanaTunnel', '❌', 'warning');
            this._cb.playSound?.('ashuvha'); return;
        }
        let gained = (this.sanchitaNaama * 3) + (this.shankha + this.jyoti);
        this.samarpita      += gained;
        this.sanchitaNaama      = 0;
        this.shankha         = 0;
        this.jyoti           = 0;
        this.poornaSamarpana  = true;
        this.isKarmaImmune   = true;
        this._addFloatingText(`+${gained} ॐ🙏`, "#ffff00", { alpha:1.5, vy:-2, isBigName:true, yOffset:-10 });
        this._alertKey('naamaSamarpita', '🌿', 'achievement', { n: gained });
        this._cb.playSound?.('naamaSamarpita');
    },
    actionVairaagya() {
        if (this.gameOver || this.isPaused) return;
        if (this._pendingGoodKarma) {
            let gained = this._pendingGoodKarmaCount;
            this.samarpita           += gained;
            this._pendingGoodKarma    = false;
            this._punyaTimer          = 0;
            this._pendingGoodKarmaCount = 0;
            this._addFloatingText(`+${gained} 🙏`, "#fb923c");
            this._triggerBlast("#32ff32");
            this._cb.playSound?.('samarpita');
                        this._alertKey('vairaagya', '🪷', 'achievement');
        } else {
            this._cb.playSound?.('ashuvha');
        }
    },
    actionPralaya() {
        if (this.gameOver) return;
        this.gameOver = true;
        this.won      = false;
        this.showEndScreen("FORCE STOPPED");
        this._cb.playSound?.('takraava');
    },
    actionPause() {
        if (this.gameOver || this.won) { this._cb.playSound?.('ashuvha'); return false; }
        this.isPaused = !this.isPaused;
        if (this._UI?.viraamaOverlay) {
            this._UI.viraamaOverlay.style.display = this.isPaused ? 'flex' : 'none';
        }
        this._cb.playSound?.(this.isPaused ? 'viraama' : 'resume');
        this._cb.updateAmbientVolumes?.();
        return this.isPaused;
    },
    actionResume() {
        this.isPaused = false;
        if (this._UI?.viraamaOverlay) this._UI.viraamaOverlay.style.display = 'none';
        this._cb.playSound?.('resume');
        this._cb.updateAmbientVolumes?.();
    },
};