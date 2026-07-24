// سور القرآن الكريم
const quranSuras = [
    { number: 1, name: "الفاتحة", englishName: "Al-Fatiha", ayaCount: 7 },
    { number: 2, name: "البقرة", englishName: "Al-Baqarah", ayaCount: 286 },
    { number: 3, name: "آل عمران", englishName: "Al-Imran", ayaCount: 200 },
    { number: 4, name: "النساء", englishName: "An-Nisa", ayaCount: 176 },
    { number: 5, name: "المائدة", englishName: "Al-Maidah", ayaCount: 120 },
    { number: 6, name: "الأنعام", englishName: "Al-An'am", ayaCount: 165 },
    { number: 7, name: "الأعراف", englishName: "Al-A'raf", ayaCount: 206 },
    { number: 8, name: "الأنفال", englishName: "Al-Anfal", ayaCount: 75 },
    { number: 9, name: "التوبة", englishName: "At-Tawbah", ayaCount: 129 },
    { number: 10, name: "يونس", englishName: "Yunus", ayaCount: 109 },
];

// القراء
const readers = [
    { name: "محمد الطبلاوي", id: "001" },
    { name: "عبدالباسط عبدالصمد", id: "002" },
    { name: "القاضي عياض", id: "003" },
    { name: "أحمد بن علي العجمي", id: "004" },
];

// أسماء الله الحسنى
const asmaAlHusna = [
    { number: 1, name: "الله", meaning: "الإله المعبود بحق" },
    { number: 2, name: "الرحمن", meaning: "ذو الرحمة الواسعة" },
    { number: 3, name: "الرحيم", meaning: "الرحيم بخلقه" },
    { number: 4, name: "الملك", meaning: "المالك لكل شيء" },
    { number: 5, name: "القدوس", meaning: "المنزه عن النقائص" },
    { number: 6, name: "السلام", meaning: "ذو السلامة والسلام" },
    { number: 7, name: "المؤمن", meaning: "المصدق لرسله" },
    { number: 8, name: "العزيز", meaning: "القوي الذي لا يغلب" },
    { number: 9, name: "الجبار", meaning: "الذي يجبر الخواطر" },
    { number: 10, name: "المتكبر", meaning: "المتعظم عن سفاسف الأمور" },
    { number: 11, name: "الخالق", meaning: "خالق كل شيء" },
    { number: 12, name: "البارئ", meaning: "الذي يخلق الأشياء مبرأة" },
    { number: 13, name: "المصور", meaning: "الذي يصور الخلق" },
    { number: 14, name: "الغفار", meaning: "الذي يغفر الذنوب" },
    { number: 15, name: "القهار", meaning: "الذي يقهر كل شيء" },
    { number: 16, name: "الوهاب", meaning: "المعطي الكريم" },
    { number: 17, name: "الرزاق", meaning: "المتكفل برزق الخلق" },
    { number: 18, name: "الفتاح", meaning: "الذي يفتح الأقفال" },
    { number: 19, name: "العليم", meaning: "العالم بكل شيء" },
    { number: 20, name: "القابض", meaning: "الذي يقبض الأرزاق" },
    { number: 21, name: "الباسط", meaning: "الذي يبسط الأرزاق" },
    { number: 22, name: "الخافض", meaning: "الذي يخفض الأشياء" },
    { number: 23, name: "الرافع", meaning: "الذي يرفع الأشياء" },
    { number: 24, name: "المعز", meaning: "الذي يعز من يشاء" },
    { number: 25, name: "المذل", meaning: "الذي يذل من يشاء" },
    { number: 26, name: "السميع", meaning: "السامع لكل صوت" },
    { number: 27, name: "البصير", meaning: "الناظر إلى كل شيء" },
    { number: 28, name: "الحكم", meaning: "الذي يحكم بالحق" },
    { number: 29, name: "العدل", meaning: "الذي يعدل في حكمه" },
    { number: 30, name: "اللطيف", meaning: "الدقيق في علمه وصنعه" }
];

// الأذكار
const adhkar = [
    {
        category: "morning",
        title: "سبحان الله وبحمده",
        text: "سبحان الله وبحمده، سبحان الله العظيم",
        count: "مائة مرة"
    },
    {
        category: "morning",
        title: "لا إله إلا الله",
        text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",
        count: "عشر مرات"
    },
    {
        category: "evening",
        title: "حسبي الله",
        text: "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم",
        count: "سبع مرات"
    },
    {
        category: "sleep",
        title: "دعاء النوم",
        text: "بسم الله أموت وأحيا",
        count: "قبل النوم"
    },
    {
        category: "eating",
        title: "دعاء الطعام",
        text: "الحمد لله الذي أطعمنا وسقانا وجعلنا من المسلمين",
        count: "بعد الانتهاء من الطعام"
    },
    {
        category: "general",
        title: "استغفار",
        text: "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه",
        count: "في أي وقت"
    }
];

// أحاديث صحيح البخاري (نموذج)
const hadiths = [
    {
        number: 1,
        text: "عن عمر بن الخطاب قال: سمعت رسول الله صلى الله عليه وسلم يقول: إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله، ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها فهجرته إلى ما هاجر إليه",
        explanation: "هذا الحديث يدل على أن صحة العمل واستقامته موقوفة على صحة النية وخلوصها لله تعالى. وأن كل عمل يعتبر بالنية التي قام من أجلها."
    },
    {
        number: 2,
        text: "عن أبي هريرة قال: قال رسول الله صلى الله عليه وسلم: من آمن بالله واليوم الآخر فليقل خيراً أو ليصمت",
        explanation: "يرشد هذا الحديث إلى حفظ اللسان من الحديث الذي ليس فيه خير. وفيه نهي عن الكلام الذي لا ينفع في الدين والدنيا."
    }
];

// مواقيت الصلاة - نموذج (يمكن تحديثه من API)
const defaultPrayerTimes = {
    fajr: "05:30",
    sunrise: "06:50",
    dhuhr: "12:00",
    asr: "15:30",
    maghrib: "18:30",
    isha: "20:00"
};

// تفسير آيات (نموذج)
const quranTafsir = {
    "1:1": {
        text: "بسم الله الرحمن الرحيم",
        tafsir: "تفسير ابن كثير: بسم الله الرحمن الرحيم - يبدأ الإنسان بذكر أعظم أسماء الله تعالى وهي الله والرحمن والرحيم."
    }
};

// مدن شهيرة للبحث عن مواقيت الصلاة
const popularCities = [
    { name: "الرياض", lat: 24.7136, lng: 46.6753 },
    { name: "مكة", lat: 21.4225, lng: 39.8262 },
    { name: "المدينة", lat: 24.4672, lng: 39.6028 },
    { name: "جدة", lat: 21.5433, lng: 39.1727 },
    { name: "الدمام", lat: 26.3959, lng: 50.1956 }
];