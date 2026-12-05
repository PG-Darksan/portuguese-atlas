/* ==========================================================================
   ポルトガル語＆ポルトガル完全ガイド (Português Atlas) — インタラクティブ制御
   ========================================================================== */

(function () {
  "use strict";

  const LANG = window.PT_LANG_DATA;
  const COUNTRY = window.PT_COUNTRY_DATA;

  /* ------------------------------------------------------------------------
     State & Persistence Helpers
     ------------------------------------------------------------------------ */
  const STORAGE_MASTERED_PHRASES = "pt_atlas_mastered_phrases_v1";
  const STORAGE_MASTERED_CARDS = "pt_atlas_mastered_cards_v1";
  const STORAGE_BEST_QUIZ = "pt_atlas_best_quiz_v1";

  function loadSet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      window.localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch (_) {
      /* ignore */
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const state = {
    voiceAccent: "pt-PT",
    phraseCategory: "all",
    phraseSearch: "",
    masteredPhrases: loadSet(STORAGE_MASTERED_PHRASES),
    grammarTab: LANG.grammarModules[0].id,
    verbIndex: 0,
    verbTense: "presente",
    fcDeck: "all",
    fcList: LANG.flashcards.slice(),
    fcIndex: 0,
    fcFlipped: false,
    masteredCards: loadSet(STORAGE_MASTERED_CARDS),
    cityId: COUNTRY.cities[0].id,
    cultureCategory: "all",
    quizMode: "all",
    quizPool: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false
  };

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = 0;
  function showToast(msg) {
    const el = document.getElementById("pt-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Web Speech API Portuguese Voice Engine (PT-PT default / PT-BR toggle)
     ------------------------------------------------------------------------ */
  let availableVoices = [];

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    availableVoices = window.speechSynthesis.getVoices() || [];
    updateVoiceStatus();
  }

  function findBestVoice(preferredLang) {
    if (!availableVoices.length && "speechSynthesis" in window) {
      availableVoices = window.speechSynthesis.getVoices() || [];
    }
    const targetLower = preferredLang.toLowerCase();
    const exact = availableVoices.find((v) => v.lang && v.lang.toLowerCase() === targetLower);
    if (exact) return exact;
    const prefix = availableVoices.find(
      (v) => v.lang && v.lang.toLowerCase().startsWith(targetLower.replace("-", "_"))
    );
    if (prefix) return prefix;
    const anyPt = availableVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("pt"));
    return anyPt || null;
  }

  function updateVoiceStatus() {
    const statusEl = document.getElementById("voice-status-text");
    if (!statusEl) return;
    if (!("speechSynthesis" in window)) {
      statusEl.textContent = "音声再生非対応ブラウザ（カタカナ・IPA発音ガイドをご利用ください）";
      return;
    }
    const voice = findBestVoice(state.voiceAccent);
    const label = state.voiceAccent === "pt-PT" ? "欧州ポルトガル語 (pt-PT)" : "ブラジル (pt-BR)";
    if (voice) {
      statusEl.textContent = `音声エンジン準備完了：${label} · ${voice.name}`;
    } else {
      statusEl.textContent = `読み上げ設定：${label}（ブラウザ標準音声で再生）`;
    }
  }

  function speakPt(text, slow, triggerBtn) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      showToast("お使いのブラウザは音声読み上げに非対応です。");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = state.voiceAccent;
      const voice = findBestVoice(state.voiceAccent);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      }
      utter.rate = slow ? 0.68 : 0.94;
      utter.pitch = 1.0;

      if (triggerBtn) {
        triggerBtn.classList.add("is-speaking");
        const cleanup = () => triggerBtn.classList.remove("is-speaking");
        utter.onend = cleanup;
        utter.onerror = cleanup;
      }
      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast("音声を再生できませんでした。");
    }
  }

  function initVoiceToolbar() {
    if ("speechSynthesis" in window) {
      refreshVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.onvoiceschanged = refreshVoices;
      }
    } else {
      updateVoiceStatus();
    }

    document.querySelectorAll("[data-voice-accent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.voiceAccent = btn.getAttribute("data-voice-accent") || "pt-PT";
        document.querySelectorAll("[data-voice-accent]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        updateVoiceStatus();
        speakPt(
          state.voiceAccent === "pt-PT" ? "Olá! Bem-vindo a Portugal." : "Olá! Tudo bem?",
          false
        );
      });
    });

    const testBtn = document.getElementById("voice-test-btn");
    if (testBtn) {
      testBtn.addEventListener("click", () => {
        speakPt("Bom dia! Bem-vindo a Portugal.", false, testBtn);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Global Delegated Audio Button Handler
     ------------------------------------------------------------------------ */
  function initDelegatedAudio() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-speak]");
      if (!btn) return;
      e.stopPropagation();
      const text = btn.getAttribute("data-speak");
      const slow = btn.getAttribute("data-slow") === "true";
      speakPt(text, slow, btn);
    });
  }

  /* ------------------------------------------------------------------------
     Section 1: Nanban Loanwords & PT-PT vs PT-BR Comparison
     ------------------------------------------------------------------------ */
  function renderIntroSection() {
    const nanbanEl = document.getElementById("nanban-grid");
    if (nanbanEl) {
      nanbanEl.innerHTML = LANG.nanbanWords
        .map(
          (item) => `
          <article class="nanban-card">
            <div class="nanban-top">
              <span class="nanban-ja">${escapeHtml(item.ja)}</span>
              <span class="nanban-era">${escapeHtml(item.era)}</span>
            </div>
            <div class="nanban-pt-row">
              <div>
                <div class="nanban-pt">${escapeHtml(item.pt)}</div>
                <div class="nanban-kana">${escapeHtml(item.kana)}（${escapeHtml(item.meaning)}）</div>
              </div>
              <button type="button" class="audio-btn" data-speak="${escapeHtml(item.pt)}" aria-label="${escapeHtml(item.pt)}を発音">
                🔊 聴く
              </button>
            </div>
            <p class="nanban-note">${escapeHtml(item.note)}</p>
          </article>
        `
        )
        .join("");
    }

    const compBody = document.getElementById("comparison-tbody");
    if (compBody) {
      compBody.innerHTML = LANG.ptComparison
        .map(
          (row) => `
          <tr>
            <td><strong>${escapeHtml(row.topic)}</strong></td>
            <td><strong>${escapeHtml(row.pt)}</strong></td>
            <td>${escapeHtml(row.br)}</td>
            <td>${escapeHtml(row.tip)}</td>
          </tr>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Section 2: Pronunciation & Alphabet Lab
     ------------------------------------------------------------------------ */
  function renderPronunciationLab() {
    const alphaGrid = document.getElementById("alphabet-grid");
    if (alphaGrid) {
      alphaGrid.innerHTML = LANG.alphabet
        .map(
          (a) => `
          <button type="button" class="alpha-tile" data-speak="${escapeHtml(a.name)}, ${escapeHtml(a.example)}" title="${escapeHtml(a.letter)}: ${escapeHtml(a.example)}（${escapeHtml(a.meaning)}）を発音">
            <span class="alpha-letter">${escapeHtml(a.letter)}</span>
            <span class="alpha-kana">${escapeHtml(a.kana)}</span>
            <span class="alpha-ex">${escapeHtml(a.example)}</span>
          </button>
        `
        )
        .join("");
    }

    const rulesGrid = document.getElementById("pronunciation-rules-grid");
    if (rulesGrid) {
      rulesGrid.innerHTML = LANG.pronunciationRules
        .map(
          (r) => `
          <article class="rule-card">
            <div class="rule-head">
              <h4 class="rule-title">${escapeHtml(r.title)}</h4>
              <div class="rule-meta">
                <span class="ipa-code">${escapeHtml(r.ipa)}</span>
                <span class="badge">${escapeHtml(r.badge)}</span>
              </div>
            </div>
            <p class="rule-body">${escapeHtml(r.rule)}</p>
            <div class="rule-samples">
              ${r.samples
                .map(
                  (s) => `
                <button type="button" class="sample-chip" data-speak="${escapeHtml(s.pt)}">
                  <span>
                    <span class="sample-pt">${escapeHtml(s.pt)}</span>
                    <span class="sample-sub">${escapeHtml(s.kana)} · ${escapeHtml(s.ja)}</span>
                  </span>
                  <span aria-hidden="true">🔊</span>
                </button>
              `
                )
                .join("")}
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Section 3: Searchable & Masterable Phrasebook
     ------------------------------------------------------------------------ */
  function renderPhrases() {
    const grid = document.getElementById("phrase-grid");
    const countEl = document.getElementById("phrase-mastered-count");
    if (countEl) {
      countEl.textContent = `${state.masteredPhrases.size} / ${LANG.phrases.length}`;
    }
    if (!grid) return;

    const q = state.phraseSearch.trim().toLowerCase();
    const filtered = LANG.phrases.filter((p) => {
      if (state.phraseCategory === "mastered") {
        if (!state.masteredPhrases.has(p.id)) return false;
      } else if (state.phraseCategory !== "all" && p.category !== state.phraseCategory) {
        return false;
      }
      if (!q) return true;
      return (
        p.pt.toLowerCase().includes(q) ||
        p.ja.toLowerCase().includes(q) ||
        p.kana.toLowerCase().includes(q) ||
        p.note.toLowerCase().includes(q)
      );
    });

    if (!filtered.length) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-muted);padding:18px 0;">該当するフレーズが見つかりませんでした。検索語やカテゴリを変えてお試しください。</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const isDone = state.masteredPhrases.has(p.id);
        return `
        <article class="phrase-card${isDone ? " is-mastered" : ""}">
          <div class="phrase-head">
            <div class="phrase-pt">${escapeHtml(p.pt)}</div>
          </div>
          <div class="phrase-phonetics">
            <span class="phrase-kana">${escapeHtml(p.kana)}</span>
            <span class="ipa-code">${escapeHtml(p.ipa)}</span>
          </div>
          <div class="phrase-ja">${escapeHtml(p.ja)}</div>
          <p class="phrase-note">${escapeHtml(p.note)}</p>
          ${p.br ? `<div class="phrase-br">🇧🇷 参考：${escapeHtml(p.br)}</div>` : ""}
          <div class="phrase-actions">
            <div class="phrase-audio-group">
              <button type="button" class="audio-btn" data-speak="${escapeHtml(p.pt)}">🔊 通常</button>
              <button type="button" class="audio-btn is-slow" data-speak="${escapeHtml(p.pt)}" data-slow="true">🐢 ゆっくり</button>
            </div>
            <button type="button" class="master-btn${isDone ? " is-done" : ""}" data-master-phrase="${escapeHtml(p.id)}">
              ${isDone ? "✓ 覚えた" : "○ 覚えたにする"}
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function initPhrasebook() {
    document.querySelectorAll("[data-phrase-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.phraseCategory = btn.getAttribute("data-phrase-cat") || "all";
        document.querySelectorAll("[data-phrase-cat]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderPhrases();
      });
    });

    const searchInput = document.getElementById("phrase-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.phraseSearch = searchInput.value;
        renderPhrases();
      });
    }

    const grid = document.getElementById("phrase-grid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-master-phrase]");
        if (!btn) return;
        const id = btn.getAttribute("data-master-phrase");
        if (state.masteredPhrases.has(id)) {
          state.masteredPhrases.delete(id);
        } else {
          state.masteredPhrases.add(id);
        }
        saveSet(STORAGE_MASTERED_PHRASES, state.masteredPhrases);
        renderPhrases();
      });
    }

    renderPhrases();
  }

  /* ------------------------------------------------------------------------
     Section 4: Grammar Tabs & Verb Conjugation Trainer
     ------------------------------------------------------------------------ */
  function renderGrammarPanel() {
    const mod =
      LANG.grammarModules.find((m) => m.id === state.grammarTab) || LANG.grammarModules[0];
    const panel = document.getElementById("grammar-panel");
    if (!panel || !mod) return;

    panel.innerHTML = `
      <div class="grammar-panel-head">
        <h3 class="grammar-panel-title">${escapeHtml(mod.title)}</h3>
        <span class="grammar-pt-label">${escapeHtml(mod.ptTitle)}</span>
      </div>
      <p class="section-desc">${escapeHtml(mod.summary)}</p>
      <div class="grammar-points">
        ${mod.points
          .map(
            (pt) => `
          <div class="grammar-point">
            <h4>${escapeHtml(pt.head)}</h4>
            <p>${escapeHtml(pt.body)}</p>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>${mod.tableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${mod.tableRows
              .map(
                (row) => `
              <tr>${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${escapeHtml(cell)}</strong>` : escapeHtml(cell)}</td>`).join("")}</tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="grammar-examples">
        ${mod.examples
          .map(
            (ex) => `
          <div class="grammar-ex-card">
            <div>
              <div style="font-weight:700;color:var(--cobalt-deep);">${escapeHtml(ex.pt)}</div>
              <div style="font-size:0.83rem;color:var(--ink-secondary);">${escapeHtml(ex.ja)}</div>
            </div>
            <button type="button" class="audio-btn" data-speak="${escapeHtml(ex.pt)}">🔊 聴く</button>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function initGrammar() {
    const tabsEl = document.getElementById("grammar-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = LANG.grammarModules
        .map(
          (m) => `
          <button type="button" class="tab-btn${m.id === state.grammarTab ? " is-active" : ""}" data-grammar-tab="${escapeHtml(m.id)}">
            ${escapeHtml(m.title)}
          </button>
        `
        )
        .join("");

      tabsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-grammar-tab]");
        if (!btn) return;
        state.grammarTab = btn.getAttribute("data-grammar-tab");
        tabsEl.querySelectorAll(".tab-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderGrammarPanel();
      });
    }
    renderGrammarPanel();
  }

  const PRONOUNS = [
    { pt: "eu", ja: "私は" },
    { pt: "tu", ja: "君は（PT-PT親称）" },
    { pt: "ele / ela / você", ja: "彼・彼女・あなた" },
    { pt: "nós", ja: "私たちは" },
    { pt: "eles / elas / vocês", ja: "彼ら・あなた方" }
  ];

  const SPOKEN_PRONOUNS = ["eu", "tu", "ele", "nós", "eles"];

  function renderVerbConjugator() {
    const verb = LANG.verbs[state.verbIndex] || LANG.verbs[0];
    const tenseData = verb.tenses[state.verbTense];
    const out = document.getElementById("conjugator-output");
    if (!out || !tenseData) return;

    const cleanInf = verb.infinitive.replace(/\s*\(.+\)/, "");
    out.innerHTML = `
      <div class="verb-header-card">
        <div>
          <span class="verb-infinitive">${escapeHtml(verb.infinitive)}</span>
          <span class="verb-meaning">${escapeHtml(verb.ja)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-blue">${escapeHtml(verb.type)}</span>
          <button type="button" class="audio-btn" data-speak="${escapeHtml(cleanInf)}">🔊 原形を聴く</button>
        </div>
      </div>
      <p style="margin:0 0 16px;font-size:0.88rem;color:var(--ink-secondary);">${escapeHtml(verb.note)}</p>
      <div class="conj-grid">
        ${tenseData.forms
          .map(
            (form, i) => `
          <button type="button" class="conj-cell" data-speak="${escapeHtml(SPOKEN_PRONOUNS[i] + " " + form)}">
            <span class="conj-pronoun">${escapeHtml(PRONOUNS[i].pt)}</span>
            <span class="conj-form">${escapeHtml(form)}</span>
            <span class="conj-ja-hint">${escapeHtml(PRONOUNS[i].ja)} 🔊</span>
          </button>
        `
          )
          .join("")}
      </div>
      <div class="verb-example-box">
        <div>
          <div style="font-weight:700;color:var(--cobalt-deep);font-size:1rem;">${escapeHtml(tenseData.ex)}</div>
          <div style="font-size:0.85rem;color:var(--ink-secondary);">${escapeHtml(tenseData.exJa)}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="audio-btn" data-speak="${escapeHtml(tenseData.ex)}">🔊 例文</button>
          <button type="button" class="audio-btn is-slow" data-speak="${escapeHtml(tenseData.ex)}" data-slow="true">🐢 ゆっくり</button>
        </div>
      </div>
    `;
  }

  function initVerbConjugator() {
    const pillsEl = document.getElementById("verb-pills");
    if (pillsEl) {
      pillsEl.innerHTML = LANG.verbs
        .map(
          (v, idx) => `
          <button type="button" class="verb-pill${idx === state.verbIndex ? " is-active" : ""}" data-verb-idx="${idx}">
            ${escapeHtml(v.infinitive)}
          </button>
        `
        )
        .join("");

      pillsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-verb-idx]");
        if (!btn) return;
        state.verbIndex = Number(btn.getAttribute("data-verb-idx")) || 0;
        pillsEl.querySelectorAll(".verb-pill").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderVerbConjugator();
      });
    }

    document.querySelectorAll("[data-verb-tense]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.verbTense = btn.getAttribute("data-verb-tense") || "presente";
        document.querySelectorAll("[data-verb-tense]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderVerbConjugator();
      });
    });

    renderVerbConjugator();
  }

  /* ------------------------------------------------------------------------
     Section 5: 3D Flashcards
     ------------------------------------------------------------------------ */
  const DECK_LABELS = {
    basics: "基本挨拶・日常",
    travel: "旅・街歩き",
    food: "グルメ・カフェ",
    verbs: "動詞・形容詞",
    culture: "文化・南蛮語"
  };

  function rebuildFlashcardList() {
    state.fcList =
      state.fcDeck === "all"
        ? LANG.flashcards.slice()
        : LANG.flashcards.filter((c) => c.deck === state.fcDeck);
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    const card = state.fcList[state.fcIndex];
    const cardEl = document.getElementById("fc-card");
    if (!card || !cardEl) return;

    cardEl.classList.toggle("is-flipped", state.fcFlipped);
    const isMastered = state.masteredCards.has(card.id);

    document.getElementById("fc-deck-label").textContent = DECK_LABELS[card.deck] || "";
    document.getElementById("fc-counter").textContent = `${state.fcIndex + 1} / ${state.fcList.length}`;
    document.getElementById("fc-pt").textContent = card.pt;
    document.getElementById("fc-kana").textContent = card.kana;
    document.getElementById("fc-ja").textContent = card.ja;
    document.getElementById("fc-note").textContent = card.note;
    document.getElementById("fc-back-pt").textContent = `${card.pt}（${card.kana}）`;

    const speakBtn = document.getElementById("fc-speak-btn");
    const slowBtn = document.getElementById("fc-slow-btn");
    if (speakBtn) speakBtn.setAttribute("data-speak", card.pt);
    if (slowBtn) slowBtn.setAttribute("data-speak", card.pt);

    const masterBtn = document.getElementById("fc-master-btn");
    if (masterBtn) {
      masterBtn.classList.toggle("is-done", isMastered);
      masterBtn.textContent = isMastered ? "✓ 覚えた済み" : "✓ この単語を覚えた";
    }

    const totalMastered = state.fcList.filter((c) => state.masteredCards.has(c.id)).length;
    const pct = Math.round((totalMastered / Math.max(1, state.fcList.length)) * 100);
    const statEl = document.getElementById("fc-mastered-stat");
    const fillEl = document.getElementById("fc-progress-fill");
    if (statEl) statEl.textContent = `${totalMastered} / ${state.fcList.length} 枚習得 (${pct}%)`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  function initFlashcards() {
    const cardEl = document.getElementById("fc-card");
    if (cardEl) {
      cardEl.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        state.fcFlipped = !state.fcFlipped;
        cardEl.classList.toggle("is-flipped", state.fcFlipped);
      });
      cardEl.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        cardEl.classList.toggle("is-flipped", state.fcFlipped);
      });
    }

    const flipBtn = document.getElementById("fc-flip-btn");
    if (flipBtn) {
      flipBtn.addEventListener("click", () => {
        state.fcFlipped = !state.fcFlipped;
        renderFlashcard();
      });
    }

    const prevBtn = document.getElementById("fc-prev-btn");
    const nextBtn = document.getElementById("fc-next-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.fcIndex = (state.fcIndex - 1 + state.fcList.length) % state.fcList.length;
        state.fcFlipped = false;
        renderFlashcard();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.fcIndex = (state.fcIndex + 1) % state.fcList.length;
        state.fcFlipped = false;
        renderFlashcard();
      });
    }

    const shuffleBtn = document.getElementById("fc-shuffle-btn");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        for (let i = state.fcList.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [state.fcList[i], state.fcList[j]] = [state.fcList[j], state.fcList[i]];
        }
        state.fcIndex = 0;
        state.fcFlipped = false;
        renderFlashcard();
        showToast("カードデッキをシャッフルしました。");
      });
    }

    const masterBtn = document.getElementById("fc-master-btn");
    if (masterBtn) {
      masterBtn.addEventListener("click", () => {
        const card = state.fcList[state.fcIndex];
        if (!card) return;
        if (state.masteredCards.has(card.id)) {
          state.masteredCards.delete(card.id);
        } else {
          state.masteredCards.add(card.id);
        }
        saveSet(STORAGE_MASTERED_CARDS, state.masteredCards);
        renderFlashcard();
      });
    }

    document.querySelectorAll("[data-fc-deck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fcDeck = btn.getAttribute("data-fc-deck") || "all";
        document.querySelectorAll("[data-fc-deck]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        rebuildFlashcardList();
      });
    });

    renderFlashcard();
  }

  /* ------------------------------------------------------------------------
     Section 6: Interactive Portugal SVG Map & 10 Major Cities
     ------------------------------------------------------------------------ */
  function renderCityDetail() {
    const city = COUNTRY.cities.find((c) => c.id === state.cityId) || COUNTRY.cities[0];
    const container = document.getElementById("city-detail-card");
    if (!container || !city) return;

    document.querySelectorAll("[data-city-id]").forEach((el) => {
      const isMatch = el.getAttribute("data-city-id") === city.id;
      el.classList.toggle("is-active", isMatch);
      if (el.tagName === "g") {
        const circle = el.querySelector(".pin-outer");
        if (circle) circle.setAttribute("r", isMatch ? "8.5" : "6");
      }
    });

    container.innerHTML = `
      <div class="city-banner">
        <img src="${escapeHtml(city.image)}" alt="${escapeHtml(city.imageCaption)}" decoding="async" />
        <div class="city-banner-overlay">
          <div class="city-banner-meta">
            <span class="city-region-chip">${escapeHtml(city.region)} (${escapeHtml(city.regionEn)})</span>
            <button type="button" class="audio-btn" data-speak="${escapeHtml(city.namePt)}">
              🔊 ${escapeHtml(city.namePt)}（${escapeHtml(city.kana)}）
            </button>
          </div>
          <h3 class="city-banner-title">${escapeHtml(city.nameJa)}</h3>
          <p class="city-banner-sub">${escapeHtml(city.tagline)}</p>
        </div>
      </div>

      <div class="city-body">
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(city.summary)}</p>

        <div class="city-facts-strip">
          <div class="city-fact">
            <span class="city-fact-label">ベストシーズン</span>
            <span class="city-fact-val">${escapeHtml(city.bestSeason)}</span>
          </div>
          <div class="city-fact">
            <span class="city-fact-label">アクセス目安</span>
            <span class="city-fact-val">${escapeHtml(city.access)}</span>
          </div>
          <div class="city-fact">
            <span class="city-fact-label">人口規模</span>
            <span class="city-fact-val">${escapeHtml(city.population)}</span>
          </div>
        </div>

        <div>
          <h4 style="margin:0 0 10px;font-family:var(--font-serif);color:var(--cobalt-deep);font-size:1.06rem;">この街の代表的な見どころ</h4>
          <div class="city-highlights">
            ${city.highlights
              .map(
                (h) => `
              <div class="highlight-item">
                <h4>${escapeHtml(h.name)}</h4>
                <span class="highlight-pt">${escapeHtml(h.pt)}</span>
                <p>${escapeHtml(h.desc)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="city-bottom-grid">
          <div class="city-box">
            <h4>🍽️ ご当地グルメ・名物</h4>
            <ul>
              ${city.gourmet.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}
            </ul>
          </div>
          <div class="city-box is-warm">
            <h4>🗣️ この街で使えるポルトガル語</h4>
            <div style="font-family:var(--font-serif);font-weight:700;color:var(--cobalt-deep);margin-bottom:3px;">${escapeHtml(city.localPhrase.pt)}</div>
            <div style="font-size:0.78rem;color:var(--terracotta-deep);font-weight:600;margin-bottom:4px;">${escapeHtml(city.localPhrase.kana)}</div>
            <div style="font-size:0.84rem;color:var(--ink-secondary);margin-bottom:10px;">${escapeHtml(city.localPhrase.ja)}</div>
            <button type="button" class="audio-btn" data-speak="${escapeHtml(city.localPhrase.pt)}">🔊 発音を聴く</button>
          </div>
        </div>

        <div class="city-tip">
          <strong>現地トラベルのコツ：</strong>${escapeHtml(city.tip)}
        </div>
      </div>
    `;
  }

  function initCitiesMap() {
    /* Preload unique city banner images for instant switching */
    const uniqueImgs = Array.from(new Set(COUNTRY.cities.map((c) => c.image)));
    uniqueImgs.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    const quickBar = document.getElementById("cities-quick-bar");
    if (quickBar) {
      quickBar.innerHTML = COUNTRY.cities
        .map(
          (c) => `
          <button type="button" class="city-pill${c.id === state.cityId ? " is-active" : ""}" data-city-id="${escapeHtml(c.id)}">
            ${escapeHtml(c.nameJa)}
          </button>
        `
        )
        .join("");
    }

    const pinsLayer = document.getElementById("portugal-map-pins");
    if (pinsLayer) {
      const labelOffsets = {
        braga: { dx: 0, dy: -13, anchor: "middle" },
        porto: { dx: -11, dy: 4, anchor: "end" },
        aveiro: { dx: -11, dy: 4, anchor: "end" },
        coimbra: { dx: 11, dy: 4, anchor: "start" },
        obidos: { dx: -11, dy: 4, anchor: "end" },
        sintra: { dx: -11, dy: -3, anchor: "end" },
        lisboa: { dx: -12, dy: 18, anchor: "end" },
        evora: { dx: 11, dy: 4, anchor: "start" },
        algarve: { dx: 0, dy: 22, anchor: "middle" },
        islands: { dx: 0, dy: 24, anchor: "middle" }
      };

      const svgNS = "http://www.w3.org/2000/svg";
      pinsLayer.innerHTML = "";
      COUNTRY.cities.forEach((c) => {
        const g = document.createElementNS(svgNS, "g");
        g.setAttribute("class", "map-pin" + (c.id === state.cityId ? " is-active" : ""));
        g.setAttribute("data-city-id", c.id);
        g.setAttribute("role", "button");
        g.setAttribute("tabindex", "0");
        g.setAttribute("aria-label", `${c.nameJa}の詳細を見る`);

        const circle = document.createElementNS(svgNS, "circle");
        circle.setAttribute("class", "pin-outer");
        circle.setAttribute("cx", String(c.x));
        circle.setAttribute("cy", String(c.y));
        circle.setAttribute("r", c.id === state.cityId ? "8.5" : "6");

        const dot = document.createElementNS(svgNS, "circle");
        dot.setAttribute("cx", String(c.x));
        dot.setAttribute("cy", String(c.y));
        dot.setAttribute("r", "2.2");
        dot.setAttribute("fill", "#ffffff");

        const off = labelOffsets[c.id] || { dx: 12, dy: 4, anchor: "start" };
        const txt = document.createElementNS(svgNS, "text");
        txt.setAttribute("x", String(c.x + off.dx));
        txt.setAttribute("y", String(c.y + off.dy));
        txt.setAttribute("text-anchor", off.anchor || "start");
        txt.textContent = c.id === "islands" ? "マデイラ・諸島" : c.nameJa.split(" &")[0];

        g.appendChild(circle);
        g.appendChild(dot);
        g.appendChild(txt);
        pinsLayer.appendChild(g);
      });
    }

    function selectCity(id) {
      if (!id) return;
      state.cityId = id;
      renderCityDetail();
    }

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-city-id]");
      if (!target) return;
      selectCity(target.getAttribute("data-city-id"));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const target = e.target.closest("g[data-city-id]");
      if (!target) return;
      e.preventDefault();
      selectCity(target.getAttribute("data-city-id"));
    });

    renderCityDetail();
  }

  /* ------------------------------------------------------------------------
     Section 7: Culture Encyclopedia & History Timeline
     ------------------------------------------------------------------------ */
  function renderCulture() {
    const grid = document.getElementById("culture-grid");
    if (grid) {
      const list =
        state.cultureCategory === "all"
          ? COUNTRY.cultureTopics
          : COUNTRY.cultureTopics.filter((t) => t.category === state.cultureCategory);

      grid.innerHTML = list
        .map(
          (t) => `
          <article class="culture-card">
            <div class="culture-card-head">
              <div>
                <div class="culture-pt-line">
                  <span>${escapeHtml(t.pt)}（${escapeHtml(t.kana)}）</span>
                  <button type="button" class="audio-btn" data-speak="${escapeHtml(t.pt.replace(/—.*$/, "").trim())}">🔊</button>
                </div>
                <h3 class="culture-card-title">${escapeHtml(t.title)}</h3>
              </div>
              <span class="badge badge-blue">${escapeHtml(t.badge)}</span>
            </div>
            <p class="culture-card-body">${escapeHtml(t.body)}</p>
            <div class="culture-trivia">
              <strong>知っておくと通な豆知識：</strong>${escapeHtml(t.trivia)}
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  function initCulture() {
    document.querySelectorAll("[data-culture-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cultureCategory = btn.getAttribute("data-culture-cat") || "all";
        document.querySelectorAll("[data-culture-cat]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderCulture();
      });
    });

    const timelineEl = document.getElementById("history-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = COUNTRY.historyTimeline
        .map(
          (ev) => `
          <article class="timeline-card">
            <span class="timeline-year">${escapeHtml(ev.year)}</span>
            <h4>${escapeHtml(ev.title)}</h4>
            <p>${escapeHtml(ev.desc)}</p>
          </article>
        `
        )
        .join("");
    }

    renderCulture();
  }

  /* ------------------------------------------------------------------------
     Section 8: Comprehensive Quiz Engine
     ------------------------------------------------------------------------ */
  function startQuiz(mode) {
    state.quizMode = mode;
    let pool = COUNTRY.quizQuestions.slice();
    if (mode === "language") {
      pool = pool.filter((q) => q.category === "language");
    } else if (mode === "portugal") {
      pool = pool.filter((q) => q.category !== "language");
    } else if (mode === "mock10") {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      pool = pool.slice(0, 10);
    }

    state.quizPool = pool;
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuiz();
  }

  function getLusitanoRank(rate) {
    if (rate >= 90) return "Mestre Lusitano（ポルトガル達人）";
    if (rate >= 75) return "Explorador（大航海探検家）";
    if (rate >= 55) return "Viajante（ポルトガル旅人）";
    return "Turista（はじめてのリスボン旅行者）";
  }

  function renderQuiz() {
    const shell = document.getElementById("quiz-container");
    if (!shell) return;

    const total = state.quizPool.length;
    if (state.quizIndex >= total) {
      const rate = Math.round((state.quizScore / Math.max(1, total)) * 100);
      let best = 0;
      try {
        best = Math.max(rate, Number(window.localStorage.getItem(STORAGE_BEST_QUIZ) || "0"));
        window.localStorage.setItem(STORAGE_BEST_QUIZ, String(best));
      } catch (_) {
        best = rate;
      }

      shell.innerHTML = `
        <div class="quiz-result-box">
          <div class="quiz-rank-badge">${escapeHtml(getLusitanoRank(rate))}</div>
          <div class="quiz-score-big">${state.quizScore} / ${total} 問正解（${rate}%）</div>
          <p style="color:var(--ink-secondary);margin:0 0 20px;">
            これまでの最高正答率：<strong>${best}%</strong> — 繰り返し挑戦して、ポルトガル語とポルトガル文化を自在に身につけましょう！
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
            <button type="button" class="btn btn-primary" id="quiz-retry-btn">同じモードでもう一度挑戦</button>
            <button type="button" class="btn btn-outline" id="quiz-mock-btn">模擬10問ランダムに挑戦</button>
          </div>
        </div>
      `;
      document.getElementById("quiz-retry-btn")?.addEventListener("click", () => startQuiz(state.quizMode));
      document.getElementById("quiz-mock-btn")?.addEventListener("click", () => {
        document.querySelectorAll("[data-quiz-mode]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-quiz-mode") === "mock10");
        });
        startQuiz("mock10");
      });
      return;
    }

    const q = state.quizPool[state.quizIndex];
    const pct = Math.round(((state.quizIndex + (state.quizAnswered ? 1 : 0)) / total) * 100);
    const catName =
      q.category === "language" ? "ポルトガル語" : q.category === "cities" ? "ポルトガル主要都市" : "ポルトガル文化・歴史";

    shell.innerHTML = `
      <div class="quiz-meta-row">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-blue">Q${state.quizIndex + 1} / ${total}</span>
          <span class="badge">${escapeHtml(catName)}</span>
        </div>
        <div style="font-size:0.86rem;color:var(--ink-muted);">
          現在の正解数：<strong style="color:var(--olive);font-family:var(--font-mono);">${state.quizScore}</strong>
        </div>
      </div>
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${pct}%"></div>
      </div>
      <h3 class="quiz-question">${escapeHtml(q.question)}</h3>
      ${
        q.ptAudio
          ? `<div style="margin-bottom:14px;">
              <button type="button" class="audio-btn" data-speak="${escapeHtml(q.ptAudio)}">🔊 関連ポルトガル語を聴く</button>
            </div>`
          : ""
      }
      <div class="quiz-options" id="quiz-options-list">
        ${q.options
          .map(
            (opt, idx) => `
          <button type="button" class="quiz-option" data-opt-idx="${idx}">
            <span class="quiz-option-idx">${String.fromCharCode(65 + idx)}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `
          )
          .join("")}
      </div>
      <div id="quiz-feedback-slot"></div>
    `;

    const listEl = document.getElementById("quiz-options-list");
    listEl?.addEventListener("click", (e) => {
      if (state.quizAnswered) return;
      const btn = e.target.closest("[data-opt-idx]");
      if (!btn) return;
      state.quizAnswered = true;
      const chosen = Number(btn.getAttribute("data-opt-idx"));
      const isRight = chosen === q.answer;
      if (isRight) state.quizScore += 1;

      listEl.querySelectorAll(".quiz-option").forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.answer) b.classList.add("is-correct");
        else if (idx === chosen && !isRight) b.classList.add("is-wrong");
      });

      const fb = document.getElementById("quiz-feedback-slot");
      if (fb) {
        fb.innerHTML = `
          <div class="quiz-feedback">
            <div style="font-weight:700;color:${isRight ? "var(--olive)" : "var(--terracotta-deep)"};margin-bottom:6px;">
              ${isRight ? "◎ 正解！Muito bem!（素晴らしい！）" : "✕ 惜しい！解説をチェックしましょう"}
            </div>
            <p style="margin:0 0 12px;color:var(--ink-secondary);">${escapeHtml(q.explanation)}</p>
            <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
              ${state.quizIndex + 1 < total ? "次の問題へ →" : "結果を見る →"}
            </button>
          </div>
        `;
        document.getElementById("quiz-next-btn")?.addEventListener("click", () => {
          state.quizIndex += 1;
          state.quizAnswered = false;
          renderQuiz();
        });
      }
    });
  }

  function initQuiz() {
    document.querySelectorAll("[data-quiz-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-quiz-mode") || "all";
        document.querySelectorAll("[data-quiz-mode]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        startQuiz(mode);
      });
    });
    startQuiz("all");
  }

  /* ------------------------------------------------------------------------
     Navigation Drawer & Scroll Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const navLinks = Array.from(document.querySelectorAll("#site-nav a[href^='#']"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-28% 0px -60% 0px", threshold: 0 }
      );
      sections.forEach((sec) => obs.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initVoiceToolbar();
    initDelegatedAudio();
    renderIntroSection();
    renderPronunciationLab();
    initPhrasebook();
    initGrammar();
    initVerbConjugator();
    initFlashcards();
    initCitiesMap();
    initCulture();
    initQuiz();

    if (typeof window.initPTVisitorCounter === "function") {
      window.initPTVisitorCounter();
    }
  });
})();
