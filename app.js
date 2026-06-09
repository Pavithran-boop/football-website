// --- COMPREHENSIVE HUB SETUP WITH API STREAM PIPELINE ---
const DashboardEngine = {
    config: {
        // 🔑 PASTE YOUR COPIED API KEY STRING DIRECTLY BETWEEN THESE QUOTES:
        API_KEY: "fc734282703044f2b3e74ef9e41b6342",

        // Connects directly to the FIFA World Cup match update feed endpoint
        API_URL: "https://api.football-data.org/v4/competitions/WC/matches",
        // The frequency (in milliseconds) the app queries the server for live score updates
        POLL_INTERVAL: 60000
    },

    // Core front-end state repository management layers
    state: {
        matches: [],
        teams: [
            // CONCACAF
            { id: "USA", name: "United States", flag: "us", group: "Group A", KeyPlayer: "Christian Pulisic", Form: "W-D-W", Rank: 1, Squad: "USMNT Core Pool" },
            { id: "MEX", name: "Mexico", flag: "mx", group: "Group B", KeyPlayer: "Santiago Giménez", Form: "W-L-W", Rank: 1, Squad: "El Tri Selection" },
            { id: "CAN", name: "Canada", flag: "ca", group: "Group C", KeyPlayer: "Alphonso Davies", Form: "D-W-W", Rank: 1, Squad: "Les Rouges Pool" },
            { id: "CRC", name: "Costa Rica", flag: "cr", group: "Group D", KeyPlayer: "Jewison Bennette", Form: "W-W-L", Rank: 2, Squad: "Los Ticos Pool" },
            { id: "JAM", name: "Jamaica", flag: "jm", group: "Group E", KeyPlayer: "Leon Bailey", Form: "D-W-L", Rank: 2, Squad: "Reggae Boyz Squad" },
            { id: "PAN", name: "Panama", flag: "pa", group: "Group F", KeyPlayer: "Adalberto Carrasquilla", Form: "W-L-W", Rank: 2, Squad: "Los Canaleros" },
            // UEFA
            { id: "FRA", name: "France", flag: "fr", group: "Group A", KeyPlayer: "Kylian Mbappé", Form: "W-L-W", Rank: 2, Squad: "Les Bleus Roster" },
            { id: "ENG", name: "England", flag: "gb-eng", group: "Group B", KeyPlayer: "Jude Bellingham", Form: "W-W-D", Rank: 2, Squad: "Three Lions Pool" },
            { id: "ESP", name: "Spain", flag: "es", group: "Group C", KeyPlayer: "Lamine Yamal", Form: "W-W-W", Rank: 2, Squad: "La Roja Selection" },
            { id: "GER", name: "Germany", flag: "de", group: "Group D", KeyPlayer: "Florian Wirtz", Form: "W-D-W", Rank: 1, Squad: "Die Mannschaft" },
            { id: "POR", name: "Portugal", flag: "pt", group: "Group E", KeyPlayer: "Rafael Leão", Form: "W-W-L", Rank: 1, Squad: "Seleção das Quinas" },
            { id: "ITA", name: "Italy", flag: "it", group: "Group F", KeyPlayer: "Nicolò Barella", Form: "D-W-W", Rank: 1, Squad: "Gli Azzurri" },
            { id: "NED", name: "Netherlands", flag: "nl", group: "Group G", KeyPlayer: "Cody Gakpo", Form: "W-L-W", Rank: 1, Squad: "Oranje Squad" },
            { id: "BEL", name: "Belgium", flag: "be", group: "Group H", KeyPlayer: "Kevin De Bruyne", Form: "L-W-W", Rank: 1, Squad: "Red Devils Pool" },
            { id: "CRO", name: "Croatia", flag: "hr", group: "Group I", KeyPlayer: "Joško Gvardiol", Form: "D-D-W", Rank: 1, Squad: "Kockasti Pool" },
            { id: "TUR", name: "Turkey", flag: "tr", group: "Group J", KeyPlayer: "Arda Güler", Form: "W-L-D", Rank: 2, Squad: "Bizim Çocuklar" },
            { id: "SUI", name: "Switzerland", flag: "ch", group: "Group K", KeyPlayer: "Granit Xhaka", Form: "W-D-L", Rank: 2, Squad: "Nati Pool" },
            { id: "DEN", name: "Denmark", flag: "dk", group: "Group L", KeyPlayer: "Rasmus Højlund", Form: "D-W-L", Rank: 2, Squad: "Danish Dynamite" },
            { id: "AUT", name: "Austria", flag: "at", group: "Group G", KeyPlayer: "Marcel Sabitzer", Form: "W-W-L", Rank: 2, Squad: "Das Team" },
            { id: "UKR", name: "Ukraine", flag: "ua", group: "Group H", KeyPlayer: "Mykhailo Mudryk", Form: "D-W-W", Rank: 2, Squad: "Blue and Yellow" },
            { id: "POL", name: "Poland", flag: "pl", group: "Group I", KeyPlayer: "Robert Lewandowski", Form: "L-W-D", Rank: 2, Squad: "Biało-czerwoni" },
            // CONMEBOL
            { id: "ARG", name: "Argentina", flag: "ar", group: "Group A", KeyPlayer: "Lionel Messi", Form: "W-W-D", Rank: 1, Squad: "La Albiceleste" },
            { id: "BRA", name: "Brazil", flag: "br", group: "Group B", KeyPlayer: "Vinícius Jr.", Form: "W-D-L", Rank: 2, Squad: "Seleção Pool" },
            { id: "URU", name: "Uruguay", flag: "uy", group: "Group C", KeyPlayer: "Federico Valverde", Form: "W-W-W", Rank: 2, Squad: "La Celeste" },
            { id: "COL", name: "Colombia", flag: "co", group: "Group D", KeyPlayer: "Luis Díaz", Form: "W-D-W", Rank: 2, Squad: "Los Cafeteros" },
            { id: "ECU", name: "Ecuador", flag: "ec", group: "Group E", KeyPlayer: "Moises Caicedo", Form: "D-W-L", Rank: 3, Squad: "La Tri Pool" },
            { id: "PAR", name: "Paraguay", flag: "py", group: "Group F", KeyPlayer: "Julio Enciso", Form: "W-L-D", Rank: 3, Squad: "Los Guaraníes" },
            // CAF
            { id: "MAR", name: "Morocco", flag: "ma", group: "Group G", KeyPlayer: "Achraf Hakimi", Form: "W-W-W", Rank: 3, Squad: "Atlas Lions" },
            { id: "SEN", name: "Senegal", flag: "sn", group: "Group H", KeyPlayer: "Sadio Mané", Form: "W-D-W", Rank: 3, Squad: "Lions of Teranga" },
            { id: "NGA", name: "Nigeria", flag: "ng", group: "Group I", KeyPlayer: "Victor Osimhen", Form: "D-L-W", Rank: 3, Squad: "Super Eagles" },
            { id: "EGY", name: "Egypt", flag: "eg", group: "Group J", KeyPlayer: "Mohamed Salah", Form: "W-W-D", Rank: 1, Squad: "The Pharaohs" },
            { id: "CIV", name: "Ivory Coast", flag: "ci", group: "Group K", KeyPlayer: "Simon Adingra", Form: "W-D-W", Rank: 1, Squad: "The Elephants" },
            { id: "ALG", name: "Algeria", flag: "dz", group: "Group L", KeyPlayer: "Riyad Mahrez", Form: "L-W-W", Rank: 1, Squad: "The Fennec Foxes" },
            { id: "GHA", name: "Ghana", flag: "gh", group: "Group J", KeyPlayer: "Mohammed Kudus", Form: "D-W-L", Rank: 3, Squad: "Black Stars" },
            { id: "TUN", name: "Tunisia", flag: "tn", group: "Group K", KeyPlayer: "Ellyes Skhiri", Form: "D-D-W", Rank: 3, Squad: "Eagles of Carthage" },
            { id: "CMR", name: "Cameroon", flag: "cm", group: "Group L", KeyPlayer: "Bryan Mbeumo", Form: "W-L-D", Rank: 3, Squad: "Indomitable Lions" },
            // AFC
            { id: "JPN", name: "Japan", flag: "jp", group: "Group D", KeyPlayer: "Kaoru Mitoma", Form: "W-W-W", Rank: 3, Squad: "Samurai Blue" },
            { id: "KOR", name: "South Korea", flag: "kr", group: "Group E", KeyPlayer: "Son Heung-min", Form: "W-D-W", Rank: 3, Squad: "Taegeuk Warriors" },
            { id: "IRN", name: "Iran", flag: "ir", group: "Group F", KeyPlayer: "Mehdi Taremi", Form: "W-W-L", Rank: 3, Squad: "Team Melli" },
            { id: "AUS", name: "Australia", flag: "au", group: "Group A", KeyPlayer: "Harry Souttar", Form: "D-W-W", Rank: 3, Squad: "Socceroos Pool" },
            { id: "KSA", name: "Saudi Arabia", flag: "sa", group: "Group B", KeyPlayer: "Salem Al-Dawsari", Form: "L-W-D", Rank: 3, Squad: "Green Falcons" },
            { id: "QAT", name: "Qatar", flag: "qa", group: "Group C", KeyPlayer: "Akram Afif", Form: "W-L-W", Rank: 3, Squad: "The Maroons" },
            { id: "UZB", name: "Uzbekistan", flag: "uz", group: "Group M", KeyPlayer: "Eldor Shomurodov", Form: "W-W-D", Rank: 1, Squad: "White Wolves" },
            { id: "IRQ", name: "Iraq", flag: "iq", group: "Group N", KeyPlayer: "Aymen Hussein", Form: "W-D-L", Rank: 1, Squad: "Lions of Mesopotamia" },
            // OFC & Playoff Slots
            { id: "NZL", name: "New Zealand", flag: "nz", group: "Group M", KeyPlayer: "Chris Wood", Form: "W-W-W", Rank: 2, Squad: "All Whites" },
            { id: "PO1", name: "Play-off Slot A", flag: "un", group: "Group N", KeyPlayer: "TBD Playoff Core", Form: "N/A", Rank: 4, Squad: "FIFA Qualifiers Pool" },
            { id: "PO2", name: "Play-off Slot B", flag: "un", group: "Group O", KeyPlayer: "TBD Playoff Core", Form: "N/A", Rank: 4, Squad: "FIFA Qualifiers Pool" }
        ],
        standings: [
            { team: "Argentina", p: 2, w: 2, d: 0, l: 0, gd: 4, pts: 6 },
            { team: "United States", p: 2, w: 1, d: 1, l: 0, gd: 2, pts: 4 },
            { team: "France", p: 2, w: 1, d: 0, l: 1, gd: 1, pts: 3 },
            { team: "Australia", p: 2, w: 0, d: 1, l: 1, gd: -7, pts: 1 }
        ],
        scorers: [
            { name: "Kylian Mbappé", team: "FRA", goals: 5 },
            { name: "Lionel Messi", team: "ARG", goals: 4 },
            { name: "Christian Pulisic", team: "USA", goals: 3 }
        ],
        gloves: [
            { name: "Emi Martínez", team: "ARG", sheets: 3 },
            { name: "Matt Turner", team: "USA", sheets: 2 }
        ]
    }
};

// Local simulation fallback dataset if API configuration is pending or blocked
const fallbackMockMatches = [
    { id: 201, home: "MEX", away: "MAR", homeScore: 2, awayScore: 1, status: "LIVE", time: "64'", venue: "Estadio Azteca, Mexico City" },
    { id: 202, home: "USA", away: "ENG", homeScore: 0, awayScore: 0, status: "UPCOMING", time: "20:00", venue: "SoFi Stadium, Los Angeles" }
];

const liveFeedTickerData = [
    { title: "GOAL TRACKER UPDATE", desc: "France levels the board field! (FRA 2 - 2 ARG) 78'", icon: "fa-soccer-ball-o text-gold" },
    { title: "MATCH DISCIPLINE CARD", desc: "Yellow caution card flagged down for sliding challenges at 81'.", icon: "fa-square text-live-red" },
    { title: "VAR DECISION LOG", desc: "Video Review analysis confirms penalty play clearance criteria.", icon: "fa-tv text-blue" }
];

// --- APP LIFECYCLE MOUNT ENTRY POINT ---
document.addEventListener("DOMContentLoaded", () => {
    initCountdown(new Date("June 11, 2026 18:00:00").getTime());
    renderTeams(DashboardEngine.state.teams);
    renderLeaderboard();
    initPollEngine();
    initCommunityChat();
    renderStatsDashboard();
    setupSearch();

    // Connect to live sports data stream
    streamLiveFixtures();
    setInterval(streamLiveFixtures, DashboardEngine.config.POLL_INTERVAL);

    // Start automated side toast alerts loop
    setTimeout(() => spawnAlertTicker(0), 4000);
});

// --- ASYNC NETWORK API STREAM PIPELINE ---
async function streamLiveFixtures() {
    // Fallback automatic routing check if token remains unconfigured
    if (DashboardEngine.config.API_KEY === "PASTE_YOUR_FOOTBALL_DATA_ORG_KEY_HERE" || !DashboardEngine.config.API_KEY) {
        DashboardEngine.state.matches = fallbackMockMatches;
        renderMatches(DashboardEngine.state.matches);
        initPredictor();
        return;
    }

    try {
        const response = await fetch(DashboardEngine.config.API_URL, {
            headers: { "X-Auth-Token": DashboardEngine.config.API_KEY }
        });

        if (!response.ok) throw new Error("API Connection Limit or Key Invalid");
        const payload = await response.json();

        // Map data model properties straight out of incoming endpoint payload arrays
        DashboardEngine.state.matches = payload.matches.slice(0, 4).map(m => ({
            id: m.id,
            home: m.homeTeam.tla || "TBD",
            away: m.awayTeam.tla || "TBD",
            homeScore: m.score.fullTime.home !== null ? m.score.fullTime.home : 0,
            awayScore: m.score.fullTime.away !== null ? m.score.fullTime.away : 0,
            status: m.status === "IN_PLAY" ? "LIVE" : m.status === "FINISHED" ? "FINISHED" : "UPCOMING",
            time: m.status === "IN_PLAY" ? `${m.minute || 0}'` : new Date(m.utcDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            venue: m.venue || "Tournament Host Stadium"
        }));

        renderMatches(DashboardEngine.state.matches);
        initPredictor();

    } catch (error) {
        console.warn("Live Stream error, running server cache fallback simulation:", error.message);
        DashboardEngine.state.matches = fallbackMockMatches;
        renderMatches(DashboardEngine.state.matches);
        initPredictor();
    }
}

// --- SCOREBOARD DOM GENERATION ENGINE ---
function renderMatches(matchSourceArray) {
    const container = document.getElementById("match-fixtures-container");
    if (!container) return;

    container.innerHTML = matchSourceArray.map(m => {
        const homeTeam = DashboardEngine.state.teams.find(t => t.id === m.home) || { flag: "un", name: m.home };
        const awayTeam = DashboardEngine.state.teams.find(t => t.id === m.away) || { flag: "un", name: m.away };
        const isLive = m.status === "LIVE";
        const isFinished = m.status === "FINISHED";

        return `
            <div class="match-card glass">
                <div class="match-status ${isLive ? 'live' : ''}">${isFinished ? 'FINAL' : m.status}</div>
                <div class="teams-display">
                    <div class="team">
                        <img src="https://flagcdn.com/w40/${homeTeam.flag}.png" alt="${homeTeam.name}">
                        <span>${m.home}</span>
                    </div>
                    <div class="score">${(isLive || isFinished) ? `${m.homeScore} - ${m.awayScore}` : 'VS'}</div>
                    <div class="team">
                        <img src="https://flagcdn.com/w40/${awayTeam.flag}.png" alt="${awayTeam.name}">
                        <span>${m.away}</span>
                    </div>
                </div>
                <div class="match-details">
                    <p><i class="fa-solid fa-location-dot"></i> ${m.venue}</p>
                    <p class="${isLive ? 'text-gold' : 'text-secondary'}">${m.time}</p>
                </div>
            </div>
        `;
    }).join('');
}

// --- COUNTDOWN TIMER COMPONENT ---
function initCountdown(targetTimestamp) {
    const clock = () => {
        const now = new Date().getTime();
        const diff = targetTimestamp - now;
        if (diff < 0) return;
        document.getElementById("days").innerText = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
        document.getElementById("hours").innerText = String(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        document.getElementById("minutes").innerText = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        document.getElementById("seconds").innerText = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, '0');
    };
    setInterval(clock, 1000);
    clock();
}

function generateFormBadges(formString) {
    if (formString === "N/A") return '';
    return `<div class="form-indicator-row">` +
        formString.split('-').map(char => `<span class="form-dot ${char.toLowerCase()}" title="${char === 'W' ? 'Win' : char === 'D' ? 'Draw' : 'Loss'}"></span>`).join('') +
        `</div>`;
}

// --- COMPREHENSIVE TEAM CARDS GRID ---
function renderTeams(teamDataset) {
    const wrapper = document.getElementById("teams-wrapper");
    if (!wrapper) return;
    wrapper.innerHTML = teamDataset.map(t => `
        <div class="team-tile glass" onclick="openTeamModal('${t.id}')">
            <img src="https://flagcdn.com/w80/${t.flag}.png" alt="${t.name}">
            <h4>${t.name}</h4>
            <div style="margin-top: 5px; display:flex; justify-content:center; align-items:center; gap:8px;">
                <span style="font-size:0.8rem; color:var(--text-secondary);">${t.group}</span>
                ${generateFormBadges(t.Form)}
            </div>
        </div>
    `).join('');
}

// --- LOGISTICS MODAL COMPONENT ---
function openTeamModal(teamId) {
    const team = DashboardEngine.state.teams.find(t => t.id === teamId);
    const modal = document.getElementById("team-modal");
    const body = document.getElementById("modal-data-body");

    body.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://flagcdn.com/w160/${team.flag}.png" style="border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.5);">
            <h2 style="margin-top:15px; font-size:2.3rem;">${team.name}</h2>
            <p class="text-gold">${team.group}</p>
        </div>
        <hr style="border:0; border-top: 1px solid var(--border-glass); margin:20px 0;">
        <p style="margin-bottom:10px;">strong>Key Tactical Player:</strong> ${team.KeyPlayer}</p>
        <p style="margin-bottom:12px; display:flex; align-items:center; gap:8px;">
            <strong>Current Form History:</strong> ${generateFormBadges(team.Form)} (${team.Form})
        </p>
        <p style="margin-bottom:10px;"><strong>Group Pot Seeding:</strong> Seed #${team.Rank}</p>
        <p><strong>Squad Logistics Status:</strong> ${team.Squad}</p>
    `;
    modal.classList.remove("hidden");
}

document.getElementById("close-modal").addEventListener("click", () => {
    document.getElementById("team-modal").classList.add("hidden");
});

// --- STANDINGS RANKINGS ---
function renderLeaderboard() {
    const tbody = document.getElementById("leaderboard-body");
    if (!tbody) return;
    const sorted = [...DashboardEngine.state.standings].sort((a, b) => b.pts - a.pts);
    tbody.innerHTML = sorted.map((row, index) => `
        <tr>
            <td><strong>${index + 1}</strong></td>
            <td>${row.team}</td>
            <td>${row.p}</td>
            <td>${row.w}</td>
            <td>${row.d}</td>
            <td>${row.l}</td>
            <td>${row.gd}</td>
            <td class="text-gold"><strong>${row.pts}</strong></td>
        </tr>
    `).join('');
}

// --- LOCALSTORAGE PERSISTENT POLLS ---
function initPollEngine() {
    const optionsContainer = document.getElementById("poll-options-container");
    const resultsContainer = document.getElementById("poll-results-container");
    if (!optionsContainer) return;

    let pollVotes = JSON.parse(localStorage.getItem("wc_poll_votes")) || { "USA": 340, "FRA": 410, "ARG": 580, "BRA": 510 };
    const userHasVoted = localStorage.getItem("wc_user_voted");

    const displayResults = () => {
        optionsContainer.classList.add("hidden");
        resultsContainer.classList.remove("hidden");
        const totalVotes = Object.values(pollVotes).reduce((a, b) => a + b, 0);
        resultsContainer.innerHTML = Object.entries(pollVotes).map(([key, val]) => {
            const percentage = Math.round((val / totalVotes) * 100);
            return `
                <div class="result-row">
                    <div class="result-label"><span>${key}</span><span>${percentage}% (${val} votes)</span></div>
                    <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width: ${percentage}%"></div></div>
                </div>
            `;
        }).join('');
    };

    if (userHasVoted) {
        displayResults();
    } else {
        const topContenders = ["ARG", "BRA", "FRA", "USA"];
        optionsContainer.innerHTML = topContenders.map(id => {
            const t = DashboardEngine.state.teams.find(team => team.id === id);
            return `<button class="poll-opt-btn" onclick="submitVote('${t.id}')"><i class="fa-regular fa-star"></i> ${t.name}</button>`;
        }).join('');
    }

    window.submitVote = (teamId) => {
        if (pollVotes[teamId] !== undefined) pollVotes[teamId]++;
        localStorage.setItem("wc_poll_votes", JSON.stringify(pollVotes));
        localStorage.setItem("wc_user_voted", "true");
        displayResults();
    };
}

// --- MATCH OUTCOME PREDICTOR HUB ---
function initPredictor() {
    const container = document.getElementById("predictor-match-display");
    if (!container) return;

    const upcoming = DashboardEngine.state.matches.find(m => m.status === "UPCOMING");
    if (!upcoming) {
        container.innerHTML = `<p class="text-secondary" style="text-align:center;">No upcoming matches open for predictive voting currently.</p>`;
        return;
    }
    container.innerHTML = `
        <div style="text-align:center;">
            <p style="margin-bottom:12px; font-size:0.8rem; color:var(--text-secondary);">${upcoming.venue}</p>
            <div style="display:flex; justify-content:center; align-items:center; gap:20px; font-size:1.2rem; margin-bottom:15px;">
                <strong>${upcoming.home}</strong> <span>VS</span> <strong>${upcoming.away}</strong>
            </div>
            <div class="predict-btn-group">
                <button class="btn-predict" onclick="lockPrediction('${upcoming.home}')">Win ${upcoming.home}</button>
                <button class="btn-predict" onclick="lockPrediction('DRAW')">Draw Match</button>
                <button class="btn-predict" onclick="lockPrediction('${upcoming.away}')">Win ${upcoming.away}</button>
            </div>
            <p id="predict-feedback" style="margin-top:15px;" class="text-gold"></p>
        </div>
    `;

    window.lockPrediction = (choice) => {
        document.getElementById("predict-feedback").innerText = `Prediction logged for ${choice}! Tracking performance profiles.`;
        container.querySelectorAll('.btn-predict').forEach(btn => btn.disabled = true);
    };
}

// --- LIVE INTERACTION CHAT ---
function initCommunityChat() {
    const stream = document.getElementById("chat-stream");
    const form = document.getElementById("chat-form");
    if (!stream) return;

    const mockMessages = [
        { user: "GauchoFan99", text: "Argentina looks fully locked into form for this group breakdown!", time: "19:32" },
        { user: "PulisicFrazzled", text: "The stadium atmosphere in LA is going to be unhinged.", time: "19:35" }
    ];

    const displayMessages = () => {
        stream.innerHTML = mockMessages.map(m => `
            <div class="chat-msg">
                <div><span class="user">@${m.user}</span><span class="time">${m.time}</span></div>
                <p style="font-size:0.95rem; margin-top:4px;">${m.text}</p>
            </div>
        `).join('');
        stream.scrollTop = stream.scrollHeight;
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("chat-input");
        const now = new Date();
        mockMessages.push({
            user: "FanHubUser",
            text: input.value,
            time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
        });
        input.value = "";
        displayMessages();
    });
    displayMessages();
}

// --- LEADERBOARD METRICS STATS ---
function renderStatsDashboard() {
    const scorersEl = document.getElementById("top-scorers-list");
    const glovesEl = document.getElementById("clean-sheets-list");

    if (scorersEl) {
        scorersEl.innerHTML = DashboardEngine.state.scorers.map(s => `
            <li><span>${s.name} (${s.team})</span><span class="val">${s.goals} Goals</span></li>
        `).join('');
    }
    if (glovesEl) {
        glovesEl.innerHTML = DashboardEngine.state.gloves.map(g => `
            <li><span>${g.name} (${g.team})</span><span class="val">${g.sheets} Clean Sheets</span></li>
        `).join('');
    }
}

// --- DYNAMIC LIVE SEARCH QUERY COMPONENT ---
function setupSearch() {
    const searchInput = document.getElementById("team-search");
    if (!searchInput) return;
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = DashboardEngine.state.teams.filter(t => t.name.toLowerCase().includes(query));
        renderTeams(filtered);
    });
}

// --- REAL-TIME FLOAT NOTIFICATION ANCHORS ---
function spawnAlertTicker(index) {
    const notifyParent = document.getElementById("notification-center");
    if (!notifyParent || index >= liveFeedTickerData.length) return;

    const targetFeed = liveFeedTickerData[index];
    const element = document.createElement("div");
    element.className = "toast-alert glass";

    element.innerHTML = `
        <div class="toast-icon-wrap">
            <i class="fa ${targetFeed.icon}"></i>
        </div>
        <div class="toast-body">
            <h5>${targetFeed.title}</h5>
            <p>${targetFeed.desc}</p>
        </div>
    `;

    notifyParent.appendChild(element);
    setTimeout(() => element.classList.add("show"), 100);

    setTimeout(() => {
        element.classList.add("slide-out");
        element.addEventListener("transitionend", () => element.remove());
    }, 6500);

    setTimeout(() => {
        spawnAlertTicker((index + 1) % liveFeedTickerData.length);
    }, 30000);
}