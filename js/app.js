// ============================================================================
// APP-LOGIK: NAVIGATION, INTERAKTIVE GEDICHTANALYSE, LERNMODULE & QUIZ
// ============================================================================

const state = {
    currentSection: "gedichte",
    currentPoemId: "der-irre-spielmann",
    showHighlights: true,
    highlightFilter: "all", // 'all' | 'stilmittel' | 'form' | 'motiv'
    activeAnnotationId: null,
    poemRightTab: "annotations", // 'annotations' | 'full'
    romantikTab: "dichter", // 'dichter' | 'zeitstrahl' | 'epochen'
    schreibplanTab: "plan", // 'plan' | 'formulierungen'
    vergleichTab: "split", // 'split' | 'aufgabe'
    splitShowHighlights: true,
    splitActiveNote: { left: null, right: null },
    hintsVisible: false,
    quizMode: "mc", // 'mc' | 'detective'
    quizFilter: "all",
    userAnswers: {},
    detectiveIndex: 0,
    detectiveAnswers: {},
    darkMode: false
};

const CATEGORY_META = {
    stilmittel: {
        label: "Stilmittel",
        markClass: "mark-stilmittel",
        badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
        dotClass: "bg-violet-500"
    },
    form: {
        label: "Form & Klang",
        markClass: "mark-form",
        badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
        dotClass: "bg-sky-500"
    },
    motiv: {
        label: "Motiv & Deutung",
        markClass: "mark-motiv",
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
        dotClass: "bg-emerald-500"
    }
};

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// ============================================================================
// INITIALISIERUNG
// ============================================================================
function initApp() {
    initDarkMode();
    renderPoemSelector();
    renderPoemWorkspace();
    renderEpochen();
    renderRomantikPhases();
    renderHistoricalTimeline();
    renderFormulierungen();
    initSplitSelectors();
    renderSplitComparison();
    renderStilmittel(window.STILMITTEL_DATA);
    renderQuiz();
    renderDetective();
    updateChecklist();
    switchSection("gedichte");

    // Globale Suche schließen bei Klick außerhalb
    document.addEventListener("click", (e) => {
        const input = document.getElementById("global-search-input");
        const results = document.getElementById("global-search-results");
        if (results && input && !results.contains(e.target) && e.target !== input) {
            results.classList.add("hidden");
        }
    });
}

// ============================================================================
// DARK MODE (#18)
// ============================================================================
function initDarkMode() {
    let saved = false;
    try {
        saved = localStorage.getItem("lyrik-dark-mode") === "1";
    } catch {}
    applyDarkMode(saved);
}

function toggleDarkMode() {
    applyDarkMode(!state.darkMode);
    try {
        localStorage.setItem("lyrik-dark-mode", state.darkMode ? "1" : "0");
    } catch {}
}

function applyDarkMode(isDark) {
    state.darkMode = isDark;
    document.documentElement.classList.toggle("dark", isDark);
    const moon = document.getElementById("dark-icon-moon");
    const sun = document.getElementById("dark-icon-sun");
    if (moon && sun) {
        moon.classList.toggle("hidden", isDark);
        sun.classList.toggle("hidden", !isDark);
    }
}

// ============================================================================
// GLOBALE SCHNELLSUCHE (#17)
// ============================================================================
function handleGlobalSearch() {
    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");
    const clearBtn = document.getElementById("global-search-clear");
    if (!input || !resultsEl) return;

    const q = input.value.trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle("hidden", q.length === 0);

    if (q.length < 2) {
        resultsEl.classList.add("hidden");
        resultsEl.innerHTML = "";
        return;
    }

    const hits = [];

    // 1. Gedichte
    window.POEMS_DATA.forEach(p => {
        if (
            p.title.toLowerCase().includes(q) ||
            p.author.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q)
        ) {
            hits.push({
                type: "Gedicht",
                title: p.title,
                sub: `${p.author} (${p.year})`,
                action: `openSearchPoem('${p.id}')`
            });
        }
        // 2. Markierte Textstellen
        p.annotations.forEach(a => {
            if (
                a.quote.toLowerCase().includes(q) ||
                a.label.toLowerCase().includes(q) ||
                a.explanation.toLowerCase().includes(q)
            ) {
                hits.push({
                    type: "Textstelle",
                    title: `${a.label} (${p.title})`,
                    sub: `V. ${a.verse}: „${a.quote}“`,
                    action: `openSearchAnnotation('${p.id}', '${a.id}')`
                });
            }
        });
    });

    // 3. Stilmittel
    window.STILMITTEL_DATA.forEach(s => {
        if (s.name.toLowerCase().includes(q) || s.def.toLowerCase().includes(q)) {
            hits.push({
                type: "Stilmittel",
                title: s.name,
                sub: s.def,
                action: `openSearchStilmittel('${escapeHtml(s.name).replace(/'/g, "\\'")}')`
            });
        }
    });

    // 4. Zeitstrahl
    window.HISTORICAL_TIMELINE.forEach(t => {
        if (t.title.toLowerCase().includes(q) || t.year.toLowerCase().includes(q) || t.text.toLowerCase().includes(q)) {
            hits.push({
                type: "Zeitstrahl",
                title: `${t.year}: ${t.title}`,
                sub: t.tag,
                action: `openSearchTimeline()`
            });
        }
    });

    const topHits = hits.slice(0, 8);
    if (topHits.length === 0) {
        resultsEl.innerHTML = `<div class="p-3 text-xs text-slate-400 text-center">Keine Treffer für „${escapeHtml(input.value.trim())}“</div>`;
    } else {
        resultsEl.innerHTML = topHits.map(h => `
            <button onclick="${h.action}" class="w-full text-left px-3 py-2.5 hover:bg-indigo-50/70 transition-colors cursor-pointer block">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(h.title)}</span>
                    <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">${h.type}</span>
                </div>
                <div class="text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(h.sub)}</div>
            </button>
        `).join("");
    }
    resultsEl.classList.remove("hidden");
}

function clearGlobalSearch() {
    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");
    const clearBtn = document.getElementById("global-search-clear");
    if (input) input.value = "";
    if (resultsEl) resultsEl.classList.add("hidden");
    if (clearBtn) clearBtn.classList.add("hidden");
}

function openSearchPoem(poemId) {
    clearGlobalSearch();
    jumpToPoem(poemId);
}

function openSearchAnnotation(poemId, annId) {
    clearGlobalSearch();
    jumpToPoem(poemId);
    selectAnnotation(annId, true);
}

function openSearchStilmittel(name) {
    clearGlobalSearch();
    switchSection("stilmittel");
    const searchInput = document.getElementById("stilmittel-search");
    if (searchInput) {
        searchInput.value = name;
        filterStilmittel();
    }
}

function openSearchTimeline() {
    clearGlobalSearch();
    switchSection("romantik");
    setRomantikTab("zeitstrahl");
}

// ============================================================================
// HAUPTNAVIGATION (SIDEBAR + MOBILE)
// ============================================================================
function switchSection(sectionId) {
    state.currentSection = sectionId;

    document.querySelectorAll(".app-section").forEach(el => el.classList.add("hidden"));
    const target = document.getElementById("section-" + sectionId);
    if (target) target.classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach(btn => {
        const isActive = btn.getAttribute("data-section") === sectionId;
        btn.classList.toggle("bg-indigo-50", isActive);
        btn.classList.toggle("text-indigo-700", isActive);
        btn.classList.toggle("font-semibold", isActive);
        btn.classList.toggle("text-slate-600", !isActive);
        btn.classList.toggle("hover:bg-slate-100", !isActive);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function jumpToPoem(poemId) {
    state.currentPoemId = poemId;
    state.activeAnnotationId = null;
    state.showHighlights = true;
    state.highlightFilter = "all";
    renderPoemSelector();
    renderPoemWorkspace();
    switchSection("gedichte");
}

// ============================================================================
// 1. INTERAKTIVE GEDICHTANALYSEN
// ============================================================================
function renderPoemSelector() {
    const container = document.getElementById("poem-selector");
    if (!container) return;

    container.innerHTML = window.POEMS_DATA.map(poem => {
        const isActive = poem.id === state.currentPoemId;
        const isFocus = poem.badge === "Klausur-Fokus";
        return `
            <button onclick="selectPoem('${poem.id}')" class="text-left px-3.5 py-2.5 rounded-xl border transition-all shrink-0 cursor-pointer ${
                isActive
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40"
            }">
                <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold leading-tight">${escapeHtml(poem.title)}</span>
                    ${isFocus ? `<span class="text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${isActive ? "bg-white/20 text-white" : "bg-amber-100 text-amber-800"}">Klausur</span>` : ""}
                </div>
                <div class="text-[11px] mt-0.5 ${isActive ? "text-indigo-100" : "text-slate-400"}">${escapeHtml(poem.author)}</div>
            </button>
        `;
    }).join("");
}

function selectPoem(poemId) {
    state.currentPoemId = poemId;
    state.activeAnnotationId = null;
    renderPoemSelector();
    renderPoemWorkspace();
}

function toggleHighlights() {
    state.showHighlights = !state.showHighlights;
    if (!state.showHighlights) state.activeAnnotationId = null;
    renderPoemWorkspace();
}

function setHighlightFilter(filter) {
    state.highlightFilter = filter;
    state.showHighlights = true;
    state.activeAnnotationId = null;
    renderPoemWorkspace();
}

function setPoemRightTab(tab) {
    state.poemRightTab = tab;
    renderPoemRightPanel();
}

function selectAnnotation(annId, scrollToPoem = false) {
    state.activeAnnotationId = state.activeAnnotationId === annId ? null : annId;
    if (state.activeAnnotationId && state.poemRightTab !== "annotations") {
        state.poemRightTab = "annotations";
    }
    renderPoemText();
    renderPoemRightPanel();

    if (state.activeAnnotationId) {
        if (scrollToPoem) {
            const markEl = document.querySelector(`[data-mark-id="${state.activeAnnotationId}"]`);
            if (markEl) markEl.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
            const cardEl = document.querySelector(`[data-card-id="${state.activeAnnotationId}"]`);
            if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }
}

function getCurrentPoem() {
    return window.POEMS_DATA.find(p => p.id === state.currentPoemId) || window.POEMS_DATA[0];
}

function getFilteredAnnotations(poem) {
    if (state.highlightFilter === "all") return poem.annotations;
    return poem.annotations.filter(a => a.category === state.highlightFilter);
}

function renderPoemWorkspace() {
    const poem = getCurrentPoem();
    if (!poem) return;

    // Header
    document.getElementById("poem-title").textContent = poem.title;
    document.getElementById("poem-meta").textContent = `${poem.author} • ${poem.year} • ${poem.epoch}`;
    document.getElementById("poem-summary").textContent = poem.summary;

    const badgeEl = document.getElementById("poem-badge");
    badgeEl.textContent = poem.badge;

    // Toggle-Button Text
    const toggleBtn = document.getElementById("toggle-highlights-btn");
    if (toggleBtn) {
        toggleBtn.textContent = state.showHighlights ? "Markierungen: Ein" : "Markierungen: Aus";
        toggleBtn.className = state.showHighlights
            ? "text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors cursor-pointer"
            : "text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 transition-colors cursor-pointer";
    }

    // Filter-Pills stylen
    document.querySelectorAll(".hl-filter-btn").forEach(btn => {
        const f = btn.getAttribute("data-filter");
        const active = state.showHighlights && state.highlightFilter === f;
        btn.classList.toggle("bg-slate-900", active);
        btn.classList.toggle("text-white", active);
        btn.classList.toggle("border-slate-900", active);
        btn.classList.toggle("bg-white", !active);
        btn.classList.toggle("text-slate-600", !active);
        btn.classList.toggle("border-slate-200", !active);
    });

    renderPoemText();
    renderPoemRightPanel();
}

function renderPoemText() {
    const poem = getCurrentPoem();
    const container = document.getElementById("poem-text-body");
    if (!container || !poem) return;

    const visibleAnns = state.showHighlights ? getFilteredAnnotations(poem) : [];
    let verseCounter = 0;

    container.innerHTML = poem.stanzas.map((stanza, sIdx) => {
        const linesHtml = stanza.map(line => {
            verseCounter++;
            const vNum = verseCounter;
            let renderedLine = escapeHtml(line);

            if (state.showHighlights) {
                const verseAnns = visibleAnns.filter(a => a.verse === vNum);
                verseAnns.forEach(ann => {
                    const meta = CATEGORY_META[ann.category] || CATEGORY_META.stilmittel;
                    const isSelected = state.activeAnnotationId === ann.id;
                    const escapedQuote = escapeHtml(ann.quote);
                    if (renderedLine.includes(escapedQuote)) {
                        const markHtml = `<mark data-mark-id="${ann.id}" onclick="selectAnnotation('${ann.id}', false)" title="${escapeHtml(ann.label)} – Klicken für Erklärung" class="poem-mark ${meta.markClass} ${isSelected ? "poem-mark-active" : ""}">${escapedQuote}</mark>`;
                        renderedLine = renderedLine.replace(escapedQuote, markHtml);
                    }
                });
            }

            return `
                <div class="flex items-baseline gap-4 leading-relaxed">
                    <span class="w-5 text-right text-[11px] font-mono text-slate-300 select-none shrink-0">${vNum}</span>
                    <span class="font-serif text-base sm:text-[17px] text-slate-800">${renderedLine}</span>
                </div>
            `;
        }).join("");

        return `
            <div class="${sIdx > 0 ? "mt-5 pt-5 border-t border-slate-100" : ""}">
                ${linesHtml}
            </div>
        `;
    }).join("");
}

function renderPoemRightPanel() {
    const poem = getCurrentPoem();
    if (!poem) return;

    const anns = getFilteredAnnotations(poem);

    // Tab-Buttons im rechten Panel
    const tabAnn = document.getElementById("right-tab-annotations");
    const tabFull = document.getElementById("right-tab-full");
    if (tabAnn && tabFull) {
        tabAnn.textContent = `Markierte Stellen (${anns.length})`;
        const isAnn = state.poemRightTab === "annotations";
        tabAnn.className = `flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${isAnn ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
        tabFull.className = `flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${!isAnn ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
    }

    const panel = document.getElementById("poem-right-content");
    if (!panel) return;

    if (state.poemRightTab === "annotations") {
        if (anns.length === 0) {
            panel.innerHTML = `<div class="p-8 text-center text-sm text-slate-400">Keine Markierungen in dieser Kategorie.</div>`;
            return;
        }
        panel.innerHTML = `
            <div class="space-y-3">
                ${anns.map(ann => {
                    const meta = CATEGORY_META[ann.category] || CATEGORY_META.stilmittel;
                    const isSelected = state.activeAnnotationId === ann.id;
                    return `
                        <button data-card-id="${ann.id}" onclick="selectAnnotation('${ann.id}', true)" class="w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                                ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-500/20 shadow-sm"
                                : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60"
                        }">
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${meta.badgeClass}">
                                    <span class="w-1.5 h-1.5 rounded-full ${meta.dotClass}"></span>
                                    ${meta.label}
                                </span>
                                <span class="text-[11px] font-mono text-slate-400">Vers ${ann.verse}</span>
                            </div>
                            <div class="font-serif italic text-sm text-slate-900 mb-1">„${escapeHtml(ann.quote)}“</div>
                            <div class="text-xs font-semibold text-slate-800 mb-1">${escapeHtml(ann.label)}</div>
                            <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(ann.explanation)}</p>
                        </button>
                    `;
                }).join("")}
            </div>
        `;
    } else {
        const a = poem.analysis;
        panel.innerHTML = `
            <div class="space-y-4">
                <div class="bg-white border border-slate-200 rounded-xl p-4">
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1.5">1. Einleitung &amp; Deutungshypothese</h4>
                    <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(a.einleitung)}</p>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-4">
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-sky-600 mb-1.5">2. Formale Analyse &amp; Wirkung</h4>
                    <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(a.form)}</p>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-4">
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2">3. Strophenweise Deutung</h4>
                    <div class="space-y-2.5">
                        ${a.strophen.map(s => `
                            <div class="flex items-start gap-2.5 text-sm">
                                <span class="text-xs font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md shrink-0 mt-0.5">${escapeHtml(s.nr)}</span>
                                <span class="text-slate-700 leading-relaxed">${escapeHtml(s.text)}</span>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-4">
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-purple-600 mb-1.5">4. Epochenbezug</h4>
                    <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(a.epoche)}</p>
                </div>
                <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-4">
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1.5">5. Schlussfazit</h4>
                    <p class="text-sm text-amber-950/90 leading-relaxed">${escapeHtml(a.schluss)}</p>
                </div>
            </div>
        `;
    }
}

// ============================================================================
// 2. ROMANTIK, ZEITSTRAHL (#13) & EPOCHEN
// ============================================================================
function setRomantikTab(tab) {
    state.romantikTab = tab;
    const map = {
        dichter: { panel: "sub-romantik-dichter", btn: "romtab-dichter" },
        zeitstrahl: { panel: "sub-romantik-zeitstrahl", btn: "romtab-zeitstrahl" },
        epochen: { panel: "sub-romantik-epochen", btn: "romtab-epochen" }
    };
    Object.keys(map).forEach(key => {
        const active = key === tab;
        const p = document.getElementById(map[key].panel);
        const b = document.getElementById(map[key].btn);
        if (p) p.classList.toggle("hidden", !active);
        if (b) {
            b.className = `px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${active ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
        }
    });
}

function renderHistoricalTimeline() {
    const container = document.getElementById("historical-timeline");
    if (!container) return;

    container.innerHTML = window.HISTORICAL_TIMELINE.map(item => `
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row gap-3 sm:gap-5">
            <div class="sm:w-40 shrink-0">
                <span class="inline-block font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">${escapeHtml(item.year)}</span>
                <span class="block text-[11px] font-medium text-slate-400 mt-1.5">${escapeHtml(item.tag)}</span>
            </div>
            <div class="flex-1">
                <h4 class="text-sm font-semibold text-slate-900">${escapeHtml(item.title)}</h4>
                <p class="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">${escapeHtml(item.text)}</p>
            </div>
        </div>
    `).join("");
}

function renderEpochen() {
    const container = document.getElementById("epochen-grid");
    if (!container) return;

    container.innerHTML = window.EPOCHEN_DATA.map(ep => `
        <div class="bg-white rounded-2xl p-5 shadow-xs border ${ep.highlight ? "border-indigo-300 ring-1 ring-indigo-100" : "border-slate-200"}">
            <div class="flex items-center justify-between gap-2 mb-2">
                <h4 class="font-semibold text-slate-900">${escapeHtml(ep.name)}</h4>
                <span class="text-xs font-mono ${ep.highlight ? "text-indigo-600 font-semibold" : "text-slate-400"}">${escapeHtml(ep.years)}</span>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed mb-2"><strong class="text-slate-800">Motive:</strong> ${escapeHtml(ep.motive)}</p>
            <p class="text-xs text-slate-600 leading-relaxed"><strong class="text-slate-800">Form:</strong> ${escapeHtml(ep.form)}</p>
        </div>
    `).join("");
}

function renderRomantikPhases() {
    const container = document.getElementById("romantik-phases");
    if (!container) return;

    container.innerHTML = window.ROMANTIK_PHASES.map(phase => `
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div>
                <span class="inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${phase.badgeClass} mb-2">${escapeHtml(phase.phase)}</span>
                <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(phase.desc)}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${phase.poets.map(poet => `
                    <div class="bg-slate-50/80 border border-slate-100 rounded-xl p-4 flex flex-col justify-between gap-3">
                        <div>
                            <h5 class="font-semibold text-slate-900 text-sm">${escapeHtml(poet.name)}</h5>
                            <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(poet.focus)}</p>
                        </div>
                        <div class="space-y-1.5">
                            ${poet.works.map(w => {
                                if (w.poemId) {
                                    return `
                                        <button onclick="jumpToPoem('${w.poemId}')" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                            w.highlight
                                                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                                                : "bg-white border border-slate-200 text-slate-800 hover:border-indigo-300 hover:text-indigo-700"
                                        }">
                                            <span>${escapeHtml(w.title)}</span>
                                            <span class="text-[11px] shrink-0 ${w.highlight ? "text-indigo-100" : "text-indigo-600"}">Analyse →</span>
                                        </button>
                                    `;
                                }
                                return `
                                    <div class="px-3 py-2 rounded-lg bg-white/70 border border-slate-100 text-xs">
                                        <span class="font-medium text-slate-800">${escapeHtml(w.title)}</span>
                                        <span class="text-slate-500 block mt-0.5">${escapeHtml(w.note)}</span>
                                    </div>
                                `;
                            }).join("")}
                        </div>
                    </div>
                `).join("")}
            </div>
        </div>
    `).join("");
}

// ============================================================================
// 3. SCHREIBPLAN & FORMULIERUNGSHILFEN
// ============================================================================
function setSchreibplanTab(tab) {
    state.schreibplanTab = tab;
    const planEl = document.getElementById("sub-schreibplan");
    const formEl = document.getElementById("sub-formulierungen");
    const btnPlan = document.getElementById("subtab-plan");
    const btnForm = document.getElementById("subtab-formulierungen");

    const isPlan = tab === "plan";
    if (planEl) planEl.classList.toggle("hidden", !isPlan);
    if (formEl) formEl.classList.toggle("hidden", isPlan);
    if (btnPlan && btnForm) {
        btnPlan.className = `px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${isPlan ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
        btnForm.className = `px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${!isPlan ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
    }
}

function updateChecklist() {
    const total = document.querySelectorAll(".study-check").length;
    const checked = document.querySelectorAll(".study-check:checked").length;
    const el = document.getElementById("checklist-progress");
    if (el) el.textContent = `${checked} / ${total}`;
}

function renderFormulierungen() {
    const container = document.getElementById("formulierungen-grid");
    if (!container) return;

    container.innerHTML = window.FORMULIERUNGEN_DATA.map((group, idx) => {
        const isLastOdd = idx === window.FORMULIERUNGEN_DATA.length - 1 && window.FORMULIERUNGEN_DATA.length % 2 === 1;
        return `
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs ${isLastOdd ? "md:col-span-2" : ""}">
                <span class="inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${group.badgeClass} mb-3">${escapeHtml(group.category)}</span>
                <div class="space-y-2">
                    ${group.items.map(text => `
                        <button onclick="copyText(this)" data-copy="${escapeHtml(text)}" title="In die Zwischenablage kopieren" class="w-full text-left group p-3 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-100 hover:border-indigo-200 transition-all flex items-start justify-between gap-3 cursor-pointer">
                            <span class="text-xs sm:text-sm text-slate-700 group-hover:text-slate-900 leading-relaxed">${escapeHtml(text)}</span>
                            <svg class="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                            </svg>
                        </button>
                    `).join("")}
                </div>
            </div>
        `;
    }).join("");
}

function copyText(buttonEl) {
    const text = buttonEl.getAttribute("data-copy");
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
            .then(() => showToast("Formulierungshilfe kopiert!"))
            .catch(() => fallbackCopyText(text));
    } else {
        fallbackCopyText(text);
    }
}

function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand("copy");
        showToast("Formulierungshilfe kopiert!");
    } catch {
        showToast("Kopieren fehlgeschlagen.");
    }
    document.body.removeChild(textarea);
}

// ============================================================================
// 4. GEDICHTVERGLEICH & SPLIT-SCREEN (#14)
// ============================================================================
function setVergleichTab(tab) {
    state.vergleichTab = tab;
    const isSplit = tab === "split";
    const splitEl = document.getElementById("sub-vergleich-split");
    const aufgEl = document.getElementById("sub-vergleich-aufgabe");
    const btnSplit = document.getElementById("vergtab-split");
    const btnAufg = document.getElementById("vergtab-aufgabe");
    if (splitEl) splitEl.classList.toggle("hidden", !isSplit);
    if (aufgEl) aufgEl.classList.toggle("hidden", isSplit);
    if (btnSplit && btnAufg) {
        btnSplit.className = `px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${isSplit ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
        btnAufg.className = `px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${!isSplit ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
    }
}

function initSplitSelectors() {
    const leftSel = document.getElementById("split-select-left");
    const rightSel = document.getElementById("split-select-right");
    if (!leftSel || !rightSel) return;

    const optionsHtml = window.POEMS_DATA.map(p =>
        `<option value="${p.id}">${escapeHtml(p.title)} (${escapeHtml(p.author)})</option>`
    ).join("");
    leftSel.innerHTML = optionsHtml;
    rightSel.innerHTML = optionsHtml;
    leftSel.value = "der-irre-spielmann";
    rightSel.value = "mut";
}

function toggleSplitHighlights() {
    state.splitShowHighlights = !state.splitShowHighlights;
    state.splitActiveNote = { left: null, right: null };
    const btn = document.getElementById("split-hl-toggle");
    if (btn) btn.textContent = state.splitShowHighlights ? "Markierungen: Ein" : "Markierungen: Aus";
    renderSplitComparison();
}

function selectSplitAnnotation(side, annId) {
    state.splitActiveNote[side] = state.splitActiveNote[side] === annId ? null : annId;
    renderSplitComparison();
}

function renderSplitComparison() {
    const leftSel = document.getElementById("split-select-left");
    const rightSel = document.getElementById("split-select-right");
    const grid = document.getElementById("split-comparison-grid");
    if (!leftSel || !rightSel || !grid) return;

    const leftPoem = window.POEMS_DATA.find(p => p.id === leftSel.value) || window.POEMS_DATA[0];
    const rightPoem = window.POEMS_DATA.find(p => p.id === rightSel.value) || window.POEMS_DATA[1];

    const buildCard = (poem, side) => {
        let vCounter = 0;
        const activeId = state.splitActiveNote[side];
        const activeAnn = poem.annotations.find(a => a.id === activeId);

        const stanzasHtml = poem.stanzas.map((stanza, sIdx) => {
            const lines = stanza.map(line => {
                vCounter++;
                const vNum = vCounter;
                let text = escapeHtml(line);
                if (state.splitShowHighlights) {
                    poem.annotations.filter(a => a.verse === vNum).forEach(ann => {
                        const meta = CATEGORY_META[ann.category] || CATEGORY_META.stilmittel;
                        const escapedQuote = escapeHtml(ann.quote);
                        if (text.includes(escapedQuote)) {
                            text = text.replace(
                                escapedQuote,
                                `<mark onclick="selectSplitAnnotation('${side}', '${ann.id}')" title="${escapeHtml(ann.label)}" class="poem-mark ${meta.markClass} ${activeId === ann.id ? "poem-mark-active" : ""}">${escapedQuote}</mark>`
                            );
                        }
                    });
                }
                return `<div class="flex items-baseline gap-3 leading-relaxed"><span class="w-4 text-right text-[11px] font-mono text-slate-300 shrink-0">${vNum}</span><span class="font-serif text-[15px] text-slate-800">${text}</span></div>`;
            }).join("");
            return `<div class="${sIdx > 0 ? "mt-4 pt-4 border-t border-slate-100" : ""}">${lines}</div>`;
        }).join("");

        return `
            <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
                <div class="p-4 sm:p-5 border-b border-slate-100 flex items-start justify-between gap-2">
                    <div>
                        <h3 class="text-base font-bold text-slate-900">${escapeHtml(poem.title)}</h3>
                        <p class="text-xs text-slate-400 mt-0.5">${escapeHtml(poem.author)} • ${escapeHtml(poem.year)} • ${escapeHtml(poem.epoch)}</p>
                    </div>
                    <button onclick="jumpToPoem('${poem.id}')" class="text-[11px] font-semibold text-indigo-600 hover:underline shrink-0 cursor-pointer">Vollanalyse →</button>
                </div>
                ${activeAnn ? `
                    <div class="px-4 py-3 bg-indigo-50/70 border-b border-indigo-100 text-xs">
                        <div class="flex items-center justify-between gap-2 mb-0.5">
                            <span class="font-semibold text-indigo-900">V. ${activeAnn.verse}: ${escapeHtml(activeAnn.label)}</span>
                            <button onclick="selectSplitAnnotation('${side}', '${activeAnn.id}')" class="text-indigo-500 hover:text-indigo-800 cursor-pointer">✕</button>
                        </div>
                        <p class="text-indigo-950/80 leading-relaxed">${escapeHtml(activeAnn.explanation)}</p>
                    </div>
                ` : ""}
                <div class="p-4 sm:p-5">${stanzasHtml}</div>
                <div class="p-4 bg-slate-50/80 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                    <p><strong class="text-slate-800">Form:</strong> ${escapeHtml(poem.analysis.form)}</p>
                    <p><strong class="text-slate-800">Epoche:</strong> ${escapeHtml(poem.analysis.epoche)}</p>
                </div>
            </div>
        `;
    };

    grid.innerHTML = buildCard(leftPoem, "left") + buildCard(rightPoem, "right");
}

function toggleComparisonHints() {
    state.hintsVisible = !state.hintsVisible;
    document.querySelectorAll(".comparison-hint").forEach(el => el.classList.toggle("hidden", !state.hintsVisible));
    document.querySelectorAll(".comparison-mask").forEach(el => el.classList.toggle("hidden", state.hintsVisible));

    const placeholder = document.getElementById("comparison-placeholder");
    if (placeholder) placeholder.classList.toggle("hidden", state.hintsVisible);

    const btn = document.getElementById("toggle-hints-btn");
    if (btn) btn.textContent = state.hintsVisible ? "Lösungshinweise ausblenden" : "Lösungshinweise anzeigen";
}

// ============================================================================
// 5. STILMITTEL-LEXIKON
// ============================================================================
function renderStilmittel(list) {
    const tbody = document.getElementById("stilmittel-tbody");
    if (!tbody) return;
    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="py-8 text-center text-slate-400 text-sm">Kein Stilmittel gefunden.</td></tr>`;
        return;
    }
    tbody.innerHTML = list.map(item => `
        <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap align-top">${escapeHtml(item.name)}</td>
            <td class="py-3 px-4 text-slate-600 text-xs sm:text-sm align-top">${escapeHtml(item.def)}</td>
            <td class="py-3 px-4 font-serif italic text-slate-700 text-xs sm:text-sm align-top">${escapeHtml(item.ex)}</td>
            <td class="py-3 px-4 text-slate-600 text-xs sm:text-sm align-top">${escapeHtml(item.wirkung)}</td>
        </tr>
    `).join("");
}

function filterStilmittel() {
    const q = document.getElementById("stilmittel-search").value.toLowerCase().trim();
    const filtered = window.STILMITTEL_DATA.filter(item =>
        item.name.toLowerCase().includes(q) ||
        item.def.toLowerCase().includes(q) ||
        item.ex.toLowerCase().includes(q) ||
        item.wirkung.toLowerCase().includes(q)
    );
    renderStilmittel(filtered);
}

// ============================================================================
// 6. QUIZ & STILMITTEL-DETEKTIV (#15)
// ============================================================================
function setQuizMode(mode) {
    state.quizMode = mode;
    const isMc = mode === "mc";
    const mcEl = document.getElementById("sub-quiz-mc");
    const detEl = document.getElementById("sub-quiz-detective");
    const btnMc = document.getElementById("quiztab-mc");
    const btnDet = document.getElementById("quiztab-detective");
    if (mcEl) mcEl.classList.toggle("hidden", !isMc);
    if (detEl) detEl.classList.toggle("hidden", isMc);
    if (btnMc && btnDet) {
        btnMc.className = `px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${isMc ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
        btnDet.className = `px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${!isMc ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"}`;
    }
}

function answerDetective(itemId, optIdx) {
    if (state.detectiveAnswers[itemId] !== undefined) return;
    state.detectiveAnswers[itemId] = optIdx;
    renderDetective();
}

function nextDetective() {
    if (state.detectiveIndex < window.DETECTIVE_DATA.length - 1) {
        state.detectiveIndex++;
        renderDetective();
    }
}

function prevDetective() {
    if (state.detectiveIndex > 0) {
        state.detectiveIndex--;
        renderDetective();
    }
}

function resetDetective() {
    state.detectiveIndex = 0;
    state.detectiveAnswers = {};
    renderDetective();
    showToast("Stilmittel-Detektiv zurückgesetzt.");
}

function renderDetective() {
    const container = document.getElementById("detective-container");
    if (!container) return;

    const total = window.DETECTIVE_DATA.length;
    const item = window.DETECTIVE_DATA[state.detectiveIndex];
    const answered = state.detectiveAnswers[item.id] !== undefined;
    const chosen = state.detectiveAnswers[item.id];

    let correctCount = 0;
    const answeredCount = Object.keys(state.detectiveAnswers).length;
    window.DETECTIVE_DATA.forEach(d => {
        if (state.detectiveAnswers[d.id] === d.correct) correctCount++;
    });

    const verseHtml = escapeHtml(item.verse).replace(
        escapeHtml(item.highlight),
        `<mark class="poem-mark mark-stilmittel">${escapeHtml(item.highlight)}</mark>`
    );

    container.innerHTML = `
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                    <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                        Vers ${state.detectiveIndex + 1} von ${total}
                    </span>
                    <span class="text-xs text-slate-400">Richtig: <strong class="text-indigo-600">${correctCount} / ${answeredCount}</strong></span>
                </div>
                <button onclick="resetDetective()" class="text-xs text-slate-500 hover:text-slate-800 cursor-pointer">Neu starten</button>
            </div>

            <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div class="bg-indigo-600 h-1.5 rounded-full transition-all" style="width: ${Math.round(((state.detectiveIndex + 1) / total) * 100)}%"></div>
            </div>

            <div class="bg-slate-50 border-l-4 border-violet-400 rounded-r-xl p-4">
                <div class="text-xs font-medium text-slate-500 mb-1.5">${escapeHtml(item.poem)}</div>
                <blockquote class="font-serif text-lg text-slate-900 leading-relaxed">${verseHtml}</blockquote>
            </div>

            <div>
                <h3 class="text-sm font-semibold text-slate-900 mb-3">Welches Stilmittel ist hier markiert?</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${item.options.map((opt, idx) => {
                        let cls = "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-700";
                        if (answered) {
                            if (idx === item.correct) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                            else if (idx === chosen) cls = "border-rose-400 bg-rose-50 text-rose-950";
                            else cls = "border-slate-100 bg-slate-50 text-slate-400 opacity-70";
                        }
                        return `
                            <button onclick="answerDetective('${item.id}', ${idx})" ${answered ? "disabled" : ""} class="text-left p-3.5 rounded-xl border text-sm transition-all ${cls} ${answered ? "cursor-default" : "cursor-pointer"}">
                                ${escapeHtml(opt)}
                            </button>
                        `;
                    }).join("")}
                </div>
            </div>

            ${answered ? `
                <div class="p-4 rounded-xl text-sm leading-relaxed ${chosen === item.correct ? "bg-emerald-50 border border-emerald-200 text-emerald-900" : "bg-amber-50 border border-amber-200 text-amber-900"}">
                    <span class="font-semibold block mb-1">${chosen === item.correct ? "Treffer!" : "Lösung: " + escapeHtml(item.options[item.correct])}</span>
                    <strong>Wirkung für die Klausur:</strong> ${escapeHtml(item.wirkung)}
                </div>
            ` : ""}

            <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                <button onclick="prevDetective()" ${state.detectiveIndex === 0 ? "disabled" : ""} class="text-xs font-medium px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
                    ← Vorheriger Vers
                </button>
                <button onclick="nextDetective()" ${state.detectiveIndex === total - 1 ? "disabled" : ""} class="text-xs font-semibold px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 cursor-pointer">
                    Nächster Vers →
                </button>
            </div>
        </div>
    `;
}

function setQuizFilter(filter) {
    state.quizFilter = filter;
    renderQuiz();
}

function selectOption(questionId, optionIndex) {
    if (state.userAnswers[questionId] !== undefined) return;
    state.userAnswers[questionId] = optionIndex;
    renderQuiz();
}

function resetQuiz() {
    state.userAnswers = {};
    renderQuiz();
    showToast("Quiz wurde zurückgesetzt.");
}

function updateQuizScore() {
    const ids = Object.keys(state.userAnswers);
    let correct = 0;
    ids.forEach(id => {
        const q = window.QUIZ_DATA.find(item => item.id === Number(id));
        if (q && state.userAnswers[id] === q.correct) correct++;
    });
    const el = document.getElementById("quiz-score");
    if (el) el.textContent = `${correct} / ${ids.length}`;
}

function renderQuiz() {
    document.querySelectorAll(".quiz-filter-btn").forEach(btn => {
        const active = btn.id === "filter-" + state.quizFilter;
        btn.className = `quiz-filter-btn px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
            active
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
        }`;
    });

    const questions = state.quizFilter === "all"
        ? window.QUIZ_DATA
        : window.QUIZ_DATA.filter(q => q.type === state.quizFilter);

    const container = document.getElementById("quiz-container");
    if (!container) return;

    container.innerHTML = questions.map((q, idx) => {
        const answered = state.userAnswers[q.id] !== undefined;
        const chosen = state.userAnswers[q.id];
        const badgeColor = q.type === "interpretation"
            ? "bg-purple-50 text-purple-700 border-purple-100"
            : "bg-sky-50 text-sky-700 border-sky-100";

        return `
            <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs">
                <div class="flex items-center justify-between gap-2 mb-4">
                    <span class="text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeColor}">${escapeHtml(q.typeLabel)}</span>
                    <span class="text-xs text-slate-400 font-medium">Frage ${idx + 1} / ${questions.length}</span>
                </div>
                <div class="bg-slate-50 border-l-4 border-indigo-400 rounded-r-xl p-4 mb-4">
                    <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                        ${escapeHtml(q.author)} – <span class="italic font-normal normal-case">${escapeHtml(q.poemTitle)}</span>
                    </div>
                    <blockquote class="font-serif text-base text-slate-800 whitespace-pre-line leading-relaxed">${escapeHtml(q.excerpt)}</blockquote>
                </div>
                <h3 class="text-sm sm:text-base font-semibold text-slate-900 mb-3">${escapeHtml(q.question)}</h3>
                <div class="space-y-2">
                    ${q.options.map((opt, optIdx) => {
                        let btnClasses = "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-700";
                        let letterClasses = "bg-slate-100 text-slate-600";
                        if (answered) {
                            if (optIdx === q.correct) {
                                btnClasses = "border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium";
                                letterClasses = "bg-emerald-500 text-white";
                            } else if (optIdx === chosen) {
                                btnClasses = "border-rose-400 bg-rose-50/70 text-rose-950";
                                letterClasses = "bg-rose-500 text-white";
                            } else {
                                btnClasses = "border-slate-100 bg-slate-50/50 text-slate-400 opacity-75";
                            }
                        }
                        const letter = String.fromCharCode(65 + optIdx);
                        return `
                            <button onclick="selectOption(${q.id}, ${optIdx})" ${answered ? "disabled" : ""} class="w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${btnClasses} ${answered ? "cursor-default" : "cursor-pointer"}">
                                <span class="w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${letterClasses}">${letter}</span>
                                <span class="text-sm leading-snug">${escapeHtml(opt)}</span>
                            </button>
                        `;
                    }).join("")}
                </div>
                ${answered ? `
                    <div class="mt-4 p-4 rounded-xl text-sm leading-relaxed ${chosen === q.correct ? "bg-emerald-50 border border-emerald-200 text-emerald-900" : "bg-amber-50 border border-amber-200 text-amber-900"}">
                        <span class="font-semibold block mb-1">${chosen === q.correct ? "Richtig!" : "Merke für die Klausur:"}</span>
                        ${escapeHtml(q.explanation)}
                    </div>
                ` : ""}
            </div>
        `;
    }).join("");

    updateQuizScore();
}

// ============================================================================
// TOAST
// ============================================================================
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-message");
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.remove("translate-y-20", "opacity-0");
    toast.classList.add("translate-y-0", "opacity-100");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("translate-y-0", "opacity-100");
        toast.classList.add("translate-y-20", "opacity-0");
    }, 2200);
}

window.addEventListener("DOMContentLoaded", initApp);
