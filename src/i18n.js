export const LANG_STORAGE_KEY = 'moksha_lang';
export const SUPPORTED_LANGS = ['hi', 'en'];
export const DEFAULT_LANG = 'en';

const STRINGS = {
    hi: {
        'start.title': 'मोक्ष',
        'start.description': 'जीवन और मृत्यु के चक्र से मुक्त हों।\nक्या आप तैयार हैं?',
        'start.button': 'खेल प्रारंभ करें',
        'start.switchLabel': 'खेल की भाषा बदलें',
        'start.status': 'हिंदी चुनी गई',
        'start.pageTitle': 'मोक्ष',
        'start.pageDescription': 'मोक्ष - जीवन और मृत्यु के चक्र से मुक्त हों।',
        'start.tutorialButton': '🕉️ गुरु-दीक्षा प्राप्त करें',
        'viraama.title':   '॥ स्तम्भन ॥',
        'viraama.resume':  'जारी रखें',
        'viraama.restart': 'नवीन स्वप्न',
        'viraama.quit':    'जागिए',
        'viraama.home':    'मुख्य पृष्ठ',
        'viraama.homeConfirm': '⚠️ पक्का? कर्म-फल खो जाएगा',
        'shaashtra.title':   '॥ शास्त्र ॥',
        'shaashtra.subtitle':'रथ का ज्ञान',
        'tutorial.dismiss':'जारी रखने के लिए ENTER दबाएं / TAP करें',
        'tutorial.skip':     '✕ छोड़ें',
        'tutorial.resolved': '✓  आगे बढ़ रहे हैं…',        
        'loading.text':    'रथ तैयार हो रहा है...',
        'alert.samaya200.title': 'समय समाप्त होने वाला है',
        'alert.samaya200.subtitle': 'शीघ्र समर्पण करें।',
        'alert.samaya100Tunnel.title': 'अंतिम चरण',
        'alert.samaya100Tunnel.subtitle': 'W दबाएँ — नाम समर्पण करें!',
        'alert.samaya100Path.title': 'अंतिम चरण',
        'alert.samaya100Path.subtitle': 'भक्ति-मार्ग में जाएँ, फिर W दबाएँ।',
        'alert.samaya100NoNaam.title': 'अंतिम चरण',
        'alert.samaya100NoNaam.subtitle': 'नाम संग्रह नहीं — ॐ एकत्र करें!',
        'alert.chetana.title': 'चेतना जागृत!',
        'alert.chetana.subtitle': 'सारथी ने माया का भेद जान लिया।',
        'alert.samarpita.title': '{n} समर्पित!',
        'alert.samarpita10.subtitle': 'प्रथम मील का पत्थर — समर्पण का मार्ग खुला।',
        'alert.samarpita25.subtitle': 'शाबाश! निष्काम कर्म जारी रखें।',
        'alert.samarpita50.subtitle': 'अद्भुत! पूर्ण वैराग्य की ओर।',
        'alert.chakravaata.title': 'चक्रवात निकट',
        'alert.chakravaataShankha.subtitle': 'Y दबाएँ — शंख-ध्वनि से नष्ट करें!',
        'alert.chakravaataNone.subtitle': 'शंख संग्रह करें — अभी सुरक्षा नहीं।',
        'alert.drishti.title': 'दृष्टि अवरुद्ध',
        'alert.drishtiVisionb.subtitle': 'B दबाएँ — ज्योति से अंधकार भगाएँ।',
        'alert.drishtiNone.subtitle': 'ज्योति संग्रह करें — पाप का अंधकार बढ़ा।',
        'alert.praarabdhaBhoga.title': 'एक प्रारब्ध भोग लिया',
        'alert.praarabdhaBhoga.subtitle': '{n} शेष।',
        'alert.praarabdhaMukta.title': 'प्रारब्ध से मुक्ति',
        'alert.praarabdhaMukta.subtitle': 'पूर्ण भोग संपन्न!',
        'alert.gamepad.title': 'गेमपैड जुड़ा',
        'alert.gamepad.subtitle': 'नियंत्रण सक्रिय।',
        'alert.paused.title': 'खेल स्तम्भित',
        'alert.paused.subtitle': 'ध्यान भटका, टैब बदला गया।',
        'alert.bandhanaPunyaMukta.title': 'पुण्य-बंधन मुक्त',
        'alert.bandhanaPunyaMukta.subtitle': 'शुभ कर्म भस्म — चित्त निर्मल हुआ।',
        'alert.bandhanaPunyaShesha.title': 'पुण्य-बंधन',
       'alert.bandhanaPunyaShesha.subtitle': '{n} शेष — नाम-जाप जारी रखें।',
        'alert.bandhanaPaapaMukta.title': 'पाप-बंधन मुक्त',
        'alert.bandhanaPaapaMukta.subtitle': 'अशुभ कर्म भस्म — आत्मा शुद्ध हुई।',
        'alert.bandhanaPaapaShesha.title': 'पाप-बंधन',
        'alert.bandhanaPaapaShesha.subtitle': '{n} शेष — ५ नाम और चाहिए।',
        'alert.kripaSamarpita.title': 'कृपा',
        'alert.kripaSamarpita.subtitle': 'सारथी के सभी सांसारिक पुण्य-पाप समर्पित हुए।',
        'alert.kripaSimple.title': 'कृपा प्राप्त हुई',
        'alert.kripaSimple.subtitle': '',
        'alert.shankhaPrapta.title': 'शंख प्राप्त',
        'alert.shankhaPrapta.subtitle': 'विक्षेप-शमन हेतु सुरक्षित रखें।',
        'alert.jyotiPrapta.title': 'ज्योति प्राप्त',
        'alert.jyotiPrapta.subtitle': 'B दबाकर अंधकार में प्रकाश फैलाएँ।',
        'alert.errNaamaAbsent.title': 'नाम संग्रह नहीं',
        'alert.errNaamaAbsent.subtitle': 'नाम जाप के लिए नाम की आवश्यकता है!',
        'alert.errShankhaAbsent.title': 'शंख-शक्ति समाप्त',
        'alert.errShankhaAbsent.subtitle': 'पहले शंख संग्रह करें।',
        'alert.errVisionbAbsent.title': 'ज्योति-शक्ति समाप्त',
        'alert.errVisionbAbsent.subtitle': 'पहले ज्योति संग्रह करें।',
        'alert.errSamarpanaPhase.title': 'समर्पण अस्वीकृत',
        'alert.errSamarpanaPhase.subtitle': "नाम समर्पण केवल 'अंतिम चरण' में संभव है।",
        'alert.errSamarpanaNoNaam.title': 'समर्पण अस्वीकृत',
        'alert.errSamarpanaNoNaam.subtitle': 'समर्पण हेतु नाम शेष नहीं है।',
        'alert.errSamarpanaTunnel.title': 'समर्पण अस्वीकृत',
        'alert.errSamarpanaTunnel.subtitle': 'नाम समर्पण करने के लिए आपको भक्ति-मार्ग के अंदर होना चाहिए।',
        'alert.errPraarabdhaMax.title': 'प्रारब्ध सीमा',
        'alert.errPraarabdhaMax.subtitle': 'अधिकतम {n} — नया बोझ असंभव।',              
        // ── पुनर्जन्म ──
        'alert.punarjanmaApavitra.title': 'अपवित्र पुनर्जन्म',
        'alert.punarjanmaApavitra.subtitle': 'कर्म असंतुलित रह गया, चक्र जारी है...',
        'alert.punarjanmaPavitra.title': 'पवित्र पुनर्जन्म',
        'alert.punarjanmaPavitra.subtitle': 'कर्म शुद्ध था, परंतु यात्रा अधूरी रही।',
        'alert.punarjanmaNaya.title': 'पवित्र पुनर्जन्म',
        'alert.punarjanmaNaya.subtitle': 'नया सफर शुरू होता है।',
        'alert.kripaAtirikta.title': 'अतिरिक्त कृपा',
        'alert.kripaAtirikta.subtitle': 'कृपा लेकर नए जीवन में प्रवेश!',
        'alert.prathamaJanma.title': 'प्रथम जन्म',
        'alert.prathamaJanma.subtitle': 'आत्मा-यात्रा का शुभारम्भ।',

        // ── क्रियाएँ ──
        'alert.naamaSumirana.title': 'नाम सुमिरन',
        'alert.naamaSumirana.subtitle': 'शुद्धिकरण...',
        'alert.vikshepa.title': 'विक्षेप',
        'alert.vikshepa.subtitle': 'चक्रवात ने रथ को झकझोरा!',
        'alert.paapaPrapta.title': 'पाप कमाया',
        'alert.paapaPrapta.subtitle': 'अशुभ कर्म का आघात!',
        'alert.ashuvha.title': 'पाप-प्रहार',
        'alert.ashuvha.subtitle': 'अशुभ कर्म से रथ आहत हुआ!',
        'alert.punyaPrapta.title': 'पुण्य कमाया',
        'alert.punyaPrapta.subtitle': 'सारथी के मन ने अच्छे कर्म स्वीकार किए।',
        'alert.naamaSamarpita.title': 'नाम समर्पित',
        'alert.naamaSamarpita.subtitle': '+{n} मिले।',
        'alert.vairaagya.title': 'वैराग्य',
        'alert.vairaagya.subtitle': 'सारथी ने पुण्य का प्रलोभन ठुकराया।',
        'alert.shankhaNaada.title': 'शंख-ध्वनि',
        'alert.shankhaNaada.subtitle': 'श्वेत प्रकाश फैल रहा है...',
        'alert.shankhaChakra.title': 'शंख-ध्वनि',
        'alert.shankhaChakra.subtitle': 'चक्रवात समर्पित हुआ।',
        'alert.jyotiJali.title': 'ज्योति जली',
        'alert.jyotiJali.subtitle': 'पाप-अंधकार में प्रकाश फैल रहा है...',
        'alert.brahmandaKshitija.title': 'ब्रह्मांडीय क्षितिज',
        'alert.brahmandaKshitija.subtitle': 'समय स्थिर है — निर्णय का क्षण।',

        // ── शास्त्र-वचन (E-1: मूल देवनागरी अपरिवर्तित) ──
        'alert.naamaJapa.title': 'नाम जपत मंगल दिसि दसहूँ॥',
        'alert.naamaJapa.subtitle': '— रामचरितमानस',        
        // ── गुरु-दीक्षा (Tutorial) ──
        // ⚠️ श्लोक स्वयं यहाँ नहीं — वे tutorial.js में मूल देवनागरी
        //    में रहते हैं और कभी अनूदित नहीं होते (नियम E-1)।
        //    यहाँ केवल स्रोत, अन्वयार्थ, निर्देश और संकेत हैं।

        'tutorial.move.credit': '— भगवद्गीता ६.५',
        'tutorial.move.meaning': '',
        'tutorial.move.task': '☸️ अपनी लगाम 🪢 (मन) को खींचो और इंद्रियों को नियंत्रित करो।\n W/D or arrow keys ⬅️ ➡️',
        'tutorial.move.hint': 'आत्मा का उद्धार स्वयं आत्मा करे।',

        'tutorial.maya.credit': '— योगवासिष्ठ',
        'tutorial.maya.meaning': ' नाम जपत मंगल दिसि दसहूँ।',
        'tutorial.maya.task': 'ऊपर से गिरती माया-\n🌿 पुण्य: अच्छे कर्म — सुखद, परंतु बंधन।\n🥀 पाप: बुरे कर्म — आघात + दृष्टि-भ्रम।\n🐚 शंख (चक्रवात-शमन) : Y | GAMEPAD Y: शंख-ध्वनि से माया-चक्रवात नष्ट करें।\n🪔 ज्योति (दृष्टि-प्रकाश) : B | GAMEPAD B: पाप-अंधकार में दृष्टि पुनः प्राप्त करें।\nॐ Naama: The greatest aid in attaining Moksha.\n✋ कृपा: २० नाम पर १ कृपा। कृपा बढ़ने से पाप-माया घटती है।\n🌀 चक्रवात: संसार का भ्रम-तूफ़ान — 160px range में player को स्वयं की ओर खींचता है। अन्य शुभ/अशुभ माया को भी खींचता है।',
        'tutorial.maya.hint': 'माया पहचानना — पहला कदम है।',

        'tutorial.jaapa.credit': '— रामचरितमानस',
        'tutorial.jaapa.meaning': '',
        'tutorial.jaapa.task': '📿 नाम-जाप करो।\nकीबोर्ड: SPACE | Gamepad: RT\n(नाम संग्रह होने पर ही काम करेगा)',
        'tutorial.jaapa.hint': 'नाम ही रक्षा करता है — बार-बार जपो।',

        'tutorial.tunnel.credit': '— भगवद्गीता १८.५५',
        'tutorial.tunnel.meaning': '',
        'tutorial.tunnel.task': 'स्क्रीन के मध्य में चमकता भक्ति-मार्ग दिखेगा।\nउसमें प्रवेश करो।',
        'tutorial.tunnel.hint': 'भक्ति-मार्ग में नाम-समर्पण (↑) संभव होता है।',

        'tutorial.praarabdha.credit': '— स्कन्द पुराण',
        'tutorial.praarabdha.meaning': '',
        'tutorial.praarabdha.task': '📜 प्रारब्ध भोगना ही पड़ता है — टाला नहीं जा सकता।\nमृत्यु पर प्रारब्ध +१ जुड़ता है। धैर्य रखो।\n\n"ENTER" दबाओ — यात्रा शुरू हो!',
        'tutorial.praarabdha.hint': 'पुण्य, नाम, और समर्पण से मोक्ष मिलता है।',

        // ── पाप-माया (संदर्भ-दीक्षा) — श्लोक tutorial.js में, यहाँ केवल स्रोत/निर्देश ──
        'tutorial.paapa.credit': '— भगवद्गीता ३.३७',
        'tutorial.paapa.meaning': '',
        'tutorial.paapa.task': 'यह 🥀 पाप-माया है — इंद्रिय-घोड़े इसकी ओर खिंच रहे हैं।\nइससे बचो, अन्यथा टकराने पर पाप-कर्म बंधेगा। ३ पाप होने पर दृष्टि अवरुद्ध होगी।\n५ नाम संचित हों तो टकराव या नाम-जाप (SPACE) की वलय इसे समर्पित कर देती है।',
        'tutorial.paapa.hint': 'पाप भस्म करने को ५ नाम चाहिए — नाम ही रक्षा है।',

        // ── पुण्य-माया (संदर्भ-दीक्षा) — श्लोक tutorial.js में, यहाँ केवल स्रोत/निर्देश ──
        'tutorial.punya.credit': '— भगवद्गीता ९.२१',
        'tutorial.punya.meaning': '',
        'tutorial.punya.task': 'यह 🌿 पुण्य-माया है — इंद्रिय-घोड़े इसकी ओर खिंच रहे हैं।\nटकराने पर सिर के ऊपर हरा काउंटर (पुण्य +N) ३ सेकंड चलेगा।\n⏳ इसी बीच S | Gamepad: X दबाकर पुण्य छोड़ दो — यही वैराग्य है।\nन छोड़ा तो पुण्य जुड़ेगा — सुखद, परंतु बंधन।',
        'tutorial.punya.hint': 'पुण्य का भोग भी बंधन है — ३ सेकंड में छोड़ना ही वैराग्य है।',        

        // ── नाम-माया (संदर्भ-दीक्षा) — श्लोक tutorial.js में, यहाँ केवल स्रोत/निर्देश ──
        'tutorial.naama.credit': '— भगवद्गीता १०.२५',
        'tutorial.naama.meaning': '',
        'tutorial.naama.task': 'यह ॐ नाम-माया है — इंद्रिय-घोड़े इसकी ओर खिंच रहे हैं।\nटकराने पर नाम संचित होगा।\n📿 नाम-जाप: SPACE | Gamepad: RT (नाम संग्रह होने पर ही काम करेगा)\n५ नाम संचित हों तो जाप की वलय 🥀 पाप-माया को समर्पित कर देती है।',
        'tutorial.naama.hint': 'नाम ही रक्षा करता है — संचय करो, जपो।',

        // ── कृपा-माया (संदर्भ-दीक्षा) — श्लोक tutorial.js में, यहाँ केवल स्रोत/निर्देश ──
        'tutorial.kripa.credit': '— भगवद्गीता १८.६६',
        'tutorial.kripa.meaning': '',
        'tutorial.kripa.task': 'यह ✋ कृपा-माया है — इंद्रिय-घोड़े इसकी ओर खिंच रहे हैं।\nयह दुर्लभ है — टकराकर इसे ग्रहण करो।\n🙏 पुण्य/पाप का बंधन हो तो कृपा उसे समर्पित कर देती है (कृपा खर्च होती है)।\nबंधन न हो तो कृपा जमा होती है — और कृपा बढ़ने से पाप-माया घटती है।',
        'tutorial.kripa.hint': 'कृपा से ही सब बंधन कटते हैं — शरण में रहो।',

        // ── ज्योति-माया (संदर्भ-दीक्षा) — श्लोक tutorial.js में, यहाँ केवल स्रोत/निर्देश ──
        'tutorial.jyoti.credit': '— भगवद्गीता १०.११',
        'tutorial.jyoti.meaning': '',
        'tutorial.jyoti.task': 'यह 🪔 ज्योति-माया है — इंद्रिय-घोड़े इसकी ओर खिंच रहे हैं।\nटकराने पर ज्योति संग्रहित होती है।\n३ पाप होने पर दृष्टि अवरुद्ध हो जाती है (पाप-अंधकार)।\n🪔 तब B | Gamepad: B दबाकर ज्योति जलाओ — अंधकार में प्रकाश फैलेगा।\nज्योति संग्रह न हो तो B काम नहीं करेगा।',
        'tutorial.jyoti.hint': 'पाप का अंधकार ज्योति से कटता है — पहले संग्रह करो, फिर जलाओ।',

        // ── शंख-माया (संदर्भ-दीक्षा) — श्लोक tutorial.js में, यहाँ केवल स्रोत/निर्देश ──
        'tutorial.shankha.credit': '— भगवद्गीता १.१९',
        'tutorial.shankha.meaning': '',
        'tutorial.shankha.task': 'यह 🐚 शंख-माया है — इंद्रिय-घोड़े इसकी ओर खिंच रहे हैं।\nटकराने पर शंख संग्रहित होता है।\n🌀 चक्रवात निकट आए तो Y | Gamepad: Y दबाओ — शंख-ध्वनि से वह नष्ट (समर्पित) होगा।\nन रोका तो चक्रवात रथ को झकझोर देगा (विक्षेप)।\nशंख संग्रह न हो तो Y काम नहीं करेगा।',
        'tutorial.shankha.hint': 'विक्षेप का शमन शंख-ध्वनि से होता है — पहले संग्रह करो, फिर बजाओ।',

        // ── चक्रवात (संदर्भ-दीक्षा) — श्लोक tutorial.js में, यहाँ केवल स्रोत/निर्देश ──
        'tutorial.chakravaata.credit': '— भगवद्गीता २.६७',
        'tutorial.chakravaata.meaning': '',
        'tutorial.chakravaata.task': 'यह 🌀 चक्रवात है — पास आने पर यह रथ को अपनी ओर खींचता है।\nसीधी टक्कर हुई तो रथ झकझोर उठेगा (विक्षेप) और पाप +१ होगा।\n📿 नाम-जाप (SPACE | Gamepad: RT) की वलय इसे नष्ट करती है — नाम-मार्ग।\n🐚 नाम न हो तो Y | Gamepad: Y — शंख-ध्वनि से नष्ट करें (यंत्र-मार्ग)।',
        'tutorial.chakravaata.hint': 'चक्रवात विक्षेप है — नाम से या शंख से उसका शमन करो।',

        // 🥀 पाप-माया का प्रथम आकर्षण — event-triggered कार्ड (केवल एक बार)
        'tutorial.paapaMaya.credit': '— भगवद्गीता ७.१४',
        'tutorial.paapaMaya.meaning': '',
        'tutorial.paapaMaya.task': '🥀 पाप-माया तुम्हें अपनी ओर खींच रही है!\\n🪢 लगाम से दिशा बदलो और दूर हटो।\\n📿 नाम-जाप करो — २० नाम पर १ ✋ कृपा; कृपा बढ़ने से पाप-माया घटती है।\\n🪔 छू लिया तो दृष्टि-भ्रम होगा — ज्योति (B) से दृष्टि लौटाओ।',
        'tutorial.paapaMaya.hint': 'माया दुरत्यया है — शरणागति (नाम) ही उसे तरने का मार्ग है।',
        
        // ── अंत-स्क्रीन (End screens) ──
        // ⚠️ केवल पाठ — CSS/styles code में रहते हैं, यहाँ कभी नहीं।

        // प्रलय (स्वैच्छिक रथ-त्याग)
        'end.pralaya.title': '🌊 प्रलय 🌊',
        'end.pralaya.lead': 'यात्रा रद्द:',
        'end.pralaya.line1': 'सारथी ने रथ को बीच में ही छोड़ दिया।',
        'end.pralaya.stats': 'चित्त की अवस्था: पुण्य: {punya} | पाप: {paap}',
        'end.pralaya.line2': 'आत्मा अप्रकट अंधकारमय स्थान में फंसी रहती है।',
        'end.pralaya.line3': 'अतः, घोड़े आत्मा को संसार में एक नए शरीर की ओर खींच ले जाते हैं।',

        // मोक्ष
        'end.moksha.title': '🕉️ मोक्ष 🕉️',
        'end.moksha.line1': 'आपको पुनः जन्म लेने की आवश्यकता नहीं है। यह संसार एक माया जाल है, जिससे आपने अंततः मुक्ति पा ली है।',
        'end.moksha.line2': 'आपने जन्म-मरण के इस खेल पर विजय प्राप्त कर ली है।',
        'end.moksha.heading': 'गुणों और कर्मों से परे',
        'end.moksha.line3': 'अद्भुत अनुभूति! सारथी ने इंद्रियों रूपी घोड़ों को स्थिर रखा और मन को पूर्णतः आसक्ति मुक्त कर दिया।',

        // पुनर्जन्म
        'end.rebirth.title': 'संसार में पुनर्जन्म',
        'end.rebirth.lead': 'मोह की लगाम:',
        'end.rebirth.paap': 'आपके ({n}) पापों ने सारथी को अंधा कर दिया।',
        'end.rebirth.punya': 'आपके ({n}) पुण्यों में मन आसक्त हो गया।',
        'end.rebirth.line1': 'घोड़े आत्मा को नए शरीर की ओर ले जाते हैं।',

        // साझा
        // ── HUD canvas text ──
        'hud.finalPhase':          'अंतिम चरण',
        'hud.punyaTimerLabel':     'पुण्य +',
        'hud.praarabdhaTimerLabel': 'प्रारब्ध {n} शेष',
        // ── Footer / HUD tooltips ──
        'hud.muteToggleTip':      'पृष्ठभूमि ध्वनि म्यूट/अनम्यूट करें',
        'hud.shaashtraHelpTip':   'शास्त्र पढ़ें (खेल की जानकारी)',
        'hud.modeCheckingLabel':  '⏳ जाँच रहे हैं...',
        'hud.modeCheckingTip':    'तत्परता की जाँच हो रही है...',
        'hud.modeHigh':           '🟢 उच्च मोड',
        'hud.modeLow':            '🟡 निम्न मोड',
        'hud.modeHighTip':        'सभी संसाधन सफलतापूर्वक लोड हुए — पूर्ण अनुभव सक्रिय',
        'hud.modeLowTip':         'कुछ ध्वनि-संसाधन लोड नहीं हो सके (धीमा नेट/पुराना डिवाइस) — मूल अनुभव सक्रिय, खेल पूर्णतः खेलने-योग्य है',                       
        'hud.musicVolumeTip':     'संगीत वॉल्यूम',
        // ── Stat badges के tooltips (ऊपरी HUD पट्टी) ──
        'stat.punya':   'पुण्य',
        'stat.paap': 'पाप',
        'stat.praarabdha': 'प्रारब्ध',
        'stat.naama': 'नाम',
        'stat.kripa': 'कृपा',
        'stat.shankha': 'शंख',
        'stat.jyoti': 'ज्योति',
        'stat.samarpita': 'समर्पित',
        'stat.samayaGatee': 'समय गति',
        'stat.shareeraGatee': 'शरीर गति',
        'stat.swaansa':  'श्वास',
        'stat.samaya':  'समय',
        'stat.punarjanma': 'पुनर्जन्म',
        'stat.chetana':  'चेतना',
        'stat.drishti':  'दृष्टि',
        'stat.poornaSamarpana': 'पूर्ण समर्पण',
        'shaashtra.closeTip':  'बंद करें',
        'hud.gyroEnableTip':  'झुकाव-संचालन सक्रिय करें',        
        // ── notify overlay ──
        'notify.praarabdhaMukta':   '📜🔥 मुक्त!',
        'notify.prathamaJanma':     '🌅 प्रथम जन्म',
        // ── end screens ──
        'end.punarjanmaLabel':     'पुनर्जन्म:',
        'end.moksha.samayaLabel':  'मोक्ष 🌿',
        'end.restartHint':         "'R' दबाएं जीवन रथ को पुनः आरंभ करने के लिए",
        'end.punarjanmaBtn':       '♻️ पुनर्जन्म',
        // ── शास्त्र-ग्रंथ (navigation) ──
        'shaashtra.next': 'अगला  [ {page} / {total} ]',
        'shaashtra.prev': 'पिछला  [ {page} / {total} ]',
        'gyro.title':     'झुकाव-संचालन',
        'gyro.switchTouch': '◀ ▶ संचालन',
        'gyro.recalibrate': 'पुनः-शून्य करें',
        'alert.gyroEnabled.title':    'झुकाव-संचालन सक्रिय',
        'alert.gyroEnabled.subtitle': 'device झुकाकर रथ चलाएँ।',
        'alert.gyroDenied.title':     'अनुमति अस्वीकृत',
        'alert.gyroDenied.subtitle':  'device settings में sensor अनुमति दें।',
        'alert.gyroCalibrate.title':    'पुनः-शून्य किया',
        'alert.gyroCalibrate.subtitle': 'वर्तमान झुकाव तटस्थ माना गया।',
        'alert.gyroStopped.title':    'झुकाव-संचालन बंद',
        'alert.gyroStopped.subtitle': 'झुकाव-संचालन निष्क्रिय किया गया।',        
    }, 
    en: {
        'start.title': 'MOKSHA',
        'start.description': 'Break free from the cycle of life and death.\nAre you ready?',
        'start.button': 'START GAME',
        'start.switchLabel': 'Switch game language',
        'start.status': 'English selected',
        'start.pageTitle': 'Moksha',
        'start.pageDescription': 'Moksha - Break free from the cycle of life and death.',
        'start.tutorialButton': '🕉️ Get Guru-diksha',
        'viraama.title':   '॥ PAUSED ॥',
        'viraama.resume':  'Keep Dreaming',
        'viraama.restart': 'New Dream',
        'viraama.home':    'Home',
        'viraama.homeConfirm': '⚠️ Sure? Karma-phala will be lost',
        'viraama.quit':    'Wake Up',        
        'shaashtra.title':   '॥ Shaastra ॥',
        'shaashtra.subtitle':'Knowledge of the Chariot',
        'tutorial.dismiss':'ENTER / TAP to continue',
        'tutorial.skip':     '✕ Skip',
        'tutorial.resolved': '✓  Moving on…',        
        'loading.text':    'Preparing the chariot...',
        'alert.samaya200.title': 'Samaya (time) is running out',
        'alert.samaya200.subtitle': 'Surrender soon.',
        'alert.samaya100Tunnel.title': 'Final phase',
        'alert.samaya100Tunnel.subtitle': 'Press W — offer Naama-Samarpana!',
        'alert.samaya100Path.title': 'Final phase',
        'alert.samaya100Path.subtitle': 'Enter the Bhakti path, then press W.',
        'alert.samaya100NoNaam.title': 'Final phase',
        'alert.samaya100NoNaam.subtitle': 'No Naama collected — gather ॐ!',
        'alert.chetana.title': 'Chetana awakened!',
        'alert.chetana.subtitle': 'The charioteer has seen through Maya.',
        'alert.samarpita.title': '{n} Samarpita!',
        'alert.samarpita10.subtitle': 'First milestone — the path of surrender opens.',
        'alert.samarpita25.subtitle': 'Well done! Keep acting without attachment.',
        'alert.samarpita50.subtitle': 'Remarkable! Moving toward complete Vairaagya.',
        'alert.chakravaata.title': 'Chakravata (storm) near',
        'alert.chakravaataShankha.subtitle': 'Press Y — destroy it with the Shankha!',
        'alert.chakravaataNone.subtitle': 'Gather a Shankha — you are unprotected.',
        'alert.drishti.title': 'Vision obscured',
        'alert.drishtiVisionb.subtitle': 'Press B — dispel the dark with Visionb.',
        'alert.drishtiNone.subtitle': 'Gather Visionb — the dark of Papa is growing.',
        'alert.praarabdhaBhoga.title': 'One Praarabdha endured',
        'alert.praarabdhaBhoga.subtitle': '{n} remaining.',
        'alert.praarabdhaMukta.title': 'Freed from Praarabdha',
        'alert.praarabdhaMukta.subtitle': 'The enduring is complete!',
        'alert.gamepad.title': 'Gamepad connected',
        'alert.gamepad.subtitle': 'Controls active.',
        'alert.paused.title': 'Game paused',
        'alert.paused.subtitle': 'Attention drifted, tab switched.',
        'alert.bandhanaPunyaMukta.title': 'Freed from Punya-bondage',
        'alert.bandhanaPunyaMukta.subtitle': 'Good karma burnt — the mind is clear.',
        'alert.bandhanaPunyaShesha.title': 'Punya-bondage',
        'alert.bandhanaPunyaShesha.subtitle': '{n} remaining — keep chanting the Naama.',
        'alert.bandhanaPaapaMukta.title': 'Freed from Papa-bondage',
        'alert.bandhanaPaapaMukta.subtitle': 'Inauspicious karma burnt — the soul is pure.',
        'alert.bandhanaPaapaShesha.title': 'Papa-bondage',
        'alert.bandhanaPaapaShesha.subtitle': '{n} remaining — 5 more Naama needed.',
        'alert.kripaSamarpita.title': 'Blessing (grace)',
        'alert.kripaSamarpita.subtitle': 'All worldly Punya and Papa have been surrendered.',
        'alert.kripaSimple.title': 'Blessing received',
        'alert.kripaSimple.subtitle': '',  
        'alert.shankhaPrapta.title': 'Conch received',
        'alert.jyotiPrapta.title': 'Vision received',
        'alert.shankhaPrapta.subtitle': 'Keep it safe — it quells the Chakravata.',
        'alert.jyotiPrapta.subtitle': 'Press B to spread light in the darkness.',         
        'alert.errNaamaAbsent.title': 'Naama sanchit absent',
        'alert.errNaamaAbsent.subtitle': 'Naama-Japa requires collected Naama!',
        'alert.errShankhaAbsent.title': 'No Shankha left',
        'alert.errShankhaAbsent.subtitle': 'Gather a Shankha first.',
        'alert.errVisionbAbsent.title': 'No Visionb left',
        'alert.errVisionbAbsent.subtitle': 'Gather a Visionb first.',
        'alert.errSamarpanaPhase.title': 'Samarpana refused',
        'alert.errSamarpanaPhase.subtitle': 'Naama-Samarpana is possible only in the final phase.',
        'alert.errSamarpanaNoNaam.title': 'Samarpana refused',
        'alert.errSamarpanaNoNaam.subtitle': 'No Naama left to surrender.',
        'alert.errSamarpanaTunnel.title': 'Samarpana refused',
        'alert.errSamarpanaTunnel.subtitle': 'You must be inside the Bhakti path to surrender the Naama.',
        'alert.errPraarabdhaMax.title': 'Praarabdha limit',
        'alert.errPraarabdhaMax.subtitle': 'Maximum {n} — no further burden possible.',        

        // ── Rebirth ──
        'alert.punarjanmaApavitra.title': 'Impure Rebirth',
        'alert.punarjanmaApavitra.subtitle': 'Karma remained unbalanced; the cycle continues...',
        'alert.punarjanmaPavitra.title': 'Pure Rebirth',
        'alert.punarjanmaPavitra.subtitle': 'Karma was pure, but the journey stayed unfinished.',
        'alert.punarjanmaNaya.title': 'Pure Rebirth',
        'alert.punarjanmaNaya.subtitle': 'A new journey begins.',
        'alert.kripaAtirikta.title': 'Extra Blessing',
        'alert.kripaAtirikta.subtitle': 'Entering the new life carrying Blessing!',
        'alert.prathamaJanma.title': 'Prathama Janma',
        'alert.prathamaJanma.subtitle': 'Your soul-journey begins.',

        // ── Actions ──
        'alert.naamaSumirana.title': 'Naama-Sumirana',
        'alert.naamaSumirana.subtitle': 'Purifying...',
        'alert.vikshepa.title': 'Vikshepa (disturbance)',
        'alert.vikshepa.subtitle': 'The Chakravata shook the chariot!',
        'alert.paapaPrapta.title': 'Papa gained',
        'alert.paapaPrapta.subtitle': 'The strike of inauspicious karma!',
        'alert.punyaPrapta.title': 'Punya gained',
        'alert.punyaPrapta.subtitle': "The charioteer's mind accepted good deeds.",
        'alert.ashuvha.title': 'Papa strikes',
        'alert.ashuvha.subtitle': 'The chariot was struck by inauspicious karma!',
        'alert.naamaSamarpita.title': 'Poorna surrendered',
        'alert.naamaSamarpita.subtitle': '+{n} received.',
        'alert.vairaagya.title': 'Vairaagya (detachment)',
        'alert.vairaagya.subtitle': 'The charioteer refused the lure of Punya.',
        'alert.shankhaNaada.title': 'Shankha-nada',
        'alert.shankhaNaada.subtitle': 'White light is spreading...',
        'alert.shankhaChakra.title': 'Shankha-nada',
        'alert.shankhaChakra.subtitle': 'The Chakravata was surrendered.',
        'alert.jyotiJali.title': 'Visionb lit',
        'alert.jyotiJali.subtitle': 'Light is spreading in the dark of Papa...',
        'alert.brahmandaKshitija.title': 'Cosmic horizon',
        'alert.brahmandaKshitija.subtitle': 'Time stands still — the moment of decision.',

        // ── Śastra-vacana (E-1: मूल देवनागरी अपरिवर्तित; subtitle = अन्वयार्थ) ──
        'alert.naamaJapa.title': 'Naama japata mantala disi dasahun ॥',
        'alert.naamaJapa.subtitle': '— Raamacharitmaanasa',        
        // ── Tutorial (Guru-dīkṣa) ──
        // ⚠️ श्लोक tutorial.js में मूल देवनागरी में रहते हैं — यहाँ केवल
        //    अन्वयार्थ (word-order meaning), व्याख्या नहीं। कोई पद न छूटे,
        //    कोई भाव न जुड़े।

        'tutorial.move.credit': '— Bhagavad Gita 6.5',
        'tutorial.move.meaning': 'Let one lift oneself by oneself; let one not degrade oneself.',
        'tutorial.move.task': 'Pull the reins 🪢 of your mind and control your senses.\n w/D arrow keys ⬅️ ➡️',
        'tutorial.move.hint': 'Let the self be uplifted by the self.',

        'tutorial.maya.credit': '— Yogavashishtha',
        'tutorial.maya.meaning': 'This universe is a prison of Maya; it deludes the entire world.',
        'tutorial.maya.task': 'Collect/Dedicate floating Karma Maya-\n🌿 Punya: Good karma — pleasant, yet bondage..\n🥀 Paapa: Bad karma — a strike, and clouded vision.\n🐚 Shankha (quells the storm) : Y | GAMEPAD Y: Destroy the Maya-Chakravaata with the sound of the conch.\n🪔 Jyoti (light of sight) : B | GAMEPAD B: Regain vision in the darkness of Paapa.\nॐ Naama (self-remembrance): The pure energy that burns Praarabdha to ash.\n✋ Kripa: 1 Kripa for every 20 Naama. As Kripa grows, the Maya of Paapa wanes.\n🌀 Chakravaata: The storm of Samsara — pulls the player toward itself within a 160px range. Also drags nearby Shuvha and Ashuvha Maya into its vortex.',
        'tutorial.maya.hint': 'Recognising Maya — that is the first step.',

        'tutorial.jaapa.credit': '— Raamacharitmaanasa',
        'tutorial.jaapa.meaning': 'Naama jaapa brings auspiciousness in all ten directions.',
        'tutorial.jaapa.task': '📿 Chant the Naama.\nKeyboard: SPACE | Gamepad: RT\n(works only when Naama has been collected)',
        'tutorial.jaapa.hint': 'The Naama alone protects — chant it again and again.',

        'tutorial.tunnel.credit': '— Bhagavad Gita 18.55',
        'tutorial.tunnel.meaning': 'Through Bhakti one knows Me in truth — what I am and how great I am.',
        'tutorial.tunnel.task': 'A glowing Bhakti path appears in the middle of the screen.\nEnter it.',
        'tutorial.tunnel.hint': 'Naama-Samarpana (↑) is possible within the Bhakti path.',

        'tutorial.praarabdha.credit': '— Skanda Purana',
        'tutorial.praarabdha.meaning': 'Papa wanes through enduring; impurity wanes through tapas.',
        'tutorial.praarabdha.task': '📜 Praarabdha must be endured — it cannot be avoided.\nOn death, Praarabdha increases by 1. Be patient.\n\nPress "ENTER" — let the journey begin!',
        'tutorial.praarabdha.hint': 'Moksha comes through Punya, Naama, and Samarpana.',

        // ── Paapa Maya (contextual guidance) ──
        'tutorial.paapa.credit': '— Bhagavad Gita 3.37',
        'tutorial.paapa.meaning': 'It is desire, it is anger, born of rajas — all-devouring, greatly sinful. Know this as the enemy here.',
        'tutorial.paapa.task': 'This is 🥀 Paapa Maya — the senses are being pulled toward it.\nAvoid it, or a collision will bind Paapa karma. At 3 Paapa your vision is obscured.\nWith 5 Naama, a collision or the Naama-Japa ring surrenders it.',
        'tutorial.paapa.hint': 'Burning Paapa takes 5 Naama — Naama alone protects.',

        // ── Punya Maya (contextual initiation) — shloka lives in tutorial.js ──
        'tutorial.punya.credit': '— Bhagavad Gita 9.21',
        'tutorial.punya.meaning': 'Having enjoyed the vast heaven, when their merit is exhausted, they re-enter the mortal world.',
        'tutorial.punya.task': 'This is 🌿 Punya Maya — the senses are being pulled toward it.\nOn contact, a green counter (Punya +N) runs for 3 seconds above you.\n⏳ Press S | Gamepad: X within that time to let the Punya go — that is Vairaagya.\nIf you hold on, the Punya binds — pleasant, yet bondage.',
        'tutorial.punya.hint': 'Enjoying Punya is itself bondage — letting go within 3 seconds is Vairaagya.',        

        // ── Naama Maya (contextual initiation) — shloka lives in tutorial.js ──
        'tutorial.naama.credit': '— Bhagavad Gita 10.25',
        'tutorial.naama.meaning': 'Among sacrifices, I am the sacrifice of silent chanting (Japa).',
        'tutorial.naama.task': 'This is ॐ Naama Maya — the senses are being pulled toward it.\nOn contact, Naama is gathered.\n📿 Chant the Naama (Naama-Jaapa): SPACE | Gamepad: RT (works only once Naama is gathered)\nWith 5 Naama gathered, the Jaapa ring surrenders Paapa Maya.',
        'tutorial.naama.hint': 'Naama alone protects — gather it, chant it.',

        // ── Kripa Maya (contextual initiation) — shloka lives in tutorial.js ──
        'tutorial.kripa.credit': '— Bhagavad Gita 18.66',
        'tutorial.kripa.meaning': 'Abandon all duties and take refuge in Me alone; I shall free you from all sins — do not grieve.',
        'tutorial.kripa.task': 'This is ✋ Kripa Maya — the senses are being pulled toward it.\nIt is rare — collect it by touching it.\n🙏 If you carry bondage (Punya/Paapa), Kripa surrenders it (Kripa is spent).\nIf you carry none, Kripa is stored — and as Kripa grows, Paapa Maya wanes.',
        'tutorial.kripa.hint': 'Grace alone cuts every bond — stay in refuge.',

        // ── Jyoti Maya (contextual initiation) — shloka lives in tutorial.js ──
        'tutorial.jyoti.credit': '— Bhagavad Gita 10.11',
        'tutorial.jyoti.meaning': 'Out of compassion for them, I destroy the darkness born of ignorance with the shining lamp of knowledge.',
        'tutorial.jyoti.task': 'This is 🪔 Jyoti Maya — the senses are being pulled toward it.\nOn contact, Jyoti is gathered.\nWith 3 Paapa your vision is obscured (the dark of Paapa).\n🪔 Then press B | Gamepad: B to light the Jyoti — light spreads in the dark.\nWithout gathered Jyoti, B does nothing.',
        'tutorial.jyoti.hint': 'The dark of Paapa is cut by Jyoti — gather first, then light it.',

        // ── Shankha Maya (contextual initiation) — shloka lives in tutorial.js ──
        'tutorial.shankha.credit': '— Bhagavad Gita 1.19',
        'tutorial.shankha.meaning': 'That tumultuous sound, echoing through sky and earth, shattered the hearts of the sons of Dhritarashtra.',
        'tutorial.shankha.task': 'This is 🐚 Shankha Maya — the senses are being pulled toward it.\nOn contact, a Shankha is gathered.\n🌀 When a Chakravaata (storm) draws near, press Y | Gamepad: Y — the conch sound destroys it.\nIf you leave it, the chariot is shaken (Vikshepa).\nWithout a gathered Shankha, Y does nothing.',
        'tutorial.shankha.hint': 'The conch sound quells Vikshepa — gather first, then sound it.',

        // ── Chakravaata (contextual initiation) — shloka lives in tutorial.js ──
        'tutorial.chakravaata.credit': '— Bhagavad Gita 2.67',
        'tutorial.chakravaata.meaning': 'The mind that follows the roaming senses carries away his wisdom, as the wind carries a boat on the water.',
        'tutorial.chakravaata.task': 'This is 🌀 Chakravaata — when near, it pulls the chariot toward it.\nA direct hit shakes the chariot (Vikshepa) and adds +1 Paapa.\n📿 The Naama-Jaapa ring (SPACE | Gamepad: RT) destroys it — the Naama path.\n🐚 No Naama? Press Y | Gamepad: Y — the conch sound destroys it (the Yantra path).',
        'tutorial.chakravaata.hint': 'Chakravaata is Vikshepa — quell it with Naama or the conch.',

        // 🥀 First Paapa-Maya pull — event-triggered card (shown once)
        'tutorial.paapaMaya.credit': '— Bhagavad Gita 7.14',
        'tutorial.paapaMaya.meaning': 'This divine Maya of Mine, woven of the gunas, is hard to cross; those who take refuge in Me alone cross beyond it.',
        'tutorial.paapaMaya.task': '🥀 Paapa-Maya is pulling you in!\\n🪢 Steer with the reins and move away.\\n📿 Chant the Naama (Naama-Jaapa) with SPACE | Gamepad: RT — 1 ✋ Kripa per 20 Naama; as Kripa grows, 🥀 Paapa-Maya  wanes.\\n If it touches you, your vision clouds — use 🪔 Jyoti (B) to restore it.',
        'tutorial.paapaMaya.hint': 'Maya is hard to cross — taking refuge in the Naama is the way across.',        

        // ── End screens ──
        'end.pralaya.title': '🌊 WOKE UP 🌊',
        'end.pralaya.lead': 'Journey abandoned:',
        'end.pralaya.line1': 'The charioteer let go of the chariot midway.',
        'end.pralaya.stats': 'State of mind — Punya: {punya} | Papa: {paap}',
        'end.pralaya.line2': 'The soul stays caught in an unmanifest, darkened place.',
        'end.pralaya.line3': 'And so the horses drag the soul toward a new body in the world.',

        'end.moksha.title': '🕉️ MOKSHA 🕉️',
        'end.moksha.line1': 'You need not be born again. This world is a net of Maya, and from it you have at last found release.',
        'end.moksha.line2': 'You have won this game of birth and death.',
        'end.moksha.heading': 'Beyond the gunas and beyond karma',
        'end.moksha.line3': 'A rare realisation! The charioteer held the horses of the senses still, and freed the mind wholly from attachment.',

        'end.rebirth.title': 'Rebirth in the world',
        'end.rebirth.lead': 'The reins of Moha (delusion):',
        'end.rebirth.paap': 'Your ({n}) Papa blinded the charioteer.',
        'end.rebirth.punya': 'The mind grew attached to your ({n}) Punya.',
        'end.rebirth.line1': 'The horses carry the soul toward a new body.',

        // ── HUD canvas text ──
        'hud.finalPhase':          'Final Phase',
        'hud.punyaTimerLabel':     'Punya +',
        'hud.praarabdhaTimerLabel': 'Praarabdha {n} remaining',
        // ── Footer / HUD tooltips ──
        'hud.muteToggleTip':      'Mute/Unmute background music',
        'hud.shaashtraHelpTip':   'Read the Shaashtra (game guide)',
        'hud.modeCheckingLabel':  '⏳ Checking...',
        'hud.modeCheckingTip':    'Checking device readiness...',
        'hud.modeHigh':           '🟢 High Mode',
        'hud.modeLow':            '🟡 Low Mode',
        'hud.modeHighTip':        'All resources loaded successfully — full experience active',
        'hud.modeLowTip':         'Some audio resources could not load (slow network/older device) — core experience active, the game is fully playable',                        
        'hud.musicVolumeTip':     'Music volume',
        // ── Stat badges के tooltips (ऊपरी HUD पट्टी) ──
        'stat.punya':             'Punya',
        'stat.paap':              'Papa',
        'stat.praarabdha':        'Praarabdha',
        'stat.naama':             'Naama',
        'stat.kripa':             'Kripa',
        'stat.shankha':           'Shankha',
        'stat.jyoti':             'Jyoti',
        'stat.samarpita':         'Samarpita',
        'stat.samayaGatee':       'Samaya Gati',
       'stat.shareeraGatee':     'Shareera Gati',
        'stat.swaansa':           'Swaansa',
        'stat.samaya':            'Samaya',
        'stat.punarjanma':        'Punarjanma',
        'stat.chetana':           'Chetana',
        'stat.drishti':           'Drishti',
        'stat.poornaSamarpana':   'Poorna Samarpana',
        'shaashtra.closeTip':     'Close',
        'hud.gyroEnableTip':      'Enable tilt steering',        
        // ── notify overlay ──
        'notify.praarabdhaMukta':   '📜🔥 Freed!',
        'notify.prathamaJanma':     '🌅 First Birth',
        // ── end screens ──
        'end.punarjanmaLabel':     'Rebirths:',
        'end.moksha.samayaLabel':  'Moksha 🌿',
        'end.restartHint':         "Press 'R' to restart the life chariot",
        'end.punarjanmaBtn':       '♻️ Punarjanma',
        'shaashtra.next': 'Next  [ {page} / {total} ]',
        'shaashtra.prev': 'Back  [ {page} / {total} ]',
        'gyro.title':     'Tilt Steering',
        'gyro.switchTouch': 'Touch Steering',
        'gyro.recalibrate': 'Re-zero',
        'alert.gyroEnabled.title':    'Tilt steering active',
        'alert.gyroEnabled.subtitle': 'Tilt the device to steer the chariot.',
        'alert.gyroDenied.title':     'Permission denied',
        'alert.gyroDenied.subtitle':  'Allow sensor permission in device settings.',
        'alert.gyroCalibrate.title':    'Re-zeroed',
        'alert.gyroCalibrate.subtitle': 'Current tilt is now the neutral position.',
        'alert.gyroStopped.title':    'Tilt steering stopped',
        'alert.gyroStopped.subtitle': 'Tilt steering has been disabled.',        
    },
};

let _currentLang = DEFAULT_LANG;
const _listeners = new Set();

function _readStoredLang() {
    try {
        return localStorage.getItem(LANG_STORAGE_KEY);
    } catch (_) {
        return null;
    }
}

function _writeStoredLang(lang) {
    try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {
        // ignore
    }
}

function _normalizeLang(lang) {
    return SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
}

export function initLang() {
    _currentLang = _normalizeLang(_readStoredLang());
    return _currentLang;
}

export function getLang() {
    return _currentLang;
}

export function setLang(lang) {
    const next = _normalizeLang(lang);
    if (next === _currentLang) return _currentLang;
    _currentLang = next;
    _writeStoredLang(next);
    _listeners.forEach((fn) => {
        try { fn(next); } catch (_) { /* ignore */ }
    });

    return _currentLang;
}

export function onLangChange(fn) {
    if (typeof fn !== 'function') return () => {};
    _listeners.add(fn);
    return () => _listeners.delete(fn);
}

export function t(key, params = null) {
    let str = STRINGS[_currentLang]?.[key] ?? STRINGS[DEFAULT_LANG]?.[key] ?? key;

    if (params) {
        str = str.replace(/\{(\w+)\}/g, (match, token) => (params[token]) !== undefined ? String(params[token]) : match);
    }
    return str;
}

export function tLines(key, params = null) {
    return t(key, params).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\n/g, '<br>');
}

export function resolveAlert(a) {
    return {
        icon:     a.icon ?? '',
        title:    a.titleKey    ? t(a.titleKey,    a.params) : (a.title    ?? ''),
        subtitle: a.subtitleKey ? t(a.subtitleKey, a.params) : (a.subtitle ?? ''),
    };
}

/**
 * [data-i18n-title] वाले सभी elements का tooltip वर्तमान भाषा में सेट करता है।
 * - title: हर element पर
 * - aria-label: सिर्फ़ <button> पर (icon-only बटन के लिए; बाकी में visible text है)
 */
export function applyTitles(root = document) {
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const text = t(el.dataset.i18nTitle);
        el.title = text;
        // icon-only controls (button, slider) के लिए aria-label भी सेट करो
        if (el.tagName === 'BUTTON' || el.tagName === 'INPUT') el.setAttribute('aria-label', text);        
    });
}