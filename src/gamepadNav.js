// gamepadNav.js — सभी menu screens के लिए साझा gamepad navigation
const STICK_THRESHOLD = 0.5;
const DPAD = { UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };

/**
 * @param {Array} screens प्राथमिकता के क्रम में। हर screen:
 *   { name, isOpen(), items?(), initial?, actions?: {buttonIndex: fn}, onFrame?(gp) }
 */
export function createMenuNav(screens) {
    let current = null;     // अभी खुली screen
    let focused = null;     // चुना हुआ element
    let held    = {};       // पिछले frame में दबे inputs

    function setFocus(el) {
        const target = (node) => node?.closest('.language-switch') || node;
        target(focused)?.classList.remove('gp-focus');
        focused = el || null;
        target(focused)?.classList.add('gp-focus');
    }

    function readInputs(gp) {
        const down = {};
        gp.buttons.forEach((b, i) => { down[i] = b.pressed; });
        const x = gp.axes[0] || 0;
        const y = gp.axes[1] || 0;
        down.prev = down[DPAD.UP]   || down[DPAD.LEFT]  || x < -STICK_THRESHOLD || y < -STICK_THRESHOLD;
        down.next = down[DPAD.DOWN] || down[DPAD.RIGHT] || x > STICK_THRESHOLD  || y > STICK_THRESHOLD;
        return down;
    }

    // कोई menu खुला हो तो true लौटाता है
    function update(gp) {
        const screen = screens.find(s => s.isOpen()) || null;
        const down = readInputs(gp);

        // screen बदलते ही पहले से दबे buttons को अनदेखा करें
        if (screen !== current) {
            current = screen;
            held = down;
            setFocus(null);
        }
        if (!screen) return false;

        const rose  = (key) => down[key] && !held[key];
        const items = (screen.items?.() || []).filter(el => !el.disabled && el.offsetParent !== null);

        if (items.length) {
            if (!items.includes(focused)) {
                setFocus(items.includes(screen.initial) ? screen.initial : items[0]);
            }
            const step = rose('next') ? 1 : rose('prev') ? -1 : 0;
            if (step) {
                setFocus(items[(items.indexOf(focused) + step + items.length) % items.length]);
            }
        }
        screen.onFrame?.(gp);

        // एक frame में केवल एक action
        const hit = Object.keys(screen.actions || {}).find(rose);
        held = down;
        if (hit !== undefined) screen.actions[hit](focused);
        return true;
    }

    return { update };
}
