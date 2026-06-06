// ==========================================
// CHAMPION DATABASE (Full 168+ Roster)
// ==========================================
const baseChamps = [
    { name: "Aatrox", role: "Top" }, { name: "Ahri", role: "Mid" }, { name: "Akali", role: "Mid" }, { name: "Akshan", role: "Mid" }, 
    { name: "Alistar", role: "Support" }, { name: "Ambessa", role: "Top" }, { name: "Amumu", role: "Jungle" }, { name: "Anivia", role: "Mid" }, 
    { name: "Annie", role: "Mid" }, { name: "Aphelios", role: "ADC" }, { name: "Ashe", role: "ADC" }, { name: "Aurelion Sol", role: "Mid" }, 
    { name: "Aurora", role: "Mid" }, { name: "Azir", role: "Mid" }, { name: "Bard", role: "Support" }, { name: "Bel'Veth", role: "Jungle" }, 
    { name: "Blitzcrank", role: "Support" }, { name: "Brand", role: "Support" }, { name: "Braum", role: "Support" }, { name: "Briar", role: "Jungle" }, 
    { name: "Caitlyn", role: "ADC" }, { name: "Camille", role: "Top" }, { name: "Cassiopeia", role: "Mid" }, { name: "Cho'Gath", role: "Top" }, 
    { name: "Corki", role: "Mid" }, { name: "Darius", role: "Top" }, { name: "Diana", role: "Jungle" }, { name: "Dr. Mundo", role: "Top" }, 
    { name: "Draven", role: "ADC" }, { name: "Ekko", role: "Jungle" }, { name: "Elise", role: "Jungle" }, { name: "Evelynn", role: "Jungle" }, 
    { name: "Ezreal", role: "ADC" }, { name: "Fiddlesticks", role: "Jungle" }, { name: "Fiora", role: "Top" }, { name: "Fizz", role: "Mid" }, 
    { name: "Galio", role: "Mid" }, { name: "Gangplank", role: "Top" }, { name: "Garen", role: "Top" }, { name: "Gnar", role: "Top" }, 
    { name: "Gragas", role: "Jungle" }, { name: "Graves", role: "Jungle" }, { name: "Gwen", role: "Top" }, { name: "Hecarim", role: "Jungle" }, 
    { name: "Heimerdinger", role: "Mid" }, { name: "Hwei", role: "Mid" }, { name: "Illaoi", role: "Top" }, { name: "Irelia", role: "Top" }, 
    { name: "Ivern", role: "Jungle" }, { name: "Janna", role: "Support" }, { name: "Jarvan IV", role: "Jungle" }, { name: "Jax", role: "Top" }, 
    { name: "Jayce", role: "Top" }, { name: "Jhin", role: "ADC" }, { name: "Jinx", role: "ADC" }, { name: "K'Sante", role: "Top" }, 
    { name: "Kai'Sa", role: "ADC" }, { name: "Kalista", role: "ADC" }, { name: "Karma", role: "Support" }, { name: "Karthus", role: "Jungle" }, 
    { name: "Kassadin", role: "Mid" }, { name: "Katarina", role: "Mid" }, { name: "Kayle", role: "Top" }, { name: "Kayn", role: "Jungle" }, 
    { name: "Kennen", role: "Top" }, { name: "Kha'Zix", role: "Jungle" }, { name: "Kindred", role: "Jungle" }, { name: "Kled", role: "Top" }, 
    { name: "Kog'Maw", role: "ADC" }, { name: "LeBlanc", role: "Mid" }, { name: "Lee Sin", role: "Jungle" }, { name: "Leona", role: "Support" }, 
    { name: "Lillia", role: "Jungle" }, { name: "Lissandra", role: "Mid" }, { name: "Lucian", role: "ADC" }, { name: "Lulu", role: "Support" }, 
    { name: "Lux", role: "Support" }, { name: "Malphite", role: "Top" }, { name: "Malzahar", role: "Mid" }, { name: "Maokai", role: "Jungle" }, 
    { name: "Master Yi", role: "Jungle" }, { name: "Milio", role: "Support" }, { name: "Miss Fortune", role: "ADC" }, { name: "Mordekaiser", role: "Top" }, 
    { name: "Morgana", role: "Support" }, { name: "Naafiri", role: "Mid" }, { name: "Nami", role: "Support" }, { name: "Nasus", role: "Top" }, 
    { name: "Nautilus", role: "Support" }, { name: "Neeko", role: "Mid" }, { name: "Nidalee", role: "Jungle" }, { name: "Nilah", role: "ADC" }, 
    { name: "Nocturne", role: "Jungle" }, { name: "Nunu & Willump", role: "Jungle" }, { name: "Olaf", role: "Jungle" }, { name: "Orianna", role: "Mid" }, 
    { name: "Ornn", role: "Top" }, { name: "Pantheon", role: "Support" }, { name: "Poppy", role: "Jungle" }, { name: "Pyke", role: "Support" }, 
    { name: "Qiyana", role: "Mid" }, { name: "Quinn", role: "Top" }, { name: "Rakan", role: "Support" }, { name: "Rammus", role: "Jungle" }, 
    { name: "Rek'Sai", role: "Jungle" }, { name: "Rell", role: "Support" }, { name: "Renata Glasc", role: "Support" }, { name: "Renekton", role: "Top" }, 
    { name: "Rengar", role: "Jungle" }, { name: "Riven", role: "Top" }, { name: "Rumble", role: "Top" }, { name: "Ryze", role: "Mid" }, 
    { name: "Samira", role: "ADC" }, { name: "Sejuani", role: "Jungle" }, { name: "Senna", role: "Support" }, { name: "Seraphine", role: "Support" }, 
    { name: "Sett", role: "Top" }, { name: "Shaco", role: "Jungle" }, { name: "Shen", role: "Top" }, { name: "Shyvana", role: "Jungle" }, 
    { name: "Singed", role: "Top" }, { name: "Sion", role: "Top" }, { name: "Sivir", role: "ADC" }, { name: "Skarner", role: "Jungle" }, 
    { name: "Smolder", role: "ADC" }, { name: "Sona", role: "Support" }, { name: "Soraka", role: "Support" }, { name: "Swain", role: "Mid" }, 
    { name: "Sylas", role: "Mid" }, { name: "Syndra", role: "Mid" }, { name: "Tahm Kench", role: "Support" }, { name: "Taliyah", role: "Jungle" }, 
    { name: "Talon", role: "Mid" }, { name: "Taric", role: "Support" }, { name: "Teemo", role: "Top" }, { name: "Thresh", role: "Support" }, 
    { name: "Tristana", role: "ADC" }, { name: "Trundle", role: "Jungle" }, { name: "Tryndamere", role: "Top" }, { name: "Twisted Fate", role: "Mid" }, 
    { name: "Twitch", role: "ADC" }, { name: "Udyr", role: "Jungle" }, { name: "Urgot", role: "Top" }, { name: "Varus", role: "ADC" }, 
    { name: "Vayne", role: "ADC" }, { name: "Veigar", role: "Mid" }, { name: "Vel'Koz", role: "Mid" }, { name: "Vex", role: "Mid" }, 
    { name: "Vi", role: "Jungle" }, { name: "Viego", role: "Jungle" }, { name: "Viktor", role: "Mid" }, { name: "Vladimir", role: "Mid" }, 
    { name: "Volibear", role: "Top" }, { name: "Warwick", role: "Jungle" }, { name: "Wukong", role: "Jungle" }, { name: "Xayah", role: "ADC" }, 
    { name: "Xerath", role: "Mid" }, { name: "Xin Zhao", role: "Jungle" }, { name: "Yasuo", role: "Mid" }, { name: "Yone", role: "Mid" }, 
    { name: "Yorick", role: "Top" }, { name: "Yuumi", role: "Support" }, { name: "Zac", role: "Jungle" }, { name: "Zed", role: "Mid" }, 
    { name: "Zeri", role: "ADC" }, { name: "Ziggs", role: "Mid" }, { name: "Zilean", role: "Support" }, { name: "Zoe", role: "Mid" }, 
    { name: "Zyra", role: "Support" }
];

// Handles exceptions between standard names and Data Dragon internal IDs
function getDDragonName(name) {
    const exceptions = {
        "K'Sante": "KSante", "Bel'Veth": "Belveth", "Kai'Sa": "Kaisa", "Kha'Zix": "Khazix", 
        "Cho'Gath": "Chogath", "Kog'Maw": "KogMaw", "Rek'Sai": "RekSai", "Vel'Koz": "Velkoz", 
        "Aurelion Sol": "AurelionSol", "Dr. Mundo": "DrMundo", "Jarvan IV": "JarvanIV", 
        "Lee Sin": "LeeSin", "Master Yi": "MasterYi", "Miss Fortune": "MissFortune", 
        "Nunu & Willump": "Nunu", "Renata Glasc": "Renata", "Tahm Kench": "TahmKench", 
        "Twisted Fate": "TwistedFate", "Xin Zhao": "XinZhao", "Wukong": "MonkeyKing", "LeBlanc": "Leblanc"
    };
    return exceptions[name] || name.replace(/[^a-zA-Z0-9]/g, '');
}

const tiers = ["S", "A", "B", "C"];
const championsData = baseChamps.map((champ) => {
    let id = champ.name.toLowerCase().replace(/[^a-z]/g, ''); 
    let ddragonId = getDDragonName(champ.name);
    // Uses 14.11.1 standard patch to ensure highest compatibility for recent champs
    let imgUrl = `https://ddragon.leagueoflegends.com/cdn/14.11.1/img/champion/${ddragonId}.png`;
    
    // Procedural baseline stat generation for testing purposes
    let engage = champ.role === "Support" || champ.role === "Jungle" ? Math.floor(Math.random() * 5) + 5 : Math.floor(Math.random() * 6) + 1;
    let scaling = champ.role === "ADC" || champ.role === "Mid" ? Math.floor(Math.random() * 5) + 5 : Math.floor(Math.random() * 6) + 1;
    let earlyGame = champ.role === "Jungle" || champ.role === "Top" ? Math.floor(Math.random() * 5) + 5 : Math.floor(Math.random() * 6) + 1;
    let teamfight = Math.floor(Math.random() * 7) + 3;
    let tier = tiers[Math.floor(Math.random() * tiers.length)];

    return {
        id, name: champ.name, role: champ.role, tier, imgUrl,
        engage, scaling, earlyGame, teamfight, synergies: [], counters: [], powerLevel: (engage + scaling + earlyGame + teamfight)
    };
});

// Explicit mock synergies to allow the AI to show intelligent feedback
const overrides = [
    { id: "xayah", synergies: ["rakan"], counters: ["kaisa"] },
    { id: "rakan", synergies: ["xayah"], counters: ["nautilus"] },
    { id: "lucian", synergies: ["nami", "milio"], counters: ["ezreal"] },
    { id: "nami", synergies: ["lucian"], counters: ["lulu"] },
    { id: "sejuani", synergies: ["renekton", "yone", "akali"], counters: ["jarvaniv"] }
];
overrides.forEach(override => {
    let t = championsData.find(c => c.id === override.id);
    if(t) { t.synergies = override.synergies; t.counters = override.counters; }
});

// ==========================================
// DRAFT STATE MACHINE
// ==========================================
const DRAFT_ORDER = [
    { side: 'blue', type: 'ban', label: 'Blue Ban 1', index: 0 }, { side: 'red', type: 'ban', label: 'Red Ban 1', index: 0 },
    { side: 'blue', type: 'ban', label: 'Blue Ban 2', index: 1 }, { side: 'red', type: 'ban', label: 'Red Ban 2', index: 1 },
    { side: 'blue', type: 'ban', label: 'Blue Ban 3', index: 2 }, { side: 'red', type: 'ban', label: 'Red Ban 3', index: 2 },
    
    { side: 'blue', type: 'pick', label: 'Blue Pick 1', index: 0 }, { side: 'red', type: 'pick', label: 'Red Pick 1', index: 0 },
    { side: 'red', type: 'pick', label: 'Red Pick 2', index: 1 }, { side: 'blue', type: 'pick', label: 'Blue Pick 2', index: 1 },
    { side: 'blue', type: 'pick', label: 'Blue Pick 3', index: 2 }, { side: 'red', type: 'pick', label: 'Red Pick 3', index: 2 },
    
    { side: 'red', type: 'ban', label: 'Red Ban 4', index: 3 }, { side: 'blue', type: 'ban', label: 'Blue Ban 4', index: 3 },
    { side: 'red', type: 'ban', label: 'Red Ban 5', index: 4 }, { side: 'blue', type: 'ban', label: 'Blue Ban 5', index: 4 },
    
    { side: 'red', type: 'pick', label: 'Red Pick 4', index: 3 }, { side: 'blue', type: 'pick', label: 'Blue Pick 4', index: 3 },
    { side: 'blue', type: 'pick', label: 'Blue Pick 5', index: 4 }, { side: 'red', type: 'pick', label: 'Red Pick 5', index: 4 }
];

let currentStep = 0;
let selectedChampId = null;

const draftState = {
    blue: { bans: Array(5).fill(null), picks: Array(5).fill(null) },
    red: { bans: Array(5).fill(null), picks: Array(5).fill(null) }
};

// ==========================================
// INITIALIZATION PROCEDURES
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    buildDraftGridSlots();
    renderChampionGrid();
    setupEventListeners();
    updateUIFeedback();
});

function buildDraftGridSlots() {
    const createPickSlots = (side) => Array(5).fill(0).map((_, i) => `
        <div class="pick-slot" id="${side}-pick-${i}">
            <img class="slot-img" id="${side}-pick-img-${i}" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=">
            <div class="slot-details">
                <div class="slot-role">P${i+1}</div>
                <div class="slot-champ-name">-</div>
            </div>
        </div>
    `).join('');

    const createBanSlots = (side) => Array(5).fill(0).map((_, i) => `
        <div class="ban-slot" id="${side}-ban-${i}"></div>
    `).join('');

    document.getElementById("blue-picks").innerHTML = createPickSlots('blue');
    document.getElementById("red-picks").innerHTML = createPickSlots('red');
    document.getElementById("blue-bans").innerHTML = createBanSlots('blue');
    document.getElementById("red-bans").innerHTML = createBanSlots('red');
}

function renderChampionGrid(filterRole = "all", searchQuery = "") {
    const grid = document.getElementById("champ-grid");
    grid.innerHTML = "";

    const filtered = championsData.filter(c => {
        const matchesRole = filterRole === "all" || c.role.toLowerCase() === filterRole.toLowerCase();
        const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesRole && matchesSearch;
    });

    filtered.forEach(champ => {
        const isUsed = isChampionAllocated(champ.id);
        const card = document.createElement("div");
        card.className = `champ-card ${isUsed ? 'disabled' : ''} ${selectedChampId === champ.id ? 'selected' : ''}`;
        card.innerHTML = `
            <img class="champ-thumb" src="${champ.imgUrl}" alt="${champ.name}" loading="lazy" onerror="this.src='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='">
            <div class="champ-name">${champ.name}</div>
        `;
        if(!isUsed) {
            card.addEventListener("click", () => handleSelectChamp(champ.id));
        }
        grid.appendChild(card);
    });
}

function isChampionAllocated(id) {
    return draftState.blue.bans.includes(id) || draftState.blue.picks.includes(id) ||
           draftState.red.bans.includes(id) || draftState.red.picks.includes(id);
}

// ==========================================
// INTERACTIVE CONTROL LOGIC
// ==========================================
function setupEventListeners() {
    document.getElementById("champ-search").addEventListener("input", (e) => {
        renderChampionGrid(document.querySelector(".role-btn.active").dataset.role, e.target.value);
    });

    document.querySelectorAll(".role-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll(".role-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            renderChampionGrid(e.target.dataset.role, document.getElementById("champ-search").value);
        });
    });

    document.getElementById("lock-btn").addEventListener("click", commitCurrentSelection);
}

function handleSelectChamp(id) {
    selectedChampId = id;
    renderChampionGrid(document.querySelector(".role-btn.active").dataset.role, document.getElementById("champ-search").value);
    
    const lockBtn = document.getElementById("lock-btn");
    lockBtn.classList.remove("locked");
    lockBtn.removeAttribute("disabled");
}

function commitCurrentSelection() {
    if (!selectedChampId || currentStep >= DRAFT_ORDER.length) return;

    const currentTurn = DRAFT_ORDER[currentStep];
    const targetArray = draftState[currentTurn.side][currentTurn.type + 's'];
    targetArray[currentTurn.index] = selectedChampId;

    const elementId = `${currentTurn.side}-${currentTurn.type}-${currentTurn.index}`;
    const targetSlot = document.getElementById(elementId);
    const champ = championsData.find(c => c.id === selectedChampId);

    if (currentTurn.type === 'ban') {
        targetSlot.innerHTML = `<img src="${champ.imgUrl}">`;
    } else {
        targetSlot.querySelector('.slot-champ-name').innerText = champ.name;
        targetSlot.querySelector('.slot-role').innerText = champ.role.toUpperCase();
        document.getElementById(`${currentTurn.side}-pick-img-${currentTurn.index}`).src = champ.imgUrl;
    }

    selectedChampId = null;
    const lockBtn = document.getElementById("lock-btn");
    lockBtn.classList.add("locked");
    lockBtn.setAttribute("disabled", "true");

    currentStep++;
    updateUIFeedback();
    
    // Clear search and reset view naturally
    document.getElementById("champ-search").value = "";
    document.querySelectorAll(".role-btn").forEach(b => b.classList.remove("active"));
    document.querySelector('[data-role="all"]').classList.add("active");
    renderChampionGrid("all", "");
}

// ==========================================
// AI ENGINE & PREDICTOR MATH
// ==========================================
function updateUIFeedback() {
    calculateLiveMetricsAndWinProb();
    
    if (currentStep >= DRAFT_ORDER.length) {
        document.getElementById("current-phase-txt").innerText = "DRAFT COMPLETED";
        document.getElementById("turn-instruction").innerText = "FINAL ANALYSIS PRESENT";
        document.getElementById("ai-inline-panel").style.display = "none";
        runSmartCoachEvaluation();
        return;
    }

    document.querySelectorAll('.pick-slot, .ban-slot').forEach(el => el.classList.remove('active'));
    
    const currentTurn = DRAFT_ORDER[currentStep];
    const elementId = `${currentTurn.side}-${currentTurn.type}-${currentTurn.index}`;
    const activeSlot = document.getElementById(elementId);
    if(activeSlot) activeSlot.classList.add('active');

    document.getElementById("current-phase-txt").innerText = `PHASE: ${currentTurn.label.toUpperCase()}`;
    document.getElementById("turn-instruction").innerText = `${currentTurn.side.toUpperCase()} SIDE CHOICE`;
    
    document.getElementById("ai-suggestion-title").innerText = currentTurn.type === 'ban' ? "SUGGESTED BANS" : "SUGGESTED PICKS";

    generateCalculatedRecommendations(currentTurn);
}

function generateCalculatedRecommendations(currentTurn) {
    const container = document.getElementById("inline-suggestions");
    container.innerHTML = "";

    const isBan = currentTurn.type === 'ban';
    const activeSide = currentTurn.side;
    const enemySide = activeSide === 'blue' ? 'red' : 'blue';
    
    const alliesPicked = draftState[activeSide].picks.filter(Boolean);
    const enemiesPicked = draftState[enemySide].picks.filter(Boolean);
    
    // Extract currently filled roles for the active team to stop redundant suggestions
    const filledRoles = alliesPicked.map(id => championsData.find(c => c.id === id).role);

    let scoringMatrix = [];

    championsData.forEach(champ => {
        if (isChampionAllocated(champ.id)) return;

        // SKIP champion if its role is already locked by the team (Pick phase only)
        if (!isBan && filledRoles.includes(champ.role)) return;

        let baseScore = 50; 

        if (isBan) {
            // Priority Banning: Hit Meta Tiers & Intersect Synergies
            if (champ.tier === 'S') baseScore += 25;
            else if (champ.tier === 'A') baseScore += 10;
            
            enemiesPicked.forEach(eId => {
                const enemy = championsData.find(c => c.id === eId);
                if (champ.synergies.includes(eId) || (enemy && enemy.synergies.includes(champ.id))) {
                    baseScore += 30; 
                }
            });
        } else {
            // Picking Priorities: Tiers, Synergies, and Counters
            if (champ.tier === 'S') baseScore += 15;
            else if (champ.tier === 'A') baseScore += 5;

            alliesPicked.forEach(aId => {
                const ally = championsData.find(c => c.id === aId);
                if (champ.synergies.includes(aId) || (ally && ally.synergies.includes(champ.id))) {
                    baseScore += 15;
                }
            });

            enemiesPicked.forEach(eId => {
                if (champ.counters.includes(eId)) baseScore += 20;
            });
        }

        // Convert base 0-100 logic to the user requested 10.0 max decimal format
        let decimalScore = (Math.min(baseScore, 100) / 10).toFixed(1);
        scoringMatrix.push({ champ, score: decimalScore, rawScore: baseScore });
    });

    scoringMatrix.sort((a, b) => b.rawScore - a.rawScore);
    const finalSelection = scoringMatrix.slice(0, 6);

    if(finalSelection.length === 0) {
        container.innerHTML = `<span style="color: var(--text-muted);">No logical suggestions remaining.</span>`;
        return;
    }

    finalSelection.forEach(item => {
        const div = document.createElement("div");
        div.className = "sugg-card";
        div.innerHTML = `
            <img class="sugg-img" src="${item.champ.imgUrl}">
            <div class="sugg-info">
                <span class="sugg-name">${item.champ.name}</span>
                <span class="sugg-score">${item.score} / 10.0</span>
            </div>
        `;
        div.addEventListener("click", () => handleSelectChamp(item.champ.id));
        container.appendChild(div);
    });
}

function calculateLiveMetricsAndWinProb() {
    let teamPowers = { blue: 0, red: 0 };

    const sides = ['blue', 'red'];
    sides.forEach(side => {
        const picks = draftState[side].picks.filter(Boolean);
        const enemySide = side === 'blue' ? 'red' : 'blue';
        const enemies = draftState[enemySide].picks.filter(Boolean);
        
        if (picks.length > 0) {
            let agg = { engage: 0, scaling: 0, earlyGame: 0, teamfight: 0 };
            let power = 0;

            picks.forEach(pId => {
                const c = championsData.find(champ => champ.id === pId);
                if(c) {
                    agg.engage += c.engage; agg.scaling += c.scaling;
                    agg.earlyGame += c.earlyGame; agg.teamfight += c.teamfight;
                    power += c.powerLevel;
                    
                    // Add synergy multiplier
                    picks.forEach(allyId => {
                        if (c.synergies.includes(allyId)) power += 5;
                    });
                    
                    // Add counter multiplier
                    enemies.forEach(eId => {
                        if (c.counters.includes(eId)) power += 8;
                    });
                }
            });

            teamPowers[side] = power;

            // Paint visualizer metrics only for Blue Side to reduce right-panel visual clutter
            if (side === 'blue') {
                document.getElementById("metric-engage").style.width = `${(agg.engage / picks.length) * 10}%`;
                document.getElementById("metric-scaling").style.width = `${(agg.scaling / picks.length) * 10}%`;
                document.getElementById("metric-early").style.width = `${(agg.earlyGame / picks.length) * 10}%`;
                document.getElementById("metric-teamfight").style.width = `${(agg.teamfight / picks.length) * 10}%`;
            }
        }
    });

    // Tug-of-War Predictor update
    let totalPower = teamPowers.blue + teamPowers.red;
    let bluePct = 50.0;
    let redPct = 50.0;

    if (totalPower > 0) {
        bluePct = ((teamPowers.blue / totalPower) * 100);
        redPct = ((teamPowers.red / totalPower) * 100);
        
        // Add artificial smoothing so the bar doesn't start 100% blue on the very first pick
        bluePct = (bluePct + 50) / 2;
        redPct = (redPct + 50) / 2;
    }

    document.getElementById("blue-win-fill").style.width = `${bluePct}%`;
    document.getElementById("red-win-fill").style.width = `${redPct}%`;
    document.getElementById("blue-win-txt").innerText = `BLUE: ${bluePct.toFixed(1)}%`;
    document.getElementById("red-win-txt").innerText = `RED: ${redPct.toFixed(1)}%`;
}

function runSmartCoachEvaluation() {
    const coachBox = document.getElementById("coach-analysis");
    const bChamps = draftState.blue.picks.map(id => championsData.find(c => c.id === id));
    
    let bEngage = bChamps.reduce((acc, curr) => acc + (curr ? curr.engage : 0), 0);
    let bScale = bChamps.reduce((acc, curr) => acc + (curr ? curr.scaling : 0), 0);
    
    if (bEngage >= 35) {
        coachBox.innerHTML = "<strong style='color: var(--accent-blue)'>BLUE WIN COND:</strong> Heavy hard-engage draft. Force objective 5v5s and dive isolated targets. Use Fog of War heavily.<br><br>";
    } else if (bScale >= 35) {
        coachBox.innerHTML = "<strong style='color: var(--accent-blue)'>BLUE WIN COND:</strong> Hyper-scaling composition. Yield early dragons if necessary, stall the game out, and look for front-to-back setups after 30 minutes.<br><br>";
    } else {
        coachBox.innerHTML = "<strong style='color: var(--accent-blue)'>BLUE WIN COND:</strong> Skirmish and split-map layout. Utilize side lane pressure, 1-3-1 rotations, and map transitions to avoid 5v5 groupings.<br><br>";
    }
}