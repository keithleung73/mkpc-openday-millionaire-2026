/* 環球學習挑戰｜誰是遊學百萬富翁 */
(function () {
  const DATA = window.MKPC_MILLIONAIRE;
  const I18N = window.MKPC_I18N.I18N;
  const SOUND_KEY = "mkpc-millionaire-2026-sound";
  const SESSION_KEY = "mkpc-millionaire-2026-session";
  const LANG_KEY = "mkpc-millionaire-2026-lang";
  const LABELS = ["A", "B", "C", "D"];

  const $app = document.getElementById("app");
  let audioCtx = null;
  let lang = readLang();
  let state = defaultState();

  function readLang() {
    try {
      const params = new URLSearchParams(location.search);
      const q = params.get("lang");
      if (q === "en" || q === "zh") return q;
    } catch (e) { /* ignore */ }
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch (e) { /* ignore */ }
    return "zh";
  }

  function t(key, vars) {
    const table = I18N[lang] || I18N.zh;
    let s = table[key];
    if (s == null) s = (I18N.zh[key] || key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return s;
  }

  function setLang(next) {
    if (next !== "zh" && next !== "en") return;
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    applyDocumentLang();
    sfx("click");
    render();
  }

  function applyDocumentLang() {
    const table = I18N[lang] || I18N.zh;
    document.documentElement.lang = table.htmlLang;
    document.title = table.docTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", table.docDesc);
    const apple = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (apple) apple.setAttribute("content", table.appleTitle);
    const link = document.querySelector('link[rel="manifest"]');
    if (link) {
      link.setAttribute("href", lang === "en" ? "./manifest-en.webmanifest" : "./manifest.webmanifest");
    }
  }

  function defaultState() {
    return {
      screen: "home",
      soundOn: localStorage.getItem(SOUND_KEY) === "on",
      levelIndex: 0,
      questions: [],
      selected: null,
      locked: false,
      lifelines: { fifty: true, vote: true, hint: true },
      fiftyRemoved: [],
      voteResult: null,
      hintShown: false,
      safePrize: 0,
      finalPrize: 0,
      won: false,
      ended: false
    };
  }

  function formatPrize(n) {
    return n.toLocaleString(lang === "en" ? "en-GB" : "zh-HK");
  }

  function currentQ() {
    return state.questions[state.levelIndex];
  }

  function currentLevel() {
    return DATA.LADDER[state.levelIndex];
  }

  function qText(q) {
    return lang === "en" ? q.qEn : q.q;
  }

  function qHint(q) {
    return lang === "en" ? q.hintEn : q.hint;
  }

  function qExplain(q) {
    return lang === "en" ? q.explainEn : q.explain;
  }

  function qAnswer(q) {
    return lang === "en" ? q.answerEn : q.answer;
  }

  function qOption(q, optZh) {
    if (lang !== "en") return optZh;
    const i = q.options.indexOf(optZh);
    return i >= 0 ? q.optionsEn[i] : optZh;
  }

  function saveSession() {
    if (state.screen === "home" || state.screen === "help") return;
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        screen: state.screen,
        levelIndex: state.levelIndex,
        questions: state.questions,
        selected: state.selected,
        locked: state.locked,
        lifelines: state.lifelines,
        fiftyRemoved: state.fiftyRemoved,
        voteResult: state.voteResult,
        hintShown: state.hintShown,
        safePrize: state.safePrize,
        finalPrize: state.finalPrize,
        won: state.won,
        ended: state.ended
      }));
    } catch (e) { /* ignore quota */ }
  }

  function clearSession() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
  }

  function loadSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.questions) || !saved.questions.length) return false;
      if (!saved.questions.every(function (q) { return q && q.qEn && Array.isArray(q.optionsEn) && q.optionsEn.length === 4; })) {
        return false;
      }
      Object.assign(state, saved);
      state.soundOn = localStorage.getItem(SOUND_KEY) === "on";
      return true;
    } catch (e) {
      return false;
    }
  }

  /* —— 聲音（預設靜音；只用 Web Audio，無外部檔） —— */
  function ensureAudio() {
    if (!state.soundOn) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function beep(freq, dur, type, gain, at) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    g.gain.value = gain || 0.05;
    o.connect(g);
    g.connect(ctx.destination);
    const t = ctx.currentTime + (at || 0);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function sfx(kind) {
    if (kind === "click") beep(520, 0.06, "triangle", 0.03);
    else if (kind === "life") { beep(660, 0.08, "sine", 0.04); beep(880, 0.1, "sine", 0.04, 0.07); }
    else if (kind === "ok") { beep(523, 0.12, "sine", 0.05); beep(659, 0.12, "sine", 0.05, 0.1); beep(784, 0.2, "sine", 0.06, 0.2); }
    else if (kind === "bad") beep(196, 0.28, "triangle", 0.05);
    else if (kind === "win") {
      [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.22, "sine", 0.06, i * 0.12));
    }
  }

  function toggleSound() {
    state.soundOn = !state.soundOn;
    localStorage.setItem(SOUND_KEY, state.soundOn ? "on" : "off");
    if (state.soundOn) { ensureAudio(); sfx("click"); }
    render();
  }

  /* —— 遊戲流程 —— */
  function startGame(seed) {
    state = defaultState();
    state.soundOn = localStorage.getItem(SOUND_KEY) === "on";
    state.questions = DATA.pickRound(seed);
    state.screen = "play";
    sfx("click");
    saveSession();
    render();
  }

  function resumeOrHome() {
    if (loadSession() && state.screen !== "home") render();
    else render();
  }

  function selectAnswer(opt) {
    if (state.locked || state.ended) return;
    if (state.fiftyRemoved.indexOf(opt) !== -1) return;
    state.selected = opt;
    sfx("click");
    render();
  }

  function confirmAnswer() {
    if (state.locked || state.selected == null) return;
    const q = currentQ();
    const lv = currentLevel();
    state.locked = true;
    const correct = state.selected === q.answer;
    if (correct) {
      if (lv.safe) state.safePrize = lv.prize;
      sfx("ok");
      state.screen = "correct";
      if (state.levelIndex === DATA.LADDER.length - 1) {
        state.won = true;
        state.ended = true;
        state.finalPrize = lv.prize;
        clearSession();
      } else {
        saveSession();
      }
    } else {
      sfx("bad");
      state.ended = true;
      state.won = false;
      state.finalPrize = state.safePrize;
      state.screen = "wrong";
      clearSession();
    }
    render();
  }

  function nextQuestion() {
    if (state.won) {
      state.screen = "result";
      sfx("win");
      render();
      return;
    }
    state.levelIndex += 1;
    state.selected = null;
    state.locked = false;
    state.fiftyRemoved = [];
    state.voteResult = null;
    state.hintShown = false;
    state.screen = "play";
    saveSession();
    render();
  }

  function showResult() {
    state.screen = "result";
    render();
  }

  function playAgain() {
    clearSession();
    state = defaultState();
    state.soundOn = localStorage.getItem(SOUND_KEY) === "on";
    sfx("click");
    render();
  }

  /* —— 提示 —— */
  function useFifty() {
    if (!state.lifelines.fifty || state.locked) return;
    const q = currentQ();
    const wrong = q.options.filter((o) => o !== q.answer && state.fiftyRemoved.indexOf(o) === -1);
    const rng = Math.random;
    const shuffled = DATA.shuffle(wrong, rng);
    state.fiftyRemoved = shuffled.slice(0, 2);
    if (state.selected && state.fiftyRemoved.indexOf(state.selected) !== -1) state.selected = null;
    state.lifelines.fifty = false;
    sfx("life");
    saveSession();
    render();
  }

  function useVote() {
    if (!state.lifelines.vote || state.locked) return;
    const q = currentQ();
    const visible = q.options.filter((o) => state.fiftyRemoved.indexOf(o) === -1);
    /* 遊戲效果：多數時候正確答案佔較高比例，但不保證最高。 */
    const reliable = Math.random() < 0.85;
    const scores = {};
    visible.forEach((o) => { scores[o] = 0; });
    if (reliable) {
      let remain = 100;
      const correctShare = 42 + Math.floor(Math.random() * 28); /* 42–69 */
      scores[q.answer] = Math.min(correctShare, remain);
      remain -= scores[q.answer];
      const others = visible.filter((o) => o !== q.answer);
      others.forEach((o, i) => {
        if (i === others.length - 1) scores[o] = remain;
        else {
          const take = Math.floor(Math.random() * (remain / (others.length - i) + 1));
          scores[o] = take;
          remain -= take;
        }
      });
    } else {
      let remain = 100;
      visible.forEach((o, i) => {
        if (i === visible.length - 1) scores[o] = remain;
        else {
          const take = Math.floor(Math.random() * (remain / (visible.length - i) + 8));
          scores[o] = Math.min(take, remain);
          remain -= scores[o];
        }
      });
    }
    state.voteResult = scores;
    state.lifelines.vote = false;
    sfx("life");
    saveSession();
    render();
    requestAnimationFrame(function () {
      document.querySelectorAll(".vote-bar i").forEach(function (el) {
        const w = el.getAttribute("data-w");
        el.style.width = w + "%";
      });
    });
  }

  function useHint() {
    if (!state.lifelines.hint || state.locked) return;
    state.hintShown = true;
    state.lifelines.hint = false;
    sfx("life");
    saveSession();
    render();
  }

  /* —— UI —— */
  function soundBtn() {
    const on = state.soundOn;
    return '<button type="button" class="icon-btn" id="btn-sound" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + escapeHtml(on ? t("soundOnLabel") : t("soundOffLabel")) + '" title="' + escapeHtml(on ? t("soundOnTitle") : t("soundOffTitle")) + '">' + (on ? "🔊" : "🔇") + "</button>";
  }

  function langSwitch(kind) {
    const cls = kind === "hero" ? "lang-switch lang-switch-hero" : "lang-switch";
    return (
      '<div class="' + cls + '" role="group" aria-label="' + escapeHtml(t("langGroup")) + '">' +
        '<button type="button" data-lang="zh" aria-pressed="' + (lang === "zh" ? "true" : "false") + '">中文</button>' +
        '<button type="button" data-lang="en" aria-pressed="' + (lang === "en" ? "true" : "false") + '">English</button>' +
      "</div>"
    );
  }

  function bindLangSwitch() {
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.onclick = function () { setLang(btn.getAttribute("data-lang")); };
    });
  }

  function bindChrome() {
    const s = document.getElementById("btn-sound");
    if (s) s.onclick = toggleSound;
    bindLangSwitch();
  }

  function bgHtml() {
    return '<div class="bg" aria-hidden="true"><div class="bg-stars"><span></span></div></div>';
  }

  function brandHtml(compact) {
    return (
      '<div class="brand">' +
        '<img src="./assets/school-logo.png" alt="' + escapeHtml(t("schoolAlt")) + '" width="48" height="48">' +
        '<div class="brand-text">' +
          (compact
            ? '<div class="kicker">' + escapeHtml(t("kickerCompact")) + "</div><h1>" + escapeHtml(t("brandTitleCompact")) + "</h1>"
            : '<div class="kicker">' + escapeHtml(t("kicker")) + "</div><h1>" + escapeHtml(t("brandTitle")) + "</h1>") +
        "</div>" +
      "</div>"
    );
  }

  function renderHome() {
    $app.innerHTML =
      bgHtml() +
      '<div class="screen home">' +
        '<div class="topbar">' + brandHtml(false) + '<div class="chrome-right">' + langSwitch("bar") + soundBtn() + "</div></div>" +
        '<div class="hero">' +
          '<img class="hero-logo" src="./assets/school-logo.png" alt="' + escapeHtml(t("schoolAlt")) + '" width="110" height="110">' +
          '<div class="hero-eyebrow">' + escapeHtml(t("eyebrow")) + "</div>" +
          " <h2>" + escapeHtml(t("heroTitle")) + "<span>" + escapeHtml(t("heroSub")) + "</span></h2>" +
          langSwitch("hero") +
          '<p class="lead">' + escapeHtml(t("lead")) + "</p>" +
          '<div class="cta-row">' +
            '<button type="button" class="btn btn-gold" id="btn-start">' + escapeHtml(t("start")) + "</button>" +
            '<button type="button" class="btn btn-ghost" id="btn-help">' + escapeHtml(t("howToPlay")) + "</button>" +
          "</div>" +
        "</div>" +
        '<div class="home-notes">' +
          "<p>" + escapeHtml(t("homeNote1")) + "</p>" +
          "<p>" + escapeHtml(t("homeNote2")) + "</p>" +
          "<p>" + escapeHtml(t("homeNote3")) + "</p>" +
        "</div>" +
        '<p class="fineprint">' + escapeHtml(t("footerHome")) + "</p>" +
      "</div>";
    document.getElementById("btn-start").onclick = function () { startGame(); };
    document.getElementById("btn-help").onclick = function () { state.screen = "help"; sfx("click"); render(); };
    bindChrome();
  }

  function renderHelp() {
    $app.innerHTML =
      bgHtml() +
      '<div class="screen">' +
        '<div class="topbar">' + brandHtml(true) + '<div class="chrome-right">' + langSwitch("bar") + soundBtn() + "</div></div>" +
        '<div class="panel">' +
          " <h2>" + escapeHtml(t("helpTitle")) + "</h2>" +
          "<ol>" +
            " <li>" + t("help1") + "</li>" +
            "<li>" + t("help2") + "</li>" +
            " <li>" + t("help3") + "</li>" +
            "<li>" + t("help4") + "</li>" +
            " <li>" + t("help5") + "</li>" +
          "</ol>" +
          " <h3>" + escapeHtml(t("helpAboutTitle")) + "</h3>" +
          "<p>" + escapeHtml(t("helpAbout")) + "</p>" +
          "<p>" + escapeHtml(t("helpDisclaimer")) + "</p>" +
          '<button type="button" class="btn btn-gold" id="btn-back">' + escapeHtml(t("back")) + "</button>" +
        "</div>" +
      "</div>";
    document.getElementById("btn-back").onclick = function () { state.screen = "home"; sfx("click"); render(); };
    bindChrome();
  }

  function ladderHtml() {
    const items = DATA.LADDER.map(function (lv, i) {
      const cls = [
        lv.safe ? "safe" : "",
        i === state.levelIndex ? "current" : "",
        i < state.levelIndex ? "done" : ""
      ].filter(Boolean).join(" ");
      return (
        "<li class=\"" + cls + "\">" +
          '<span class="n">' + lv.level + "</span>" +
          '<span class="safe-tag">' + (lv.safe ? escapeHtml(t("safeTag")) : "") + "</span>" +
          '<span class="p">$' + formatPrize(lv.prize) + "</span>" +
        "</li>"
      );
    }).join("");
    return (
      '<aside class="ladder" aria-label="' + escapeHtml(t("ladderLabel")) + '">' +
        " <h3>" + escapeHtml(t("ladderTitle")) + "</h3>" +
        "<ol>" + items + "</ol>" +
      "</aside>"
    );
  }

  function lifelineHtml() {
    const L = state.lifelines;
    const dis = state.locked ? " disabled" : "";
    return (
      '<div class="lifelines" role="group" aria-label="' + escapeHtml(t("lifelinesLabel")) + '">' +
        '<button type="button" class="life' + (L.fifty ? "" : " used") + '" id="life-fifty"' + (L.fifty ? dis : " disabled") + ' title="' + escapeHtml(t("fiftyTitle")) + '"><span class="mark">' + escapeHtml(t("fiftyMark")) + "</span>" + escapeHtml(t("fiftyLabel")) + "</button>" +
        '<button type="button" class="life' + (L.vote ? "" : " used") + '" id="life-vote"' + (L.vote ? dis : " disabled") + ' title="' + escapeHtml(t("voteTitle")) + '"><span class="mark">' + escapeHtml(t("voteMark")) + "</span>" + escapeHtml(t("voteLabel")) + "</button>" +
        '<button type="button" class="life' + (L.hint ? "" : " used") + '" id="life-hint"' + (L.hint ? dis : " disabled") + ' title="' + escapeHtml(t("hintTitle")) + '"><span class="mark">' + escapeHtml(t("hintMark")) + "</span>" + escapeHtml(t("hintLabel")) + "</button>" +
      "</div>"
    );
  }

  function renderPlay() {
    const q = currentQ();
    const lv = currentLevel();
    const isCorrectScreen = state.screen === "correct";
    const isWrongScreen = state.screen === "wrong";
    const showAnswer = isCorrectScreen || isWrongScreen;

    const answers = q.options.map(function (opt, i) {
      const classes = ["answer"];
      if (state.fiftyRemoved.indexOf(opt) !== -1) classes.push("dim");
      if (state.selected === opt && !showAnswer) classes.push("selected");
      if (showAnswer && opt === q.answer) classes.push("correct");
      if (showAnswer && state.selected === opt && opt !== q.answer) classes.push("wrong");
      const disabled = state.locked || state.fiftyRemoved.indexOf(opt) !== -1 ? " disabled" : "";
      return (
        '<button type="button" class="' + classes.join(" ") + '" data-opt="' + encodeURIComponent(opt) + '"' + disabled + ">" +
          '<span class="tag">' + LABELS[i] + "</span>" +
          "<span>" + escapeHtml(qOption(q, opt)) + "</span>" +
        "</button>"
      );
    }).join("");

    let extra = "";
    if (state.hintShown) {
      extra += '<div class="hint-box" role="status"><strong>' + escapeHtml(t("hintPrefix")) + "</strong>" + escapeHtml(qHint(q)) + "</div>";
    }
    if (state.voteResult) {
      const rows = q.options.map(function (opt, i) {
        if (state.fiftyRemoved.indexOf(opt) !== -1) return "";
        const n = state.voteResult[opt] || 0;
        return (
          '<div class="vote-row"><span>' + LABELS[i] + "</span>" +
            '<div class="vote-bar"><i data-w="' + n + '" style="width:' + (state.screen === "play" ? "0" : n) + '%"></i></div>' +
            "<span>" + n + "%</span></div>"
        );
      }).join("");
      extra += '<div class="vote-box"><div class="cap">' + escapeHtml(t("voteCaption")) + "</div>" + rows + "</div>";
    }
    if (isCorrectScreen) {
      extra += '<div class="feedback ok" role="status"><strong>' + escapeHtml(t("correctTitle")) + "</strong> " + escapeHtml(qExplain(q)) + "</div>";
    }
    if (isWrongScreen) {
      const keep = state.finalPrize > 0
        ? t("wrongKeep", { prize: formatPrize(state.finalPrize) })
        : t("wrongZero");
      extra += '<div class="feedback bad" role="status"><strong>' + escapeHtml(t("wrongTitle")) + "</strong> " + escapeHtml(t("wrongAnswer", { answer: qAnswer(q) })) + " " + escapeHtml(qExplain(q)) + " " + escapeHtml(keep) + "</div>";
    }

    let action = "";
    if (!state.locked) {
      action = '<button type="button" class="btn btn-gold" id="btn-confirm"' + (state.selected == null ? " disabled" : "") + ">" + escapeHtml(t("confirm")) + "</button>";
    } else if (isCorrectScreen && !state.won) {
      action = '<button type="button" class="btn btn-gold" id="btn-next">' + escapeHtml(t("next")) + "</button>";
    } else if (isCorrectScreen && state.won) {
      action = '<button type="button" class="btn btn-gold" id="btn-next">' + escapeHtml(t("seeResult")) + "</button>";
    } else if (isWrongScreen) {
      action = '<button type="button" class="btn btn-gold" id="btn-result">' + escapeHtml(t("seeResult")) + "</button>";
    }

    $app.innerHTML =
      bgHtml() +
      '<div class="screen play">' +
        '<div class="topbar">' + brandHtml(true) + lifelineHtml() + '<div class="chrome-right">' + langSwitch("bar") + soundBtn() + "</div></div>" +
        '<div class="meta-line">' +
          "<span>" + escapeHtml(t("questionMeta", { n: lv.level }) + (lv.safe ? t("questionMetaSafe") : "")) + "</span>" +
          '<span class="prize">' + escapeHtml(t("questionPrize", { prize: formatPrize(lv.prize) })) + "</span>" +
        "</div>" +
        ladderHtml() +
        '<div class="question-wrap">' +
          '<div class="question-card">' +
            "<h2>" + escapeHtml(qText(q)) + "</h2>" +
          "</div>" +
          '<div class="answers">' + answers + "</div>" +
          extra +
        "</div>" +
        '<div class="actions">' + action + "</div>" +
        '<p class="fineprint" style="grid-column:1/-1">' + escapeHtml(t("footerPlay")) + "</p>" +
      "</div>";

    bindChrome();
    const f = document.getElementById("life-fifty");
    const v = document.getElementById("life-vote");
    const h = document.getElementById("life-hint");
    if (f) f.onclick = useFifty;
    if (v) v.onclick = useVote;
    if (h) h.onclick = useHint;
    document.querySelectorAll(".answer:not(:disabled)").forEach(function (btn) {
      btn.onclick = function () { selectAnswer(decodeURIComponent(btn.getAttribute("data-opt"))); };
    });
    const c = document.getElementById("btn-confirm");
    if (c) c.onclick = confirmAnswer;
    const n = document.getElementById("btn-next");
    if (n) n.onclick = nextQuestion;
    const r = document.getElementById("btn-result");
    if (r) r.onclick = showResult;

    if (state.voteResult) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          document.querySelectorAll(".vote-bar i").forEach(function (el) {
            el.style.width = el.getAttribute("data-w") + "%";
          });
        });
      });
    }
  }

  function confettiHtml() {
    let html = '<div class="confetti" aria-hidden="true">';
    for (let i = 0; i < 28; i++) {
      const left = Math.floor(Math.random() * 100);
      const delay = (Math.random() * 1.4).toFixed(2);
      const dur = (2.2 + Math.random() * 1.4).toFixed(2);
      const colors = ["#e8c76b", "#ffe27a", "#f7f0dc", "#6fd0d6", "#b89234"];
      const c = colors[i % colors.length];
      html += '<i style="left:' + left + "%;background:" + c + ";animation-delay:" + delay + "s;animation-duration:" + dur + 's"></i>';
    }
    return html + "</div>";
  }

  function renderResult() {
    const title = state.won ? t("resultWin") : (state.finalPrize > 0 ? t("resultSafe") : t("resultZero"));
    const sub = state.won
      ? t("resultWinSub")
      : (state.finalPrize > 0 ? t("resultSafeSub") : t("resultZeroSub"));
    $app.innerHTML =
      bgHtml() +
      (state.won || state.finalPrize >= 5000 ? confettiHtml() : "") +
      '<div class="screen result">' +
        '<div class="topbar">' + brandHtml(false) + '<div class="chrome-right">' + langSwitch("bar") + soundBtn() + "</div></div>" +
        '<div class="result-card">' +
          '<img src="./assets/school-logo.png" alt="' + escapeHtml(t("schoolAlt")) + '" width="88" height="88">' +
          "<h2>" + escapeHtml(title) + "</h2>" +
          '<div class="big-prize">$' + formatPrize(state.finalPrize) + "</div>" +
          "<p>" + escapeHtml(t("resultPrizeNote")) + "</p>" +
          "<p>" + escapeHtml(sub) + "</p>" +
          "<p>" + escapeHtml(t("resultNotExam")) + "</p>" +
          "<p>" + escapeHtml(t("resultStall")) + "</p>" +
          '<div class="cta-row"><button type="button" class="btn btn-gold" id="btn-again">' + escapeHtml(t("playAgain")) + "</button></div>" +
        "</div>" +
        '<p class="fineprint">' + escapeHtml(t("footerResult")) + "</p>" +
      "</div>";
    document.getElementById("btn-again").onclick = playAgain;
    bindChrome();
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    applyDocumentLang();
    if (state.screen === "home") renderHome();
    else if (state.screen === "help") renderHelp();
    else if (state.screen === "result") renderResult();
    else renderPlay();
  }

  /* —— 截圖／示範模式：?demo=home|help|question|5050|vote|correct|wrong|safe|complete ，可加 &lang=en —— */
  function applyDemo(name) {
    clearSession();
    state = defaultState();
    state.soundOn = false;
    if (name === "home") { state.screen = "home"; render(); return; }
    if (name === "help") { state.screen = "help"; render(); return; }
    state.questions = DATA.pickRound(20261204);
    if (name === "question" || name === "5050" || name === "vote") {
      state.screen = "play";
      state.levelIndex = 3; /* 第 4 題，可見階梯同保底 */
      if (name === "5050") {
        const q = currentQ();
        const wrong = q.options.filter((o) => o !== q.answer);
        state.fiftyRemoved = wrong.slice(0, 2);
        state.lifelines.fifty = false;
      }
      if (name === "vote") {
        const q = currentQ();
        const scores = {};
        q.options.forEach((o) => { scores[o] = o === q.answer ? 61 : 13; });
        const wrong = q.options.filter((o) => o !== q.answer);
        if (wrong[0]) scores[wrong[0]] = 17;
        if (wrong[1]) scores[wrong[1]] = 13;
        if (wrong[2]) scores[wrong[2]] = 9;
        state.voteResult = scores;
        state.lifelines.vote = false;
      }
      render();
      return;
    }
    if (name === "correct") {
      state.levelIndex = 4;
      state.screen = "correct";
      state.locked = true;
      state.selected = currentQ().answer;
      state.safePrize = 500;
      render();
      return;
    }
    if (name === "wrong" || name === "safe") {
      state.levelIndex = 6;
      state.screen = "wrong";
      state.locked = true;
      state.ended = true;
      state.safePrize = 5000;
      state.finalPrize = 5000;
      const q = currentQ();
      state.selected = q.options.find((o) => o !== q.answer);
      render();
      return;
    }
    if (name === "complete") {
      state.levelIndex = 11;
      state.won = true;
      state.ended = true;
      state.finalPrize = 1000000;
      state.safePrize = 5000;
      state.screen = "result";
      render();
      return;
    }
    render();
  }

  function registerSw() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol === "file:") return;
    navigator.serviceWorker.register("./sw.js").catch(function () { /* 離線註冊失敗就忽略 */ });
  }

  window.__MKPC_DEMO__ = applyDemo;
  window.__MKPC_STATE__ = function () { return state; };
  window.__MKPC_LANG__ = function () { return lang; };

  applyDocumentLang();
  const params = new URLSearchParams(location.search);
  const demo = params.get("demo");
  if (demo) applyDemo(demo);
  else resumeOrHome();
  registerSw();
})();
