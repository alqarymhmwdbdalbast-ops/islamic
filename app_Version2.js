// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupHomeCards();
    setupQuran();
    setupAdhkar();
    setupAsmaAlHusna();
    setupHadith();
    setupTasbih();
    setupPrayerTimes();
}

// ============ NAVIGATION ============
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            navigateTo(section);
            navMenu.classList.remove('active');
        });
    });

    hamburger?.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

function navigateTo(sectionName) {
    // إخفاء جميع الأقسام
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // إظهار القسم المختار
    const sectionId = `${sectionName}-section`;
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }

    // تحديث الروابط النشطة
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionName) {
            link.classList.add('active');
        }
    });
}

// ============ HOME CARDS ============
function setupHomeCards() {
    const homeCards = document.querySelectorAll('.home-card');
    homeCards.forEach(card => {
        card.addEventListener('click', () => {
            const section = card.dataset.section;
            navigateTo(section);
        });
    });
}

// ============ QURAN SECTION ============
function setupQuran() {
    const suraSelect = document.getElementById('suraSelect');
    const readerSelect = document.getElementById('readerSelect');
    const ayasList = document.getElementById('ayasList');

    // ملء قائمة السور
    quranSuras.forEach(sura => {
        const option = document.createElement('option');
        option.value = sura.number;
        option.textContent = `${sura.number}. ${sura.name}`;
        suraSelect.appendChild(option);
    });

    // ملء قائمة القراء
    readers.forEach(reader => {
        const option = document.createElement('option');
        option.value = reader.id;
        option.textContent = reader.name;
        readerSelect.appendChild(option);
    });

    // عند اختيار سورة
    suraSelect.addEventListener('change', () => {
        if (suraSelect.value) {
            displaySura(parseInt(suraSelect.value));
        }
    });

    // عند اختيار قارئ
    readerSelect.addEventListener('change', () => {
        if (suraSelect.value && readerSelect.value) {
            loadAudio(parseInt(suraSelect.value), readerSelect.value);
        }
    });
}

function displaySura(suraNumber) {
    const sura = quranSuras.find(s => s.number === suraNumber);
    const suraInfo = document.getElementById('suraInfo');
    const ayasList = document.getElementById('ayasList');

    suraInfo.innerHTML = `
        <h3>${sura.name}</h3>
        <p>${sura.englishName}</p>
        <p>عدد الآيات: ${sura.ayaCount}</p>
    `;

    // محاكاة تحميل الآيات
    ayasList.innerHTML = '';
    for (let i = 1; i <= Math.min(sura.ayaCount, 10); i++) {
        const ayaItem = document.createElement('div');
        ayaItem.className = 'aya-item';
        ayaItem.innerHTML = `
            <div class="aya-text">
                <span class="aya-number">${i}</span>
                نص الآية ${i} من سورة ${sura.name}
            </div>
        `;
        ayaItem.addEventListener('click', () => {
            showTafsir(suraNumber, i, sura.name);
        });
        ayasList.appendChild(ayaItem);
    }
}

function loadAudio(suraNumber, readerId) {
    const audio = document.getElementById('quranAudio');
    // في تطبيق حقيقي، يتم تحميل الرابط من API
    audio.src = `https://example.com/quran/${readerId}/${suraNumber}.mp3`;
}

function showTafsir(suraNumber, ayaNumber, suraName) {
    const modal = document.getElementById('tafsirModal');
    const tafsirContent = document.getElementById('tafsirContent');

    tafsirContent.innerHTML = `
        <h4>سورة ${suraName} - الآية ${ayaNumber}</h4>
        <div style="margin-top: 1rem;">
            <h5>تفسير ابن كثير:</h5>
            <p>شرح الآية من تفسير ابن كثير...</p>
            
            <h5 style="margin-top: 1rem;">التفسير الميسّر:</h5>
            <p>شرح الآية بلغة ميسرة...</p>
            
            <h5 style="margin-top: 1rem;">تفسير السعدي:</h5>
            <p>شرح الآية من تفسير السعدي...</p>
        </div>
    `;

    modal.classList.add('show');
}

// إغلاق المودال
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('tafsirModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn?.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
});

// ============ ADHKAR SECTION ============
function setupAdhkar() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const adhkarList = document.getElementById('adhkarList');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // إزالة الفئة النشطة
            categoryBtns.forEach(b => b.classList.remove('active'));
            // إضافة الفئة النشطة
            btn.classList.add('active');

            const category = btn.dataset.category;
            displayAdhkar(category);
        });
    });

    // عرض جميع الأذكار في البداية
    displayAdhkar('all');
}

function displayAdhkar(category) {
    const adhkarList = document.getElementById('adhkarList');
    adhkarList.innerHTML = '';

    let filteredAdhkar = adhkar;
    if (category !== 'all') {
        filteredAdhkar = adhkar.filter(a => a.category === category);
    }

    filteredAdhkar.forEach(item => {
        const adhkarItem = document.createElement('div');
        adhkarItem.className = 'adhkar-item';
        adhkarItem.innerHTML = `
            <div class="adhkar-title">${item.title}</div>
            <div class="adhkar-text">${item.text}</div>
            <div class="adhkar-count">تكرار: ${item.count}</div>
            <button class="adhkar-copy-btn" onclick="copyToClipboard('${item.text}')">نسخ</button>
        `;
        adhkarList.appendChild(adhkarItem);
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('تم النسخ بنجاح');
    });
}

// ============ ASMA AL-HUSNA SECTION ============
function setupAsmaAlHusna() {
    const asmaSearch = document.getElementById('asmaSearch');
    const asmaList = document.getElementById('asmaList');

    displayAsma(asmaAlHusna);

    asmaSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = asmaAlHusna.filter(asma => 
            asma.name.includes(query) || asma.meaning.includes(query)
        );
        displayAsma(filtered);
    });
}

function displayAsma(asmaList) {
    const container = document.getElementById('asmaList');
    container.innerHTML = '';

    asmaList.forEach(asma => {
        const asmaCard = document.createElement('div');
        asmaCard.className = 'asma-card';
        asmaCard.innerHTML = `
            <h3>${asma.name}</h3>
            <p>${asma.meaning}</p>
            <p style="font-size: 0.8rem; margin-top: 0.5rem;">${asma.number}/99</p>
        `;
        container.appendChild(asmaCard);
    });
}

// ============ HADITH SECTION ============
function setupHadith() {
    const haditSearch = document.getElementById('haditSearch');
    const haditList = document.getElementById('haditList');

    displayHadith(hadiths);

    haditSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = hadiths.filter(h => 
            h.text.toLowerCase().includes(query)
        );
        displayHadith(filtered);
    });
}

function displayHadith(haditList) {
    const container = document.getElementById('haditList');
    container.innerHTML = '';

    haditList.forEach(hadith => {
        const haditItem = document.createElement('div');
        haditItem.className = 'hadith-item';
        haditItem.innerHTML = `
            <div class="hadith-number">الحديث رقم: ${hadith.number}</div>
            <div class="hadith-text">${hadith.text}</div>
            <div class="hadith-explanation">
                <div class="hadith-explanation-title">الشرح:</div>
                <p>${hadith.explanation}</p>
            </div>
        `;
        container.appendChild(haditItem);
    });
}

// ============ TASBIH SECTION ============
function setupTasbih() {
    let count = 0;
    const counter = document.getElementById('tasbihCounter');
    const tasbihBtn = document.getElementById('tasbihBtn');
    const resetBtn = document.getElementById('resetBtn');
    const presetBtns = document.querySelectorAll('.preset-btn');

    tasbihBtn.addEventListener('click', () => {
        count++;
        counter.textContent = count;
        counter.style.animation = 'none';
        setTimeout(() => {
            counter.style.animation = 'pulse 0.5s ease-in-out';
        }, 10);
    });

    resetBtn.addEventListener('click', () => {
        count = 0;
        counter.textContent = '0';
    });

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            count = parseInt(btn.dataset.count);
            counter.textContent = count;
        });
    });
}

// ============ PRAYER TIMES SECTION ============
function setupPrayerTimes() {
    const getLocationBtn = document.getElementById('getLocationBtn');
    const searchCityBtn = document.getElementById('searchCityBtn');
    const cityInput = document.getElementById('cityInput');

    getLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const { latitude, longitude } = position.coords;
                    fetchPrayerTimes(latitude, longitude);
                },
                error => {
                    alert('فشل الحصول على الموقع الجغرافي');
                }
            );
        }
    });

    searchCityBtn.addEventListener('click', () => {
        const cityName = cityInput.value.trim();
        if (cityName) {
            searchCity(cityName);
        }
    });

    // تحديث الصلاة القادمة كل دقيقة
    setInterval(updateNextPrayer, 60000);
    updateNextPrayer();
}

function fetchPrayerTimes(latitude, longitude) {
    // استخدام API حقيقية مثل Aladhan API
    const url = `https://api.aladhan.com/v1/timings/${new Date().getTime().toString().slice(0, 10)}?latitude=${latitude}&longitude=${longitude}&method=2`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayPrayerTimes(data.data.timings);
        })
        .catch(error => {
            console.error('خطأ:', error);
            displayPrayerTimes(defaultPrayerTimes);
        });
}

function searchCity(cityName) {
    const city = popularCities.find(c => c.name === cityName);
    if (city) {
        fetchPrayerTimes(city.lat, city.lng);
    } else {
        alert('لم يتم العثور على المدينة');
    }
}

function displayPrayerTimes(times) {
    document.getElementById('fajr-time').textContent = times.Fajr || '--:--';
    document.getElementById('sunrise-time').textContent = times.Sunrise || '--:--';
    document.getElementById('dhuhr-time').textContent = times.Dhuhr || '--:--';
    document.getElementById('asr-time').textContent = times.Asr || '--:--';
    document.getElementById('maghrib-time').textContent = times.Maghrib || '--:--';
    document.getElementById('isha-time').textContent = times.Isha || '--:--';
}

function updateNextPrayer() {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const prayers = [
        { name: 'الفجر', time: document.getElementById('fajr-time').textContent },
        { name: 'الظهر', time: document.getElementById('dhuhr-time').textContent },
        { name: 'العصر', time: document.getElementById('asr-time').textContent },
        { name: 'المغرب', time: document.getElementById('maghrib-time').textContent },
        { name: 'العشاء', time: document.getElementById('isha-time').textContent }
    ];

    // البحث عن الصلاة القادمة
    let nextPrayer = prayers[0];
    for (let prayer of prayers) {
        if (prayer.time > currentTime) {
            nextPrayer = prayer;
            break;
        }
    }

    document.getElementById('nextPrayerName').textContent = nextPrayer.name;
    
    // حساب الوقت المتبقي
    const remaining = calculateTimeRemaining(nextPrayer.time);
    document.getElementById('remainingTime').textContent = remaining;
}

function calculateTimeRemaining(prayerTime) {
    const now = new Date();
    const [hours, minutes] = prayerTime.split(':').map(Number);
    
    let prayerDate = new Date();
    prayerDate.setHours(hours, minutes, 0);
    
    if (prayerDate < now) {
        prayerDate.setDate(prayerDate.getDate() + 1);
    }
    
    const diff = prayerDate - now;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    
    return `${h} ساعة و ${m} دقيقة`;
}