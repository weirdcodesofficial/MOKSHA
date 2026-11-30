# 🕉️ *मोक्ष*
<div align="right">

[English](#english) | [हिन्दी](#hindi)

</div>

<details open>
<summary><a id="english"></a>🇬🇧 <strong>English</strong></summary>

> *The only path to liberation — is let it go.*

An HTML5 browser game rooted in **Sanatan shaashtra** and **Karmic Philosophy**.
Control your chariot through the cosmic field, master your senses, burn your karma, and attain **Moksha**.

⚠️ **Important Notice:** A **Keyboard** or **Gamepad** is required to play this game. Please open it on your **Desktop** or **Laptop Chrome browser** for the best experience.

🎮 **[itch.io पर खेलें](https://weirdcodes.itch.io/moksha)** &nbsp;|&nbsp;
💛 **[PayPal पर सहयोग करें](https://paypal.me/pankajsharma18)**

---

- For now, it is exclusively for Hindi-speaking users who have a deep understanding of Hindu philosophy.
- You must control your senses to break free from the cycle of reincarnation and attain Moksha.
- The real challenge is seeing how few reincarnations it takes you to achieve Moksha.

---

## 🕉️ आध्यात्मिक दर्शन (सनातन मॉडल)

यह गेम **कठोपनिषद के रथ-रूपक** (नचिकेता-उपाख्यान) पर आधारित है:

| प्रतीक | गेम का तत्व | आध्यात्मिक अर्थ |
|---|---|---|
| 🐎 6 घोड़े | खिलाड़ी की छह इंद्रियाँ | इंद्रियाँ (पाँच ज्ञानेंद्रियाँ और मन) |
| 🪢 लगाम | खिलाड़ी का नियंत्रण | मन (इंद्रियों को साधने वाला) |
| 🛻 रथ | गेम का मुख्य पात्र | शरीर (भौतिक देह) |
| 👁️ रथी (यात्री) | जीवात्मा | आत्मा (भीतर स्थित चेतना) |
| ॐ नाम-जाप | SPACE / RT बटन | नाम-स्मरण (आत्म-स्मरण) |
| 🌬️ श्वांस | कमल की पंखुड़ियों का घेरा | आयु-शेष (बचा हुआ जीवनकाल) |

### Core Karma System

| Concept | Variable | Behaviour |
|---|---|---|
| **Punya** (Good Karma) | `shuvhaKarma` | Slows chariot; auto-binds if not released in time |
| **Paap** (Bad Karma) | `ashuvhaKarma` | Slows + strikes chariot (vision distortion) |
| **Prarabdha** (Past Life Karma) | `prarabdha` | +1 per rebirth only (regardless of sanchita karma amount); endured over time — speeds samaya decay ×1.15; 10 Naam accelerates bhog 2×; max 15 |
| **Samarpita** (Surrendered) | `samarpita` | ≥50 triggers Chetanaa-Jaagriti (Awakening) |
| **Chetanaa-Jaagriti** (Awakening) | `chetanaaJaagrita` | **True gate for Moksha** — also grants `isKarmaImmune` (Gita 4.37) |
| **Kripa** (Grace) | `kripa` | Earned through surrender; frees karma-bondage |
| **Shankha** (Conch) | `shankha` | Dispels chakravaata (storm) of Maya when Naam is unavailable (Yantra-Marga) |
| **Jyoti** (Lamp) | `jyoti` | Restores vision in the darkness of bad karma |

## 🎮 Controls

| Action | Keyboard | Gamepad | Spiritual Meaning |
|---|---|---|---|
| Steer Chariot | `A` / `D`, `←` / `→` | DPAD L/R | Sense-control (Indriya-Niyantrana) |
| Naam-Jaap (Chant) | `SPACE` | RT (7) | Chanting burns away illusion (Maya) and builds surrender |
| Vairagya (Detach) | `S`, `↓` | X (2) | Prevent good-karma bondage |
| Samarpana (Surrender) | `W`, `↑` | RB (5) | Only in final phase (samaya < 100) |
| Pralaya (Sacrifice) | `Q` | LB (4) | Voluntary chariot dissolution |
| Pure Rebirth | `R` | LT (6) | Zero karma → new life |
| Shaashtra (Knowledge) | `ESC` | BACK (8) | Open wisdom scroll |
| Pause | `F` | START (9) | Stillness |
| Shankha (Conch) | `Y` | Y (0) | Dispel chakravaata (Yantra-Marga, when Naam is unavailable) |
| Jyoti (Lamp) | `B` | B (1) | Restore vision in bad-karma darkness |
| Shaashtra Scroll | `↑` / `↓` (hold) | DPAD U/D | Navigate wisdom text |

---

## ✨ Key Features

- 🕉️ **Vedic Karma Engine** — Real-time Punya/Paap/Prarabdha/Samarpita system
- 🌸 **Lotus Petal Ring** — 10 animated petals visualise remaining swaansa
- 🌀 **Chakravaata (Maya Tufaan)** — Can only be dispelled by Naam-Jaapa or Shankha if Naam-Jaap unavailable
- 🎵 **Layered Ambient Audio** — 4 continuous loops (`bgMusic`, `Shathendriya`, `SushuptiSwaansa`, `JaagritaSwaansa`) with smooth duck/fade
- 🔮 **Sci-Fi Yantra Visuals** — CRT scanlines, gold scan-sweep, Yantra polygons, cyberGrid
- 🔱 **Three End States** — Moksha (liberation), Pralaya (dissolution), Punarjanma (rebirth)
- 🎮 **Full Gamepad Support** — Xbox/generic controller with deadzone handling
- 📱 **Mobile Touch Controls** — On-screen virtual buttons overlay; multi-touch safe; blocker-stack visibility system
- 🔄 **Gyroscope Steering** — Device tilt → chariot steering (gamma axis); iOS 13+ permission dialog; calibration support
- 🎓 **Guru-Diksha Tutorial** — 5-step Guru-Diksha system; slow-mode cards; forced maya spawn; praarabdha-wait gate
- ⚡ **60fps Performance** — Pool-based architecture (no GC pressure), sprite caching, emoji sprite cache, gradient buckets
- 📜 **In-Game Shaashtra** — Full philosophical treatise accessible via ESC
- 🔔 **Canvas Alert Queue** — Contextual slide-in alert cards (top-right), category-colored, auto-dismiss; de-duplicated (no per-second flood)
- ⚖️ **Prarabdha Bhog System** — Endure past karma over time; unit-break explosion; MAX 15 cap; samaya penalty ×1.15; `_praarabdhaSpeedMul` carry-forward across janma
- 👁️ **Chetanaa Immunity** — Chetanaa-Jaagriti grants karma immunity (Gita 4.37 — *Jnanagnih sarva-karmani bhasmasat*)
- 🧩 **ES6 Modular Architecture** — KarmaEngine split into 4 mixins: `KarmaMixin`, `PhysicsMixin`, `StateMixin` + `Renderer` + `Touch` + `Tutorial`
- 🧘‍♀️ **Bhakti-Marga Spawn Bias** — Naama always spawns inside the tunnel (`tunnelProb=1.0`); other Maya objects spawn 85% outside and 15% inside — obstacles remain but Naama stays dominant in the path

---

## 🚀 How to Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/weirdcodesofficial/MOKSHA.git
cd MOKSHA

# 2. Serve locally (required for audio AND ES6 modules — file:// blocks both)
npx serve .
# OR
python -m http.server 8080

# 3. Open in browser
http://localhost:8080
```

> ⚠️ **Do NOT open `index.html` directly** — `file://` protocol blocks both audio loading AND ES6 module imports → game will not start.

---

## 💻 System Requirements

### Browser
- ✅ **Recommended:** Chrome (fully tested — smooth 60fps)
- ⚠️ **Firefox:** gamepad auto-detect, audio autoplay blocked
- ⚠️ **Edge / Safari:** untested
- **Required APIs:** HTML5 Canvas 2D, RequestAnimationFrame, Web Audio API, Fetch, **ES6 Modules**

### High Mode vs Low Mode
```javascript
gameReadinessMode = (audioLoadFailures.length === 0) ? 'high' : 'low'
```

> High/Low Mode is determined by **audio load success**, not hardware specs.

| Factor | High Mode | Low Mode |
|---|---|---|
| Network | All 28 mp3 files load in time | Timeout exceeded → Low |
| Web Audio API | Available | Old browser → Low |
| Server/CDN | HTTP 200 | CORS / blocker → Low |

### Hardware (for 60fps)
- **CPU:** Dual-core 2015+ (minimum), Quad-core (recommended)
- **RAM:** 4GB (minimum), 8GB+ (recommended)
- **GPU:** Integrated graphics sufficient

### Hardware (for 60fps)
- **CPU:** Dual-core 2015+ (minimum), Quad-core (recommended)
- **RAM:** 4GB (minimum), 8GB+ (recommended)
- **GPU:** Integrated graphics sufficient

### Browser Settings
1. Hardware acceleration **ON**
2. Run in **foreground tab** (background RAF throttles timer)
3. Browser zoom at **100%** (conflicts with `scaleGame()`)
4. Disable aggressive extensions (may block CDN audio/fonts → Low Mode)
5. ⚠️ Smooth 60fps is not guaranteed on Firefox — **Chrome strongly recommended**

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Rendering | HTML5 Canvas 2D |
| Logic | Vanilla JS (ES6 Modules) — no framework, no build tool |
| Audio | Web Audio API (layered ambient + SFX duck system) |
| Input | Keyboard + Gamepad API + Touch API + DeviceOrientation API |
| Visuals | Pure Canvas — no sprites, no external assets except audio |
| Style | External `style.css` (extracted from `index.html`) |

---

## 📁 File Structure

```
MOKSHA/
├── index.html        — HTML shell + start screen + touch-controls overlay
├── style.css         — All UI styles, extracted from index.html
├── audio/            — 28 .mp3 ambient & SFX files
└── src/
├── audio.js      — AudioManager: 28-mp3 preload, ambient layers, duck system
├── engine.js     — KarmaEngine: slim orchestrator, core loop, pools, state transitions
├── i18n.js       — Language Manager: hi/en keys, persistence, resolveAlert, tLines
├── shaashtra.js  — Shaashtra Scripture: 3 pages, structured blocks, shloka treasury (language-agnostic)
├── karma.js      — KarmaMixin: Vedic logic, maya spawn, kripa, forceSpawnMaya
├── physics.js    — PhysicsMixin: glow-rings, particles, floating text, pool helpers
├── state.js      — StateMixin: HUD updates, alert queue, triggerAlert, animations
├── render.js     — Renderer: Canvas draw functions, alert cards, tutorial card, sprite caches
├── touch.js      — TouchControls: on-screen buttons, blocker-stack; GyroscopeControls: tilt steering
├── tutorial.js   — TutorialManager: 5-step Guru-Diksha, slow-mode, praarabdha-wait gate
└── main.js       — Orchestrator: wires all modules, gameLoop, input, gamepad, gyro, tutorial
```

---

# 📖 MOKSHA — Project Reference Document (Developer Reference)

> **Purpose:** This document serves as a permanent reference for the MOKSHA codebase.
> **Last Updated Base:** v0.0.9 — Touch controls + Gyroscope steering + Guru-Diksha tutorial + StateMixin split (~8312 lines across 11 `src` files + `style.css`)
> **Language/Stack:** HTML5 Canvas, Vanilla JS ES6 Modules (no build tooling, no TypeScript, no framework), Web Audio API, Gamepad API, Touch API, DeviceOrientation API

---

## 1. The Spiritual Model (Shaastriya Model)

| Spiritual Concept | Code Variable / Constant | Meaning & Behaviour |
|---|---|---|
| **Punya** (Good Karma) | `shuvhaKarma`, `pendingGoodKarma` | Slows down speed; seductive temptation — auto-binds if not renounced in time |
| **Paap** (Bad Karma) | `ashuvhaKarma` | Slows down speed + strikes the chariot (shake/vision distortion) |
| **Prarabdha** (Past Karma) | `prarabdha` | +1 per rebirth only (regardless of accumulated karma amount); `MAX_PRARABDHA=15` cap; decays through endurance (×1.15 samaya penalty); 2× speed with 10 Naam |
| **Samarpita** (Surrendered) | `samarpita` | When `>= CHETANA_JAGRITI_THRESHOLD` (50), triggers Chetanaa-Jaagriti |
| **Chetanaa-Jaagriti** (Awakening) | `chetanaaJaagrita` (boolean) | **True condition for Moksha** — triggered at `samarpita >= 50`; grants `isKarmaImmune = true` upon awakening (Gita 4.37) |
| **Naam** (Divine Name) | `sanchitaNaama` | 1 Naam = burns Punya, 5 Naam = burns Paap |
| **Kripa** (Grace) | `kripa` | If bound → `kripa--` & karma moves to samarpita; if unbound → `kripa++` |
| **Shankha** (Conch) | `shankha` | `Y`/gamepad — for dispelling chakravaata |
| **Jyoti** (Lamp) | `jyoti` | `B`/gamepad — for vision in bad-karma darkness |
| **Swaansa** (Breath) | `swaansa`, `samaya` | Visualised via lotus-petal ring (§2.8) |
| **Cosmic Horizon** | `samaya <= 0` | Decision moment for Moksha or rebirth |
| **Punarjanma** (Rebirth) | `punaraJanmaCount` + `isApavitra` | Time restarts from `SAMAYA_PRAARAMBHIKA` (2880) |

### 1.1 Symbolism
- **6 Horses** = 6 senses; **Reins** = Mind; **Chariot** = Body; **Charioteer** = Mind; **Passenger** = Soul (Aatma)
- **Om Naam** = Self-remembrance; **Swaansa** (Breath) = Remaining lifespan — visualised via lotus-petal ring (§2.8)

### 1.2 Moksha Condition
```js
if (shuvhaKarma === 0 && ashuvhaKarma === 0 && !pendingGoodKarma
    && prarabdha === 0 && chetanaaJaagrita && poornaSamarpana) { /* Moksha */ }
```
⚠️ Always use the `chetanaaJaagrita` boolean, not `samarpita >= 50`.

### 1.3 Rebirth — Pure vs Impure
```js
let isApavitra = (shuvhaKarma > 0 || ashuvhaKarma > 0 || prarabdha > 0);
let earnsKripaOnRebirth = (sanchitaNaama >= 20 || samarpita >= 30 || chetanaaJaagrita);
```
"Impure" (`isApavitra`) only applies when karma-bondage remains — lacking `samarpita` or `naama` is not considered "impure".

### 1.4 Grace Logic (`grantKripa`) — Scripture-Aligned Behaviour
```js
grantKripa(x, y, reason = null) {
    let hadKarma = (shuvhaKarma + ashuvhaKarma) > 0;
    if (hadKarma) {
        if (kripa > 0) { kripa--; }   // Grace spent — used to free karma-bondage
        samarpita += freedKarma;       // Freed karma converts into surrendered (samarpita)
        shuvhaKarma = 0; ashuvhaKarma = 0;
        // ⚠️ Prarabdha unaffected — burden of past lives, burned only by 10 Naam
    } else { kripa++; }               // Pure grace received
}
```

### 1.5 `chakravaata` — Scripture-Aligned Behaviour
- `chakravaata` **also pulls the player** (range: 220px) — the fear-form of Maya
- `chakravaata` also pulls `shuvha`/`rikta` Maya towards itself
- `naam-jaap` ring burns `chakravaata` to ashes (Naam-Marga / Path of the Name) — the Divine Name is omnipotent
- Shankha-ring (`Y`) also destroys `chakravaata` (Yantra-Marga / Path of the Instrument) — when no Naam is accumulated
- Direct collision with player → `ashuvhaKarma++` — Naam or Shankha is the only protection

---

## 2. Core Game-State — Variable Map

### 2.1 Karma / Moksha-Related State
Properties of the `KarmaEngine` class (access all via `engine.*`):

```
engine.shuvhaKarma, engine.ashuvhaKarma, engine.sanchitaNaama  — Current active quantities
engine.prarabdha, engine.samarpita, engine.punaraJanmaCount — Accumulated / lifetime counters
engine.kripa, engine.shankha, engine.jyoti                  — Rare resource counters
engine.chetanaaJaagrita (boolean)                            — Moksha gate
engine.isKarmaImmune                                        — Temporary immunity / protection
engine.poornaSamarpana                                      — All Naam surrendered in the final phase
engine._praarabdhaSpeedMul                                  — Accumulated speed burden from past lives (carry-forward)
engine._praarabdhaSpeedStack                                — FIFO stack — for undoing per-birth multiplier
```

</details>

<details>
<summary><a id="hindi"></a>🇮🇳 <strong>हिन्दी</strong></summary>

> **"मोक्ष प्राप्ति का एकमात्र मार्ग — त्याग।"**

**सनातन शास्त्र** और **कर्म सिद्धांत (दर्शन)** पर आधारित एक HTML5 ब्राउज़र गेम।
ब्रह्मांडीय क्षेत्र (कर्मक्षेत्र) में अपने रथ को नियंत्रित करें, अपनी इंद्रियों पर विजय पाएं, अपने कर्मों को भस्म करें और **मोक्ष** प्राप्त करें।

⚠️ **महत्वपूर्ण चेतावनी:** यह गेम खेलने के लिए **कीबोर्ड** या **गेमपैड** की आवश्यकता है। कृपया बेहतर अनुभव के लिए इसे अपने **डेस्कटॉप** या **लैपटॉप Chrome ब्राउज़र** पर ही खोलें।

🎮 **[Play on itch.io](https://weirdcodes.itch.io/moksha)** &nbsp;|&nbsp;
💛 **[Support on PayPal](https://paypal.me/pankajsharma18)**

---

- फिलहाल यह केवल उन हिंदी भाषी उपयोगकर्ताओं के लिए है जो हिंदू दर्शन (सनातन धर्म) की गहरी समझ रखते हैं।
- मोक्ष प्राप्त करने और पुनर्जन्म के चक्र से बाहर निकलने के लिए आपको अपनी इंद्रियों पर नियंत्रण रखना होगा।
- असली चुनौती यह है कि आप मोक्ष प्राप्त करने से पहले कम से कम कितने पुनर्जन्म लेते हैं।

---

## 🕉️ आध्यात्मिक दर्शन (सनातन मॉडल)

यह गेम **कठोपनिषद के रथ-रूपक** (नचिकेता-उपाख्यान) पर आधारित है:

| प्रतीक | गेम का तत्व | आध्यात्मिक अर्थ |
|---|---|---|
| 🐎 6 घोड़े | खिलाड़ी की छह इंद्रियाँ | इंद्रियाँ (पाँच ज्ञानेंद्रियाँ और मन) |
| 🪢 लगाम | खिलाड़ी का नियंत्रण | मन (इंद्रियों को साधने वाला) |
| 🛻 रथ | गेम का मुख्य पात्र | शरीर (भौतिक देह) |
| 👁️ रथी (यात्री) | जीवात्मा | आत्मा (भीतर स्थित चेतना) |
| ॐ नाम-जाप | SPACE / RT बटन | नाम-स्मरण (आत्म-स्मरण) |
| 🌬️ श्वांस | कमल की पंखुड़ियों का घेरा | आयु-शेष (बचा हुआ जीवनकाल) |

### मुख्य कर्म प्रणाली (Core Karma System)

| अवधारणा | वेरिएबल (Variable) | व्यवहार (Behaviour) |
|---|---|---|
| **पुण्य** (शुभ कर्म) | `shuvhaKarma` | रथ की गति धीमी करता है; समय पर न छोड़ने पर स्वतः बंधन बन जाता है |
| **पाप** (अशुभ कर्म) | `ashuvhaKarma` | रथ को धीमा करता है और आघात पहुँचाता है (दृष्टि-भ्रम उत्पन्न होता है) |
| **प्रारब्ध** (पूर्व जन्म का कर्म) | `prarabdha` | प्रति पुनर्जन्म केवल +1 बढ़ता है (संचित कर्म की मात्रा चाहे जो हो); समय के साथ भोगना पड़ता है — समय क्षय (samaya decay) को ×1.15 तेज़ करता है; 10 नाम-जाप से भोग की गति 2× हो जाती है; अधिकतम सीमा 15 |
| **समर्पित** (पूर्ण समर्पण) | `samarpita` | ≥50 होने पर चेतना-जागृति (Awakening) सक्रिय होती है |
| **चेतना-जागृति** (आत्म-बोध) | `chetanaaJaagrita` | **मोक्ष का वास्तविक द्वार** — यह `isKarmaImmune` (कर्म-मुक्ति) भी प्रदान करता है (गीता 4.37) |
| **कृपा** (ईश्वरीय अनुग्रह) | `kripa` | समर्पण के माध्यम से प्राप्त होती है; कर्म-बंधन से मुक्त करती है |
| **शंख** (नाद) | `shankha` | जब नाम-जाप उपलब्ध न हो, तब माया के चक्रवात (तूफ़ान) को नष्ट करता है (यंत्र-मार्ग) |
| **ज्योति** (प्रकाश) | `jyoti` | पाप कर्म के अंधकार में दृष्टि को पुनः स्पष्ट करती है |

## 🎮 नियंत्रण (Controls)

| क्रिया (Action) | कीबोर्ड (Keyboard) | गेमपैड (Gamepad) | आध्यात्मिक अर्थ |
|---|---|---|---|
| रथ संचालन (Steer Chariot) | `A` / `D`, `←` / `→` | DPAD L/R | इंद्रिय-नियंत्रण |
| नाम-जाप (Chant) | `SPACE` | RT (7) | नाम-जाप माया को भस्म करके समर्पित करता है |
| वैराग्य (Detach) | `S`, `↓` | X (2) | शुभ-कर्म (पुण्य) के बंधन से बचाव |
| समर्पण (Surrender) | `W`, `↑` | RB (5) | केवल अंतिम चरण में सक्रिय (समय < 100) |
| प्रलय (Sacrifice) | `Q` | LB (4) | स्वेच्छा से रथ (शरीर) का विसर्जन |
| शुद्ध पुनर्जन्म (Pure Rebirth) | `R` | LT (6) | शून्य कर्म → नया जीवन |
| शास्त्र (Knowledge) | `ESC` | BACK (8) | ज्ञान-ग्रंथ खोलें |
| विराम (Pause) | `F` | START (9) | स्थिरता (ठहराव) |
| शंख (Conch) | `Y` | Y (0) | माया के चक्रवात को नष्ट करें (यंत्र-मार्ग, जब नाम-जाप उपलब्ध न हो) |
| ज्योति (Lamp) | `B` | B (1) | पाप-कर्म के अंधकार में दृष्टि पुनः प्राप्त करें |
| शास्त्र स्क्रॉल (Scroll) | `↑` / `↓` (दबाए रखें) | DPAD U/D | ज्ञान-ग्रंथ के पृष्ठों को पढ़ें |

---

## ✨ मुख्य विशेषताएँ (Key Features)

- 🕉️ **वैदिक कर्म इंजन (Vedic Karma Engine)** — रीयल-टाइम पुण्य / पाप / प्रारब्ध / समर्पित प्रणाली
- 🌸 **कमल पंखुड़ी चक्र (Lotus Petal Ring)** — 10 एनिमेटेड पंखुड़ियाँ शेष श्वांस (आयु) को दर्शाती हैं
- 🌀 **चक्रवात (माया तूफ़ान)** — इसे केवल नाम-जाप या नाम-जाप उपलब्ध न होने पर शंख द्वारा ही नष्ट किया जा सकता है
- 🎵 **बहु-स्तरीय परिवेशी ध्वनि (Layered Ambient Audio)** — सहज डक/फेड के साथ 4 निरंतर ऑडियो लूप (`bgMusic`, `Shathendriya`, `SushuptiSwaansa`, `JaagritaSwaansa`)
- 🔮 **साइ-फाई यंत्र विज़ुअल्स (Sci-Fi Yantra Visuals)** — CRT स्कैनलाइन्स, गोल्ड स्कैन-स्वीप, यंत्र बहुभुज (polygons) और `cyberGrid`
- 🔱 **तीन अंतिम अवस्थाएँ (Three End States)** — मोक्ष (मुक्ति), प्रलय (विसर्जन) और पुनर्जन्म (नया जीवन)
- 🎮 **पूर्ण गेमपैड सपोर्ट (Full Gamepad Support)** — डेडज़ोन हैंडलिंग के साथ Xbox और सामान्य कंट्रोलर का समर्थन
- 📱 **मोबाइल टच नियंत्रण (Mobile Touch Controls)** — ऑन-स्क्रीन वर्चुअल बटन ओवरले; मल्टी-टच सुरक्षित; ब्लॉकर-स्टैक विज़िबिलिटी सिस्टम
- 🔄 **जाइरोस्कोप संचालन (Gyroscope Steering)** — डिवाइस झुकाव (tilt) से रथ नियंत्रण (gamma axis); iOS 13+ अनुमति संवाद; कैलिब्रेशन सपोर्ट
- 🎓 **गुरु-दीक्षा ट्यूटोरियल (Guru-Diksha Tutorial)** — 5-चरणीय गुरु-दीक्षा प्रणाली; स्लो-मोड कार्ड्स; फोर्स्ड माया स्पॉन; प्रारब्ध-प्रतीक्षा द्वार
- ⚡ **60fps प्रदर्शन (60fps Performance)** — पूल-आधारित आर्किटेक्चर (बिना GC दबाव के), स्प्राइट कैशिंग, इमोजी स्प्राइट कैश और ग्रेडिएंट बकेट्स
- 📜 **इन-गेम शास्त्र (In-Game Shaashtra)** — `ESC` दबाकर पढ़ा जा सकने वाला संपूर्ण दार्शनिक ग्रंथ
- 🔔 **कैनवास अलर्ट क्यू (Canvas Alert Queue)** — संदर्भ-आधारित स्लाइड-इन अलर्ट कार्ड्स (ऊपर-दाएँ), श्रेणी-रंगीन, स्वतः बंद होने वाले; डुप्लीकेट-रहित
- ⚖️ **प्रारब्ध भोग प्रणाली (Prarabdha Bhog System)** — समय के साथ पूर्व कर्मों को भोगना; यूनिट-ब्रेक विस्फोट; अधिकतम सीमा 15; समय दंड ×1.15; जन्मों के पार `_praarabdhaSpeedMul` का प्रभाव
- 👁️ **चेतना अभयता (Chetanaa Immunity)** — चेतना-जागृति कर्मों के बंधन से मुक्ति प्रदान करती है (गीता 4.37 — *ज्ञानाग्निः सर्वकर्माणि भस्मसात्*)
- 🧩 **ES6 मॉड्यूलर आर्किटेक्चर (Modular Architecture)** — `KarmaEngine` 4 मिक्सिन में विभाजित: `KarmaMixin`, `PhysicsMixin`, `StateMixin` + `Renderer` + `Touch` + `Tutorial`
- 🧘‍♀️ **भक्ति-मार्ग स्पॉन बायस (Bhakti-Marga Spawn Bias)** — नाम सदैव मार्ग (tunnel) के भीतर प्रकट होता है (`tunnelProb=1.0`); माया की अन्य वस्तुएँ 85% बाहर और 15% भीतर प्रकट होती हैं — बाधाएँ बनी रहती हैं लेकिन पथ पर नाम की प्रधानता रहती है

---

## 🚀 लोकल सिस्टम पर कैसे चलाएँ (How to Run Locally)

```bash
# 1. रिपॉजिटरी क्लोन करें
git clone https://github.com/weirdcodesofficial/MOKSHA.git
cd MOKSHA

# 2. लोकल सर्वर पर चलाएँ (ऑडियो और ES6 मॉड्यूल दोनों के लिए आवश्यक — file:// दोनों को ब्लॉक करता है)
npx serve .
# अथवा
python -m http.server 8080

# 3. ब्राउज़र में खोलें
http://localhost:8080
```

> ⚠️ **`index.html` को सीधे न खोलें** — `file://` प्रोटोकॉल ऑडियो लोडिंग और ES6 मॉड्यूल इम्पोर्ट दोनों को ब्लॉक कर देता है → गेम शुरू नहीं होगा।

---

## 💻 सिस्टम आवश्यकताएँ (System Requirements)

### ब्राउज़र (Browser)
- ✅ **अनुशंसित (Recommended):** Chrome (पूर्णतः परीक्षित — सहज 60fps अनुभव)
- ⚠️ **Firefox:** गेमपैड ऑटो-डिटेक्ट और ऑडियो ऑटोप्ले ब्लॉक रहता है
- ⚠️ **Edge / Safari:** अपरीक्षित (Untested)
- **आवश्यक APIs:** HTML5 Canvas 2D, RequestAnimationFrame, Web Audio API, Fetch, **ES6 Modules**

### हाई मोड बनाम लो मोड
```javascript
gameReadinessMode = (audioLoadFailures.length === 0) ? 'high' : 'low'
```

> हाई/लो मोड का निर्धारण **ऑडियो लोड होने की सफलता** पर निर्भर करता है, न कि हार्डवेयर स्पेसिफिकेशन पर।

| कारक (Factor) | हाई मोड (High Mode) | लो मोड (Low Mode) |
|---|---|---|
| नेटवर्क (Network) | सभी 28 mp3 फ़ाइलें समय पर लोड होती हैं | समय-सीमा (Timeout) समाप्त → Low |
| Web Audio API | उपलब्ध है | पुराना ब्राउज़र → Low |
| सर्वर / CDN | HTTP 200 | CORS / ब्लॉकर → Low |

### हार्डवेयर (60fps के लिए)
- **CPU:** डुअल-कोर (Dual-core) 2015+ (न्यूनतम), क्वाड-कोर (Quad-core) (अनुशंसित)
- **RAM:** 4GB (न्यूनतम), 8GB+ (अनुशंसित)
- **GPU:** इंटीग्रेटेड ग्राफिक्स (Integrated graphics) पर्याप्त है

### हार्डवेयर (60fps के लिए)
- **CPU:** डुअल-कोर (Dual-core) 2015+ (न्यूनतम), क्वाड-कोर (Quad-core) (अनुशंसित)
- **RAM:** 4GB (न्यूनतम), 8GB+ (अनुशंसित)
- **GPU:** इंटीग्रेटेड ग्राफिक्स (Integrated graphics) पर्याप्त है

### ब्राउज़र सेटिंग्स (Browser Settings)
1. हार्डवेयर एक्सेलेरेशन (Hardware acceleration) **ON** रखें
2. गेम को **फ़ोरग्राउंड टैब (foreground tab)** में चलाएँ (बैकग्राउंड में RAF टाइमर धीमा हो जाता है)
3. ब्राउज़र ज़ूम **100%** रखें (यह `scaleGame()` के साथ टकराव करता है)
4. आक्रामक एक्सटेंशन (aggressive extensions) बंद करें (ये CDN ऑडियो/फ़ॉन्ट को ब्लॉक कर सकते हैं → Low Mode)
5. ⚠️ Firefox पर सहज (smooth) 60fps की गारंटी नहीं है — **Chrome की दृढ़ता से अनुशंसा की जाती है**

---

## 🛠️ तकनीकी स्टैक (Tech Stack)

| स्तर (Layer) | तकनीक (Technology) |
|---|---|
| रेंडरिंग (Rendering) | HTML5 Canvas 2D |
| लॉजिक (Logic) | Vanilla JS (ES6 Modules) — बिना किसी फ्रेमवर्क या बिल्ड टूल के |
| ऑडियो (Audio) | Web Audio API (लेयर्ड एम्बिएंट ध्वनि + SFX डक सिस्टम) |
| इनपुट (Input) | Keyboard + Gamepad API + Touch API + DeviceOrientation API |
| विज़ुअल्स (Visuals) | प्योर कैनवास (Pure Canvas) — कोई स्प्राइट नहीं, ऑडियो के अतिरिक्त कोई बाहरी एसेट नहीं |
| स्टाइल (Style) | बाहरी `style.css` फ़ाइल (`index.html` से पृथक की गई) |

---

## 📁 फ़ाइल संरचना (File Structure)

```
MOKSHA/
├── index.html        — मुख्य HTML ढाँचा + स्टार्ट स्क्रीन + टच-कंट्रोल ओवरले
├── style.css         — सभी UI स्टाइल्स (index.html से पृथक की गई)
├── audio/            — 28 .mp3 एम्बिएंट और SFX ऑडियो फ़ाइलें
└── src/
├── audio.js      — AudioManager: 28-mp3 प्रीलोड, एम्बिएंट लेयर्स, डक सिस्टम
├── engine.js     — KarmaEngine: मुख्य ऑर्केस्ट्रेटर, कोर लूप, पूल्स, स्टेट ट्रांज़िशन
├── i18n.js       — भाषा-प्रबंधक: hi/en कुंजियाँ, परसिस्टेंस, resolveAlert, tLines
├── shaashtra.js  — शास्त्र-ग्रंथ: 3 पृष्ठ, संरचित ब्लॉक्स, श्लोक-कोश (भाषा-निरपेक्ष)
├── karma.js      — KarmaMixin: वैदिक तर्क, माया स्पॉन, कृपा, forceSpawnMaya
├── physics.js    — PhysicsMixin: ग्लो-रिंग्स, कण (particles), फ्लोटिंग टेक्स्ट, पूल हेल्पर्स
├── state.js      — StateMixin: HUD अपडेट्स, अलर्ट क्यू, triggerAlert, एनिमेशन
├── render.js     — Renderer: कैनवास ड्रॉ फ़ंक्शंस, अलर्ट कार्ड्स, ट्यूटोरियल कार्ड, स्प्राइट कैश
├── touch.js      — TouchControls: ऑन-स्क्रीन बटन, ब्लॉकर-स्टैक; GyroscopeControls: टिल्ट स्टीयरिंग
├── tutorial.js   — TutorialManager: 5-चरणीय गुरु-दीक्षा, स्लो-मोड, प्रारब्ध-प्रतीक्षा द्वार
└── main.js       — ऑर्केस्ट्रेटर: सभी मॉड्यूल का संयोजन, gameLoop, इनपुट, गेमपैड, जाइरो, ट्यूटोरियल
```

---

# 📖 मोक्ष — प्रोजेक्ट संदर्भ-दस्तावेज़ (Developer Reference)

> **उद्देश्य:** यह दस्तावेज़ मोक्ष कोडबेस (codebase) के लिए एक स्थायी संदर्भ (reference) है।
> **अंतिम अपडेट आधार:** v0.0.9 — टच नियंत्रण + जाइरोस्कोप संचालन + गुरु-दीक्षा ट्यूटोरियल + StateMixin विभाजन (11 `src` फ़ाइलों और `style.css` में कुल ~8312 पंक्तियाँ)
> **भाषा/स्टैक:** HTML5 Canvas, Vanilla JS ES6 Modules (बिना किसी बिल्ड टूल, TypeScript या फ्रेमवर्क के), Web Audio API, Gamepad API, Touch API, DeviceOrientation API

---

## 1. शास्त्रीय मॉडल (The Spiritual Model)

| शास्त्रीय अवधारणा | कोड वेरिएबल/कांस्टेंट | अर्थ एवं व्यवहार |
|---|---|---|
| **पुण्य** (शुभ कर्म) | `shuvhaKarma`, `pendingGoodKarma` | गति को मंद करता है; मोहक प्रलोभन — समय रहते त्याग न करने पर स्वतः बंध |
| **पाप** (अशुभ कर्म) | `ashuvhaKarma` | गति मंद + रथ पर आघात (कंपन/दृष्टि-भ्रम) |
| **प्रारब्ध** | `prarabdha` | प्रति पुनर्जन्म केवल +1 (संचित कर्म कितना भी हो); `MAX_PRARABDHA=15` सीमा; भोग से घटता है (×1.15 समय दंड); 10 नाम से 2× गति |
| **समर्पित** | `samarpita` | जब `>= CHETANA_JAGRITI_THRESHOLD` (50), चेतना-जागृति ट्रिगर |
| **चेतना-जागृति** | `chetanaaJaagrita` (boolean) | **मोक्ष की प्रामाणिक शर्त** — `samarpita >= 50` ट्रिगर; जागृति पर `isKarmaImmune = true` (गीता 4.37) |
| **नाम** | `sanchitaNaama` | 1 नाम = पुण्य भस्म, 5 नाम = पाप भस्म |
| **कृपा** | `kripa` | बंधन हो → `kripa--` व कर्म समर्पित में; बंधन न हो → `kripa++` |
| **शंख** | `shankha` | `Y`/गेमपैड — चक्रवात-शमन हेतु |
| **ज्योति** | `jyoti` | `B`/गेमपैड — पाप-अंधकार में दृष्टि हेतु |
| **श्वास** | `swaansa`, `samaya` | कमल-पंखुड़ी वलय से दृश्यित (§2.8) |
| **ब्रह्मांडीय क्षितिज** | `samaya <= 0` | मोक्ष या पुनर्जन्म का निर्णय-क्षण |
| **पुनर्जन्म** | `punaraJanmaCount` + `isApavitra` | समय `SAMAYA_PRAARAMBHIKA` (2880) से पुनः आरंभ |

### 1.1 प्रतीकवाद
- **6 घोड़े** = 6 इंद्रियाँ; **लगाम** = मन; **रथ** = शरीर; **सारथी** = मन; **यात्री** = आत्मा
- **ॐ नाम** = आत्म-स्मरण; **श्वास** = आयु-शेष — कमल-पंखुड़ी (§2.8) से दृश्यित

### 1.2 मोक्ष-शर्त
```js
if (shuvhaKarma === 0 && ashuvhaKarma === 0 && !pendingGoodKarma
    && prarabdha === 0 && chetanaaJaagrita && poornaSamarpana) { /* मोक्ष */ }
```
⚠️ सदैव `chetanaaJaagrita` boolean प्रयोग करें, `samarpita >= 50` नहीं।

### 1.3 पुनर्जन्म — पवित्र बनाम अपवित्र
```js
let isApavitra = (shuvhaKarma > 0 || ashuvhaKarma > 0 || prarabdha > 0);
let earnsKripaOnRebirth = (sanchitaNaama >= 20 || samarpita >= 30 || chetanaaJaagrita);
```
सिर्फ कर्म-बंधन शेष रहने पर "अपवित्र" — समर्पित/नाम की कमी "अपवित्र" नहीं।

### 1.4 कृपा-तर्क (grantKripa) — शास्त्र-संगत व्यवहार
```js
grantKripa(x, y, reason = null) {
    let hadKarma = (shuvhaKarma + ashuvhaKarma) > 0;
    if (hadKarma) {
        if (kripa > 0) { kripa--; }   // कृपा व्यय — बंधन-मुक्ति में उपयोग
        samarpita += freedKarma;       // मुक्त कर्म समर्पित में
        shuvhaKarma = 0; ashuvhaKarma = 0;
        // ⚠️ प्रारब्ध अप्रभावित — पूर्व-जन्मों का भार, सिर्फ 10-नाम से भस्म
    } else { kripa++; }               // शुद्ध अनुग्रह-प्राप्ति
}
```

### 1.5 `chakravaata` — शास्त्र-संगत व्यवहार
- `chakravaata` **player को भी खींचता है** (range: 220px) — माया का भय-रूप
- `chakravaata` `shuvha`/`rikta` माया को भी अपनी ओर खींचता है
- `naam-jaap` वलय `chakravaata` को भस्म करती है (नाम-मार्ग) — नाम सर्वशक्तिमान है
- शंख-वलय (`Y`) भी `chakravaata` भस्म करती है (यंत्र-मार्ग) — जब नाम संचित न हो
- player सीधे टकराए → `ashuvhaKarma++` — नाम या शंख ही एकमात्र रक्षा

---

## 2. कोर गेम-स्टेट — वेरिएबल मानचित्र

### 2.1 कर्म/मोक्ष-संबंधी स्टेट
`KarmaEngine` class की properties (सभी `engine.*` से access करें):

```
engine.shuvhaKarma, engine.ashuvhaKarma, engine.sanchitaNaama  — वर्तमान सक्रिय मात्रा
engine.prarabdha, engine.samarpita, engine.punaraJanmaCount — संचित/आजीवन काउंटर
engine.kripa, engine.shankha, engine.jyoti                  — दुर्लभ resource काउंटर
engine.chetanaaJaagrita (boolean)                            — मोक्ष-गेट
engine.isKarmaImmune                                        — अस्थायी सुरक्षा
engine.poornaSamarpana                                      — अंतिम-चरण में समस्त नाम समर्पित
engine._praarabdhaSpeedMul                                  — पूर्व-जन्मों का संचित गति-भार (carry-forward)
engine._praarabdhaSpeedStack                                — FIFO stack — प्रति-जन्म multiplier undo हेतु
```

</details>

### 2.2 समय/श्वास
```
SAMAYA_PRAARAMBHIKA = 2880  — प्रारंभिक व पुनर्जन्म दोनों पर यही मान
engine.samaya               — वर्तमान समय
engine.swaansa, engine.swaansaTimer — श्वास-शेष (swaansa = samaya / 288)
```

### 2.3 पूल-आधारित आर्किटेक्चर — ⚠️ अनिवार्य पैटर्न

| Pool | आकार | उपयोग |
|---|---|---|
| `mayaPool` | 50 | शुभ/अशुभ माया |
| `particlePool` | 50 | विस्फोट कण |
| `glowEffectPool` | 20 | फैलती-मिटती प्राप्ति-आभा |
| `floatingTextPool` | 25 | तैरते टेक्स्ट (ॐ/🙏/+N आदि) — गोल-ग्लास-बॉक्स + text-clamping + measureText() cache |

**नियम:** `active: false` slot खोजें → reuse करें → `active = false` सेट करें। कभी array resize नहीं।

### 2.4 ग्लो-रिंग सिस्टम (DRY)
```js
engine.glowRings = {
    jyoti:   { active, radius, speed:18, maxRadius:420, strokeColor, lineWidthMul, shadowBlur, glowColor, fillColor },
    shankha: { ...same... },
    kripa:   { ...same... }
};
// engine methods: _updateGlowRings(dt), resetAllGlowRings()
// render.js में: drawGlowRing(cx, cy, ring)
```
- **शंख-वलय onTick:** chakravaata-collision-चेक
- **ज्योति-वलय:** सिर्फ यही पाप-दृष्टि-भ्रम हटाती है

### 2.5 रिसोर्स-पिकअप यूनिफिकेशन (DRY)
```js
// engine.js से exported:
export const MAYA_SIZE_TABLE = { naama:{36,36}, kripa:{32,32}, chakravaata:{32,32}, shankha:{32,32}, jyoti:{32,32}, default:{20,24} };
export const RESOURCE_PICKUP_TABLE = {
    shankha: { icon:"🐚", color:"#7dd3fc", sound:"shankhaPrapta", alert:"..." },
    jyoti:   { icon:"🪔", color:"#ffe932", sound:"jyotiPrapta",  alert:"..." }
};
// engine method: collectResource(type, x, y, opts = {})
```

### 2.6 नामित कांस्टेंट (engine.js से export)
```js
export const SAMAYA_PRAARAMBHIKA       = 2880;
export const CHETANA_JAGRITI_THRESHOLD = 50;
export const NAAMA_JAAP_GROWTH_SPEED   = 22;
export const NAAMA_JAAP_MAX_RADIUS     = 1000;
export const HORSE_PULL_RANGE          = 160;
export const KRIPA_NAAM_MILESTONE      = 20;
export const KRIPA_SAMARPITA_MILESTONE = 30;
export const PRARABDHA_BHOG_FRAMES     = 600;   // प्रति-भोग-unit frame count
export const MAX_PRARABDHA             = 15;    // प्रारब्ध की अधिकतम सीमा
export const CHAKRAVAATA_PLAYER_PULL_RANGE = 160;  // px — player खिंचाव range
export const CHAKRAVAATA_PLAYER_PULL_FORCE = 0.8;  // pull force magnitude
```

### 2.7 गति/समय-वलय व कर्म-कक्षा (outerOrbits)

**वलय रेडियस:**
```js
let gateeRadius  = (swaansaringSmoothSize / 2) + 5;   // शरीर से 5px बाहर
let samayRadius  = gateeRadius + 12;                  // गति-वलय से 12px बाहर
```
- **रंग:** neon-gold `#ffc83c` — यंत्र-वर्ण-सुसंगति
- **head indicators:** ⚡ (गति), ⏳ (समय)
- **अंतिम चरण (samaya<100):** समय-वलय neon-red/pink `#ff005a`

**outerOrbits array — 9 entries (श्वास हटी):**
```js
engine.outerOrbits = [
    { count:shuvhaKarma,      emoji:"🌿", color:"#32ff32", speed:0.8  },  // 0 पुण्य
    { count:ashuvhaKarma,     emoji:"🥀", color:"#ff3232", speed:-0.9 },  // 1 पाप
    { count:prarabdha,        emoji:"📜", color:"#a78bfa", speed:0.6  },  // 2 प्रारब्ध
    { count:sanchitaNaama,       emoji:"ॐ",  color:"#ffffff", speed:1.0, glowTimer:0 }, // 3 नाम
    { count:kripa,            emoji:"✋", color:"#ffe9a8", speed:0.7  },  // 4 कृपा
    { count:shankha,          emoji:"🐚", color:"#7dd3fc", speed:0.5  },  // 5 शंख
    { count:jyoti,            emoji:"🪔", color:"#ffe932", speed:-0.6 },  // 6 ज्योति
    { count:samarpita,        emoji:"🙏", color:"#fb923c", speed:1.1  },  // 7 समर्पित
    { count:punaraJanmaCount, emoji:"♻️", color:"#f87171", speed:-0.5 },  // 8 पुनर्जन्म
];
```
⚠️ **श्वास (🌬️) अब outerOrbits में नहीं** — कमल-पंखुड़ी वलय (§2.8) से दृश्यित।

**sorting:** हर frame count-ascending sort; `baseDist = pankhudiRadius + (pankhudiLength × 1.5) + 8`

### 2.8 कमल-पंखुड़ी वलय (श्वास का दृश्य-प्रतिनिधित्व)
```js
PANKHUDI_COUNT    = 10;
pankhudiRadius    = samayRadius + 3;
pankhudiLength    = 22;
pankhudiRotation  = frameNow / 4500;   // ~28s प्रति-चक्कर
swaansaBoost      = Math.sin((swaansaTimer / 360) * Math.PI);
```
**तीन अवस्थाएँ** — pre-rendered offscreen sprites (render.js में cached):
- `cachedPankhudiConsumed`: खर्च — dim/पतली
- `cachedPankhudiActive`: अभी सांस — 1.5× लंबी, 1.4× चौड़ी, चमकीली gold
- `cachedPankhudiInactive`: future — सामान्य gold

### 2.9 innerOrbit system (गति↔समय वलयों के बीच)
```js
let innerOrbit = [
    chetanaaJaagrita ? "👁️" : "😴",
    ashuvhaKarma >= 3 ? "⚫" : "☀️",
    poornaSamarpana ? "🙌" : "🤲"
    // + count>0 होने पर: ♻️ 🌿 🥀 📜 ॐ ✋ 🐚 🪔 🙏
];
// render.js: getEmojiSprite() cache से draw — per-frame text draw नहीं
```

### 2.10 sci-fi विज़ुअल तंत्र
```css
#scifi-scan-sweep   → gold पट्टी ऊपर→नीचे (7s CSS animation), z-index 3
#gameContainer::after → CRT scanlines (repeating gold gradient), z-index 4, bottom:60px
```
```js
// render.js में:
buildSciFiGridSprite(WIDTH, HEIGHT)    // radar-grid एक बार pre-render
drawRingTicks(cx, cy, radius, count, color)           // compass tick-marks
drawYantraPolygon(cx, cy, radius, sides, rotation, …) // यंत्र-बहुभुज
getMayaSprite(type, bScale)     // shuvha/ashuvha sprite cache
getEmojiSprite(emoji, fontSize) // orbit/innerOrbit emoji cache
```

---

## 3. इनपुट मानचित्र

| क्रिया | Keyboard | Gamepad | Touch | शास्त्रीय अर्थ |
|---|---|---|---|---|
| रथ-संचालन | A/D, ←/→ | DPAD L/R (14/15) | ←/→ बटन | इंद्रिय-नियंत्रण |
| नाम-जाप | SPACE | RT (7) | ॐ बटन | 1 नाम व्यय → फैलती आभा |
| वैराग्य | S, ↓ | X (2) | 🌿 बटन | पुण्य-बंधन रोकें |
| नाम समर्पण | W, ↑ | RB (5) | 🙏 बटन | सिर्फ अंतिम चरण (samaya<100) |
| प्रलय | Q | LB (4) | 💀 बटन | स्वैच्छिक रथ-त्याग |
| पवित्र पुनर्जन्म | R | LT (6) | ♻️ बटन | कर्म शून्य, नया जीवन |
| शास्त्र | ESC | BACK (8) | — | ज्ञान-द्वार |
| स्तम्भन | F | START (9) | — | विराम |
| शंख | Y | Y (0) | 🐚 बटन | chakravaata-शमन वलय |
| ज्योति | B | B (1) | 🪔 बटन | पाप-अंधकार में दृष्टि |
| शास्त्र-नेविगेशन | ↑↓ (held) | DPAD U/D (12/13) | — | scroll; DPAD = PageUp/Down |

> ⚠️ `handleShaashtraGamepadNav()` अब `pollGamepadOnStartScreen()` से भी कॉल होता है।

### 3.1 Gyroscope Steering (touch.js — GyroscopeControls)
```
gamma axis: portrait mode left/right झुकाव (-90° to +90°)
deadzone: ±10° — neutral zone में रथ सीधा रहेगा
iOS 13+: DeviceOrientationEvent.requestPermission() — user-gesture ज़रूरी
Android: automatic — कोई dialog नहीं
calibrate(): अगला event baseline (zero) बनेगा
```
- gyro और keyboard/touch साथ-साथ काम करते हैं — key-ownership safe
- `_setLeft`/`_setRight` flags: सिर्फ gyro-set keys clear होंगी; touch keys safe

### 3.2 TouchControls Blocker Stack (touch.js)
```js
touch.block('start');     // start-screen: controls hidden
touch.block('tutorial');  // tutorial card visible: hidden
touch.block('shaashtra'); // shaashtra open: hidden
touch.unblock('start');   // game started: blocker हटा
// सभी blockers हटें → controls दिखें
```

---

## 4. ऑडियो आर्किटेक्चर (`src/audio.js` — AudioManager)

### 4.1 लेयर्ड एम्बिएंट (4 निरंतर लूप)
```
bgMusic          → BG_MUSIC_MP3_LAYER_VOLUME=0.01, स्थिर
shathendriya     → RUNNING_HORSES_VOLUME=0.16, स्थिर (file: ./audio/shathendriya.mp3)
sushuptiSwaansa  → SUSHUPTI_SWAANSA_VOLUME=1, श्वास-सिंक — खेल-आरंभ से chetanaaJaagrita तक
jaagritaSwaansa  → JAAGRITA_SWAANSA_VOLUME=0.22, श्वास-सिंक — chetanaaJaagrita के बाद
```
`sushuptiSwaansa` व `jaagritaSwaansa` कभी एक साथ नहीं।

**bgMusicVolume slider:** 0–100 → 0.0–1.0 multiplier — सभी layers पर लागू।

### 4.2 Duck Reduction per Layer
```
BG_MUSIC_DUCK_REDUCTION         = 0.75
JAAGRITA_SWAANSA_DUCK_REDUCTION = 0.55
SUSHUPTI_SWAANSA_DUCK_REDUCTION = 0.20  // पहले 0.55 — बहुत दब रही थी
RUNNING_HORSES_DUCK_REDUCTION   = 0.15
```

### 4.3 गेटिंग
```js
// AudioManager internal — game state getter से poll
isGameStarted && !gameOver && !won && !isPaused && !isShaashtraVisible
// setTargetAtTime() से smooth fade — कोई click/pop नहीं
```

### 4.4 Readiness
```
isFontsReady + isAudioPreloadDone + isScaleGameDone → isGameFullyReady
gameReadinessMode = (audioLoadFailures.length === 0) ? 'high' : 'low'
```

### 4.5 Audio Files (28 total)
```
Eager load (22):  naamaSamarpita, samarpita, punaraJanma, shathendriya,
                  sushuptiSwaansa, timer, prarabdhaBandhana, paapaBandhana,
                  punyaBandhana, bandhanaMukta, naamaDhwani, jaapaDhwani,
                  aakarshana, tyaaga, kripaDhwani, shankhaDhwani, jyotiDhwani,
                  shankhaPrapta, jyotiPrapta, poornaSamarpana, drishti, andhakaara

Deferred load (6): bgMusic, chetanaJaagrita, pralaya, jaagritaSwaansa,
                   moksha, antimaCharana
```

### 4.6 AudioManager dependency injection (main.js में)
```js
Audio.setGameStateGetter(() => ({ isGameStarted, gameOver, won,
                                   isPaused, isShaashtraVisible, chetanaaJaagrita }));
Audio.setVibrateCallback(vibrateGamepad);
Audio.setReadinessGetters({ getFontsReady: () => isFontsReady,
                             getScaleGameDone: () => isScaleGameDone });
Audio.init();   // initAudioPreload() की जगह
```

---

## 5. ES6 Module Architecture

### 5.1 Module Graph
```
index.html
  └── src/main.js  (type="module")
        ├── import { initLang, setLang, getLang, t, tLines } from './i18n.js'
        ├── import { Renderer }                              from './render.js'
        ├── import { KarmaEngine, SAMAYA_PRAARAMBHIKA }      from './engine.js'
        │     ├── import { KarmaMixin }    from './karma.js'
        │     │     └── import { ... }    from './engine.js'  (constants — safe circular)
        │     ├── import { PhysicsMixin } from './physics.js'
        │     ├── import { StateMixin }   from './state.js'
        │     │     └── import { CHETANA_JAGRITI_THRESHOLD } from './engine.js'
        │     └── import { t }            from './i18n.js'
        ├── import Audio (default)                           from './audio.js'
        ├── import { TutorialManager }                       from './tutorial.js'
        │     └── import { t }            from './i18n.js'
        ├── import { renderShaashtraPage }                   from './shaashtra.js'
        └── import { TouchControls, GyroscopeControls }      from './touch.js'
```

### 5.2 KarmaEngine — public interface
```js
const engine = new KarmaEngine();
engine.setCallbacks({ playSound, vibrateGamepad, updateAmbientVolumes,
                      stopSushuptiSwaansaLayer, startJaagritaSwaansaLayer,
                      stopJaagritaSwaansaLayer, startSushuptiSwaansaLayer });
engine.setUI(UI);
engine.init(600, 680, TUNNEL_X, 180);

// gameLoop में:
engine.update(dt, keys, frameNow);

// draw() में: engine.getState() से snapshot लें
```

### 5.3 Renderer — public interface
```js
Renderer.init(ctx, WIDTH, HEIGHT);
// state = engine.getState()
Renderer.drawScene(state);
Renderer.drawTutorialCard(ctx, tutorial.getCurrentCard());
```

### 5.4 TutorialManager — public interface
```js
const tutorial = new TutorialManager(
    (...args) => engine._forceSpawnMaya?.(...args),
    WIDTH, HEIGHT
);
tutorial.start(engine.player.x);

// gameLoop में (हर frame — update block के अंदर):
tutorial.checkCompletion({ player, sanchitaNaama, isNaamaJaapa,
                           playerInTunnel, praarabdha, antimaCharanaStarted });
touch.syncWithTutorial(tutorial.hasActiveCard());

// draw() में:
if (tutorial.hasActiveCard()) Renderer.drawTutorialCard(ctx, tutorial.getCurrentCard());

// ENTER / click:
tutorial.dismiss();

// ESC:
if (!tutorial.isDone()) { tutorial.skip(); return; }
```

### 5.5 TouchControls + GyroscopeControls — public interface
```js
const touch = new TouchControls(keys);    // touch device पर active; desktop पर no-op
const gyro  = new GyroscopeControls(keys);

// Start-screen पर unblock:
touch.unblock('start');

// Gyro enable (user-gesture के अंदर):
const granted = await gyro.requestPermission();
if (!granted) _enableTouchSteering();

// Blur पर:
touch.clearAll();
gyro.clearState();

// Shaashtra open/close:
touch.block('shaashtra');    // open
touch.unblock('shaashtra');  // close
```

### 5.6 AudioManager — singleton (default export)
```js
import Audio from './audio.js';
const AM = Audio;
AM.init();
AM.playSound('naamaDhwani');
AM.setSwaansaPulse(worldSwaansaPulse);
AM.updateDuckDecay();
AM.updateAmbientVolumes();
```

---

## 6. परफ़ॉर्मेंस पैटर्न

1. **Pool pattern** (§2.3) — 4 pools, push/splice कभी नहीं
2. **Sprite caches** — `mayaSpriteCache` (shuvha/ashuvha), `emojiSpriteCache` (सभी orbits/innerOrbit), `cachedPankhudiConsumed/Active/Inactive` (3 states), `sciFiGridSprite`, `cachedBuddhiSprite`, `cachedAtmanSprite`
3. **Bucket-cached gradients** — `cachedSwaansaGrad` / `cachedTunnelGrad`
4. **DOM throttle** — `lastPunyaAlertSecond` जैसे guards
5. **`_updateStatWithPulse()`** — बदलाव पर ही UI update (`_oldStats` compare)
6. **HUD animation** — `_uiScales` / `_uiGlows` per-key lerp, dirty-check से DOM write
7. **Single RAF loop** — dual-RAF removed (Issue #64); shaashtra scroll + audio updates same `gameLoop()` में
8. **Visibility API** — tab hidden पर `cancelAnimationFrame()` → battery/GPU बचत; restore पर `lastTime` reset → dt spike रोकें

---

## 7. गुरु-दीक्षा प्रणाली (Tutorial Steps)

`src/tutorial.js — TutorialManager` — 5 चरणों में नए खिलाड़ी को Vedic mechanics सिखाती है।

| Step | id | शास्त्रीय श्लोक | Completion Trigger |
|---|---|---|---|
| 0 | `move` | उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। | ≥40px horizontal movement |
| 1 | `maya` | मायाजालमिदं विश्वं मोहयत्यखिलं जगत्। | `sanchitaNaama >= 1` (naama collect) |
| 2 | `jaapa` | नाम जपत मंगल दिसि दसहूँ। | `isNaamaJaapa === true` (latch) |
| 3 | `tunnel` | भक्त्या मामभिजानाति यावान्यश्चास्मि तत्त्वतः। | `playerInTunnel === true` (antimaCharana के बाद) |
| 4 | `praarabdha` | भोगेन क्षीयते पापं, तपसा क्षीयते मलः। | dismiss = complete (प्रारब्ध मिलने के बाद card दिखे) |

- **Slow-mode:** card visible होने पर `dt × 0.3` — खिलाड़ी पढ़ सके
- **localStorage key:** `'moksha_tutorial_seen'` — एक बार complete → फिर skip
- **`_forceSpawnMaya()`:** step 1 और 2 में forced naama spawn (canvas center पर)
- **`_waitingForAntimaCharana`:** step 3 की card तुरंत नहीं — `antimaCharana` शुरू होने पर
- **`_waitingForPraarabdha`:** step 4 की card तुरंत नहीं — पहला `prarabdha >= 1` होने पर

---

## 8. Change Log Summary

| क्षेत्र | परिवर्तन |
|---|---|
| **🆕 ES6 Modular Refactor (0.0.4)** | `index.html` (3835 lines) → `audio.js` + `engine.js` + `render.js` + `main.js` + `style.css` |
| **🆕 engine.js split (v0.0.6)** | `engine.js` (1449→1044 lines) → `KarmaMixin` (karma.js) + `PhysicsMixin` (physics.js); `Object.assign` mixin pattern |
| **🆕 StateMixin split (v0.0.9)** | HUD/alert methods → `state.js`; `engine.js` imports `StateMixin`; `Object.assign` में add |
| **🆕 touch.js (v0.0.9)** | `TouchControls` (on-screen buttons, blocker-stack) + `GyroscopeControls` (gamma-axis tilt steering, iOS permission) |
| **🆕 tutorial.js (v0.0.9)** | `TutorialManager` — 5-step गुरु-दीक्षा; slow-mode; forceSpawn; antimaCharana-wait; praarabdha-wait |
| **🆕 KarmaEngine class** | सभी Vedic state + logic → `src/engine.js` ES6 class; `setCallbacks()` DI pattern |
| **🆕 AudioManager class** | सभी Web Audio logic → `src/audio.js`; `setGameStateGetter()` DI pattern |
| **🆕 Renderer module** | सभी draw functions → `src/render.js`; `drawTutorialCard()` जोड़ा |
| **🆕 style.css** | सभी CSS → बाहरी फ़ाइल |
| **🆕 emojiSpriteCache** | orbit/innerOrbit emoji → offscreen canvas cache; per-frame text draw बंद |
| **🆕 cachedPankhudi*** | `cachedPankhudiConsumed`, `cachedPankhudiActive`, `cachedPankhudiInactive` — 3 cached states |
| **🆕 cachedBuddhiSprite / cachedAtmanSprite** | नए player-body sprite caches |
| **🆕 _praarabdhaSpeedMul** | पूर्व-जन्म गति carry-over — punarjanma पर ×=; `_praarabdhaSpeedStack` FIFO undo |
| **🆕 Single RAF loop** | dual-RAF removed (Issue #64); `lastTime` unconditional; Visibility API: tab-hide rAF cancel |
| ग्लो-रिंग | 6 variables → `glowRings` object + helpers |
| माया-रेंडर | duplicate draw → `drawPickupGlowIcon()` |
| resource-संग्रहण | duplicate → `collectResource()` + `RESOURCE_PICKUP_TABLE` |
| मोक्ष-गेट | samarpita>=50 → `chetanaaJaagrita` boolean |
| **poornaSamarpana** | `purnaSamarpana` → `poornaSamarpana` (variable rename — code में consistent) |
| **shuvhaKarma** | `activeGoodKarma` → `shuvhaKarma` |
| **ashuvhaKarma** | `activeBadKarma` → `ashuvhaKarma` |
| **outerOrbits 10→9** | श्वास-orbit हटी → कमल-पंखुड़ी से दृश्यित |
| **कमल-पंखुड़ी वलय** | 10 पंखुड़ियाँ, swaansa दिखाती हैं, swaansaBoost animation |
| **innerOrbit** | गति↔समय वलयों के बीच status-icons |
| **sci-fi विज़ुअल** | scan-sweep, CRT scanlines, drawRingTicks, drawYantraPolygon, cyberGrid |
| **वलय रंग** | violet/cyan → neon-gold #ffc83c |
| **grantKripa()** | बंधन हो → kripa--, karma→samarpita; बंधन न हो → kripa++ |
| **chakravaata** | player को खींचता है; naam-ring भस्म करती है (नाम-मार्ग); शंख यंत्र-मार्ग; direct collision → ashuvhaKarma++ |
| **bgMusicVolume** | fix: सभी layers पर multiplier |
| **SUSHUPTI duck** | 0.55→0.20 |
| **Audio eager/deferred** | 22 eager + 6 deferred |
| **mp3 count** | 24 → 28 |
| **Developer credit** | PS → Weired Codes |
| **line count** | 3835 (single-file) → ~8312 (11 src files + style.css) |
| **Bhakti-Marga spawn bias** | `_spawnXPos(tunnelProb)` helper जोड़ा — naama `tunnelProb=1.0` (हमेशा tunnel), बाकी Maya `tunnelProb=0.15` (85% बाहर, 15% tunnel) |

---

## 9. कार्यप्रणाली व सहयोग-नियम (स्थायी)

1. **डिफ़ॉल्ट: केवल diff** — explicit `old_str`/`new_str` — पूर्ण फ़ाइल तभी जब माँगा जाए।
2. **पुष्टि-पहले-कार्रवाई** — scope पुष्टि → फिर diff।
3. **भाषा** — देवनागरी हिंदी, चाहे प्रश्न किसी भी भाषा में।
4. **कोड-शैली** — मॉडुलर, well-commented, truncate नहीं।
5. **मार्गदर्शन पहले** — क्या बदलना है बताएँ → पुष्टि → diff।
6. **शास्त्र-संगति प्राथमिकता** — हर fix/feature शास्त्र-सिद्धांतों के अनुरूप।

---

## 10. खुले प्रश्न

1. **`jaapaNaama = "राधा"`** — नाम-जाप पर floating text, शास्त्र-संगत, अपरिवर्तित।

---

## 11. फ़ाइल त्वरित-नेविगेशन

### src/engine.js (~1220 lines) — Slim Orchestrator
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | Imports: KarmaMixin, PhysicsMixin, StateMixin, t |
| ~49 | Exported constants (SAMAYA_PRAARAMBHIKA, MAX_PRARABDHA, CHAKRAVAATA_PLAYER_PULL_RANGE, etc.) |
| ~106 | `KarmaEngine` class constructor — सभी state properties |
| ~290 | `setCallbacks()`, `setUI()` |
| ~318 | `init()` — pool + stars initialization |
| ~378 | `update(dt, keys, frameNow)` — मुख्य game logic tick |
| ~968 | `toggleShaashtra()` |
| ~1000 | `showEndScreen(reason)` |
| ~1072 | `reset()` — punahaPrarambha |
| ~1154 | `getState()` — renderer snapshot |
| ~1220 | `Object.assign(KarmaEngine.prototype, PhysicsMixin, KarmaMixin, StateMixin)` |

### src/karma.js (~542 lines) — KarmaMixin
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | `import { SAMAYA_PRAARAMBHIKA, MAYA_SIZE_TABLE, RESOURCE_PICKUP_TABLE, ... }` from engine.js |
| ~37 | `export const KarmaMixin` |
| ~42 | `_syncOrbitCounts()` |
| ~60 | `_checkMokhsha()` — मोक्ष-शर्त + पुनर्जन्म |
| ~179 | `_spawnMaya()` — type determination + pool slot |
| ~215 | `_spawnXPos(tunnelProb)` — tunnel-biased xPos helper (1.0=naama/always tunnel, 0.15=others/mostly outside) |
| ~228 | `_forceSpawnMaya(type, x, y)` — tutorial forced spawn |
| ~242 | `_handlePlayerMayaCollision()` — Vedic collision logic |
| ~332 | `_grantKripa()` — §1.4 |
| ~381 | `_collectResource()` — शंख/ज्योति DRY |
| ~400 | `actionNaamaJaapa()` |
| ~427 | `actionShankha()`, `actionJyoti()` |
| ~461 | `actionNaamaSamarpan()` |
| ~490 | `actionVairaagya()` |
| ~510 | `actionPralaya()`, `actionPause()`, `actionResume()` |

### src/physics.js (~203 lines) — PhysicsMixin
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | `export const PhysicsMixin` |
| ~30 | `_isPlayerInsideTunnel()` |
| ~40 | `_updateGlowRing(ring, dt, onTick)` — DRY §2.4 |
| ~55 | `_resetAllGlowRings()` |
| ~65 | `_createExplosion(x, y, color)` |
| ~90 | `_createGainedGlow(x, y, color)` |
| ~110 | `_addFloatingText(text, color, opts)` — pool §2.3; overlap prevention; Y-stagger |
| ~185 | `_triggerGlow(color)` |
| ~195 | `_triggerBlast(color)` |

### src/state.js (~202 lines) — StateMixin
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | `import { CHETANA_JAGRITI_THRESHOLD }` from engine.js |
| ~10 | `export const StateMixin` |
| ~15 | `triggerAlert({ icon, title, subtitle, titleKey, subtitleKey, params, category })` |
| ~50 | `_alertKey(name, icon, category, params, subtitleName)` — i18n-key alert shorthand |
| ~60 | `_updateAlert(text, color)` — legacy color→category wrapper |
| ~85 | `_updateStatWithPulse(el, key, newVal, icon, suffix)` — dirty-check + pulse |
| ~100 | `_updateUIStats()` — सभी HUD stats एक साथ |
| ~150 | `_updateHUDAnimations(dt)` — scale/glow lerp |
| ~195 | `setContainerBorderColor(color)` — dirty-check |

### src/touch.js (~344 lines)
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | `export class TouchControls` |
| ~35 | `constructor(keys)` — touch device detect; blocker set init |
| ~60 | `_isTouchDevice()` |
| ~70 | `_bind()` — data-key buttons पर touchstart/touchend/touchcancel |
| ~115 | `block(reason)`, `unblock(reason)` — blocker-stack API |
| ~130 | `syncWithTutorial(cardVisible)` — backward-compatible wrapper |
| ~140 | `_applyVisibility()` — blocker.size === 0 → flex |
| ~155 | `clearAll()` — blur पर stuck keys clear |
| ~170 | `isActive()` |
| ~185 | `export class GyroscopeControls` |
| ~210 | `constructor(keys)` — deadzone, calibration flags |
| ~230 | `isSupported()`, `requestPermission()` — iOS permission dialog |
| ~260 | `calibrate()`, `stop()`, `clearState()`, `isActive()` |
| ~300 | `_start()` — deviceorientation listener attach |
| ~315 | `_onOrientation(e)` — gamma → calibration → deadzone → keys inject |

### src/tutorial.js (~355 lines) — TutorialManager
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | `import { t }` from i18n.js |
| ~15 | `TUTORIAL_STORAGE_KEY = 'moksha_tutorial_seen'` |
| ~20 | `TUTORIAL_STEPS[]` — 5 step definitions (id, shloka, forceSpawn, dismissToComplete) |
| ~55 | `export class TutorialManager` |
| ~65 | `constructor(forceSpawnFn, canvasWidth, canvasHeight)` |
| ~110 | `start(playerX)` — localStorage check; first card show |
| ~130 | `dismiss()` — card hide; forceSpawn trigger; dismissToComplete check |
| ~155 | `skip()` — localStorage write; tutorial done |
| ~165 | `checkCompletion(state)` — per-step action check; antima/praarabdha wait |
| ~220 | `isSlowMode()`, `hasActiveCard()`, `isDone()` |
| ~240 | `getCurrentCard()` — i18n card data for Renderer |
| ~255 | `resize(w, h)` |
| ~265 | `_onStepComplete()` — step++; antima-wait / praarabdha-wait gate |

### src/audio.js (~1279 lines)
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~53 | Constants (volumes, duck reductions) |
| ~130 | `audioBuffers` object (28 keys) |
| ~180 | `checkReadiness()`, `finalizeReadiness()` |
| ~240 | `init()` |
| ~320 | `loadAudioBuffer()` |
| ~380 | Eager audio batch (22 files) |
| ~450 | Deferred audio batch (6 files) |
| ~500 | `startBgMusicMp3Layer()` |
| ~530 | `startRunningHorsesLayer()` (shathendriya) |
| ~560 | `startJaagritaSwaansaLayer()` |
| ~600 | `startSushuptiSwaansaLayer()` |
| ~680 | `playSound(name)` — SFX dispatcher |
| ~950 | `duckBackgroundMusic()`, `updateDuckDecay()` |
| ~1000 | `updateAmbientVolumes()` |
| ~1050 | `isActiveGameplay()` |
| ~1100 | `setGameStateGetter()`, `setVibrateCallback()`, `setReadinessGetters()` |

### src/render.js (~1452 lines)
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | `CanvasRenderingContext2D.prototype.roundRect` polyfill |
| ~21 | Sprite cache declarations (`mayaSpriteCache`, `emojiSpriteCache`) |
| ~38 | `buildSciFiGridSprite()` |
| ~69 | `getMayaSprite()` |
| ~108 | `getEmojiSprite()` — emoji offscreen cache |
| ~125 | `drawRingTicks()` |
| ~139 | `drawGlowRing()` |
| ~152 | `drawPickupGlowIcon()` |
| ~168 | `drawCenteredRow()` |
| ~176 | `drawKarmaChain()` |
| ~195 | `drawYantraPolygon()` |
| ~220 | `drawAlerts(alertQueue, WIDTH)` — slide-in alert cards |
| ~331 | `drawProximateAlerts(alertQueue, player, smoothSize, WIDTH)` |
| ~413 | `export const Renderer` |
| ~414 | `Renderer.init(context, WIDTH, HEIGHT)` |
| ~419 | `Renderer.drawScene(state)` — सम्पूर्ण frame render |
| ~1172 | `Renderer.wrapText(ctx, text, maxWidth)` |
| ~1194 | `Renderer.drawTutorialCard(context, card)` — गुरु-दीक्षा card |

### src/main.js (~854 lines)
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | imports (i18n, Renderer, KarmaEngine, Audio, TutorialManager, shaashtra, TouchControls, GyroscopeControls) |
| ~39 | Canvas + game constants (WIDTH, HEIGHT, TUNNEL_X, TUNNEL_WIDTH) |
| ~48 | UI DOM references |
| ~77 | `window._engine` debug hook |
| ~94 | `tutorial` init; `touch` init; `gyro` init |
| ~108 | Gyro ↔ touch steering toggle logic |
| ~115 | `_syncSteeringUI()`, `_enableTouchSteering()`, `_enableGyroSteering()`, `_initDefaultGyroSteering()` |
| ~169 | Gamepad constants + `GAMEPAD_BUTTON` map |
| ~182 | `dispatchKey()`, `vibrateGamepad()` |
| ~201 | `handleDiscreteButton()`, `handleShaashtraDirection()`, `handleShaashtraGamepadNav()` |
| ~241 | `pollGamepad()` — main gamepad poll (tutorial dismiss + gyro merge) |
| ~288 | `updateShaashtraPage()` |
| ~317 | `toggleShaashtra()` — touch block/unblock |
| ~343 | `debounce()`, `scaleGame()` |
| ~574 | `draw()` — engine state + Renderer.drawScene() + tutorial card |
| ~604 | `gameLoop(ts)` — single RAF loop; tutorial check; audio; lastTime unconditional |
| ~650 | Visibility API — tab-hide rAF cancel + restore |
| ~668 | `applyStartScreenLanguage()` |
| ~746 | `pollGamepadOnStartScreen()` |

### src/i18n.js (~464 lines)
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | `LANG_STORAGE_KEY`, `SUPPORTED_LANGS`, `DEFAULT_LANG` |
| ~5 | Translation object (hi/en — सभी keys) |
| ~399 | `_readStoredLang()`, `_writeStoredLang()`, `_normalizeLang()` |
| ~419 | `initLang()` — startup lang init |
| ~424 | `getLang()`, `setLang(lang)` |
| ~440 | `onLangChange(fn)` — callback register |
| ~446 | `t(key, params)` — translate with interpolation |
| ~455 | `tLines(key, params)` — multiline translation |
| ~459 | `resolveAlert(a)` — titleKey/subtitleKey → live-resolved text |

### src/shaashtra.js (~268 lines)
| पंक्ति | फ़ंक्शन/सेक्शन |
|---|---|
| ~1 | शास्त्र page data (3 pages, structured blocks) |
| ~50 | श्लोक-कोश (भाषा-निरपेक्ष) |
| ~200 | `renderShaashtraPage(ctx, pageIndex, state)` |

---

## 12. System Requirements & High/Low Mode

### ⚠️ High/Low Mode trigger — हार्डवेयर-जाँच नहीं
```js
gameReadinessMode = (audioLoadFailures.length === 0) ? 'high' : 'low';
// सिर्फ 28 mp3 load सफलता पर — CPU/RAM/GPU से कोई संबंध नहीं
```

| कारक | High Mode | Low Mode |
|---|---|---|
| नेटवर्क | सभी 28 mp3 timeout में लोड | timeout पार → Low |
| Web Audio API | उपलब्ध | पुराना browser → Low |
| सर्वर/CDN | HTTP 200 | CORS/blocker → Low |

### Browser requirements
- ✅ Chrome — fully tested, smooth 60fps
- ⚠️ Firefox — gamepad auto-detect नहीं, audio autoplay blocked
- ⚠️ Edge / Safari — untested
- HTML5 Canvas 2D, RAF, fetch, **ES6 Modules** — अनिवार्य
- Web Audio API — High Mode हेतु

### Hardware (60fps — मोड-निर्धारक नहीं)
- CPU: dual-core 2015+ (न्यूनतम), quad-core (अनुशंसित)
- RAM: 4GB (न्यूनतम), 8GB+ (अनुशंसित)
- GPU: integrated पर्याप्त

### Browser settings
1. Hardware acceleration ON
2. Foreground tab (background RAF throttle से timer गड़बड़ाता है)
3. Zoom 100% (scaleGame() से conflict)
4. Extensions: aggressive blockers → CDN audio/font block → Low Mode

*यह दस्तावेज़ Weired Codes द्वारा ES6 Modular Refactor के ऑडिट पर आधारित।*
*बड़ा रिफ़ैक्टर/नया feature जुड़ने पर इसे अपडेट करवाएँ।*

---

## 🛠️ Transparency

Human-designed, AI-assisted.

इस गेम का मूल concept, spiritual design, art direction, और gameplay vision
पूर्णतः मानवीय है। Code development में AI (Claude by Anthropic) का उपयोग
debugging, optimization, और refactoring सहायता के लिए किया गया।
सभी रचनात्मक और शास्त्रीय निर्णय Weired Codes द्वारा लिए गए हैं।


⚠️ **महत्वपूर्ण चेतावनी (Important Notice)**
यह गेम खेलने के लिए **कीबोर्ड (Keyboard)** या **गेमपैड (Gamepad)** की आवश्यकता है। कृपया बेहतर अनुभव के लिए इसे अपने **डेस्कटॉप या लैपटॉप ब्राउज़र** पर ही खोलें।

💛 **सपोर्ट करें (Support the Project)**
यदि आप इस आध्यात्मिक और तकनीकी प्रयास को पसंद करते हैं और सीधे सहायता करना चाहते हैं, तो आप **PayPal** के माध्यम से योगदान दे सकते हैं।
*(नोट: भुगतान PS के नाम से process होगा।)*

---

## 👤 Credits

**Developed by [Weired Codes](https://github.com/weirdcodesofficial)**
*Inspired by Katha Upanishad, Bhagavad Gita, and Sanatan Dharma.*

### 🔗 Links
| Platform | Link |
|---|---|
| 🎮 itch.io | [weirdcodes.itch.io/moksha](https://weirdcodes.itch.io/moksha) |
| 💻 GitHub | [github.com/weirdcodesofficial](https://github.com/weirdcodesofficial) |
| 📝 dev.to | [@weirdcodesofficial](https://dev.to/weirdcodesofficial) |
| 🐘 Mastodon | [@pjatmasto](https://mastodon.social/@pjatmasto) |
| 𝕏 X (Twitter) | [@weirdcodesx](https://x.com/weirdcodesx) |
| ▶️ YouTube | [@weirdcodesofficial](https://www.youtube.com/@weirdcodesofficial) |
| 📘 Facebook | [weirdcodesofficial](https://www.facebook.com/weirdcodesofficial/) |
| 📸 Instagram | [@weirdcodes.dev](https://www.instagram.com/weirdcodes.dev/) |
| 🧵 Threads | [@weirdcodes.dev](https://www.threads.com/@weirdcodes.dev) |

---
