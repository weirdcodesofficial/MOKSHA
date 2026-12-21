export const PhysicsMixin = {
    _isPlayerInsideTunnel() {
        const buffer = 4;
        return (
            this.player.x >= (this.TUNNEL_X - buffer) &&
            (this.player.x + this.player.width) <= (this.TUNNEL_X + this.TUNNEL_WIDTH + buffer)
        );
    },
    _updateGlowRing(ring, dt, onTick) {
        if (!ring.active) return;
        ring.radius += ring.speed * dt;
        if (onTick) onTick(ring);
        if (ring.radius > ring.maxRadius) {
            ring.active = false;
            ring.radius = 0;
        }
    },
    _resetAllGlowRings() {
        for (let key in this.glowRings) {
            this.glowRings[key].active = false;
            this.glowRings[key].radius = 0;
        }
    },
    _createExplosion(x, y, color) {
        let spawned = 0;
        for (let i = 0; i < this.particlePool.length && spawned < 10; i++) {
            let p = this.particlePool[i];
            if (!p.active) {
                p.active = true;
                p.x      = x; p.y = y;
                p.vx     = (Math.random() - 0.5) * 5;
                p.vy     = (Math.random() - 0.5) * 5;
                p.radius = Math.random() * 1.8 + 0.5;
                p.color  = color;
                p.alpha  = 1;
                spawned++;
            }
        }
    },
    _createGainedGlow(x, y, color) {
        for (let i = 0; i < this.glowEffectPool.length; i++) {
            let g = this.glowEffectPool[i];
            if (!g.active) {
                g.active    = true;
                g.x         = x; g.y = y;
                g.radius    = 4;
                g.maxRadius = 26;
                g.color     = color;
                g.alpha     = 1;
                break;
            }
        }
    },
    _addFloatingText(text, color, opts = {}) {
        const baseX     = opts.x ?? (this.player.x + this.player.width / 2);
        const baseY     = opts.y ?? this.player.y;
        const targetY   = baseY + (opts.yOffset ?? 10);
    const activeSlots = [];
    for (let i = 0; i < this.floatingTextPool.length; i++) {
        const ft = this.floatingTextPool[i];
        if (ft.active) activeSlots.push({ y: ft.y, big: ft.isBigName });
    }
    const isBigName = opts.isBigName || false;
    const MY_GAP    = isBigName ? 50 : 24;
    let spawnY  = targetY;
    let attempts = 0;
    while (attempts < 10) {
        let tooClose = false;
        for (let j = 0; j < activeSlots.length; j++) {
            const otherGap = activeSlots[j].big ? 85 : 24;
            const reqGap   = Math.max(MY_GAP, otherGap);
            if (Math.abs(activeSlots[j].y - spawnY) < reqGap) {
                tooClose = true; break;
            }
        }
        if (!tooClose) break;
        const dir = (attempts % 2 === 0) ? -1 : 1;
        const step = Math.ceil((attempts + 1) / 2);
        spawnY = targetY + dir * MY_GAP * step;
        attempts++;
    }
    spawnY = Math.max(20, Math.min(this.HEIGHT - 20, spawnY));
        for (let i = 0; i < this.floatingTextPool.length; i++) {
            let ft = this.floatingTextPool[i];
            if (ft.active) continue;
            ft.active    = true;
            ft.x         = baseX + (Math.random() * 56 - 28);
            ft.y         = spawnY;
            ft.text      = text;
            ft.color     = color;
            ft.alpha     = Math.min(opts.alpha ?? 1.0, 1.2);
            ft.vy        = opts.vy ?? (-1 - Math.random() * 0.8);
            ft.isBigName = opts.isBigName || false;
            if (ft._cachedText !== text) {
                ft._cachedTextWidth = undefined;
                ft._cachedText      = text;
            }
            activeSlots.push({ y: spawnY, big: isBigName });
            return;
        }
    },
    _triggerGlow(color) {
        this.bodyGlowTimer = 40;
        this.bodyGlowColor = color;
    },
    _triggerBlast(color) {
        this._createExplosion(
            this.player.x + this.player.width  / 2,
            this.player.y + this.player.height / 2,
            color
        );
        this._triggerGlow("#fb923c");
    },
};