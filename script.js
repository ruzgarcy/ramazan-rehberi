document.addEventListener('DOMContentLoaded', () => {
    // --- 0. Stars Canvas ---
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    let stars = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();
    class Star {
        constructor() { this.init(); }
        init() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.size = Math.random() * 1.5; this.opacity = Math.random(); this.blink = 0.005 + Math.random() * 0.01; }
        update() { this.opacity += this.blink; if (this.opacity > 1 || this.opacity < 0.1) this.blink = -this.blink; }
        draw() { ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); }
    }
    for (let i = 0; i < 150; i++) stars.push(new Star());
    const animate = () => { ctx.clearRect(0, 0, canvas.width, canvas.height); stars.forEach(s => { s.update(); s.draw(); }); requestAnimationFrame(animate); };
    animate();

    // --- 1. AI Assistant Logic ---
    const ramadanKB = [
        { keys: ['selam', 'merhaba', 'nasılsın'], ans: "Ve Aleyküm Selam! Razaman asistanınız olarak size oruç, abdest, dualar ve dini bilgiler konusunda rehberlik edebilirim." },
        { keys: ['abdest', 'şart', 'farz'], ans: "Abdestin farzları dörttür: Yüzü yıkamak, elleri (dirseklerle birlikte) yıkamak, başın dörtte birini meshetmek ve ayakları (topuklarla birlikte) yıkamak." },
        { keys: ['fitre', '2026', 'tl'], ans: "2026 yılı Fitre miktarı Diyanet tarafından **240 TL** olarak belirlenmiştir." },
        { keys: ['iman'], ans: "İmanın şartları 6'dır: Allah'a, meleklere, kitaplara, peygamberlere, ahirete, kaza ve kadere inanmak." },
        { keys: ['islam'], ans: "İslam'ın şartları 5'tir: Kelime-i Şehadet, Namaz, Oruç, Zekat ve Hac." }
    ];
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatWindow = document.getElementById('chat-window');
    const addMsg = (text, sender) => {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        div.innerText = text;
        chatWindow.appendChild(div);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    };
    if (sendBtn) {
        sendBtn.onclick = () => {
            const val = chatInput.value.toLowerCase().trim();
            if (!val) return;
            addMsg(chatInput.value, 'user');
            chatInput.value = '';
            setTimeout(() => {
                let hit = ramadanKB.find(item => item.keys.some(k => val.includes(k)));
                addMsg(hit ? hit.ans : "Bu konuda en doğru bilgi için Diyanet kaynaklarını inceleyebilirsiniz. Başka bir sorunuz var mı?", 'system');
            }, 500);
        };
    }
    if (chatInput) chatInput.onkeypress = (e) => e.key === 'Enter' && sendBtn.onclick();

    // --- 2. Esmaül Hüsna ---
    const esma99 = [
        { a: "اَللّٰه", t: "Allah", m: "Her ismin vasfını ihtiva eden öz isim.", c: "66" },
        { a: "اَلرَّحْمٰنُ", t: "er-Rahmân", m: "Dünyada bütün mahlûkata merhamet eden.", c: "298" },
        { a: "اَلرَّحِيمُ", t: "er-Rahîm", m: "Ahirette sadece mü'minlere merhamet eden.", c: "258" },
        { a: "اَلْمَلِكُ", t: "el-Melik", m: "Kâinatın gerçek sahibi ve hükümdarı.", c: "90" },
        { a: "اَلْقُدُّوسُ", t: "el-Kuddûs", m: "Her türlü eksiklikten uzak, pek temiz.", c: "170" },
        { a: "اَلسَّلَامُ", t: "es-Selâm", m: "Esenlik veren, tehlikelerden kurtaran.", c: "131" },
        { a: "اَلْمُؤْمِنُ", t: "el-Mü'min", m: "Gönüllere iman veren, güven sağlayan.", c: "136" },
        { a: "اَلْمُهَيْمِنُ", t: "el-Müheymin", m: "Her şeyi görüp gözeten.", c: "145" },
        { a: "اَلْعَزِيزُ", t: "el-Azîz", m: "Yegane galip, izzet sahibi.", c: "94" },
        { a: "اَلْجَبَّارُ", t: "el-Cebbâr", m: "Dilediğini yapan, güç sahibi.", c: "206" },
        { a: "اَلْمُتَكَبِّرُ", t: "el-Mütekebbir", m: "Büyüklükte eşi olmayan.", c: "662" },
        { a: "اَلْخَالِقُ", t: "el-Hâlık", m: "Yoktan var eden, yaratan.", c: "731" },
        { a: "اَلْبَارِئُ", t: "el-Bâri’", m: "Her şeyi birbirine uygun yaratan.", c: "213" },
        { a: "اَلْمُصَوِّرُ", t: "el-Musavvir", m: "Şekil ve suret veren.", c: "336" },
        { a: "اَلْغَفَّارُ", t: "el-Gaffâr", m: "Günahları çokça bağışlayan.", c: "1281" },
        { a: "اَلْقَهَّارُ", t: "el-Kahhâr", m: "Her şeye galip gelen.", c: "306" },
        { a: "اَلْوَهَّابُ", t: "el-Vehhâb", m: "Nimetleri karşılıksız veren.", c: "14" },
        { a: "اَلرَّزَّاقُ", t: "er-Rezzâk", m: "Rızık veren, doyuran.", c: "308" },
        { a: "اَلْفَتَّاحُ", t: "el-Fettâh", m: "Zorlukları açan, kolaylaştıran.", c: "489" },
        { a: "اَلْعَلِيمُ", t: "el-Alîm", m: "Her şeyi hakkıyla bilen.", c: "150" }
    ];
    const updateEsma = () => {
        if (!esma99 || esma99.length === 0) return;
        const item = esma99[Math.floor(Math.random() * esma99.length)];
        const eArabic = document.getElementById('esma-arabic');
        const eTurkish = document.getElementById('esma-turkish');
        const eMeaning = document.getElementById('esma-meaning');
        const eCount = document.getElementById('esma-count');
        if (eArabic) eArabic.innerText = item.a;
        if (eTurkish) eTurkish.innerText = item.t;
        if (eMeaning) eMeaning.innerText = item.m;
        if (eCount) eCount.innerText = item.c;
    };
    if (document.getElementById('next-esma-btn')) document.getElementById('next-esma-btn').onclick = updateEsma;
    updateEsma();

    // --- 3. Smart Non-Repeating Menu ---
    const menuler = [
        { t: "Mercimek Çorbası", d: "İslim Kebabı, Pirinç Pilavı ve Güllaç" },
        { t: "Ezogelin Çorbası", d: "Hünkar Beğendi ve Kemalpaşa Tatlısı" },
        { t: "Yayla Çorbası", d: "Karnıyarık ve Fırın Sütlaç" },
        { t: "Taze Fasulye", d: "Bulgur Pilavı ve Revani" }
    ];
    let menuQueue = [...menuler].sort(() => Math.random() - 0.5);
    const updateMenu = () => {
        if (menuQueue.length === 0) menuQueue = [...menuler].sort(() => Math.random() - 0.5);
        const m = menuQueue.pop();
        document.getElementById('menu-title').innerText = m.t;
        document.getElementById('menu-detail').innerText = m.d;
    };
    if (document.getElementById('new-menu-btn')) document.getElementById('new-menu-btn').onclick = updateMenu;
    updateMenu();

    // --- 4. Günün Duası & Hadisi ---
    const dualar = [
        { a: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", t: "Allah'ım! Sen affedicisin, affetmeyi seversin, beni de affet." },
        { a: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً", t: "Rabbimiz! Bize dünyada iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru." }
    ];
    const hadisler = [
        { t: "Oruç tutun ki sıhhat bulasınız.", s: "Hadis-i Şerif (Taberani)" },
        { t: "Kim Ramazan orucunu inanarak ve sevabını Allah'tan bekleyerek tutarsa geçmiş günahları bağışlanır.", s: "Hadis-i Şerif (Buhari)" },
        { t: "Ramazan ayı girdiğinde cennet kapıları açılır, cehennem kapıları kapanır ve şeytanlar bağlanır.", s: "Hadis-i Şerif (Müslim)" }
    ];

    const updateDua = () => {
        const d = dualar[Math.floor(Math.random() * dualar.length)];
        document.getElementById('dua-arabic').innerText = d.a;
        document.getElementById('dua-turkish').innerText = `"${d.t}"`;
    };
    if (document.getElementById('next-dua-btn')) document.getElementById('next-dua-btn').onclick = updateDua;

    const updateHadis = () => {
        const h = hadisler[Math.floor(Math.random() * hadisler.length)];
        const hadisText = document.getElementById('hadis-text');
        const hadisSource = document.getElementById('hadis-source');
        if (hadisText) hadisText.innerText = `"${h.t}"`;
        if (hadisSource) hadisSource.innerText = h.s;
    };
    if (document.getElementById('next-hadis-btn')) document.getElementById('next-hadis-btn').onclick = updateHadis;
    updateHadis();

    // --- 5. Zikirmatik ---
    let c = parseInt(localStorage.getItem('ram-zikir')) || 0;
    const disp = document.getElementById('tasbih-display'); if (disp) disp.innerText = c;
    if (document.getElementById('count-btn')) {
        document.getElementById('count-btn').onclick = () => {
            c++; disp.innerText = c; localStorage.setItem('ram-zikir', c);
        };
    }
    if (document.getElementById('reset-btn')) {
        document.getElementById('reset-btn').onclick = () => {
            if (confirm("Sıfırlansın mı?")) { c = 0; disp.innerText = 0; localStorage.setItem('ram-zikir', 0); }
        };
    }

    // --- 6. Dual Countdown Logic (City Selection Enhanced) ---
    let timings = { f: "05:15", m: "18:45" };
    let currentCity = localStorage.getItem('ram-city') || 'Istanbul';
    const citySelect = document.getElementById('city-select');
    if (citySelect) {
        citySelect.value = currentCity;
        citySelect.onchange = (e) => {
            currentCity = e.target.value;
            localStorage.setItem('ram-city', currentCity);
            fetchTimings();
        };
    }

    const updateTimer = () => {
        const now = new Date();
        const fH = timings.f.split(':'); const mH = timings.m.split(':');

        let sTarget = new Date(); sTarget.setHours(fH[0], fH[1], 0);
        if (now > sTarget) sTarget = new Date(sTarget.getTime() + 86400000);

        let iTarget = new Date(); iTarget.setHours(mH[0], mH[1], 0);
        if (now > iTarget) iTarget = new Date(iTarget.getTime() + 86400000);

        const sDiff = sTarget - now;
        const iDiff = iTarget - now;

        const sH = document.getElementById('s-hours');
        const sM = document.getElementById('s-minutes');
        const sS = document.getElementById('s-seconds');
        if (sH) sH.innerText = String(Math.floor(sDiff / 3600000)).padStart(2, '0');
        if (sM) sM.innerText = String(Math.floor((sDiff % 3600000) / 60000)).padStart(2, '0');
        if (sS) sS.innerText = String(Math.floor((sDiff % 60000) / 1000)).padStart(2, '0');

        const iH = document.getElementById('i-hours');
        const iM = document.getElementById('i-minutes');
        const iS = document.getElementById('i-seconds');
        if (iH) iH.innerText = String(Math.floor(iDiff / 3600000)).padStart(2, '0');
        if (iM) iM.innerText = String(Math.floor((iDiff % 3600000) / 60000)).padStart(2, '0');
        if (iS) iS.innerText = String(Math.floor((iDiff % 60000) / 1000)).padStart(2, '0');
    };

    const fetchTimings = () => {
        fetch(`https://api.aladhan.com/v1/timingsByCity?city=${currentCity}&country=Turkey&method=13`)
            .then(r => r.json())
            .then(res => {
                if (res && res.data && res.data.timings) {
                    timings.f = res.data.timings.Fajr;
                    timings.m = res.data.timings.Maghrib;
                    updateTimer();
                }
            })
            .catch(err => console.error("API Hatası:", err));
    };
    setInterval(updateTimer, 1000);
    fetchTimings();

    // Journal
    document.querySelectorAll('.task-item').forEach(t => {
        const id = t.dataset.task; if (localStorage.getItem('j-' + id)) t.classList.add('done');
        t.onclick = () => { t.classList.toggle('done'); localStorage.setItem('j-' + id, t.classList.contains('done') ? '1' : ''); };
    });

    // Mani
    const maniler = [
        "Akşam oldu iftar vaktidir, Sofralar nurla dolsun.",
        "Sahura kalkan huzur bulsun.",
        "Ramazan geldi hoş geldi, Gönüllere neşe geldi.",
        "Mübarek Ramazan ayı, Bereketin adresi burayı."
    ];
    const maniBtn = document.getElementById('next-mani-btn');
    const maniText = document.getElementById('mani-text');
    if (maniBtn) {
        maniBtn.onclick = () => { maniText.innerText = maniler[Math.floor(Math.random() * maniler.length)]; };
    }
    if (maniText) maniText.innerText = maniler[0];

    // İlahi - Direkt link veya arama
    window.playVideo = (input) => {
        // Eğer 11 karakterli YouTube ID ise direk aç, mümkün değilse ara
        if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
            window.open(`https://www.youtube.com/watch?v=${input}`, '_blank');
        } else {
            window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(input)}`, '_blank');
        }
    };
});
