export class TouchControls {
    constructor(keys) {
        this._keys   = keys;
        this._el     = document.getElementById('touch-controls');
        this._active = false;
        this._focusSig = '';
        this._cardPreview = false;
        this._blockers = new Set(['start']);
        if (!this._isTouchDevice() || !this._el) return;

        this._active = true;
        this._applyVisibility();
        this._bind();
    }
    _isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }
    _bind() {
        const btns = this._el.querySelectorAll('[data-key]');
        btns.forEach(btn => {
            const key = btn.dataset.key;
            const actualKey = key === 'space' ? ' ' : key;
            btn.addEventListener('touchstart', e => {
                e.preventDefault()
                e.stopPropagation();
                this._keys[actualKey] = true;
                btn.classList.add('touch-active');
                if (actualKey !== 'arrowleft' && actualKey !== 'arrowright') {
                    window.dispatchEvent(new KeyboardEvent('keydown', {
                        key:        actualKey,
                        bubbles:    true,
                        cancelable: true,
                    }));
                }
            }, { passive: false });
            btn.addEventListener('touchend', e => {
                e.preventDefault();
                this._keys[actualKey] = false;
                btn.classList.remove('touch-active');
            }, { passive: false });
            btn.addEventListener('touchcancel', () => {
                this._keys[actualKey] = false;
                btn.classList.remove('touch-active');
            });
        });
    }
    block(reason) {
        if (!this._active) return;
        this._blockers.add(reason);
        this._applyVisibility();
    }
    unblock(reason) {
        if (!this._active) return;
        this._blockers.delete(reason);
        this._applyVisibility();
    }
    syncWithTutorial(cardVisible) {
        if (!this._active || !this._el) return;
        if (cardVisible === this._cardPreview) return;
        this._cardPreview = cardVisible;
        this._el.classList.toggle('tut-preview', cardVisible);
        if (cardVisible) this.clearAll();
    }
    setFocus(keys = [], gyro = false) {
        if (!this._active || !this._el) return;
        const sig = keys.join(',') + (gyro ? '|g' : '');
        if (sig === this._focusSig) return;
        this._focusSig = sig;

        this._el.querySelectorAll('.touch-btn').forEach(btn => {
            const hit = (btn.dataset.key && keys.includes(btn.dataset.key))
                     || (gyro && btn.id === 'gyro-btn');
            btn.classList.toggle('tut-focus', !!hit);
        });
    }
    _applyVisibility() {
        if (!this._el) return;
        this._el.style.display = this._blockers.size === 0 ? 'flex' : 'none';
    }
    clearAll() {
        if (!this._active || !this._el) return;
        const btns = this._el.querySelectorAll('[data-key]');
        btns.forEach(btn => {
            const actualKey = btn.dataset.key === 'space' ? ' ' : btn.dataset.key;
            this._keys[actualKey] = false;
            btn.classList.remove('touch-active');
        });
    }
    isActive() {
        return this._active;
    }
}
export class GyroscopeControls {
    constructor(keys) {
        this._keys      = keys;
        this._active    = false;
        this._bound     = null;
        this._baseline  = 0;
        this._needsCal  = false;
        this._setLeft   = false;
        this._setRight  = false;
        this.deadzone   = 10;
    }
    isSupported() {
        return 'DeviceOrientationEvent' in window;
    }
    async requestPermission() {
        if (!this.isSupported()) return false;
        if (typeof DeviceOrientationEvent?.requestPermission === 'function') {
            try {
                const result = await DeviceOrientationEvent.requestPermission();
                if (result !== 'granted') return false;
            } catch (_) {
                return false;
            }
        }
        this._start();
        return true;
    }
    calibrate() {
        this._needsCal = true;
    }
    stop() {
        if (this._bound) {
            window.removeEventListener('deviceorientation', this._bound);
            this._bound = null;
        }
        this._active = false;
        if (this._setLeft)  { this._keys['arrowleft']  = false; this._setLeft  = false; }
        if (this._setRight) { this._keys['arrowright'] = false; this._setRight = false; }
    }
    clearState() {
        if (this._setLeft)  { this._keys['arrowleft']  = false; this._setLeft  = false; }
        if (this._setRight) { this._keys['arrowright'] = false; this._setRight = false; }
    }    
    isActive() {
        return this._active;
    }
    _start() {
        if (this._bound) return;
        this.calibrate();
        this._bound = (e) => this._onOrientation(e);
        window.addEventListener('deviceorientation', this._bound, { passive: true });
        this._active = true;
    }
    _onOrientation(e) {
        const g = e.gamma;
        if (g === null || g === undefined) return;
        if (this._needsCal) {
            this._baseline = g;
            this._needsCal = false;
        }
        const tilt = g - this._baseline;
        if (tilt < -this.deadzone) {
            this._keys['arrowleft']  = true;
            this._setLeft = true;
            if (this._setRight) {
                this._keys['arrowright'] = false;
                this._setRight = false;
            }
        } else if (tilt > this.deadzone) {
            this._keys['arrowright'] = true;
            this._setRight = true;
            if (this._setLeft) {
                this._keys['arrowleft'] = false;
                this._setLeft = false;
            }
        } else {
            if (this._setLeft)  { this._keys['arrowleft']  = false; this._setLeft  = false; }
            if (this._setRight) { this._keys['arrowright'] = false; this._setRight = false; }
        }
    }
}