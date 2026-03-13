// ==========================================
// 1. TARTALOM ADATBÁZIS (30 Nap)
// ==========================================
const programData = [
    { organ: "Bélrendszer", food: "Kefir", science: "A kefirben lévő probiotikumok támogatják a mikrobiom sokszínűségét, javítva az emésztést és az immunválaszt.", challenge: "Igyál meg egy pohár kefirt a nap folyamán." },
    { organ: "Agy", food: "Dió", science: "A dió alfa-linolénsavban (ALA) gazdag, ami gyulladáscsökkentő hatású és védi az idegsejteket.", challenge: "Egyél egy marék diót tízóraira." },
    { organ: "Szív", food: "Zabpehely", science: "A béta-glükán rostok megkötik az epesavakat, ezáltal segítenek csökkenteni a vér koleszterinszintjét.", challenge: "Indítsd a napot egy tál zabkásával." },
    { organ: "Máj", food: "Brokkoli", science: "A glükózinolátok segítik a máj 2-es fázisú méregtelenítő enzimjeinek termelődését.", challenge: "Egyél egy adag párolt vagy sült brokkolit a főétkezéshez." },
    { organ: "Vesék", food: "Víz", science: "A megfelelő vízfogyasztás biztosítja a vesék szűrési funkcióját és megelőzi a vesekövek kialakulását.", challenge: "Igyál ma meg legalább 2,5 liter tiszta vizet." },
    { organ: "Bőr", food: "Avokádó", science: "Az egészséges zsírok és az E-vitamin hidratálják a bőrt és védik az oxidatív stressztől.", challenge: "Tegyél egy fél avokádót a szendvicsedbe vagy salátádba." },
    { organ: "Immunrendszer", food: "Fokhagyma", science: "Az allicin nevű kénvegyület bizonyítottan erős antimikrobiális és immunstimuláló hatású.", challenge: "Használj friss fokhagymát a mai főzés során." },
    { organ: "Agy", food: "Lazac", science: "A DHA omega-3 zsírsavak alapvető építőkövei az idegsejtek membránjainak, javítják a kognitív funkciókat.", challenge: "Egyél ma legalább 100g zsíros halat (lazac, makréla vagy szardínia)." },
    { organ: "Tüdő", food: "Alma", science: "A kvercetin nevű flavonoid antioxidáns hatású, ami segíthet a tüdőkapacitás megőrzésében.", challenge: "Fogyassz el egy egész almát héjával együtt." },
    { organ: "Bélrendszer", food: "Chia mag", science: "A chia mag kiemelkedő prebiotikus rostforrás, ami zselés formában védi a bélnyálkahártyát.", challenge: "Készíts chia pudingot vagy szórj 1 evőkanálnyit a joghurtodba." },
    { organ: "Szív", food: "Olívaolaj", science: "Az extra szűz olívaolaj polifenoljai megakadályozzák az LDL koleszterin oxidációját az erekben.", challenge: "Cseréld le a főzőzsiradékot, vagy tegyél 1 ek olívaolajat a salátádra." },
    { organ: "Máj", food: "Zöld tea", science: "A zöld tea katekinei (különösen az EGCG) segítik a máj zsíranyagcseréjét.", challenge: "Igyál meg egy csésze cukrozatlan zöld teát." },
    { organ: "Vesék", food: "Áfonya", science: "A bogyós gyümölcsök antioxidánsai anélkül védik a veséket, hogy megterhelnék azt káliummal.", challenge: "Egyél egy marék friss vagy fagyasztott áfonyát." },
    { organ: "Bőr", food: "Paradicsom", science: "A likopin védi a bőrt az UV sugárzás okozta károsodásoktól, főzve még jobban felszívódik.", challenge: "Egyél egy adag paradicsomszószos ételt." },
    { organ: "Immunrendszer", food: "Gyömbér", science: "A gingerol erős gyulladáscsökkentő, amely gátolja a légúti vírusok megtapadását.", challenge: "Készíts friss gyömbérteát." },
    { organ: "Agy", food: "Étcsokoládé", science: "A kakaó flavonoidjai serkentik az agyi vérkeringést és fokozzák az endorfin termelést.", challenge: "Egyél 2 kocka magas (min. 70%) kakaótartalmú étcsokoládét." },
    { organ: "Tüdő", food: "Kurkuma", science: "A kurkumin csökkenti a légutak gyulladását és javítja az oxigénfelvételt.", challenge: "Tegyél egy csipet kurkumát (kis borssal) a teádba vagy az ételedbe." },
    { organ: "Bélrendszer", food: "Savanyú káposzta", science: "Hőkezeletlen formában tejsavbaktériumok milliárdjait tartalmazza, helyreállítva a bélflórát.", challenge: "Egyél 2 evőkanál nyers savanyú káposztát." },
    { organ: "Szív", food: "Spenót", science: "A magas kálium- és nitráttartalom segít az erek tágításában és a vérnyomás szabályozásában.", challenge: "Dobj egy marék friss spenótot a turmixodba vagy a tojásod mellé." },
    { organ: "Máj", food: "Cékla", science: "A betalainok serkentik az epeáramlást, ami segíti a toxinok kivezetését a szervezetből.", challenge: "Egyél egy adag céklasalátát vagy igyál egy pohár céklalevet." },
    { organ: "Vesék", food: "Citromos víz", science: "A citromban lévő citrátok megakadályozzák a kalcium kristályosodását a vesékben.", challenge: "Kezdd a napot egy nagy pohár langyos citromos vízzel." },
    { organ: "Bőr", food: "Sárgarépa", science: "A béta-karotint a szervezet A-vitaminná alakítja, ami felelős a bőrsejtek megújulásáért.", challenge: "Rágcsálj el egy nyers sárgarépát uzsonnára." },
    { organ: "Immunrendszer", food: "Gomba (Shiitake/Csiperke)", science: "A béta-glükánok aktiválják a makrofágokat és a természetes ölősejteket (NK sejtek).", challenge: "Fogyassz egy gombás omlettet vagy levest." },
    { organ: "Agy", food: "Tojás", science: "A tojássárgájában található kolin az acetilkolin nevű neurotranszmitter előanyaga, ami a memóriáért felel.", challenge: "Egyél 2 db főtt vagy sült tojást." },
    { organ: "Tüdő", food: "Paprika", science: "Egyetlen paprika bőségesen fedezi a napi C-vitamin szükségletet, ami védi a tüdőszöveteket.", challenge: "Egyél meg egy nyers piros húsú paprikát." },
    { organ: "Bélrendszer", food: "Lencse", science: "A rezisztens keményítők változatlanul jutnak a vastagbélbe, ahol a hasznos baktériumok táplálékai lesznek.", challenge: "Fogyassz egy adag lencselevest vagy főzeléket." },
    { organ: "Szív", food: "Mandula", science: "Magas magnéziumtartalma segít a szívritmus szabályozásában és az erek ellazításában.", challenge: "Egyél egy marék sótlan mandulát." },
    { organ: "Máj", food: "Grapefruit", science: "A naringenin nevű antioxidáns bizonyítottan csökkenti a máj elzsírosodását.", challenge: "Egyél meg egy fél grapefruitot (ha nem szedsz vele ütköző gyógyszert)." },
    { organ: "Vesék", food: "Zeller", science: "Enyhe természetes vízhajtó hatású, ami segíti a húgysav kiürülését a szervezetből.", challenge: "Rágcsálj el 2 zellerszárat (akár hummusszal)." },
    { organ: "Teljes Test", food: "Csontleves", science: "A kollagén és az aminosavak (glutamin) egyszerre regenerálják a bélfalat, a bőrt és az ízületeket.", challenge: "Igyál meg egy bögre valódi, lassan főtt csontlevest." }
];

// ==========================================
// 2. KVÍZ LOGIKA (index.html)
// ==========================================
const quizQuestions = [
    { q: "Milyen gyakran eszel halat?", a: ["Soha", "Havi 1-2 alkalommal", "Heti többször"] },
    { q: "Hányszor sportolsz hetente?", a: ["0", "1-2 alkalommal", "3 vagy több"] },
    { q: "Milyen gyakran eszel feldolgozott ételt?", a: ["Minden nap", "Néha", "Ritkán"] },
    { q: "Mennyire stresszes az életed?", a: ["Nagyon", "Közepesen", "Kevésbé"] },
    { q: "Milyen gyakran iszol alkoholt?", a: ["Rendszeresen", "Hétvégente", "Soha / Ritkán"] }
];

let currentQuestion = 0;

function scrollToQuiz() {
    document.getElementById('quiz-section').scrollIntoView({ behavior: 'smooth' });
}

function loadQuiz() {
    const qTitle = document.getElementById('question-title');
    const aContainer = document.getElementById('answers-container');
    const qProg = document.getElementById('quiz-progress');

    if (!qTitle) return; // Nem az index.html oldalon vagyunk

    if (currentQuestion >= quizQuestions.length) {
        document.getElementById('quiz-container').classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');
        return;
    }

    const q = quizQuestions[currentQuestion];
    qTitle.textContent = q.q;
    aContainer.innerHTML = '';
    
    q.a.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = ans;
        btn.onclick = () => {
            currentQuestion++;
            loadQuiz();
        };
        aContainer.appendChild(btn);
    });

    qProg.textContent = `Kérdés ${currentQuestion + 1} / ${quizQuestions.length}`;
}

// ==========================================
// 3. ALKALMAZÁS LOGIKA (challenge.html)
// ==========================================
let appState = {
    completedDays: [], // eltárolt indexek 0-29
    streak: 0,
    lastCompletedTimestamp: null
};

// Állapot betöltése LocalStorage-ból
function loadState() {
    const saved = localStorage.getItem('szervoptimalizalo_state');
    if (saved) {
        appState = JSON.parse(saved);
    }
}

// Állapot mentése
function saveState() {
    localStorage.setItem('szervoptimalizalo_state', JSON.stringify(appState));
}

// Alkalmazás inicializálása
function initApp() {
    const grid = document.getElementById('day-grid');
    if (!grid) return; // Nem a challenge.html oldalon vagyunk

    loadState();
    updateUI();
    renderGrid();
}

function updateUI() {
    // Progress bar
    const totalCompleted = appState.completedDays.length;
    document.getElementById('days-completed').textContent = totalCompleted;
    document.getElementById('main-progress-bar').style.width = `${(totalCompleted / 30) * 100}%`;

    // Streak
    document.getElementById('streak-counter').textContent = appState.streak;

    // Badges (3, 7, 14, 30)
    const badgesContainer = document.getElementById('badges-container');
    badgesContainer.innerHTML = '';
    const badgeLevels = [
        { d: 3, icon: '🥉' },
        { d: 7, icon: '🥈' },
        { d: 14, icon: '🥇' },
        { d: 30, icon: '🏆' }
    ];

    badgeLevels.forEach(b => {
        const span = document.createElement('span');
        span.className = 'badge';
        span.textContent = b.icon;
        if (appState.streak >= b.d) {
            span.classList.add('earned');
        }
        badgesContainer.appendChild(span);
    });
}

function renderGrid() {
    const grid = document.getElementById('day-grid');
    grid.innerHTML = '';

    for (let i = 0; i < 30; i++) {
        const dayCell = document.createElement('div');
        const dayNumber = i + 1;
        
        const isCompleted = appState.completedDays.includes(i);
        // Feloldva, ha teljesítve van, VAGY ha ez a következő nap (előző befejezve), VAGY ha az 1. nap
        const isUnlocked = isCompleted || (i === 0) || appState.completedDays.includes(i - 1);

        dayCell.className = `day-cell ${isCompleted ? 'completed' : ''} ${isUnlocked && !isCompleted ? 'unlocked' : ''}`;
        
        if (isCompleted) {
            dayCell.textContent = '✓';
        } else if (isUnlocked) {
            dayCell.textContent = dayNumber;
            dayCell.onclick = () => openModal(i);
        } else {
            dayCell.innerHTML = '🔒';
        }

        grid.appendChild(dayCell);
    }
}

let activeDayIndex = null;

function openModal(dayIndex) {
    activeDayIndex = dayIndex;
    const data = programData[dayIndex];
    
    document.getElementById('modal-day-number').textContent = `Nap ${dayIndex + 1}`;
    document.getElementById('modal-organ').textContent = `Szerv: ${data.organ}`;
    document.getElementById('modal-food').textContent = `Étel: ${data.food}`;
    document.getElementById('modal-science').innerHTML = `<strong>Tudomány:</strong> ${data.science}`;
    document.getElementById('modal-challenge').innerHTML = `<strong>Kihívás:</strong> ${data.challenge}`;
    
    document.getElementById('day-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('day-modal').classList.add('hidden');
    activeDayIndex = null;
}

// Napi kihívás teljesítése
document.getElementById('complete-btn')?.addEventListener('click', () => {
    if (activeDayIndex !== null && !appState.completedDays.includes(activeDayIndex)) {
        appState.completedDays.push(activeDayIndex);
        
        // Streak számítás
        const now = new Date();
        const todayStr = now.toDateString();
        
        if (!appState.lastCompletedTimestamp) {
            appState.streak = 1;
        } else {
            const lastDate = new Date(appState.lastCompletedTimestamp);
            const diffTime = Math.abs(now - lastDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
            
            if (lastDate.toDateString() !== todayStr) {
                if (diffDays <= 2) {
                    appState.streak += 1; // Konzekutív nap
                } else {
                    appState.streak = 1; // Megszakadt streak
                }
            }
        }
        
        appState.lastCompletedTimestamp = now.toISOString();
        
        saveState();
        updateUI();
        renderGrid();
        closeModal();
    }
});

// Inicializálás az oldal betöltésekor
window.onload = () => {
    loadQuiz();
    initApp();
};