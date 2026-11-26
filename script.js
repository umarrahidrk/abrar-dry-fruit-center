/**
 * Abrar Dry Fruits & Himalayan Shilajit - Master JavaScript Application
 * ابرار ڈرائی فروٹ اور سلاجیت سینٹر
 * WhatsApp: 03463298608 (+92 346 3298608)
 */

const WHATSAPP_NUMBER = "923463298608";

// ==========================================================================
// 1. PRODUCTS DATA CATALOG (مصنوعات کا ڈیٹا بیس - مکمل اوریجنل تصاویر کے ساتھ)
// ==========================================================================
const PRODUCTS_DATA = [
    {
        id: "shilajit-gold",
        category: "shilajit",
        nameUr: "خالص گولڈ گریڈ سلاجیت (شیشے کی جار)",
        nameEn: "Pure Himalayan Gold Grade Shilajit Resin",
        originUr: "گلگت بلتستان • 18,000 فٹ بلندی",
        originEn: "Gilgit-Baltistan • 18,000 ft Peak",
        badgeUr: "100% اصل گلگت",
        badgeEn: "100% Pure GB",
        badgeType: "gold",
        image: "images/shilajit-resin.jpg",
        descUr: "قراقرم کے بلند ترین پہاڑوں سے قدرتی شمسی فلٹریشن کے ذریعے تیار کردہ 100% اصل سلاجیت۔ 84 معدنیات کا خزانہ جو جوڑوں کے درد اور جسمانی کمزوری کو جڑ سے ختم کرے۔",
        descEn: "100% pure authentic Shilajit purified via traditional sun-filtration from high Karakoram peaks. Rich in 84+ minerals and fulvic acid for joint health, stamina, and energy.",
        weights: [
            { labelUr: "20 گرام (ٹیسٹر)", labelEn: "20g (Tester)", price: 1850 },
            { labelUr: "50 گرام (فیملی)", labelEn: "50g (Family)", price: 3950 },
            { labelUr: "100 گرام (شاہی)", labelEn: "100g (Royal)", price: 7200 }
        ]
    },
    {
        id: "kashmiri-walnuts",
        category: "walnut",
        nameUr: "کشمیری کاغذی اخروٹ (چھلکے سمیت)",
        nameEn: "Kashmiri Kagzi Soft-Shell Walnuts",
        originUr: "کشمیر و سوات کے تازہ باغات",
        originEn: "Fresh Kashmiri & Swat Orchards",
        badgeUr: "ہاتھ سے ٹوٹنے والا",
        badgeEn: "Soft Shell",
        badgeType: "fresh",
        image: "images/walnuts-shell.jpg",
        descUr: "انتہائی نرم چھلکے والا کاغذی اخروٹ جو ہاتھ کی دو انگلیوں سے ٹوٹ جائے۔ اندر سے گری سفید، تیل سے بھرپور اور ذائقے میں نہایت میٹھی۔",
        descEn: "Premium soft-shell Kagzi walnuts easily cracked by hand. High oil content, crisp ivory kernels, and exceptional natural sweetness.",
        weights: [
            { labelUr: "500 گرام", labelEn: "500g", price: 750 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 1400 },
            { labelUr: "2 کلو گرام", labelEn: "2 kg", price: 2700 }
        ]
    },
    {
        id: "walnut-kernels-white",
        category: "walnut",
        nameUr: "سفید اخروٹ گری سپر کوالٹی",
        nameEn: "Supreme White Walnut Kernels",
        originUr: "گلگت بلتستان کا تازہ چناؤ",
        originEn: "Gilgit-Baltistan Fresh Harvest",
        badgeUr: "بغیر چھلکا گری",
        badgeEn: "Shell-Free Kernels",
        badgeType: "bestseller",
        image: "images/walnut-kernels.jpg",
        descUr: "چھلکے سے الگ کی گئی 100% ثابت سفید اخروٹ گری۔ قدرتی اومیگا 3 فیٹی ایسڈز کا خزانہ، دماغی و اعصابی صحت اور یادداشت کے لیے بہترین۔",
        descEn: "100% whole white walnut halves, rich in omega-3 fatty acids. Perfect for memory enhancement, brain health, and heart protection.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 850 },
            { labelUr: "500 گرام", labelEn: "500g", price: 1650 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 3100 }
        ]
    },
    {
        id: "mamra-almonds",
        category: "almond",
        nameUr: "شاہی مامرا اور امریکن بادام گری",
        nameEn: "Royal Mamra & Jumbo Crisp Almonds",
        originUr: "امپورٹڈ سپر گریڈ A+",
        originEn: "Imported Super Grade A+",
        badgeUr: "وٹامن ای سے بھرپور",
        badgeEn: "Vitamin E Rich",
        badgeType: "fresh",
        image: "images/almonds.jpg",
        descUr: "خالص میٹھی بادام گری جس کا ہر دانہ کرکرا اور رس بھرا ہے۔ کوئی دانہ کڑوا نہیں۔ جلد کی شادابی، حافظہ تیز کرنے اور ہڈیوں کی مضبوطی کے لیے اکسیر۔",
        descEn: "Crunchy, sweet, premium jumbo almonds. Zero bitter nuts guaranteed. Exceptional source of vitamin E, antioxidants, and dietary fiber.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 750 },
            { labelUr: "500 گرام", labelEn: "500g", price: 1450 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 2800 }
        ]
    },
    {
        id: "iranian-pistachios",
        category: "pista-kaju",
        nameUr: "جمبو روسٹڈ نمکین پستہ (ایرانی)",
        nameEn: "Jumbo Roasted & Salted Pistachios",
        originUr: "ایران • قدرتی منہ کھلا دانہ",
        originEn: "Iran • Natural Open Shell",
        badgeUr: "بیسٹ سیلر",
        badgeEn: "Best Seller",
        badgeType: "bestseller",
        image: "images/pistachios.jpg",
        descUr: "بڑے سائز کا کھلا پستہ، ہلکے نمک میں بھنا ہوا اور انتہائی کرکرا۔ وٹامن بی-6، لیوٹین اور اینٹی آکسیڈنٹس کا شاندار قدرتی ذریعہ۔",
        descEn: "Jumbo smiling open pistachios, lightly salted and roasted to perfection. Rich in vitamin B6, lutein, and healthy heart lipids.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 950 },
            { labelUr: "500 گرام", labelEn: "500g", price: 1850 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 3600 }
        ]
    },
    {
        id: "royal-cashews",
        category: "pista-kaju",
        nameUr: "شاہی روسٹڈ کاجو (ڈبلیو 240)",
        nameEn: "King Size Roasted Cashews W-240",
        originUr: "امپورٹڈ کنگ سائز",
        originEn: "Imported King Size",
        badgeUr: "شاہی سائز",
        badgeEn: "King Grade",
        badgeType: "gold",
        image: "images/cashews.jpg",
        descUr: "انتہائی کرکرا، مکھن جیسا ملائم اور میٹھا کاجو۔ آئرن، میگنیشیم اور پروٹین سے بھرپور جو پٹھوں کو طاقت اور دل کو سکون فراہم کرے۔",
        descEn: "Supreme W-240 large whole cashews roasted with light sea salt. Creamy, buttery texture loaded with iron, zinc, and healthy plant fats.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 900 },
            { labelUr: "500 گرام", labelEn: "500g", price: 1750 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 3400 }
        ]
    },
    {
        id: "waziristan-chilgoza",
        category: "chilgoza-figs",
        nameUr: "چترال و وزیرستان شاہی چلغوزہ",
        nameEn: "Premium Roasted Pine Nuts (Chilgoza)",
        originUr: "وزیرستان و سلیمان رینج کے جنگلات",
        originEn: "Waziristan & Suleiman Range",
        badgeUr: "شاہانہ سوغات",
        badgeEn: "Royal Delicacy",
        badgeType: "gold",
        image: "images/chilgoza.jpg",
        descUr: "سردیوں کی سب سے نایاب اور قیمتی سوغات۔ لمبا موٹا دانہ، انتہائی کرکرا اور قدرتی روغنی خوشبو سے لیس۔ شدید سردی میں فوری حرارت و توانائی دے۔",
        descEn: "The monarch of dry fruits. Long grain, fresh harvest roasted pine nuts bursting with natural pinolenic oil and instant warmth.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 2950 },
            { labelUr: "500 گرام", labelEn: "500g", price: 5800 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 11400 }
        ]
    },
    {
        id: "mountain-figs",
        category: "chilgoza-figs",
        nameUr: "قدرتی خشک پہاڑی انجیر (شفا بخش)",
        nameEn: "Sun-Dried Organic Mountain Figs (Injeer)",
        originUr: "کوئٹہ و قندھار کے پہاڑ",
        originEn: "Quetta & Kandahar Mountains",
        badgeUr: "نظامِ ہضم کا علاج",
        badgeEn: "Digestive Remedy",
        badgeType: "fresh",
        image: "images/dried-figs.jpg",
        descUr: "شہد کی طرح میٹھی، رسیلی اور قدرتی دھوپ میں خشک کی گئی انجیر۔ معدے کی تیزابیت، دائمی قبض اور آئرن کی کمی کو قدرتی طور پر دور کرے۔",
        descEn: "Plump, honey-sweet, sun-dried figs loaded with natural soluble fiber and calcium. An ancient proven cure for gut health and stamina.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 700 },
            { labelUr: "500 گرام", labelEn: "500g", price: 1350 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 2600 }
        ]
    },
    {
        id: "sundarkhani-raisins",
        category: "raisins-apricots",
        nameUr: "سندر خانی سنہری کشمش",
        nameEn: "Sundarkhani Premium Golden Raisins",
        originUr: "بلوچستان کے انگوروں کے باغات",
        originEn: "Balochistan Vineyards",
        badgeUr: "قدرتی مٹھاس",
        badgeEn: "100% Natural",
        badgeType: "fresh",
        image: "images/golden-raisins.jpg",
        descUr: "لمبی دانہ دار سنہری سندر خانی کشمش۔ خون پیدا کرنے، جگر کو تقویت دینے اور روزمرہ مٹھاس کے لیے صحت بخش اور قدرتی متبادل۔",
        descEn: "Long slender golden raisins dried naturally under mountain sun. Excellent blood-builder packed with iron, potassium, and antioxidants.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 450 },
            { labelUr: "500 گرام", labelEn: "500g", price: 850 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 1600 }
        ]
    },
    {
        id: "hunza-apricots",
        category: "raisins-apricots",
        nameUr: "ہنزہ کی قدرتی سنہری خشک خوبانی",
        nameEn: "Hunza Organic Sun-Dried Sweet Apricots",
        originUr: "ہنزہ ویلی، گلگت بلتستان",
        originEn: "Hunza Valley, Gilgit-Baltistan",
        badgeUr: "ہنزہ کی سوغات",
        badgeEn: "Hunza Organic",
        badgeType: "gold",
        image: "images/dried-apricots.jpg",
        descUr: "وادی ہنزہ کے روایتی نامیاتی باغات سے ہاتھ سے توڑی گئی سنہری میٹھی خوبانی۔ لمبی عمر، بہترین بینائی اور خون کی روانی کے لیے مشہور۔",
        descEn: "Traditional organic sweet dried apricots from the longevity valleys of Hunza. High in vitamin A, potassium, and active carotenoids.",
        weights: [
            { labelUr: "250 گرام", labelEn: "250g", price: 500 },
            { labelUr: "500 گرام", labelEn: "500g", price: 950 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 1800 }
        ]
    },
    {
        id: "royal-mixed-platter",
        category: "gift-boxes",
        nameUr: "ابرار رائل مکس ڈرائی فروٹ پلیٹر",
        nameEn: "Abrar Royal Mixed Dry Fruits Platter",
        originUr: "تمام اعلیٰ میوہ جات کا امتزاج",
        originEn: "Curated Master Blend of 8 Nuts",
        badgeUr: "سب کا پسندیدہ",
        badgeEn: "Family Favorite",
        badgeType: "bestseller",
        image: "images/hero-overhead.jpg",
        descUr: "اخروٹ، بادام، پستہ، کاجو، چلغوزہ، انجیر اور کشمش کا متوازن اور پروقار ملاپ۔ مہمان نوازی اور روزمرہ صحت مند ناشتے کے لیے سب سے بہترین۔",
        descEn: "An opulent mix of walnuts, almonds, pistachios, cashews, pine nuts, figs, and raisins. Perfect for family snacking and regal entertaining.",
        weights: [
            { labelUr: "500 گرام", labelEn: "500g", price: 1850 },
            { labelUr: "1 کلو گرام", labelEn: "1 kg", price: 3500 },
            { labelUr: "2 کلو گرام", labelEn: "2 kg", price: 6800 }
        ]
    },
    {
        id: "vip-wooden-gift-box",
        category: "gift-boxes",
        nameUr: "شاہی لکڑی کا وی آئی پی گفٹ پلیٹر",
        nameEn: "VIP Luxury Handcrafted Wooden Gift Platter",
        originUr: "دستکاری و خاص خانوں والی ٹرے",
        originEn: "Hand-Carved Walnut Wood Chest",
        badgeUr: "شادی و عید تحفہ",
        badgeEn: "Luxury Gift",
        badgeType: "gold",
        image: "images/royal-platter.jpg",
        descUr: "شاہانہ اخروٹ کی لکڑی کا ہاتھ سے تراشا ہوا نفاست والا گفٹ پلیٹر، جس میں 7 الگ الگ خانوں میں تمام اعلیٰ خشک میوہ جات سلیقے سے سجے ہیں۔",
        descEn: "Handcrafted dark walnut wood keepsake platter featuring separated compartments filled with fresh almonds, pistachios, cashews, walnuts, figs, raisins, and pine nuts.",
        weights: [
            { labelUr: "1 کلو گرام باکس", labelEn: "1 kg Chest", price: 4500 },
            { labelUr: "1.5 کلو باکس + سلاجیت", labelEn: "1.5 kg + Shilajit", price: 7500 },
            { labelUr: "2.5 کلو شاہی پیک", labelEn: "2.5 kg Grand", price: 11000 }
        ]
    }
];

// ==========================================================================
// 2. COMPLETE BILINGUAL TRANSLATION DICTIONARY (100% اردو اور انگریزی)
// ==========================================================================
const I18N_STRINGS = {
    ur: {
        page_title: "ابرار ڈرائی فروٹ اور سلاجیت سینٹر | Abrar Dry Fruits & Himalayan Shilajit",
        announcement_badge: "خوشخبری",
        announcement_text: "پورے پاکستان میں ۳۰۰۰ روپے سے زائد کے آرڈر پر مفت ہوم ڈلیوری! 100% خالص اور تازہ میوہ جات کی ضمانت۔",
        brand_name: "ابرار ڈرائی فروٹ",
        brand_subtitle: "اور قدرتی سلاجیت سینٹر",
        nav_home: "ہوم",
        nav_shilajit: "سلاجیتِ گلگت",
        nav_categories: "اقسام",
        nav_products: "مصنوعات",
        nav_benefits: "طبی فوائد",
        nav_gifts: "گفٹ باکس",
        nav_faq: "عام سوالات",
        nav_contact: "رابطہ و پتہ",
        order_whatsapp: "واٹس ایپ آرڈر",
        search_placeholder: "ڈرائی فروٹ، اخروٹ، سلاجیت یا بادام تلاش کریں...",
        hero_badge: "گلگت بلتستان کا 100% خالص و اصل تحفہ",
        hero_title: "گلگت بلتستان کے پہاڑوں اور بہترین باغات سے تازہ ترین <span class='gold-accent'>خالص ڈرائی فروٹ</span>",
        hero_desc: "ابرار ڈرائی فروٹ لایا ہے آپ کے لیے خالص ترین شاہی سلاجیت، کشمیری کاغذی اخروٹ، بادام گری، ایرانی پستہ، شاہی کاجو، چلغوزہ، خشک انجیر، سندر خانی کشمش اور ہنزہ خوبانی۔",
        pill_gb: "گلگت بلتستان کا خالص انتخاب",
        pill_organic: "100% قدرتی و نامیاتی",
        pill_cod: "پورے پاکستان میں کیش آن ڈلیوری",
        pill_guarantee: "7 دن کی منی بیک گارنٹی",
        hero_btn_shop: "خریداری شروع کریں",
        hero_btn_shilajit: "اصل سلاجیت دیکھیں 🏔️",
        float_rate: "4.9 / 5.0 ریٹنگ",
        float_count: "15,000+ مطمئن گاہک",
        float_shilajit_title: "خالص سلاجیت بلتستان",
        float_shilajit_sub: "18,000 فٹ بلندی سے حاصل کردہ",
        stat_purity: "خالص و قدرتی پروڈکٹس",
        stat_customers: "پورے پاکستان میں مطمئن خریدار",
        stat_days: "2 - 3 دن",
        stat_delivery: "تیز ترین کوریئر ڈلیوری",
        stat_varieties: "اقسام کے تازہ خشک میوہ جات",
        shilajit_tag: "خصوصی شاہکار • گلگت بلتستان کی سوغات",
        shilajit_title: "گلگت بلتستان کے برف پوش پہاڑوں سے حاصل شدہ <span class='gold-accent'>اصل شاہی سلاجیت</span>",
        shilajit_subtitle: "قراقرم اور ہمالیہ کے 16,000 سے 18,000 فٹ بلند برفانی چٹانوں سے قدرتی طور پر رسنے والی خالص ترین گولڈ گریڈ سلاجیت، جو جسمانی طاقت، ہڈیوں کی مضبوطی اور قدرتی توانائی کا بے مثل سرچشمہ ہے۔",
        mountain_badge_text: "گلگت بلتستان • ۱۸،۰۰۰ فٹ بلند قراقرم چٹانیں",
        mountain_card_title: "برف پوش قراقرم کی چٹانوں سے قدرتی نچوڑ",
        mountain_card_desc: "ہماری سلاجیت گلگت، سکردو اور ہنزہ کے انتہائی اونچے اور صاف ترین برفانی سلسلوں سے ماہرین کے ذریعے اکٹھی کی جاتی ہے۔ چٹانوں سے نکلنے والے اس نایاب معدنی رس کو قدرتی شمسی طریقے سے فلٹر کر کے شیشے کے برتنوں میں محفوظ کیا جاتا ہے۔",
        m_feat_1: "100% قدرتی برفانی نچوڑ",
        m_feat_2: "شمسی فلٹریشن (بغیر آگ)",
        m_feat_3: "لیب ٹیسٹ شدہ خالص رال",
        shilajit_seal_top: "گولڈ گریڈ",
        shilajit_prod_title: "خالص گولڈ گریڈ سلاجیت (شیشے کی جار میں)",
        shilajit_reviews_count: "(4.9/5 - 1,480+ ریویوز)",
        shilajit_prod_desc: "گاڑھی، تارکول نما چمکدار اصلی رال۔ جس میں پائے جاتے ہیں 84 سے زائد نایاب قدرتی منرلز اور فلوک ایسڈ جو جسم کی تھکاوٹ، جوڑوں کے درد اور کمزوری کو قدرتی طور پر دور کرتے ہیں۔",
        select_size: "پیکنگ سائز منتخب کریں:",
        shilajit_w_20: "20 گرام (ٹیسٹر پیک)",
        shilajit_w_50: "50 گرام (فیملی پیک)",
        shilajit_w_100: "100 گرام (شاہی پیک)",
        btn_add_shilajit: "🛒 ٹوکری میں شامل کریں",
        btn_wa_shilajit: "💬 واٹس ایپ پر ابھی منگوائیں",
        purity_title: "گھر پر اصلی سلاجیت چیک کرنے کے ۳ آسان طریقے",
        purity_sub: "ہم ہر خریدار کو دعوت دیتے ہیں کہ وہ گھر پر یہ آسان ٹیسٹ کر کے مکمل تسلی کرے:",
        test1_title: "نیم گرم پانی یا دودھ میں حل پذیری",
        test1_desc: "اصلی سلاجیت گرم پانی یا دودھ میں ڈالتے ہی چند سیکنڈ میں سنہری سرخ رنگت کے ساتھ مکمل گھل جاتی ہے اور تہہ میں کوئی ذرہ یا ریت باقی نہیں رہتی۔",
        test2_title: "آگ اور حرارت کا ٹیسٹ",
        test2_desc: "اصلی سلاجیت کو جب آگ دکھائی جائے تو یہ شعلہ نہیں پکڑتی اور نہ ہی بدبودار دھواں پیدا کرتی ہے بلکہ جھاگ بن کر پھولتی ہے اور راکھ بن جاتی ہے۔",
        test3_title: "درجہ حرارت پر لچک",
        test3_desc: "فریج میں رکھنے پر شیشے کی طرح سخت ہو جاتی ہے، جبکہ ہتھیلی یا عام گرمائش پر موم کی طرح نرم اور چمکدار کھنچنے والی رال بن جاتی ہے۔",
        cat_tag: "ہمارے ورائٹی زمرہ جات",
        cat_title: "مختلف اقسام کے <span class='gold-accent'>اعلیٰ خشک میوہ جات</span>",
        cat_subtitle: "اپنی پسند کا زمرہ منتخب کریں اور تازہ ترین باغات سے منتخب کردہ خالص میوہ جات حاصل کریں",
        cat_walnut_badge: "کشمیری و گلگتی",
        cat_walnut_name: "کاغذی اخروٹ اور گری",
        cat_walnut_desc: "ہاتھ سے ٹوٹنے والا کاغذی اخروٹ اور قدرتی تیل سے بھرپور سفید اخروٹ گری۔",
        cat_almond_badge: "مامرا و امریکن",
        cat_almond_name: "خالص بادام گری",
        cat_almond_desc: "کرکری، شیریں اور میٹھی بادام گری جو حافظہ اور جسمانی طاقت بڑھائے۔",
        cat_pista_badge: "روسٹڈ و نمکین",
        cat_pista_name: "پستہ اور شاہی کاجو",
        cat_pista_desc: "جمبو سائز ایرانی پستہ اور کرکرے نمکین شاہی کاجو۔",
        cat_shilajit_badge: "100% اصلی گلگت",
        cat_shilajit_name: "خالص گولڈ گریڈ سلاجیت",
        cat_shilajit_desc: "برفانی پہاڑوں کی اصل سلاجیت جو طاقت، توانائی اور جوڑوں کے لیے اکسیر ہے۔",
        cat_chilgoza_badge: "وزیرستان و پہاڑی",
        cat_chilgoza_name: "شاہی چلغوزہ اور خشک انجیر",
        cat_chilgoza_desc: "تازہ بھنا ہوا چلغوزہ اور نرم، میٹھی، صحت بخش پہاڑی انجیر۔",
        cat_apricot_badge: "ہنزہ و سندر خانی",
        cat_apricot_name: "کشمش اور ہنزہ کی خوبانی",
        cat_apricot_desc: "سندر خانی لمبی کشمش اور ہنزہ کی قدرتی سنہری خشک خوبانی۔",
        explore_cat: "دیکھیں ←",
        shop_tag: "ابرار ڈرائی فروٹ سپر اسٹور",
        shop_title: "ہماری تمام <span class='gold-accent'>خالص پروڈکٹس اور نرخ</span>",
        shop_subtitle: "تازہ ویکیوم پیکنگ، کیش آن ڈلیوری اور بہترین قیمت پر دستیاب",
        filter_all: "تمام مصنوعات",
        filter_walnut: "اخروٹ",
        filter_almond: "بادام",
        filter_pista_kaju: "پستہ و کاجو",
        filter_shilajit: "سلاجیت",
        filter_chilgoza: "چلغوزہ و انجیر",
        filter_raisins: "کشمش و خوبانی",
        filter_gifts: "گفٹ باکسز",
        health_tag: "صحت کا قدرتی خزانہ",
        health_title: "ڈرائی فروٹ اور سلاجیت کے <span class='gold-accent'>طبی فوائد</span>",
        health_subtitle: "قدرت کے ان انمول تحائف کے روزمرہ استعمال سے حاصل ہونے والے حیرت انگیز فوائد",
        benefit1_title: "اخروٹ - دماغ اور دل کا نگہبان",
        benefit1_desc: "اومیگا 3 فیٹی ایسڈز اور اینٹی آکسیڈنٹس کا بھرپور ذریعہ ہے۔ یادداشت کو تیز کرتا ہے، ذہنی تناؤ کم کرتا ہے اور کولیسٹرول کو نارمل رکھ کر دل کے امراض سے بچاتا ہے۔",
        b1_li1: "حافظہ اور دماغی صلاحیت میں اضافہ",
        b1_li2: "امراضِ قلب اور بلڈ پریشر سے بچاؤ",
        benefit2_title: "سلاجیت - جوڑوں کا درد اور توانائی",
        benefit2_desc: "84 نایاب معدنیات اور فلوک ایسڈ کی بدولت پٹھوں کی کمزوری، کمر اور جوڑوں کے درد کو جڑ سے ختم کرتی ہے اور جسمانی و اعصابی طاقت کو دوبالا کرتی ہے۔",
        b2_li1: "قوتِ مدافعت اور اسٹیمینا میں اضافہ",
        b2_li2: "ہڈیوں اور جوڑوں کے درد کا مؤثر علاج",
        benefit3_title: "بادام - جلد، بالوں اور ہڈیوں کی جان",
        benefit3_desc: "وٹامن ای، میگنیشیم اور پروٹین سے مالا مال۔ چہرے کی قدرتی چمک بحال کرتا ہے، بالوں کو گرنے سے روکتا ہے اور ہڈیوں کو مضبوط بناتا ہے۔",
        b3_li1: "جلد کی خوبصورتی اور قدرتی نکھار",
        b3_li2: "کیلشیم اور قدرتی پروٹین کا سرچشمہ",
        benefit4_title: "پستہ اور کاجو - بینائی اور خون کی روانی",
        benefit4_desc: "لیوٹین، زیکسنتھین اور زنک کی بھرپور مقدار بینائی کو تیز کرتی ہے، جبکہ کاجو میں موجود آئرن اور تانبا خون کی کمی (انیمیا) کو دور کرتا ہے۔",
        b4_li1: "آنکھوں کی حفاظت اور بینائی کی تیزی",
        b4_li2: "خون کے سرخ خلیات میں اضافہ",
        benefit5_title: "خشک انجیر - نظامِ ہضم اور معدے کی شفا",
        benefit5_desc: "فائبر سے بھرپور پھل جو دائمی قبض، معدے کی تیزابیت اور کمزوری سے قدرتی نجات دلاتا ہے اور جگر کو زہریلے مادوں سے پاک کرتا ہے۔",
        b5_li1: "دائمی قبض اور تیزابیت کا قدرتی علاج",
        b5_li2: "معدہ اور جگر کی صفائی",
        benefit6_title: "چلغوزہ - فوری حرارت اور بھرپور توانائی",
        benefit6_desc: "سردیوں میں جسم کو قدرتی حرارت پہنچانے والا شاہانہ میوہ۔ وٹامن کے اور قدرتی روغن دل اور پٹھوں کو غیر معمولی طاقت دیتے ہیں۔",
        b6_li1: "شدید سردی میں جسمانی حرارت و توانائی",
        b6_li2: "پٹھوں اور اعصاب کی مضبوطی",
        process_tag: "معیار کی ضمانت",
        process_title: "باغات سے آپ کی دہلیز تک <span class='gold-accent'>معیار کے ۴ سخت مراحل</span>",
        process_subtitle: "ہم ہر دانے اور ہر قطرے کی پاکیزگی اور صفائی پر کوئی سمجھوتہ نہیں کرتے",
        step1_badge: "مرحلہ ۱",
        step1_title: "باغات اور چٹانوں سے چناؤ",
        step1_desc: "گلگت، سکردو، ہنزہ اور وزیرستان کے مقامی کسانوں اور تجربہ کار پہاڑیوں سے براہِ راست تازہ ترین چناؤ۔",
        step2_badge: "مرحلہ ۲",
        step2_title: "ہاتھ سے کوالٹی چھانٹی",
        step2_desc: "ہر میوے کو ماہرین کے ذریعے پرکھا جاتا ہے، خراب یا خالی دانے الگ کر کے صرف اے-پلس (Grade A+) دانہ منتخب کیا جاتا ہے۔",
        step3_badge: "مرحلہ ۳",
        step3_title: "لیب ٹیسٹنگ اور صفائی",
        step3_desc: "سلاجیت اور میوہ جات کو سائنسی معیار کے مطابق مٹی اور گرد سے مکمل پاک کر کے فوڈ سیفٹی ٹیسٹ پاس کیا جاتا ہے۔",
        step4_badge: "مرحلہ ۴",
        step4_title: "ویکیوم نائٹروجن پیکنگ",
        step4_desc: "ہوا بند نائٹروجن اور زپ لاک ایئر ٹائٹ بیگز میں پیکنگ، تاکہ ذائقہ، خوشبو اور کرکرا پن مہینوں تک برقرار رہے۔",
        gift_tag: "شاہی سوغات و تحائف",
        gift_title: "شادی بیاہ، عید اور خاص تقاریب کے لیے <span class='gold-accent'>لگژری ڈرائی فروٹ گفٹ باکسز</span>",
        gift_desc: "اپنے عزیزوں، دوستوں اور کارپوریٹ کلائنٹس کو دیں خالص محبت کا تحفہ۔ ہاتھ سے بنے دیدہ زیب لکڑی کے باکسز اور پلیٹرز، جن میں سجے ہیں چنے ہوئے اخروٹ، بادام، پستہ، کاجو، چلغوزہ، انجیر اور کشمش۔",
        gift_p1: "🎁 حسبِ ضرورت تحفے کے پیغامات اور کارڈز",
        gift_p2: "🎀 شاہی گولڈن ربن اور خصوصی سجاوٹ",
        gift_p3: "🏢 کارپوریٹ اور شادی تقاریب کے خصوصی آرڈر",
        gift_p4: "✈️ بیرون ملک مقیم پاکستانیوں کے پیاروں کے لیے ترسیل",
        gift_btn: "🎁 اپنا کسٹم گفٹ باکس بنوائیں",
        reviews_tag: "اعتماد اور محبت",
        reviews_title: "ہمارے مطمئن گاہکوں کے <span class='gold-accent'>سچے تاثرات</span>",
        reviews_subtitle: "پورے پاکستان سے ہزاروں خاندان باقاعدگی سے ابرار ڈرائی فروٹ پر اعتماد کرتے ہیں",
        review1_text: "\"میں نے ابرار ڈرائی فروٹ سے 50 گرام سلاجیت منگوائی تھی۔ واقعی گرم پانی میں ڈالتے ہی بغیر ہلے گھل گئی اور ایک ہفتے کے استعمال سے میرے گھٹنوں کے پرانے درد میں نمایاں آرام آیا ہے۔ کمال کی اصلی چیز ہے!\"",
        rev1_name: "حاجی ارشد محمود",
        rev1_city: "لاہور • تصدیق شدہ خریدار",
        review2_text: "\"کاغذی اخروٹ اتنے نرم تھے کہ ہاتھ کی دو انگلیوں سے ٹوٹ گئے۔ اندر سے گری بالکل سفید اور تیل سے بھرپور نکلی۔ پستہ بھی نمکین اور کرکرا تھا۔ گھر والوں کو بہت پسند آیا۔\"",
        rev2_name: "فاطمہ خان",
        rev2_city: "اسلام آباد • تصدیق شدہ خریدار",
        review3_text: "\"کراچی میں کوریئر دو دن کے اندر پہنچ گیا اور کیش آن ڈلیوری پر پارسل وصول کیا۔ ویکیوم پیکنگ بہت زبردست تھی، کوئی دانہ خراب نہیں نکلا۔ اب ہمارا مستقل اسٹور یہی ہے۔\"",
        rev3_name: "طارق بن قاسم",
        rev3_city: "کراچی • تصدیق شدہ خریدار",
        faq_tag: "رہنمائی اور سوالات",
        faq_title: "اکثر پوچھے جانے والے <span class='gold-accent'>اہم سوالات</span>",
        faq_subtitle: "آرڈر کرنے اور کوالٹی کے حوالے سے آپ کے تمام سوالات کے شفاف جوابات",
        faq1_q: "کیا آپ کی سلاجیت واقعی 100% اصلی گلگت بلتستان کی ہے؟",
        faq1_a: "جی بالکل! ہماری سلاجیت گلگت اور سکردو کے 16,000 سے 18,000 فٹ بلند برفانی پہاڑوں سے خصوصی ٹیمیں حاصل کرتی ہیں۔ یہ بغیر کسی کیمیکل یا ملاوٹ کے روایتی شمسی فلٹریشن سے صاف کی جاتی ہے۔ آپ گھر پر گرم پانی اور آگ کا ٹیسٹ کر کے مکمل تسلی کر سکتے ہیں، غیر معیاری ثابت ہونے پر 100% رقم واپس دی جائے گی۔",
        faq2_q: "ڈلیوری کے چارجز کیا ہیں اور پارسل کتنے دن میں پہنچتا ہے؟",
        faq2_a: "3,000 روپے سے زائد کے ہر آرڈر پر پورے پاکستان میں ڈلیوری بالکل مفت ہے! اس سے کم آرڈر پر صرف 200 روپے چارجز ہیں۔ آرڈر کنفرم ہونے کے بعد ٹی سی ایس (TCS) اور لیپرڈ کوریئر کے ذریعے 2 سے 3 کاروباری دنوں میں پارسل آپ کے گھر پہنچا دیا جاتا ہے۔",
        faq3_q: "کیا کیش آن ڈلیوری (COD) کی سہولت موجود ہے؟",
        faq3_a: "جی ہاں! پورے پاکستان کے تمام چھوٹے بڑے شہروں اور قصبوں میں کیش آن ڈلیوری کی سہولت دستیاب ہے۔ جب کوریئر والا پارسل لے کر آئے تب آپ رقم ادا کر سکتے ہیں۔ اس کے علاوہ جاز کیش، ایزی پیسہ اور بینک ٹرانسفر کی سہولت بھی موجود ہے۔",
        faq4_q: "اگر میوہ خراب نکلے تو کیا واپسی یا تبدیلی ہو سکتی ہے؟",
        faq4_a: "ہماری طرف سے 7 دن کی منی بیک گارنٹی فراہم کی جاتی ہے۔ اگر پارسل موصول ہونے پر کوئی پروڈکٹ غیر معیاری، باسی یا خراب ہو تو آپ فوری طور پر ہمارے واٹس ایپ نمبر (03463298608) پر تصویر بھیج کر مفت تبدیلی یا مکمل رقم واپسی کا کلیم کر سکتے ہیں۔",
        faq5_q: "ڈرائی فروٹ کو لمبے عرصے تک تازہ رکھنے کا کیا طریقہ ہے؟",
        faq5_a: "ڈرائی فروٹ کو ہمیشہ ایئر ٹائٹ شیشے یا پلاسٹک کے جار میں بند رکھیں۔ گرمیوں کے موسم میں اخروٹ گری، بادام اور پستے کو فریج میں رکھنا بہتر ہوتا ہے تاکہ ان کا قدرتی تیل تازہ رہے اور ذائقہ خراب نہ ہو۔",
        offer_badge: "محدود وقت کے لیے آفر",
        offer_title: "پہلے آرڈر پر <span class='gold-accent'>10% کی فوری رعایت</span> حاصل کریں",
        offer_desc: "اپنی شاپنگ ٹوکری میں پرومو کوڈ لگائیں اور گلگت بلتستان کے تازہ ترین خشک میوہ جات رعایتی نرخوں پر اپنے گھر منگوائیں۔",
        coupon_label: "آپ کا پرومو کوڈ:",
        copy_click: "کاپی کریں 📋",
        copied_msg: "کوڈ کاپی ہو گیا!",
        contact_tag: "رابطہ اور تشریف آوری",
        contact_title: "ہماری دکان اور <span class='gold-accent'>رابطہ کی تفصیلات</span>",
        contact_subtitle: "کسی بھی سوال، ہول سیل ریٹس یا براہِ راست خریداری کے لیے ہم ہر وقت حاضر ہیں",
        store_heading: "ابرار ڈرائی فروٹ اینڈ سلاجیت سینٹر",
        store_desc: "خالص سوغات کا قابلِ اعتماد اور مستند مرکز۔ آپ ہماری فزیکل دکان پر بھی تشریف لا سکتے ہیں جہاں آپ تمام ڈرائی فروٹ اور سلاجیت کا براہِ راست مشاہدہ کر سکتے ہیں۔",
        address_label: "دکان کا پتہ:",
        address_val: "ابرار سنٹر، مین جی ٹی روڈ، نزد گلگت بلتستان ڈرائی فروٹ مارکیٹ، راولپنڈی / اسلام آباد",
        phone_label: "فون و ہیلپ لائن:",
        wa_label: "واٹس ایپ آرڈر لائن:",
        wa_active_247: "24 گھنٹے فعال",
        timings_label: "دکان کے اوقات:",
        timings_val: "ہفتے کے ساتوں دن: صبح 9:00 بجے سے رات 11:00 بجے تک",
        form_title: "ہمیں آن لائن پیغام بھیجیں",
        form_name: "آپ کا نام:",
        form_phone: "فون یا واٹس ایپ نمبر:",
        form_city: "شہر:",
        form_msg: "آپ کا پیغام یا درکار پروڈکٹ:",
        ph_name: "مثلاً: محمد احمد",
        ph_city: "مثلاً: لاہور، کراچی، اسلام آباد",
        ph_msg: "ہمیں بتائیں آپ کو کیا درکار ہے...",
        btn_send_msg: "واٹس ایپ پر پیغام بھیجیں",
        form_success_text: "✓ شکریہ! آپ کا پیغام تیار ہے، اب واٹس ایپ ونڈو کھل رہی ہے۔",
        footer_about: "گلگت بلتستان کے برف پوش پہاڑوں اور دنیا کے بہترین باغات سے 100% اصلی، نامیاتی اور خالص ڈرائی فروٹ کا مستند برانڈ۔ پورے پاکستان میں تیز ترین محفوظ ترسیل۔",
        pay_cod: "کیش آن ڈلیوری",
        pay_bank: "بینک ٹرانسفر",
        f_links_title: "فوری لنکس",
        f_cats_title: "نمایاں میوہ جات",
        fc_shilajit: "خالص گولڈ سلاجیت",
        fc_walnut: "کاغذی اخروٹ اور گری",
        fc_almond: "مامرا و امریکن بادام",
        fc_pista: "شاہی پستہ و کاجو",
        fc_chilgoza: "چلغوزہ و پہاڑی انجیر",
        fc_gift: "شادی و عید گفٹ باکس",
        f_support_title: "کسٹمر کیئر و گارنٹی",
        fs_guarantee: "۷ دن کی منی بیک گارنٹی",
        fs_delivery: "مفت ہوم ڈلیوری پالیسی",
        fs_lab: "اصلی سلاجیت ٹیسٹ گائیڈ",
        fs_wa: "واٹس ایپ سپورٹ: 03463298608",
        fs_wholesale: "ہول سیل و رابطہ",
        copyright_text: "© 2026 ابرار ڈرائی فروٹ اور سلاجیت سینٹر۔ جملہ حقوق محفوظ ہیں۔",
        cart_title: "آپ کی شاپنگ ٹوکری",
        ph_coupon: "ABRAR10",
        btn_apply_coupon: "کوڈ لگائیں",
        cart_subtotal: "سب ٹوٹل:",
        cart_discount: "رعایت (10%):",
        cart_delivery: "ڈلیوری چارجز:",
        cart_total: "کل رقم:",
        delivery_notice_text: "۳۰۰۰ سے زائد پر مفت ڈلیوری | پورے پاکستان میں کیش آن ڈلیوری",
        btn_checkout: "واٹس ایپ پر آرڈر بھیجیں 🚀",
        float_wa_tooltip: "واٹس ایپ آرڈر: 03463298608"
    },
    en: {
        page_title: "Abrar Dry Fruits & Himalayan Shilajit Center | ابرار ڈرائی فروٹ",
        announcement_badge: "Great News",
        announcement_text: "Free Home Delivery Nationwide on orders above Rs. 3,000! 100% Pure Organic Guarantee.",
        brand_name: "Abrar Dry Fruits",
        brand_subtitle: "& Himalayan Shilajit Center",
        nav_home: "Home",
        nav_shilajit: "GB Shilajit",
        nav_categories: "Categories",
        nav_products: "Products",
        nav_benefits: "Benefits",
        nav_gifts: "Gift Boxes",
        nav_faq: "FAQs",
        nav_contact: "Contact",
        order_whatsapp: "WhatsApp Order",
        search_placeholder: "Search dry fruits, walnuts, shilajit, almonds...",
        hero_badge: "100% Authentic Gift from Gilgit-Baltistan",
        hero_title: "Fresh & 100% Pure Organic Dry Fruits from <span class='gold-accent'>Gilgit-Baltistan & Worldwide</span>",
        hero_desc: "Abrar Dry Fruits brings you authentic Gold-Grade Himalayan Shilajit, Kashmiri soft-shell walnuts, Mamra almonds, salted pistachios, royal cashews, chilgoza, sun-dried figs, golden raisins, and Hunza apricots.",
        pill_gb: "Gilgit-Baltistan Origin",
        pill_organic: "100% Pure & Organic",
        pill_cod: "Cash on Delivery All Pakistan",
        pill_guarantee: "7-Day Money-Back Guarantee",
        hero_btn_shop: "Shop Catalog Now",
        hero_btn_shilajit: "Explore Shilajit 🏔️",
        float_rate: "4.9 / 5.0 Star Rating",
        float_count: "15,000+ Happy Customers",
        float_shilajit_title: "Pure Baltistan Shilajit",
        float_shilajit_sub: "Harvested at 18,000 ft Altitude",
        stat_purity: "Pure & Organic Products",
        stat_customers: "Satisfied Buyers Nationwide",
        stat_days: "2 - 3 Days",
        stat_delivery: "Express Courier Delivery",
        stat_varieties: "Varieties of Crisp Dry Fruits",
        shilajit_tag: "Special Masterpiece • Gift of Gilgit-Baltistan",
        shilajit_title: "Pure Himalayan Gold Grade Shilajit from <span class='gold-accent'>The Snow Peaks of Gilgit-Baltistan</span>",
        shilajit_subtitle: "Exuding naturally from 16,000 to 18,000 ft pristine Karakoram cliffs in Gilgit and Skardu. Traditionally sun-purified resin enriched with 84+ minerals and fulvic acid for joint mobility, stamina, and youthful energy.",
        mountain_badge_text: "Gilgit-Baltistan • 18,000 ft Karakoram Peaks",
        mountain_card_title: "Nectar from Snow-Capped Karakoram Cliffs",
        mountain_card_desc: "Our shilajit is collected by seasoned mountaineers from the highest, unpolluted peaks of Gilgit, Skardu, and Hunza. Purified naturally under direct Himalayan sunlight through multi-stage filtration without artificial boiling or additives.",
        m_feat_1: "100% Natural Glacier Seep",
        m_feat_2: "Solar-Purified (No Fire)",
        m_feat_3: "Lab-Certified Pure Resin",
        shilajit_seal_top: "GOLD GRADE",
        shilajit_prod_title: "Pure Gold Grade Shilajit (In Glass Jar)",
        shilajit_reviews_count: "(4.9/5 - 1,480+ Reviews)",
        shilajit_prod_desc: "Dense, glossy pitch-black authentic resin bursting with 84+ vital trace minerals and fulvic acid. Renowned for relieving joint pain, eradicating chronic fatigue, and restoring natural vitality.",
        select_size: "Select Pack Weight:",
        shilajit_w_20: "20g (Tester Pack)",
        shilajit_w_50: "50g (Family Pack)",
        shilajit_w_100: "100g (Royal Pack)",
        btn_add_shilajit: "🛒 Add to Cart",
        btn_wa_shilajit: "💬 Order on WhatsApp Now",
        purity_title: "3 Easy Home Tests to Verify Shilajit Purity",
        purity_sub: "We invite every customer to verify authenticity with these 3 foolproof home tests:",
        test1_title: "Solubility in Warm Milk or Water",
        test1_desc: "Authentic Shilajit dissolves completely within seconds into a golden-red tint without stirring, leaving zero sediment, sand, or residue at the bottom.",
        test2_title: "Fire & Heat Reaction",
        test2_desc: "Pure Shilajit never catches fire and produces no pungent smoke. Under flame, it gently bubbles up into a froth and turns into clean white ash.",
        test3_title: "Temperature Flexibility",
        test3_desc: "Hardens like amber glass when chilled in a refrigerator, yet becomes sticky, pliable, and resinous at warm room or palm temperature.",
        cat_tag: "Our Product Categories",
        cat_title: "Explore Premium <span class='gold-accent'>Dry Fruit Varieties</span>",
        cat_subtitle: "Select your favorite dry fruit category and receive the freshest harvest delivered to your doorstep",
        cat_walnut_badge: "Kashmir & Gilgit",
        cat_walnut_name: "Walnuts & Kernels",
        cat_walnut_desc: "Soft-shell walnuts easily cracked by hand and oil-rich supreme white walnut halves.",
        cat_almond_badge: "Mamra & Jumbo",
        cat_almond_name: "Crisp Almonds",
        cat_almond_desc: "Sweet, crunchy almonds that sharpen mental focus and nourish skin and hair.",
        cat_pista_badge: "Roasted & Salted",
        cat_pista_name: "Pistachios & Cashews",
        cat_pista_desc: "Jumbo Iranian open pistachios and roasted buttery king-size cashews.",
        cat_shilajit_badge: "100% Gilgit Pure",
        cat_shilajit_name: "Pure Gold Grade Shilajit",
        cat_shilajit_desc: "Pure high-altitude glacier Shilajit resin for strength, energy, and joint relief.",
        cat_chilgoza_badge: "Waziristan Origin",
        cat_chilgoza_name: "Pine Nuts (Chilgoza) & Figs",
        cat_chilgoza_desc: "Fresh roasted Chilgoza pine nuts and tender, sun-dried organic mountain figs.",
        cat_apricot_badge: "Hunza & Sundarkhani",
        cat_apricot_name: "Raisins & Hunza Apricots",
        cat_apricot_desc: "Long Sundarkhani golden raisins and Hunza sweet sun-dried apricots.",
        explore_cat: "Explore →",
        shop_tag: "Abrar Dry Fruits Superstore",
        shop_title: "Our Full Range of <span class='gold-accent'>Pure Products & Prices</span>",
        shop_subtitle: "Vacuum-sealed packaging, nationwide COD, and unbeatable direct prices",
        filter_all: "All Products",
        filter_walnut: "Walnuts",
        filter_almond: "Almonds",
        filter_pista_kaju: "Pistachio & Cashew",
        filter_shilajit: "Shilajit",
        filter_chilgoza: "Chilgoza & Figs",
        filter_raisins: "Raisins & Apricots",
        filter_gifts: "Gift Hampers",
        health_tag: "Nature's Wellness Sanctuary",
        health_title: "Proven Health Benefits of <span class='gold-accent'>Dry Fruits & Shilajit</span>",
        health_subtitle: "Remarkable nutritional and therapeutic powers backed by centuries of heritage and modern science",
        benefit1_title: "Walnuts - Brain and Heart Guardian",
        benefit1_desc: "Packed with plant-based omega-3 fatty acids (ALA) and antioxidants. Enhances cognitive function, reduces stress, and supports cardiovascular health.",
        b1_li1: "Boosts memory and mental focus",
        b1_li2: "Supports healthy heart and blood pressure",
        benefit2_title: "Shilajit - Joint Relief and Stamina",
        benefit2_desc: "Rich in 84+ ionic trace minerals and fulvic acid. Eradicates muscular fatigue, relieves knee and back pain, and revitalizes natural energy.",
        b2_li1: "Enhances immunity and natural stamina",
        b2_li2: "Effective natural support for joints and bones",
        benefit3_title: "Almonds - Skin, Hair and Bone Health",
        benefit3_desc: "Loaded with vitamin E, magnesium, and dietary protein. Nourishes skin glow, combats hair thinning, and strengthens bones.",
        b3_li1: "Promotes radiant skin and youthful glow",
        b3_li2: "Rich natural source of calcium and protein",
        benefit4_title: "Pistachios & Cashews - Vision & Circulation",
        benefit4_desc: "Abundant in lutein, zeaxanthin, zinc, and iron. Protects eye vision and stimulates healthy red blood cell production.",
        b4_li1: "Protects eye health and sharpens vision",
        b4_li2: "Supports healthy blood circulation",
        benefit5_title: "Dried Figs - Gut and Digestive Miracle",
        benefit5_desc: "Remarkable source of soluble fiber and digestive prebiotics. Naturally relieves chronic constipation and soothes stomach acidity.",
        b5_li1: "Natural relief for constipation and acidity",
        b5_li2: "Cleanses stomach and supports liver health",
        benefit6_title: "Pine Nuts (Chilgoza) - Instant Winter Energy",
        benefit6_desc: "A royal winter delicacy that imparts sustained bodily warmth and supports strong cardiac muscle function.",
        b6_li1: "Instant winter warmth and sustained energy",
        b6_li2: "Strengthens muscles and nerves",
        process_tag: "Quality Assurance",
        process_title: "From Mountain Peaks to Your Doorstep: <span class='gold-accent'>4 Strict Steps</span>",
        process_subtitle: "We maintain zero tolerance for impurities, stale batches, or artificial treatments",
        step1_badge: "Step 1",
        step1_title: "High-Altitude Sourcing",
        step1_desc: "Direct harvest partnerships with experienced mountain foragers across Gilgit, Skardu, Hunza, and Waziristan.",
        step2_badge: "Step 2",
        step2_title: "Hand Sorting & Grading",
        step2_desc: "Every single nut is hand-inspected. Defective or empty shells are culled so only Grade-A+ kernels make the cut.",
        step3_badge: "Step 3",
        step3_title: "Lab Testing & Sanitization",
        step3_desc: "Resins and nuts are scientifically filtered and tested to comply with strict food safety and purity standards.",
        step4_badge: "Step 4",
        step4_title: "Fresh-Lock Nitrogen Packing",
        step4_desc: "Airtight vacuum-sealed nitrogen bags preserve the aroma, natural oils, and crisp crunch for months.",
        gift_tag: "Royal Hampers & Presents",
        gift_title: "Handcrafted Luxury Gift Boxes for <span class='gold-accent'>Weddings, Eid & VIPs</span>",
        gift_desc: "Surprise your loved ones, wedding guests, or corporate clients with pure love. Hand-carved walnut wood chests and platters filled with the finest dry fruits.",
        gift_p1: "🎁 Custom gift messages & personalized greeting cards",
        gift_p2: "🎀 Royal golden ribbon & bespoke festive presentation",
        gift_p3: "🏢 Corporate & wedding bulk orders available",
        gift_p4: "✈️ Special delivery for overseas Pakistanis' families",
        gift_btn: "🎁 Build Your Custom Gift Box",
        reviews_tag: "Verified Trust & Love",
        reviews_title: "What Our Happy Customers <span class='gold-accent'>Are Saying</span>",
        reviews_subtitle: "Thousands of families across Pakistan trust Abrar Dry Fruits for pristine purity and taste",
        review1_text: "\"I ordered the 50g Shilajit from Abrar Dry Fruits. It dissolved smoothly in warm water with zero residue, and within just one week my long-standing knee pain reduced drastically. Truly genuine!\"",
        rev1_name: "Haji Arshad Mahmood",
        rev1_city: "Lahore • Verified Buyer",
        review2_text: "\"The soft-shell walnuts were astonishing—cracked easily with two fingers! The kernel inside was snow-white and so buttery. Pistachios were super crisp. My family loved it!\"",
        rev2_name: "Fatima Khan",
        rev2_city: "Islamabad • Verified Buyer",
        review3_text: "\"Delivery to Karachi arrived in 2 days with Cash on Delivery. The vacuum packaging was top-notch, not a single spoiled nut. We've made Abrar Dry Fruits our permanent family store.\"",
        rev3_name: "Tariq Bin Qasim",
        rev3_city: "Karachi • Verified Buyer",
        faq_tag: "Help & Queries",
        faq_title: "Frequently Asked <span class='gold-accent'>Questions</span>",
        faq_subtitle: "Transparent answers to all your questions regarding ordering, quality, and shipping",
        faq1_q: "Is your Shilajit guaranteed 100% authentic from Gilgit-Baltistan?",
        faq1_a: "Absolutely! Our Shilajit is collected from 16,000–18,000 ft peaks in Gilgit and Skardu by certified mountaineers. Purified solely via traditional solar drying without chemical boiling. You can test it at home via milk/water and fire tests. 100% money-back if proven inauthentic.",
        faq2_q: "What are the shipping charges and delivery timeframe?",
        faq2_a: "Delivery is completely FREE across Pakistan on orders of Rs. 3,000 or above! For smaller orders, delivery is a flat Rs. 200. Orders are dispatched via TCS and Leopard courier, arriving at your doorstep in 2–3 business days.",
        faq3_q: "Do you offer Cash on Delivery (COD)?",
        faq3_a: "Yes! Cash on Delivery is available across all cities and towns nationwide. You pay only after the courier hands you the package. We also accept JazzCash, EasyPaisa, and direct bank transfers.",
        faq4_q: "What is your return or replacement policy?",
        faq4_a: "We offer a 7-day hassle-free money-back guarantee. If you receive any damaged, stale, or defective item, simply send us a photo on WhatsApp (03463298608) for an immediate free replacement or full refund.",
        faq5_q: "How should I store dry fruits for long-lasting freshness?",
        faq5_a: "Keep your dry fruits in airtight glass or BPA-free containers away from direct heat and moisture. In summer, keeping walnut kernels, almonds, and pistachios in the refrigerator preserves natural oils and crispness.",
        offer_badge: "Limited Time Offer",
        offer_title: "Get <span class='gold-accent'>10% Instant Discount</span> on Your First Order",
        offer_desc: "Apply the promo code inside your shopping cart and enjoy the freshest harvest from Gilgit-Baltistan at promotional rates.",
        coupon_label: "Your Promo Code:",
        copy_click: "Click to Copy 📋",
        copied_msg: "Code Copied!",
        contact_tag: "Visit Us & Get in Touch",
        contact_title: "Store Location & <span class='gold-accent'>Contact Details</span>",
        contact_subtitle: "Reach out for custom gift hampers, wholesale queries, or same-day orders",
        store_heading: "Abrar Dry Fruits & Shilajit Center",
        store_desc: "Your premier destination for high-altitude natural treasures. You are warmly welcome to visit our physical flagship store.",
        address_label: "Store Address:",
        address_val: "Abrar Center, Main GT Road, near Gilgit-Baltistan Dry Fruits Market, Rawalpindi / Islamabad",
        phone_label: "Phone & Helpline:",
        wa_label: "WhatsApp Order Line:",
        wa_active_247: "Active 24/7",
        timings_label: "Store Timings:",
        timings_val: "Open 7 Days a week: 9:00 AM to 11:00 PM",
        form_title: "Send Us a Direct Message",
        form_name: "Your Full Name:",
        form_phone: "Phone / WhatsApp Number:",
        form_city: "Your City:",
        form_msg: "Your Message or Required Items:",
        ph_name: "e.g., Muhammad Ahmed",
        ph_city: "e.g., Lahore, Karachi, Islamabad",
        ph_msg: "Tell us which items and quantities you need...",
        btn_send_msg: "Send Message on WhatsApp",
        form_success_text: "✓ Thank you! Your message is ready and WhatsApp is opening.",
        footer_about: "Pakistan's premier brand for 100% pure, organic, and lab-tested dry fruits and Shilajit, harvested from the pristine peaks of Gilgit-Baltistan and premier global orchards.",
        pay_cod: "Cash on Delivery",
        pay_bank: "Bank Transfer",
        f_links_title: "Quick Links",
        f_cats_title: "Featured Dry Fruits",
        fc_shilajit: "Pure Gold Shilajit",
        fc_walnut: "Kagzi Walnuts & Kernels",
        fc_almond: "Mamra & Crisp Almonds",
        fc_pista: "Pistachios & Cashews",
        fc_chilgoza: "Chilgoza & Mountain Figs",
        fc_gift: "Wedding & Eid Gift Boxes",
        f_support_title: "Customer Support",
        fs_guarantee: "7-Day Money-Back Guarantee",
        fs_delivery: "Free Home Delivery Policy",
        fs_lab: "Pure Shilajit Purity Guide",
        fs_wa: "WhatsApp Support: 03463298608",
        fs_wholesale: "Wholesale & Store Location",
        copyright_text: "© 2026 Abrar Dry Fruits & Shilajit Center. All Rights Reserved.",
        cart_title: "Your Shopping Cart",
        ph_coupon: "ABRAR10",
        btn_apply_coupon: "Apply Code",
        cart_subtotal: "Subtotal:",
        cart_discount: "Discount (10%):",
        cart_delivery: "Delivery Charges:",
        cart_total: "Total Amount:",
        delivery_notice_text: "Free Delivery above Rs. 3,000 | Cash on Delivery Nationwide",
        btn_checkout: "Checkout via WhatsApp 🚀",
        float_wa_tooltip: "WhatsApp Order: 03463298608"
    }
};

// ==========================================================================
// 3. STATE MANAGEMENT & INITIALIZATION
// ==========================================================================
const urlLangParam = new URLSearchParams(window.location.search).get('lang');
let currentLang = (urlLangParam === 'en' || urlLangParam === 'ur')
    ? urlLangParam
    : (localStorage.getItem('abrar_lang') || 'ur');
let currentCategoryFilter = 'all';
let cart = JSON.parse(localStorage.getItem('abrar_cart')) || [];
let appliedCoupon = localStorage.getItem('abrar_coupon') || '';
let activeShilajitGrams = '20g';
let activeShilajitPrice = 1850;

const FALLBACK_SVG = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22300%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20fill%3D%22%230b3d2e%22%20width%3D%22400%22%20height%3D%22300%22%2F%3E%3Ctext%20fill%3D%22%23f2cb57%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3EAbrar%20Dry%20Fruits%3C%2Ftext%3E%3C%2Fsvg%3E";

document.addEventListener('DOMContentLoaded', () => {
    setupGlobalImageFallback();
    applyLanguage(currentLang);
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// ==========================================================================
// 4. LANGUAGE SWITCHER LOGIC (اردو اور انگریزی زبان کی تبدیلی)
// ==========================================================================
function toggleLanguage() {
    currentLang = currentLang === 'ur' ? 'en' : 'ur';
    localStorage.setItem('abrar_lang', currentLang);
    applyLanguage(currentLang);
    renderProducts();
    updateCartUI();
}

function applyLanguage(lang) {
    const isRtl = lang === 'ur';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.body.dir = isRtl ? 'rtl' : 'ltr';

    if (I18N_STRINGS[lang]?.page_title) {
        document.title = I18N_STRINGS[lang].page_title;
    }

    const langLabel = document.getElementById('langLabel');
    if (langLabel) {
        langLabel.textContent = isRtl ? 'English' : 'اردو';
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (I18N_STRINGS[lang]?.[key]) {
            el.innerHTML = I18N_STRINGS[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (I18N_STRINGS[lang]?.[key]) {
            el.placeholder = I18N_STRINGS[lang][key];
        }
    });
}

// ==========================================================================
// 5. PRODUCT RENDERING & CATEGORY FILTERING (پروڈکٹس کی نمائش اور فلٹر)
// ==========================================================================
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const filtered = PRODUCTS_DATA.filter(prod => {
        if (currentCategoryFilter === 'all') return true;
        return prod.category === currentCategoryFilter;
    });

    grid.innerHTML = filtered.map(prod => {
        const title = currentLang === 'ur' ? prod.nameUr : prod.nameEn;
        const origin = currentLang === 'ur' ? prod.originUr : prod.originEn;
        const badge = currentLang === 'ur' ? prod.badgeUr : prod.badgeEn;
        const defaultWeight = prod.weights[0];

        const weightOptionsHtml = prod.weights.map((w, idx) => {
            const label = currentLang === 'ur' ? w.labelUr : w.labelEn;
            return `<option value="${idx}" data-price="${w.price}">${label} - PKR ${w.price.toLocaleString()}</option>`;
        }).join('');

        return `
            <article class="product-card" data-prod-id="${prod.id}">
                <div class="product-thumb-wrap" onclick="openProductModal('${prod.id}')">
                    <img src="${prod.image}" alt="${title}" class="product-thumb" loading="lazy">
                    <span class="prod-badge ${prod.badgeType}">${badge}</span>
                </div>
                <div class="product-body">
                    <span class="product-category-tag">${origin}</span>
                    <h3 class="product-title" onclick="openProductModal('${prod.id}')">${title}</h3>

                    <div class="product-price-row" dir="ltr">
                        <span class="curr">PKR</span>
                        <span class="price" id="price-${prod.id}">${defaultWeight.price.toLocaleString()}</span>
                    </div>

                    <select class="product-weight-select" id="weight-${prod.id}" aria-label="${title}" onchange="onWeightChange('${prod.id}')">
                        ${weightOptionsHtml}
                    </select>

                    <div class="product-actions">
                        <button type="button" class="btn btn-add-cart" onclick="addToCartFromCard('${prod.id}')">
                            <span>🛒</span>
                            <span>${currentLang === 'ur' ? 'ٹوکری میں ڈالیں' : 'Add to Cart'}</span>
                        </button>
                        <button type="button" class="btn btn-quick-view" onclick="openProductModal('${prod.id}')" title="${currentLang === 'ur' ? 'تفصیلات دیکھیں' : 'Quick View'}" aria-label="${currentLang === 'ur' ? 'تفصیلات' : 'Details'}">
                            👁️
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function onWeightChange(prodId) {
    const prod = PRODUCTS_DATA.find(p => p.id === prodId);
    if (!prod) return;
    const select = document.getElementById(`weight-${prodId}`);
    const selectedIdx = parseInt(select.value, 10);
    const chosenWeight = prod.weights[selectedIdx];

    const priceDisplay = document.getElementById(`price-${prodId}`);
    if (priceDisplay && chosenWeight) {
        priceDisplay.textContent = chosenWeight.price.toLocaleString();
    }
}

function filterCategory(cat) {
    currentCategoryFilter = cat;

    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.toggle('active', tab.getAttribute('data-filter') === cat);
    });

    renderProducts();

    const section = document.getElementById('products');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==========================================================================
// 6. SHILAJIT SECTION INTERACTIVITY
// ==========================================================================
function setupShilajitControls() {
    const weightButtons = document.querySelectorAll('.shilajit-special-section .weight-btn');
    const priceDisplay = document.getElementById('shilajitActivePrice');
    const addShilajitBtn = document.getElementById('addShilajitBtn');

    weightButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            weightButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            activeShilajitGrams = btn.getAttribute('data-grams');
            activeShilajitPrice = parseInt(btn.getAttribute('data-price'), 10);

            if (priceDisplay) {
                priceDisplay.textContent = activeShilajitPrice.toLocaleString();
            }
        });
    });

    if (addShilajitBtn) {
        addShilajitBtn.addEventListener('click', () => {
            const shilajitProd = PRODUCTS_DATA.find(p => p.id === 'shilajit-gold');
            if (!shilajitProd) return;

            addToCart({
                id: `shilajit-gold-${activeShilajitGrams}`,
                prodId: 'shilajit-gold',
                titleUr: `خالص گولڈ سلاجیت (${activeShilajitGrams})`,
                titleEn: `Pure Gold Shilajit (${activeShilajitGrams})`,
                weightLabel: activeShilajitGrams,
                price: activeShilajitPrice,
                image: shilajitProd.image,
                qty: 1
            });

            openCart();
        });
    }
}

// ==========================================================================
// 7. SHOPPING CART SYSTEM & WHATSAPP CHECKOUT (03463298608)
// ==========================================================================
function addToCartFromCard(prodId) {
    const prod = PRODUCTS_DATA.find(p => p.id === prodId);
    if (!prod) return;

    const select = document.getElementById(`weight-${prodId}`);
    const selectedIdx = select ? parseInt(select.value, 10) : 0;
    const chosenWeight = prod.weights[selectedIdx] || prod.weights[0];
    const weightLabel = currentLang === 'ur' ? chosenWeight.labelUr : chosenWeight.labelEn;

    addToCart({
        id: `${prod.id}-${chosenWeight.price}`,
        prodId: prod.id,
        titleUr: `${prod.nameUr} (${chosenWeight.labelUr})`,
        titleEn: `${prod.nameEn} (${chosenWeight.labelEn})`,
        weightLabel: weightLabel,
        price: chosenWeight.price,
        image: prod.image,
        qty: 1
    });

    openCart();
}

function addToCart(item) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push(item);
    }
    saveCart();
    updateCartUI();
}

function updateCartQty(itemId, delta) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== itemId);
    }
    saveCart();
    updateCartUI();
}

function removeFromCart(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('abrar_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const countBadge = document.getElementById('cartCountBadge');
    const headerCount = document.getElementById('cartItemsCount');
    const cartList = document.getElementById('cartItemsList');
    const cartFooter = document.getElementById('cartFooter');
    const subtotalEl = document.getElementById('cartSubtotal');
    const discountRow = document.getElementById('cartDiscountRow');
    const discountValEl = document.getElementById('cartDiscountVal');
    const deliveryEl = document.getElementById('cartDelivery');
    const totalEl = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (countBadge) countBadge.textContent = totalItems;
    if (headerCount) headerCount.textContent = totalItems;

    if (!cartList) return;

    if (cart.length === 0) {
        cartList.innerHTML = `
            <div class="cart-empty-state">
                <div class="empty-icon">🧺</div>
                <h4>${currentLang === 'ur' ? 'آپ کی ٹوکری خالی ہے' : 'Your Cart is Empty'}</h4>
                <p>${currentLang === 'ur' ? 'اپنی پسند کے خشک میوہ جات یا سلاجیت شامل کریں۔' : 'Add fresh organic nuts or Shilajit to your cart.'}</p>
                <a href="#products" class="btn btn-primary" onclick="closeCart()">${currentLang === 'ur' ? 'خریداری شروع کریں' : 'Start Shopping'}</a>
            </div>
        `;
        if (cartFooter) cartFooter.style.display = 'none';
        return;
    }

    if (cartFooter) cartFooter.style.display = 'block';

    let subtotal = 0;
    cartList.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        const title = currentLang === 'ur' ? item.titleUr : item.titleEn;

        return `
            <div class="cart-item-row">
                <img src="${item.image}" alt="${title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${title}</h4>
                    <span class="cart-item-weight">${item.weightLabel}</span>
                    <div class="cart-item-price" dir="ltr">PKR ${item.price.toLocaleString()} × ${item.qty} = PKR ${itemTotal.toLocaleString()}</div>
                    <div class="cart-item-ctrls">
                        <button type="button" class="qty-btn" onclick="updateCartQty('${item.id}', -1)">-</button>
                        <span class="qty-val">${item.qty}</span>
                        <button type="button" class="qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
                        <button type="button" class="cart-item-remove" onclick="removeFromCart('${item.id}')">${currentLang === 'ur' ? 'حذف کریں ✕' : 'Remove ✕'}</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const discountAmount = appliedCoupon === 'ABRAR10' ? Math.round(subtotal * 0.10) : 0;
    const discountedSubtotal = subtotal - discountAmount;
    const deliveryFee = discountedSubtotal >= 3000 ? 0 : 200;
    const grandTotal = discountedSubtotal + deliveryFee;

    if (subtotalEl) subtotalEl.textContent = `PKR ${subtotal.toLocaleString()}`;

    if (discountRow && discountValEl) {
        if (discountAmount > 0) {
            discountRow.style.display = 'flex';
            discountValEl.textContent = `- PKR ${discountAmount.toLocaleString()}`;
        } else {
            discountRow.style.display = 'none';
        }
    }

    if (deliveryEl) {
        if (deliveryFee === 0) {
            deliveryEl.textContent = currentLang === 'ur' ? 'مفت (Free)' : 'FREE';
            deliveryEl.className = 'cart-summary-val text-success';
        } else {
            deliveryEl.textContent = `PKR ${deliveryFee}`;
            deliveryEl.className = 'cart-summary-val';
        }
    }
    if (totalEl) totalEl.textContent = `PKR ${grandTotal.toLocaleString()}`;
}

function applyCartCoupon() {
    const input = document.getElementById('cartCouponInput');
    const statusMsg = document.getElementById('couponStatusMsg');
    if (!input || !statusMsg) return;

    const code = input.value.trim().toUpperCase();
    if (code === 'ABRAR10') {
        appliedCoupon = 'ABRAR10';
        localStorage.setItem('abrar_coupon', 'ABRAR10');
        statusMsg.textContent = currentLang === 'ur' ? '✓ کوڈ ABRAR10 لگ گیا! 10% رعایت شامل ہے۔' : '✓ Coupon ABRAR10 applied! 10% discount active.';
        statusMsg.style.color = '#168567';
    } else if (code === '') {
        appliedCoupon = '';
        localStorage.removeItem('abrar_coupon');
        statusMsg.textContent = '';
    } else {
        statusMsg.textContent = currentLang === 'ur' ? '✕ غلط کوپن کوڈ۔ ABRAR10 استعمال کریں۔' : '✕ Invalid code. Please use ABRAR10.';
        statusMsg.style.color = '#d92b3a';
    }
    updateCartUI();
}

function openCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
}

function closeCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
}

function checkoutViaWhatsApp() {
    if (cart.length === 0) return;

    let subtotal = 0;
    cart.forEach(item => { subtotal += item.price * item.qty; });
    const discountAmount = appliedCoupon === 'ABRAR10' ? Math.round(subtotal * 0.10) : 0;
    const discountedSubtotal = subtotal - discountAmount;
    const deliveryFee = discountedSubtotal >= 3000 ? 0 : 200;
    const grandTotal = discountedSubtotal + deliveryFee;

    let message = `*السلام علیکم! میں ابرار ڈرائی فروٹ سے آرڈر کرنا چاہتا ہوں۔*\n\n`;
    message += `📋 *آرڈر کی تفصیلات (Order Details):*\n`;

    cart.forEach((item, idx) => {
        message += `${idx + 1}. ${item.titleUr} - ${item.qty} عدد - PKR ${(item.price * item.qty).toLocaleString()}\n`;
    });

    message += `\n💵 *سب ٹوٹل:* PKR ${subtotal.toLocaleString()}`;
    if (discountAmount > 0) {
        message += `\n🏷️ *رعایت (ABRAR10 - 10%):* - PKR ${discountAmount.toLocaleString()}`;
    }
    message += `\n🚚 *ڈلیوری چارجز:* ${deliveryFee === 0 ? 'مفت (FREE)' : 'PKR ' + deliveryFee}`;
    message += `\n💰 *کل واجب الادا رقم (Total):* PKR ${grandTotal.toLocaleString()}`;
    message += `\n\n📍 *میرا نام اور ڈلیوری پتہ:*`;
    message += `\nنام: `;
    message += `\nفون نمبر: `;
    message += `\nپتہ و شہر: `;
    message += `\nطریقہ ادائیگی: کیش آن ڈلیوری (Cash on Delivery)`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
}

// ==========================================================================
// 8. PRODUCT QUICK VIEW MODAL
// ==========================================================================
function openProductModal(prodId) {
    const prod = PRODUCTS_DATA.find(p => p.id === prodId);
    if (!prod) return;

    const modalContent = document.getElementById('modalContent');
    const modalOverlay = document.getElementById('productModalOverlay');
    if (!modalContent || !modalOverlay) return;

    const title = currentLang === 'ur' ? prod.nameUr : prod.nameEn;
    const desc = currentLang === 'ur' ? prod.descUr : prod.descEn;
    const origin = currentLang === 'ur' ? prod.originUr : prod.originEn;

    const weightOptionsHtml = prod.weights.map((w, idx) => {
        const label = currentLang === 'ur' ? w.labelUr : w.labelEn;
        return `<button type="button" class="weight-btn ${idx === 0 ? 'active' : ''}" data-idx="${idx}" data-price="${w.price}">${label}</button>`;
    }).join('');

    modalContent.innerHTML = `
        <div class="modal-img-wrap">
            <img src="${prod.image}" alt="${title}" class="modal-img">
        </div>
        <div class="modal-details">
            <div>
                <span class="product-category-tag">${origin}</span>
                <h3 class="shilajit-item-title" style="margin-top: 6px;">${title}</h3>
                <div class="rating-stars">★★★★★ <span class="rating-num">${currentLang === 'ur' ? '(4.9/5 - تصدیق شدہ معیار)' : '(4.9/5 - Verified Quality)'}</span></div>

                <div class="price-header" style="margin: 14px 0;">
                    <div class="price-box" dir="ltr">
                        <span class="currency">PKR</span>
                        <span class="price-amount" id="modalPrice">${prod.weights[0].price.toLocaleString()}</span>
                    </div>
                </div>

                <p class="shilajit-desc">${desc}</p>

                <div class="weight-selector-group">
                    <label class="weight-label">${currentLang === 'ur' ? 'پیکنگ منتخب کریں:' : 'Select Weight:'}</label>
                    <div class="weight-options" id="modalWeightOptions">
                        ${weightOptionsHtml}
                    </div>
                </div>
            </div>

            <div class="shilajit-actions" style="margin-top: 20px;">
                <button type="button" class="btn btn-primary btn-block" id="modalAddToCartBtn">
                    🛒 ${currentLang === 'ur' ? 'ٹوکری میں شامل کریں' : 'Add to Cart'}
                </button>
            </div>
        </div>
    `;

    modalOverlay.classList.add('open');

    let selectedModalWeight = prod.weights[0];
    const weightBtns = modalContent.querySelectorAll('#modalWeightOptions .weight-btn');
    weightBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            weightBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            selectedModalWeight = prod.weights[idx];
            const modalPrice = document.getElementById('modalPrice');
            if (modalPrice) modalPrice.textContent = selectedModalWeight.price.toLocaleString();
        });
    });

    const modalAddBtn = document.getElementById('modalAddToCartBtn');
    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', () => {
            const weightLabel = currentLang === 'ur' ? selectedModalWeight.labelUr : selectedModalWeight.labelEn;
            addToCart({
                id: `${prod.id}-${selectedModalWeight.price}`,
                prodId: prod.id,
                titleUr: `${prod.nameUr} (${selectedModalWeight.labelUr})`,
                titleEn: `${prod.nameEn} (${selectedModalWeight.labelEn})`,
                weightLabel: weightLabel,
                price: selectedModalWeight.price,
                image: prod.image,
                qty: 1
            });
            closeProductModal();
            openCart();
        });
    }
}

function closeProductModal() {
    const modalOverlay = document.getElementById('productModalOverlay');
    if (modalOverlay) modalOverlay.classList.remove('open');
}

// ==========================================================================
// 9. EVENT LISTENERS, SEARCH, ACCORDIONS & CONTACT FORM
// ==========================================================================
function setupEventListeners() {
    const langBtn = document.getElementById('langSwitchBtn');
    if (langBtn) langBtn.addEventListener('click', toggleLanguage);

    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('open');
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    const cartOpenBtn = document.getElementById('cartOpenBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const applyCouponBtn = document.getElementById('applyCouponBtn');

    if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkoutViaWhatsApp);
    if (applyCouponBtn) applyCouponBtn.addEventListener('click', applyCartCoupon);

    const couponInput = document.getElementById('cartCouponInput');
    if (couponInput && appliedCoupon === 'ABRAR10') {
        couponInput.value = 'ABRAR10';
    }

    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalOverlay = document.getElementById('productModalOverlay');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeProductModal();
        });
    }

    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            filterCategory(tab.getAttribute('data-filter'));
        });
    });

    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });

    const searchTriggerBtn = document.getElementById('searchTriggerBtn');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    const searchResultsContainer = document.getElementById('searchResultsContainer');

    if (searchTriggerBtn && searchOverlay) {
        searchTriggerBtn.addEventListener('click', () => {
            searchOverlay.classList.toggle('open');
            if (searchOverlay.classList.contains('open') && searchInput) {
                searchInput.focus();
            }
        });
    }

    if (searchCloseBtn && searchOverlay) {
        searchCloseBtn.addEventListener('click', () => {
            searchOverlay.classList.remove('open');
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (!searchResultsContainer) return;

            if (query.length < 2) {
                searchResultsContainer.innerHTML = '';
                return;
            }

            const matches = PRODUCTS_DATA.filter(p =>
                p.nameUr.toLowerCase().includes(query) ||
                p.nameEn.toLowerCase().includes(query) ||
                p.originUr.toLowerCase().includes(query) ||
                p.originEn.toLowerCase().includes(query)
            );

            if (matches.length === 0) {
                searchResultsContainer.innerHTML = `<div style="padding: 12px; color: #777;">${currentLang === 'ur' ? 'کوئی پروڈکٹ نہیں ملی' : 'No products found'}</div>`;
                return;
            }

            searchResultsContainer.innerHTML = matches.map(p => {
                const title = currentLang === 'ur' ? p.nameUr : p.nameEn;
                return `
                    <div style="display: flex; align-items: center; gap: 12px; padding: 10px; border-bottom: 1px solid #eee; cursor: pointer;" onclick="openProductModal('${p.id}'); document.getElementById('searchOverlay').classList.remove('open');">
                        <img src="${p.image}" alt="${title}" style="width: 46px; height: 46px; border-radius: 6px; object-fit: cover;">
                        <div>
                            <strong style="color: #0b3d2e; font-size: 0.95rem;">${title}</strong>
                            <div style="font-size: 0.82rem; color: #b86c24;" dir="ltr">PKR ${p.weights[0].price.toLocaleString()}</div>
                        </div>
                    </div>
                `;
            }).join('');
        });
    }

    const couponCodePill = document.getElementById('couponCodePill');
    const copiedMsg = document.getElementById('copiedMsg');
    if (couponCodePill && copiedMsg) {
        couponCodePill.addEventListener('click', () => {
            if (navigator.clipboard) {
                navigator.clipboard.writeText('ABRAR10').catch(() => {});
            }
            appliedCoupon = 'ABRAR10';
            localStorage.setItem('abrar_coupon', 'ABRAR10');
            if (couponInput) couponInput.value = 'ABRAR10';
            updateCartUI();
            copiedMsg.style.display = 'inline';
            setTimeout(() => { copiedMsg.style.display = 'none'; }, 2500);
        });
    }

    const contactForm = document.getElementById('contactForm');
    const formSuccessAlert = document.getElementById('formSuccessAlert');
    if (contactForm && formSuccessAlert) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName').value;
            const phone = document.getElementById('contactPhone').value;
            const city = document.getElementById('contactCity').value;
            const msg = document.getElementById('contactMsg').value;

            const waContactMsg = `*نئی آن لائن انکوائری (Abrar Dry Fruits)*\nنام: ${name}\nفون: ${phone}\nشہر: ${city}\nپیغام: ${msg}`;
            const sendUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waContactMsg)}`;

            formSuccessAlert.style.display = 'block';
            contactForm.reset();

            setTimeout(() => {
                window.open(sendUrl, '_blank', 'noopener,noreferrer');
            }, 600);
        });
    }

    const backToTopBtn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('show', window.scrollY > 400);
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    setupShilajitControls();
}

// ==========================================================================
// 10. GLOBAL IMAGE ERROR FALLBACK (Static + Dynamic Images)
// ==========================================================================
function setupGlobalImageFallback() {
    document.addEventListener('error', (event) => {
        const target = event.target;
        if (target && target.tagName === 'IMG' && target.src !== FALLBACK_SVG) {
            target.src = FALLBACK_SVG;
        }
    }, true);
}
