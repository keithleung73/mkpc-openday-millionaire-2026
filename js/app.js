/* 環球學習挑戰｜誰是遊學百萬富翁 */
(function () {
  const DATA = window.MKPC_MILLIONAIRE;
  const SOUND_KEY = "mkpc-millionaire-2026-sound";
  const SESSION_KEY = "mkpc-millionaire-2026-session";
  const LABELS = ["A", "B", "C", "D"];

  const $app = document.getElementById("app");
  let audioCtx = null;
  let state = defaultState();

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
    return n.toLocaleString("zh-HK");
  }

  function currentQ() {
    return state.questions[state.levelIndex];
  }

  function currentLevel() {
    return DATA.LADDER[state.levelIndex];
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
    return '<button type="button" class="icon-btn" id="btn-sound" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + (on ? "關閉聲音" : "開啟聲音") + '" title="' + (on ? "聲音已開" : "預設靜音，撳呢度開聲") + '">' + (on ? "🔊" : "🔇") + "</button>";
  }

  function bgHtml() {
    return '<div class="bg" aria-hidden="true"><div class="bg-stars"><span></span></div></div>';
  }

  function brandHtml(compact) {
    return (
      '<div class="brand">' +
        '<img src="./assets/school-logo.png" alt="萬鈞伯裘書院校徽" width="48" height="48">' +
        '<div class="brand-text">' +
          (compact ? '<div class="kicker">萬鈞伯裘書院開放日</div><h1>誰是遊學百萬富翁</h1>' :
            '<div class="kicker">萬鈞伯裘書院　開放日 2026</div><h1>環球學習挑戰</h1>') +
        "</div>" +
      "</div>"
    );
  }

  function renderHome() {
    $app.innerHTML =
      bgHtml() +
      '<div class="screen home">' +
        '<div class="topbar">' + brandHtml(false) + soundBtn() + "</div>" +
        '<div class="hero">' +
          '<img class="hero-logo" src="./assets/school-logo.png" alt="萬鈞伯裘書院校徽" width="110" height="110">' +
          '<div class="hero-eyebrow">THE SKY IS NO LIMIT</div>' +
          " <h2>環球學習挑戰<span>誰是遊學百萬富翁</span></h2>" +
          '<p class="lead">四選一遊學知識問答。題目只根據學校已公布交流團資料，適合小五至小六同參觀開放日嘅同學即場挑戰。</p>' +
          '<div class="cta-row">' +
            '<button type="button" class="btn btn-gold" id="btn-start">開始挑戰</button>' +
            '<button type="button" class="btn btn-ghost" id="btn-help">點樣玩</button>' +
          "</div>" +
        "</div>" +
        '<div class="home-notes">' +
          "<p>共 12 題，積分階梯遞增。第 3 題（500 分）同第 6 題（5,000 分）係保底關：答對之後，即使之後答錯，都可以保住該關積分。</p>" +
          " <p>每局有三種提示，各限用一次：50:50、觀眾投票（遊戲效果，並非真實民調）、提示卡。</p>" +
          "<p>積分只係虛擬「環球學習積分」，並非真實獎金，亦冇兌換承諾。本遊戲不收集個人資料。</p>" +
        "</div>" +
        '<p class="fineprint">資料以學校已公布交流團為準。本遊戲只根據已公布資料設計，並非官方試題。歡迎參觀環球自主學習計劃攤位。</p>' +
      "</div>";
    document.getElementById("btn-start").onclick = function () { startGame(); };
    document.getElementById("btn-help").onclick = function () { state.screen = "help"; sfx("click"); render(); };
    document.getElementById("btn-sound").onclick = toggleSound;
  }

  function renderHelp() {
    $app.innerHTML =
      bgHtml() +
      '<div class="screen">' +
        '<div class="topbar">' + brandHtml(true) + soundBtn() + "</div>" +
        '<div class="panel">' +
          " <h2>點樣玩</h2>" +
          "<ol>" +
            " <li>一局 12 題，每題四選一。揀咗答案後再撳「確定答案」。</li>" +
            "<li>答對就升上一關，環球學習積分按階梯增加：100、200、<strong>500（保底）</strong>、1,000、2,000、<strong>5,000（保底）</strong>、10,000、20,000、50,000、100,000、250,000、1,000,000。</li>" +
            " <li>答錯即完局。若已通過保底關，可以帶走最近一次保底積分；未過第 3 題就答錯，今局積分為 0。</li>" +
            "<li>三種提示每局各可用一次。觀眾投票只係遊戲效果，並非真實民調。</li>" +
            " <li>第 12 題係比賽／展覽加分題，題目會標明性質，唔好當成已確定學生交流團。</li>" +
          "</ol>" +
          " <h3>題目來源</h3>" +
          "<p>題目只出自學校已公布交流團事實：團名、城市、國家／地區、已公布日期同活動性質。不會問未公布行程、當地冷知識，亦不會顯示老師或學生姓名。</p>" +
          "<p>本遊戲只根據學校已公布交流團資料，並非官方試題。資料以學校已公布交流團為準。</p>" +
          '<button type="button" class="btn btn-gold" id="btn-back">返回</button>' +
        "</div>" +
      "</div>";
    document.getElementById("btn-back").onclick = function () { state.screen = "home"; sfx("click"); render(); };
    document.getElementById("btn-sound").onclick = toggleSound;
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
          '<span class="safe-tag">' + (lv.safe ? "保底" : "") + "</span>" +
          '<span class="p">$' + formatPrize(lv.prize) + "</span>" +
        "</li>"
      );
    }).join("");
    return (
      '<aside class="ladder" aria-label="環球學習積分階梯">' +
        " <h3>環球學習積分（虛擬）</h3>" +
        "<ol>" + items + "</ol>" +
      "</aside>"
    );
  }

  function lifelineHtml() {
    const L = state.lifelines;
    const dis = state.locked ? " disabled" : "";
    return (
      '<div class="lifelines" role="group" aria-label="提示">' +
        '<button type="button" class="life' + (L.fifty ? "" : " used") + '" id="life-fifty"' + (L.fifty ? dis : " disabled") + ' title="去掉兩個錯誤選項"><span class="mark">50</span>50:50</button>' +
        '<button type="button" class="life' + (L.vote ? "" : " used") + '" id="life-vote"' + (L.vote ? dis : " disabled") + ' title="觀眾投票（遊戲效果）"><span class="mark">票</span>觀眾投票</button>' +
        '<button type="button" class="life' + (L.hint ? "" : " used") + '" id="life-hint"' + (L.hint ? dis : " disabled") + ' title="提示卡"><span class="mark">示</span>提示卡</button>' +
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
          "<span>" + escapeHtml(opt) + "</span>" +
        "</button>"
      );
    }).join("");

    let extra = "";
    if (state.hintShown) {
      extra += '<div class="hint-box" role="status"><strong>提示卡：</strong>' + escapeHtml(q.hint) + "</div>";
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
      extra += '<div class="vote-box"><div class="cap">觀眾投票（遊戲效果，並非真實民調）</div>' + rows + "</div>";
    }
    if (isCorrectScreen) {
      extra += '<div class="feedback ok" role="status"><strong>答對啦！</strong> ' + escapeHtml(q.explain) + "</div>";
    }
    if (isWrongScreen) {
      const keep = state.finalPrize > 0
        ? "因為你已經通過保底關，今局可以帶走 $" + formatPrize(state.finalPrize) + " 環球學習積分。"
        : "今局未通過保底關，積分係 0。再試一次啦！";
      extra += '<div class="feedback bad" role="status"><strong>今題答錯咗，今局完結。</strong> 正確答案係「' + escapeHtml(q.answer) + '」。' + escapeHtml(q.explain) + " " + keep + "</div>";
    }

    let action = "";
    if (!state.locked) {
      action = '<button type="button" class="btn btn-gold" id="btn-confirm"' + (state.selected == null ? " disabled" : "") + ">確定答案</button>";
    } else if (isCorrectScreen && !state.won) {
      action = '<button type="button" class="btn btn-gold" id="btn-next">下一題</button>';
    } else if (isCorrectScreen && state.won) {
      action = '<button type="button" class="btn btn-gold" id="btn-next">查看結果</button>';
    } else if (isWrongScreen) {
      action = '<button type="button" class="btn btn-gold" id="btn-result">查看結果</button>';
    }

    $app.innerHTML =
      bgHtml() +
      '<div class="screen play">' +
        '<div class="topbar">' + brandHtml(true) + lifelineHtml() + soundBtn() + "</div>" +
        '<div class="meta-line">' +
          "<span>第 " + lv.level + " 題／共 12 題" + (lv.safe ? "　（保底關）" : "") + "</span>" +
          '<span class="prize">本題積分 $' + formatPrize(lv.prize) + "</span>" +
        "</div>" +
        ladderHtml() +
        '<div class="question-wrap">' +
          '<div class="question-card">' +
            (q.bonus ? '<div class="badge-bonus">比賽／展覽加分題　並非已確定學生交流團</div>' : "") +
            "<h2>" + escapeHtml(q.q) + "</h2>" +
          "</div>" +
          '<div class="answers">' + answers + "</div>" +
          extra +
        "</div>" +
        '<div class="actions">' + action + "</div>" +
        '<p class="fineprint" style="grid-column:1/-1">資料以學校已公布交流團為準。積分只屬虛擬，並非真實獎金。</p>' +
      "</div>";

    document.getElementById("btn-sound").onclick = toggleSound;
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
    const title = state.won ? "恭喜你！你係遊學百萬富翁！" : (state.finalPrize > 0 ? "今局完結，你保住咗保底積分！" : "今局完結，再挑戰一次啦！");
    const sub = state.won
      ? "你答啱全部 12 題，成功登上環球學習積分階梯頂峰。"
      : (state.finalPrize > 0
        ? "答錯一題就結束，但因為已通過保底關，可以帶走呢筆虛擬積分。"
        : "答錯一題就結束。溫習已公布交流團資料之後，歡迎再玩。");
    $app.innerHTML =
      bgHtml() +
      (state.won || state.finalPrize >= 5000 ? confettiHtml() : "") +
      '<div class="screen result">' +
        '<div class="topbar">' + brandHtml(false) + soundBtn() + "</div>" +
        '<div class="result-card">' +
          '<img src="./assets/school-logo.png" alt="萬鈞伯裘書院校徽" width="88" height="88">' +
          "<h2>" + title + "</h2>" +
          '<div class="big-prize">$' + formatPrize(state.finalPrize) + "</div>" +
          "<p>環球學習積分（虛擬，並非真實獎金，亦冇兌換承諾）</p>" +
          "<p>" + sub + "</p>" +
          "<p>資料以學校已公布交流團為準。本遊戲只根據已公布資料設計，並非官方試題。</p>" +
          "<p>歡迎參觀環球自主學習計劃攤位，了解學校交流團同環球學習。</p>" +
          '<div class="cta-row"><button type="button" class="btn btn-gold" id="btn-again">再玩一次</button></div>' +
        "</div>" +
        '<p class="fineprint">不收集個人資料，成績亦不會上載。職員可撳「再玩一次」接待下一位。</p>' +
      "</div>";
    document.getElementById("btn-again").onclick = playAgain;
    document.getElementById("btn-sound").onclick = toggleSound;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    if (state.screen === "home") renderHome();
    else if (state.screen === "help") renderHelp();
    else if (state.screen === "result") renderResult();
    else renderPlay();
  }

  /* —— 截圖／示範模式：?demo=home|help|question|5050|vote|correct|wrong|safe|complete —— */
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

  const params = new URLSearchParams(location.search);
  const demo = params.get("demo");
  if (demo) applyDemo(demo);
  else resumeOrHome();
  registerSw();
})();
