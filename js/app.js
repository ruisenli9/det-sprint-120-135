(function () {
  const D = window.DET_DATA;
  const PHOTOS = window.DET_PHOTOS;
  const VOCAB = window.DET_VOCAB;
  const STORE = "det-sprint-20261224";

  const state = load();
  let timerId = null;
  let speakTick = null;
  let currentView = "today";
  let speakMode = "interactive";
  let speakIndex = 0;
  let listenMode = "dictation";
  let dictIndex = 0;
  let dictPlays = 0;
  let ilIndex = 0;
  let ilTurn = 0;
  let ilScore = { right: 0, total: 0 };
  let writeMode = "interactive";
  let writeIndex = 0;
  let photoIndex = 0;
  let blankIndex = 0;
  let vocabLevel = "mid";
  let vocabMode = "recall";
  let vocabPos = 0;
  let vocabRevealed = false;
  let vocabTyped = "";
  let structureIndex = 0;

  function load() {
    try {
      const saved = Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE) || "{}"));
      if (!saved.vocab) saved.vocab = defaultState().vocab;
      return saved;
    } catch (e) {
      return defaultState();
    }
  }
  function defaultState() {
    return {
      checks: {},
      counts: { speak: 0, photoSpeak: 0, readSpeak: 0, dict: 0, dictRight: 0, il: 0, ilRight: 0, ilTotal: 0, blank: 0, write: 0 },
      mock: "",
      notes: "",
      vocab: { score: {}, today: "", level: "mid", queue: [], done: [] }
    };
  }
  function save() {
    localStorage.setItem(STORE, JSON.stringify(state));
    refreshStats();
  }
  function $(id) { return document.getElementById(id); }
  function toast(msg) {
    const el = $("toast");
    el.hidden = false;
    el.textContent = msg;
    setTimeout(() => { el.hidden = true; }, 1800);
  }
  function beijingNow() {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Shanghai",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false
    });
    const parts = Object.fromEntries(fmt.formatToParts(new Date()).map(p => [p.type, p.value]));
    return {
      date: parts.year + "-" + parts.month + "-" + parts.day,
      hm: parts.hour + ":" + parts.minute,
      minutes: Number(parts.hour) * 60 + Number(parts.minute),
      day: Number(parts.day),
      month: Number(parts.month)
    };
  }
  function toMin(hm) {
    const [h, m] = hm.split(":").map(Number);
    return h * 60 + m;
  }
  function todaySchedule() {
    const now = beijingNow();
    if (now.month === 12 && now.day === 25) return D.schedule25;
    if (now.month === 12 && now.day === 26) return D.schedule26;
    return D.schedule24;
  }
  function currentSlot() {
    const now = beijingNow();
    const schedule = todaySchedule();
    return schedule.find(s => now.minutes >= toMin(s.start) && now.minutes < toMin(s.end)) || schedule[0];
  }
  function speak(text, rate) {
    if (!window.speechSynthesis) {
      toast("当前浏览器不支持朗读，请改用 Edge 或 Chrome");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate || 0.92;
    const voices = window.speechSynthesis.getVoices();
    const en = voices.find(v => /en-US|en_US|English/i.test(v.lang + v.name));
    if (en) u.voice = en;
    window.speechSynthesis.speak(u);
  }
  function stopSpeak() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }
  function clearTimers() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (speakTick) { clearInterval(speakTick); speakTick = null; }
    stopSpeak();
  }
  function startCountdown(seconds, onTick, onEnd) {
    clearTimers();
    let left = seconds;
    onTick(left);
    timerId = setInterval(() => {
      left -= 1;
      onTick(left);
      if (left <= 0) {
        clearInterval(timerId);
        timerId = null;
        if (onEnd) onEnd();
      }
    }, 1000);
  }
  function norm(s) {
    return (s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function wordScore(answer, typed) {
    const a = norm(answer).split(" ").filter(Boolean);
    const b = norm(typed).split(" ").filter(Boolean);
    let hit = 0;
    const used = new Array(b.length).fill(false);
    a.forEach(w => {
      const i = b.findIndex((x, idx) => !used[idx] && x === w);
      if (i >= 0) { used[i] = true; hit += 1; }
    });
    return { hit, total: a.length, pct: a.length ? Math.round(hit / a.length * 100) : 0 };
  }
  function diffHtml(answer, typed) {
    const a = norm(answer).split(" ").filter(Boolean);
    const b = new Set(norm(typed).split(" ").filter(Boolean));
    return a.map(w => b.has(w) ? '<span class="word-ok">' + w + "</span>" : '<span class="word-bad">' + w + "</span>").join(" ");
  }

  function refreshStats() {
    $("statSpeak").textContent = state.counts.speak + "/30";
    $("statDict").textContent = state.counts.dict + "/40";
    $("statIL").textContent = state.counts.il + "/7";
    $("statMock").textContent = state.mock || "--";
    const now = beijingNow();
    $("clockLabel").textContent = "北京时间 " + now.hm;
    $("dayLabel").textContent = now.month + "月" + now.day + "日";
    const slot = currentSlot();
    $("nowTitle").textContent = slot.task + " · " + slot.standard;
  }

  function setView(name, mode) {
    currentView = name;
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("is-active", v.id === "view-" + name));
    document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("is-active", b.dataset.view === name));
    if (name === "speak" && mode) speakMode = mode;
    if (name === "listen" && mode) listenMode = mode;
    if (name === "read" && mode) { /* keep */ window.__readMode = mode; }
    render();
  }

  function render() {
    refreshStats();
    if (currentView === "today") renderToday();
    if (currentView === "speak") renderSpeak();
    if (currentView === "listen") renderListen();
    if (currentView === "write") renderWrite();
    if (currentView === "read") renderRead();
    if (currentView === "template") renderTemplate();
    if (currentView === "plan") renderPlan();
    if (currentView === "exam") renderExam();
  }

  function renderToday() {
    const slot = currentSlot();
    const delayed = beijingNow().day === 24 && beijingNow().minutes > toMin("13:30");
    $("view-today").innerHTML = `
      <div class="hero">
        <div class="card">
          <span class="badge">今天目标：模考 120+</span>
          <h3>先完成第一题口语，再按时间表推进</h3>
          <p class="lead">官方总分是四项独立成绩的平均值，并取整至最接近的 5 分。阅读和写作可以补偿听力、口语，但听力仍是 135 的关键。三天内从第三方模考 105 提到 135，尤其听力提升 50 分，难度非常大，无法保证实现。今天 120 具有现实冲击价值。</p>
          <div class="btn-row">
            <button class="btn btn--amber" id="startFirst">开始第一题口语 · 35秒</button>
            <button class="btn btn--teal" id="goNow">进入当前时段任务</button>
          </div>
          ${delayed ? '<p class="note" style="margin-top:12px">若开始时间已经推迟，保留听力、口语和官方模考，压缩阅读与写作训练。</p>' : ""}
          <p class="note" style="margin-top:12px">公开版使用原创练习句和可公开使用的练习图片，训练方法与正式题型一致。正式考试仍以官方平台为准。</p>
        </div>
        <div class="card">
          <h3>现在该做什么</h3>
          <p><strong>${slot.start}–${slot.end}</strong></p>
          <p>${slot.task}</p>
          <p class="muted">${slot.standard}</p>
          <div class="btn-row">
            <button class="btn" id="openSlot">打开这项训练</button>
          </div>
        </div>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3>${beijingNow().month}月${beijingNow().day}日时间表</h3>
          <div class="timeline" id="timeline"></div>
        </div>
        <div class="card">
          <h3>今天的验收标准</h3>
          <div class="check-list" id="checkList"></div>
          <h4 style="margin-top:16px">时间分配</h4>
          ${D.timeShare.map(x => `<div class="score-row"><span>${x.name}</span><div class="bar" style="grid-column: span 3"><span style="width:${x.pct}%"></span></div><span>${x.pct}%</span></div>`).join("")}
        </div>
      </div>
    `;
    const now = beijingNow();
    $("timeline").innerHTML = todaySchedule().map(s => {
      const active = now.minutes >= toMin(s.start) && now.minutes < toMin(s.end);
      return `<div class="slot ${active ? "is-now" : ""}"><time>${s.start}–${s.end}</time><div><strong>${s.task}</strong><div class="muted">${s.standard}</div></div><button class="btn btn--ghost" data-view="${s.view}" data-mode="${s.mode || ""}">开始</button></div>`;
    }).join("");
    $("checkList").innerHTML = D.checks.map(c => `<label><input type="checkbox" data-check="${c.id}" ${state.checks[c.id] ? "checked" : ""}/> ${c.label}</label>`).join("");
    $("startFirst").onclick = () => { speakMode = "interactive"; speakIndex = 0; setView("speak"); };
    $("goNow").onclick = $("openSlot").onclick = () => setView(slot.view || "today", slot.mode);
    $("timeline").onclick = (e) => {
      const btn = e.target.closest("button");
      if (btn) setView(btn.dataset.view, btn.dataset.mode);
    };
    $("checkList").onchange = (e) => {
      const id = e.target.dataset.check;
      if (!id) return;
      state.checks[id] = e.target.checked;
      save();
    };
  }

  function speakBank() {
    if (speakMode === "read") return D.readSpeak;
    if (speakMode === "sample") return D.speakingSample;
    return D.interactiveSpeak;
  }
  function speakSeconds() {
    if (speakMode === "interactive") return 35;
    if (speakMode === "sample") return 180;
    return 90;
  }
  function speakPrep() {
    if (speakMode === "interactive") return 0;
    if (speakMode === "sample") return 30;
    return 20;
  }

  function renderSpeak() {
    const photos = PHOTOS.speak;
    const isPhoto = speakMode === "photo";
    const bank = speakBank();
    const q = isPhoto ? "Describe the photo. Talk about the scene, the main action, details, and a reasonable inference." : bank[speakIndex % bank.length];
    $("view-speak").innerHTML = `
      <div class="pill-row">
        <button class="pill ${speakMode === "interactive" ? "is-active" : ""}" data-sm="interactive">互动口语 35秒</button>
        <button class="pill ${speakMode === "read" ? "is-active" : ""}" data-sm="read">读题口语 90秒</button>
        <button class="pill ${speakMode === "photo" ? "is-active" : ""}" data-sm="photo">看图口语 90秒</button>
        <button class="pill ${speakMode === "sample" ? "is-active" : ""}" data-sm="sample">口语样本 3分钟</button>
      </div>
      <div class="trainer">
        <div class="card">
          <span class="badge badge--teal">Answer → Reason → Example → Result</span>
          <p class="muted">第 ${(isPhoto ? photoIndex : speakIndex) + 1} 题 · 不查词，不提前写稿</p>
          ${isPhoto ? `<div class="photo-box"><img src="${photos[photoIndex % photos.length].src}" alt="speaking photo"></div>` : `<p class="prompt">${q}</p>`}
          ${isPhoto ? `<p class="prompt" style="font-size:18px">${q}</p>` : ""}
          <div class="timer" id="speakTimer">${speakPrep() || speakSeconds()}</div>
          <p class="muted" id="speakPhase">${speakPrep() ? "准备时间" : "直接开口"}</p>
          <div class="btn-row">
            <button class="btn btn--amber" id="speakStart">开始计时</button>
            <button class="btn btn--ghost" id="speakReset">重置</button>
            <button class="btn" id="speakDone">完成本题并进入下一题</button>
            <button class="btn btn--ghost" id="speakNext">跳过</button>
          </div>
        </div>
        <div class="card">
          <h3>本题只记四个步骤</h3>
          <div class="steps" id="speakSteps">
            <div class="step" data-step="0"><small>0–5秒</small><strong>Answer</strong><div>直接回答</div></div>
            <div class="step" data-step="1"><small>5–12秒</small><strong>Reason</strong><div>解释原因</div></div>
            <div class="step" data-step="2"><small>12–25秒</small><strong>Example</strong><div>具体例子</div></div>
            <div class="step" data-step="3"><small>25–35秒</small><strong>Result</strong><div>结果或感受</div></div>
          </div>
          <p class="note" style="margin-top:12px">每题只讲一个观点。目标 55–70 词。卡顿时立刻改用短句。</p>
          <h4>六个个人素材</h4>
          ${D.stories.map(s => `<p><strong>${s.title}</strong><br>${s.lines.join(" ")}</p>`).join("")}
        </div>
      </div>
    `;
    document.querySelectorAll("[data-sm]").forEach(btn => btn.onclick = () => { speakMode = btn.dataset.sm; renderSpeak(); });
    $("speakStart").onclick = beginSpeak;
    $("speakReset").onclick = () => { clearTimers(); $("speakTimer").textContent = speakPrep() || speakSeconds(); };
    $("speakDone").onclick = finishSpeak;
    $("speakNext").onclick = nextSpeak;
  }

  function beginSpeak() {
    const prep = speakPrep();
    const talk = speakSeconds();
    const timerEl = $("speakTimer");
    const phaseEl = $("speakPhase");
    const runTalk = () => {
      phaseEl.textContent = "正在作答，按四步往下说";
      startCountdown(talk, (left) => {
        timerEl.textContent = left;
        timerEl.className = "timer" + (left <= 8 ? " is-warn" : "") + (left <= 0 ? " is-end" : "");
        if (speakMode === "interactive") {
          const used = talk - left;
          const idx = used < 5 ? 0 : used < 12 ? 1 : used < 25 ? 2 : 3;
          document.querySelectorAll("#speakSteps .step").forEach((el, i) => el.classList.toggle("is-on", i === idx));
        }
      }, () => { phaseEl.textContent = "时间到。先完成本题，再进入下一题。"; });
    };
    if (prep) {
      phaseEl.textContent = "准备时间，先在心里走四步";
      startCountdown(prep, (left) => { timerEl.textContent = left; }, runTalk);
    } else runTalk();
  }
  function finishSpeak() {
    if (speakMode === "interactive") state.counts.speak += 1;
    if (speakMode === "photo") state.counts.photoSpeak += 1;
    if (speakMode === "read") state.counts.readSpeak += 1;
    if (state.counts.speak >= 30) state.checks.c3 = true;
    if (state.counts.photoSpeak >= 5) state.checks.c4 = true;
    if (state.counts.readSpeak >= 5) state.checks.c5 = true;
    save();
    toast("已记录本题");
    nextSpeak();
  }
  function nextSpeak() {
    clearTimers();
    if (speakMode === "photo") photoIndex += 1;
    else speakIndex += 1;
    renderSpeak();
  }

  function renderListen() {
    $("view-listen").innerHTML = `
      <div class="pill-row">
        <button class="pill ${listenMode === "dictation" ? "is-active" : ""}" data-lm="dictation">听写句子</button>
        <button class="pill ${listenMode === "interactive" ? "is-active" : ""}" data-lm="interactive">互动听力</button>
        <button class="pill ${listenMode === "structure" ? "is-active" : ""}" data-lm="structure">20组听力结构</button>
      </div>
      <div id="listenBody"></div>
    `;
    document.querySelectorAll("[data-lm]").forEach(btn => btn.onclick = () => { listenMode = btn.dataset.lm; renderListen(); });
    if (listenMode === "dictation") renderDictation();
    if (listenMode === "interactive") renderIL();
    if (listenMode === "structure") renderStructures();
  }

  function renderDictation() {
    const sentence = D.dictation[dictIndex % D.dictation.length];
    $("listenBody").innerHTML = `
      <div class="trainer">
        <div class="card">
          <span class="badge badge--red">今天前40题 · 每句最多听三遍</span>
          <h3>第 ${dictIndex + 1} / ${D.dictation.length} 题</h3>
          <p class="muted">本页用浏览器朗读练习句。每句最多听三遍。正式考试仍以官方音频为准。</p>
          <div class="steps">
            <div class="step ${dictPlays === 1 ? "is-on" : ""}"><small>第一遍</small><strong>主干</strong><div>主语、谓语、宾语</div></div>
            <div class="step ${dictPlays === 2 ? "is-on" : ""}"><small>第二遍</small><strong>补漏</strong><div>冠词、介词、助动词</div></div>
            <div class="step ${dictPlays === 3 ? "is-on" : ""}"><small>第三遍</small><strong>检查</strong><div>单复数、时态、拼写</div></div>
          </div>
          <div class="btn-row">
            <button class="btn btn--amber" id="playDict">播放第 ${Math.min(dictPlays + 1, 3)} 遍</button>
            <button class="btn btn--ghost" id="playSlow">慢速再听</button>
          </div>
          <p class="muted">已播放 ${dictPlays} / 3</p>
          <textarea id="dictInput" placeholder="在这里听写整句"></textarea>
          <div class="btn-row">
            <button class="btn" id="checkDict">核对原文</button>
            <button class="btn btn--ghost" id="nextDict">下一题</button>
          </div>
          <div id="dictResult"></div>
        </div>
        <div class="card">
          <h3>错题四步</h3>
          <p>盲听 → 核对原文 → 跟读三遍 → 关闭原文重新听写。</p>
          <p>当前完成 ${state.counts.dict} 题，正确 ${state.counts.dictRight} 题。</p>
          <p class="muted">今天目标：40题，正确率约 85%。</p>
        </div>
      </div>
    `;
    $("playDict").onclick = () => {
      if (dictPlays >= 3) return toast("本题已听满三遍");
      dictPlays += 1;
      speak(sentence, 0.92);
      renderDictationKeepInput();
    };
    $("playSlow").onclick = () => speak(sentence, 0.75);
    $("checkDict").onclick = () => {
      const typed = $("dictInput").value;
      const sc = wordScore(sentence, typed);
      const ok = sc.pct >= 90;
      state.counts.dict += 1;
      if (ok) state.counts.dictRight += 1;
      if (state.counts.dict >= 40) state.checks.c1 = true;
      if (state.counts.dict >= 10 && state.counts.dictRight / state.counts.dict >= 0.85) state.checks.c7 = true;
      save();
      $("dictResult").innerHTML = `<p>词匹配 ${sc.hit}/${sc.total} · ${sc.pct}%</p><div class="diff">${diffHtml(sentence, typed)}</div><p><strong>原文：</strong>${sentence}</p><div class="btn-row"><button class="btn btn--teal" id="shadow">跟读原文</button></div>`;
      $("shadow").onclick = () => speak(sentence, 0.85);
    };
    $("nextDict").onclick = () => { dictIndex += 1; dictPlays = 0; renderDictation(); };
  }
  function renderDictationKeepInput() {
    const val = $("dictInput") ? $("dictInput").value : "";
    renderDictation();
    if ($("dictInput")) $("dictInput").value = val;
  }

  function renderIL() {
    const set = D.listeningSets[ilIndex % D.listeningSets.length];
    const turn = set.turns[ilTurn];
    $("listenBody").innerHTML = `
      <div class="trainer">
        <div class="card">
          <span class="badge badge--red">新版结构：Listen and Complete → Listen and Respond → Summary</span>
          <h3>第 ${ilIndex + 1} 组 · ${set.title}</h3>
          <p class="muted">背景情境可反复播放。对话单条音频按考试规则只建议听一次。</p>
          <div class="btn-row">
            <button class="btn btn--amber" id="playScene">播放背景情境</button>
          </div>
          <h4>Listen and Complete</h4>
          ${set.complete.map((c, i) => `<p>${c.q}</p><input type="text" data-complete="${i}" placeholder="可同义改写，不必逐字">`).join("")}
          <div class="btn-row"><button class="btn btn--ghost" id="checkComplete">核对填空</button></div>
          <div id="completeResult"></div>
          <h4>Listen and Respond · ${ilTurn + 1}/${set.turns.length}</h4>
          <div class="btn-row"><button class="btn" id="playTurn">播放本句对话（一次）</button></div>
          <p>${turn.q}</p>
          ${turn.options.map((op, i) => `<button class="choice" data-opt="${i}">${op}</button>`).join("")}
          <div id="turnResult"></div>
        </div>
        <div class="card">
          <h3>永远抓住五个信息</h3>
          <p>Who / Purpose / Problem / Suggestion / Decision</p>
          <p class="muted">尤其注意 Actually, However, Instead, Unfortunately, The problem is, What I would suggest is, You might want to, Why don't you.</p>
          <h4>对话总结</h4>
          <textarea id="ilSummary" placeholder="I spoke with ... I explained that ... They suggested that ... In the end, we decided to ..."></textarea>
          <div class="btn-row">
            <button class="btn btn--teal" id="showSummary">对照参考总结</button>
            <button class="btn" id="finishIL">完成本组</button>
          </div>
          <p id="summaryRef" class="muted"></p>
          <p>已完成 ${state.counts.il} 组。选择正确 ${state.counts.ilRight}/${state.counts.ilTotal || 0}</p>
        </div>
      </div>
    `;
    $("playScene").onclick = () => speak(set.scenario, 0.9);
    $("checkComplete").onclick = () => {
      $("completeResult").innerHTML = set.complete.map((c, i) => {
        const typed = document.querySelector(`[data-complete="${i}"]`).value;
        const ok = norm(typed) && (norm(c.a).includes(norm(typed)) || norm(typed).includes(norm(c.a).split(" ")[0]));
        return `<p>${ok ? "可接受" : "参考"}：${c.a}</p>`;
      }).join("");
    };
    let played = false;
    $("playTurn").onclick = () => {
      if (played) return toast("本句按考试规则只播放一次");
      played = true;
      speak(turn.line, 0.92);
    };
    document.querySelectorAll("[data-opt]").forEach(btn => btn.onclick = () => {
      const i = Number(btn.dataset.opt);
      document.querySelectorAll("[data-opt]").forEach(b => b.disabled = true);
      btn.classList.add(i === turn.answer ? "is-right" : "is-wrong");
      document.querySelector(`[data-opt="${turn.answer}"]`).classList.add("is-right");
      state.counts.ilTotal += 1;
      ilScore.total += 1;
      if (i === turn.answer) { state.counts.ilRight += 1; ilScore.right += 1; }
      save();
      $("turnResult").innerHTML = `<div class="btn-row"><button class="btn btn--ghost" id="nextTurn">${ilTurn + 1 < set.turns.length ? "下一句" : "进入总结"}</button></div>`;
      $("nextTurn").onclick = () => {
        if (ilTurn + 1 < set.turns.length) { ilTurn += 1; renderIL(); }
        else toast("请写总结后完成本组");
      };
    });
    $("showSummary").onclick = () => { $("summaryRef").textContent = set.summary; };
    $("finishIL").onclick = () => {
      state.counts.il += 1;
      if (state.counts.il >= 7) state.checks.c2 = true;
      if (state.counts.ilTotal && state.counts.ilRight / state.counts.ilTotal >= 0.75) state.checks.c8 = true;
      save();
      ilIndex += 1;
      ilTurn = 0;
      toast("本组已记录");
      renderIL();
    };
  }

  function renderStructures() {
    const item = D.structures[structureIndex % D.structures.length];
    $("listenBody").innerHTML = `
      <div class="card">
        <h3>今天必须强化的20组听力结构</h3>
        <div class="flash">
          <div>
            <strong>${item[0]}</strong>
            <p>${item[1]}</p>
            <p class="muted">${structureIndex + 1} / ${D.structures.length}</p>
          </div>
        </div>
        <div class="btn-row">
          <button class="btn btn--amber" id="playSt">朗读</button>
          <button class="btn" id="nextSt">下一组</button>
        </div>
        <table>${D.structures.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join("")}</table>
      </div>
    `;
    $("playSt").onclick = () => speak(item[0] + ". " + item[0], 0.85);
    $("nextSt").onclick = () => { structureIndex += 1; renderStructures(); };
  }

  function renderWrite() {
    const photos = PHOTOS.write;
    const item = D.writing[writeIndex % D.writing.length];
    const sample = D.writingSample[writeIndex % D.writingSample.length];
    $("view-write").innerHTML = `
      <div class="pill-row">
        <button class="pill ${writeMode === "interactive" ? "is-active" : ""}" data-wm="interactive">互动写作 5+3</button>
        <button class="pill ${writeMode === "photo" ? "is-active" : ""}" data-wm="photo">看图写作 60秒</button>
        <button class="pill ${writeMode === "sample" ? "is-active" : ""}" data-wm="sample">写作样本 5分钟</button>
      </div>
      <div class="trainer">
        <div class="card">
          ${writeMode === "photo" ? `<div class="photo-box"><img src="${photos[photoIndex % photos.length].src}" alt="writing photo"></div><p class="prompt" style="font-size:18px">Describe the photo in 30–45 words. Keep the most specific 3–4 sentences.</p>` : ""}
          ${writeMode === "interactive" ? `<p class="prompt" style="font-size:20px">${item.prompt}</p><p class="muted">追问示例：${item.follow[0]}</p>` : ""}
          ${writeMode === "sample" ? `<p class="prompt" style="font-size:20px">${sample}</p>` : ""}
          <div class="timer" id="writeTimer">${writeMode === "photo" ? 60 : writeMode === "sample" ? 300 : 300}</div>
          <div class="btn-row">
            <button class="btn btn--amber" id="writeStart">开始计时</button>
            <button class="btn btn--ghost" id="writeFollow">开始3分钟追问</button>
            <button class="btn" id="writeDone">完成本题</button>
          </div>
          <textarea id="writeBox" placeholder="直接写，先覆盖题目，再检查语法。"></textarea>
          <p class="muted" id="writeCount">0 词</p>
        </div>
        <div class="card">
          <h3>书面四步</h3>
          <p>I believe that ...</p>
          <p>One important reason is that ...</p>
          <p>For example, ...</p>
          <p>This experience shows that ...</p>
          <p>Another factor to consider is ...</p>
          <p>Although ..., ...</p>
          <p>Overall, ...</p>
          <p class="note">看图写作不要用 In this picture, I can see many different things. 直接写画面。</p>
        </div>
      </div>
    `;
    document.querySelectorAll("[data-wm]").forEach(btn => btn.onclick = () => { writeMode = btn.dataset.wm; renderWrite(); });
    $("writeBox").oninput = () => {
      const n = $("writeBox").value.trim() ? $("writeBox").value.trim().split(/\s+/).length : 0;
      $("writeCount").textContent = n + " 词";
    };
    $("writeStart").onclick = () => {
      const sec = writeMode === "photo" ? 60 : 300;
      startCountdown(sec, left => { $("writeTimer").textContent = left; }, () => toast("写作时间到"));
    };
    $("writeFollow").onclick = () => startCountdown(180, left => { $("writeTimer").textContent = left; }, () => toast("追问时间到"));
    $("writeDone").onclick = () => {
      state.counts.write += 1;
      save();
      writeIndex += 1;
      photoIndex += 1;
      toast("写作已记录");
      renderWrite();
    };
  }

  function renderRead() {
    const mode = window.__readMode || "blank";
    $("view-read").innerHTML = `
      <div class="pill-row">
        <button class="pill ${mode === "blank" ? "is-active" : ""}" data-rm="blank">补全单词</button>
        <button class="pill ${mode === "vocab" ? "is-active" : ""}" data-rm="vocab">词汇记忆</button>
      </div>
      <div id="readBody"></div>
    `;
    document.querySelectorAll("[data-rm]").forEach(btn => btn.onclick = () => { window.__readMode = btn.dataset.rm; renderRead(); });
    if (mode === "vocab") renderVocab();
    else renderBlank();
  }

  function renderBlank() {
    const item = D.blanks[blankIndex % D.blanks.length];
    $("readBody").innerHTML = `
      <div class="card">
        <span class="badge">Fill in the Blanks · 20秒</span>
        <h3>第 ${blankIndex + 1} / ${D.blanks.length} 题</h3>
        <p class="prompt" style="font-size:22px">${item[0]}</p>
        <div class="timer" id="blankTimer">20</div>
        <input type="text" id="blankInput" placeholder="写出完整单词" />
        <div class="btn-row">
          <button class="btn btn--amber" id="blankStart">开始20秒</button>
          <button class="btn" id="blankCheck">核对</button>
          <button class="btn btn--ghost" id="blankNext">下一题</button>
        </div>
        <p id="blankResult"></p>
        <p class="muted">已完成 ${state.counts.blank} 题。今天目标 40 道。</p>
      </div>
    `;
    $("blankStart").onclick = () => startCountdown(20, left => { $("blankTimer").textContent = left; }, () => toast("20秒到"));
    $("blankCheck").onclick = () => {
      const typed = $("blankInput").value.trim().toLowerCase();
      const ok = typed === item[1].toLowerCase();
      state.counts.blank += 1;
      save();
      $("blankResult").innerHTML = ok ? '<span class="word-ok">正确</span>' : '答案：' + item[1];
    };
    $("blankNext").onclick = () => { blankIndex += 1; renderBlank(); };
    $("blankInput").onkeydown = (e) => { if (e.key === "Enter") $("blankCheck").click(); };
  }

  function shortZh(zh) {
    return (zh || "")
      .replace(/\b(adj|adv|n|v|prep|conj|pron)\./gi, "")
      .split(/[；;]/)
      .map(s => s.replace(/^[，,\s]+|[，,\s]+$/g, ""))
      .filter(Boolean)
      .slice(0, 2)
      .join("；") || zh || "";
  }
  function vocabKey(level, word) { return level + ":" + word; }
  function vocabItemByKey(key) {
    const [level, word] = key.split(":");
    return (VOCAB[level] || []).find(item => item.w === word);
  }
  function ensureVocabState() {
    if (!state.vocab) state.vocab = { score: {}, today: "", level: "mid", queue: [], done: [] };
    if (!state.vocab.score) state.vocab.score = {};
    if (!state.vocab.queue) state.vocab.queue = [];
    if (!state.vocab.done) state.vocab.done = [];
  }
  function vocabScore(key) {
    ensureVocabState();
    return state.vocab.score[key];
  }
  function buildVocabQueue(force) {
    ensureVocabState();
    const today = beijingNow().date;
    if (!force && state.vocab.today === today && state.vocab.level === vocabLevel && state.vocab.queue.length) return;
    const list = VOCAB[vocabLevel] || [];
    const unknown = [];
    const fuzzy = [];
    const fresh = [];
    list.forEach(item => {
      const key = vocabKey(vocabLevel, item.w);
      const score = state.vocab.score[key];
      if (score === 0) unknown.push(key);
      else if (score === 1) fuzzy.push(key);
      else if (score !== 2) fresh.push(key);
    });
    state.vocab.today = today;
    state.vocab.level = vocabLevel;
    state.vocab.queue = unknown.concat(fuzzy, fresh).slice(0, 20);
    state.vocab.done = [];
    vocabPos = 0;
    vocabRevealed = false;
    vocabTyped = "";
    save();
  }
  function currentVocabKey() {
    ensureVocabState();
    if (vocabMode === "review") {
      const weak = Object.keys(state.vocab.score).filter(k => k.startsWith(vocabLevel + ":") && state.vocab.score[k] < 2);
      return weak[vocabPos % Math.max(weak.length, 1)] || "";
    }
    return state.vocab.queue[vocabPos] || "";
  }
  function vocabStats() {
    ensureVocabState();
    const list = VOCAB[vocabLevel] || [];
    let known = 0, weak = 0, fresh = 0;
    list.forEach(item => {
      const score = state.vocab.score[vocabKey(vocabLevel, item.w)];
      if (score === 2) known += 1;
      else if (score === 0 || score === 1) weak += 1;
      else fresh += 1;
    });
    return { known, weak, fresh, total: list.length, left: Math.max(state.vocab.queue.length - state.vocab.done.length, 0) };
  }
  function rateVocab(score) {
    const key = currentVocabKey();
    if (!key) return;
    ensureVocabState();
    state.vocab.score[key] = score;
    if (vocabMode !== "review" && !state.vocab.done.includes(key)) state.vocab.done.push(key);
    save();
    vocabPos += 1;
    vocabRevealed = false;
    vocabTyped = "";
    renderVocab();
  }
  function renderVocab() {
    ensureVocabState();
    buildVocabQueue(false);
    const stats = vocabStats();
    const key = currentVocabKey();
    const item = vocabItemByKey(key);
    const finished = vocabMode !== "review" && (!item || vocabPos >= state.vocab.queue.length);
    const weakKeys = Object.keys(state.vocab.score).filter(k => k.startsWith(vocabLevel + ":") && state.vocab.score[k] < 2);

    $("readBody").innerHTML = `
      <div class="card">
        <div class="pill-row">
          <button class="pill ${vocabLevel === "mid" ? "is-active" : ""}" data-vl="mid">105–115 · ${VOCAB.mid.length}词</button>
          <button class="pill ${vocabLevel === "high" ? "is-active" : ""}" data-vl="high">120以上 · ${VOCAB.high.length}词</button>
          <button class="pill ${vocabLevel === "base" ? "is-active" : ""}" data-vl="base">≤100 · ${VOCAB.base.length}词</button>
        </div>
        <div class="pill-row">
          <button class="pill ${vocabMode === "recall" ? "is-active" : ""}" data-vm="recall">认读：看英文想中文</button>
          <button class="pill ${vocabMode === "write" ? "is-active" : ""}" data-vm="write">回想：看中文写英文</button>
          <button class="pill ${vocabMode === "listen" ? "is-active" : ""}" data-vm="listen">听写：听音写单词</button>
          <button class="pill ${vocabMode === "review" ? "is-active" : ""}" data-vm="review">错词本 · ${weakKeys.length}</button>
        </div>
        <div class="vocab-stats">
          <div><strong>${stats.left}</strong><span>今日剩余</span></div>
          <div><strong>${stats.known}</strong><span>已掌握</span></div>
          <div><strong>${stats.weak}</strong><span>待复习</span></div>
          <div><strong>${stats.total}</strong><span>本级总词</span></div>
        </div>
        <p class="note">每天只记 20 个。先自己回忆，再看答案。没记住的词会进入错词本，第二天优先再出现。</p>
        ${finished ? `
          <div class="vocab-card">
            <div>
              <div class="word">今日 20 词完成</div>
              <p class="hint">先做错词本，再开始下一组。</p>
            </div>
          </div>
          <div class="btn-row">
            <button class="btn btn--amber" id="vocabReviewNow">复习错词</button>
            <button class="btn" id="vocabNextBatch">下一组 20 词</button>
          </div>
        ` : !item ? `
          <div class="vocab-card"><div><div class="word">这一级已经记完</div><p class="muted">可以换一级，或只复习错词。</p></div></div>
        ` : `
          <p class="muted">第 ${Math.min(vocabPos + 1, vocabMode === "review" ? weakKeys.length : state.vocab.queue.length)} / ${vocabMode === "review" ? weakKeys.length : state.vocab.queue.length}</p>
          <div class="vocab-card" id="vocabCard">
            <div>
              ${vocabMode === "write" && !vocabRevealed ? `<div class="meaning">${shortZh(item.zh)}</div><p class="hint">先写出英文，再核对</p>` : ""}
              ${vocabMode === "listen" && !vocabRevealed ? `<div class="word">听发音</div><p class="hint">先写单词，再核对</p>` : ""}
              ${vocabMode === "recall" || vocabMode === "review" ? `<div class="word">${item.w}</div><p class="ipa">${item.ipa || ""}</p><p class="hint">${vocabRevealed ? "对照答案，判断自己是否真的记住" : "先在心里说出中文意思，再显示答案"}</p>` : ""}
              ${vocabRevealed ? `
                <div class="meaning">${shortZh(item.zh)}</div>
                <p class="ipa">${item.w} ${item.ipa || ""}</p>
                <p class="example">${item.ex || "用这个词说一个你自己的短句，再说一遍中文意思。"}</p>
              ` : ""}
            </div>
          </div>
          ${(vocabMode === "write" || vocabMode === "listen") && !vocabRevealed ? `<input type="text" id="vocabInput" placeholder="写出英文单词" value="${vocabTyped}" />` : ""}
          <div class="btn-row">
            <button class="btn btn--amber" id="vocabSpeak">朗读</button>
            ${!vocabRevealed ? `<button class="btn" id="vocabReveal">${vocabMode === "recall" || vocabMode === "review" ? "显示答案" : "核对"}</button>` : ""}
          </div>
          ${vocabRevealed ? `
            <div class="rate-row">
              <button class="btn btn--bad" data-rate="0">没记住</button>
              <button class="btn btn--mid" data-rate="1">有点印象</button>
              <button class="btn btn--good" data-rate="2">记住了</button>
            </div>
          ` : ""}
        `}
        ${weakKeys.length ? `<div class="review-list">${weakKeys.slice(0, 8).map(k => {
          const it = vocabItemByKey(k);
          return `<div class="review-item"><strong>${it ? it.w : k}</strong><span>${it ? shortZh(it.zh) : ""}</span></div>`;
        }).join("")}</div>` : ""}
      </div>
    `;

    document.querySelectorAll("[data-vl]").forEach(btn => btn.onclick = () => {
      vocabLevel = btn.dataset.vl;
      vocabMode = "recall";
      buildVocabQueue(true);
      renderVocab();
    });
    document.querySelectorAll("[data-vm]").forEach(btn => btn.onclick = () => {
      vocabMode = btn.dataset.vm;
      vocabPos = 0;
      vocabRevealed = false;
      vocabTyped = "";
      renderVocab();
    });
    if ($("vocabSpeak") && item) $("vocabSpeak").onclick = () => speak(item.w, vocabMode === "listen" ? 0.8 : 0.88);
    if ($("vocabReveal")) $("vocabReveal").onclick = revealVocab;
    if ($("vocabInput")) {
      $("vocabInput").focus();
      $("vocabInput").oninput = () => { vocabTyped = $("vocabInput").value; };
      $("vocabInput").onkeydown = (e) => { if (e.key === "Enter") revealVocab(); };
    }
    document.querySelectorAll("[data-rate]").forEach(btn => btn.onclick = () => rateVocab(Number(btn.dataset.rate)));
    if ($("vocabReviewNow")) $("vocabReviewNow").onclick = () => { vocabMode = "review"; vocabPos = 0; vocabRevealed = false; renderVocab(); };
    if ($("vocabNextBatch")) $("vocabNextBatch").onclick = () => { buildVocabQueue(true); renderVocab(); };
    if (vocabMode === "listen" && item && !vocabRevealed) speak(item.w, 0.8);
  }
  function revealVocab() {
    const item = vocabItemByKey(currentVocabKey());
    if (!item) return;
    if ((vocabMode === "write" || vocabMode === "listen") && $("vocabInput")) {
      vocabTyped = $("vocabInput").value.trim();
      const ok = vocabTyped.toLowerCase() === item.w.toLowerCase();
      vocabRevealed = true;
      renderVocab();
      toast(ok ? "拼写正确，再判断是否真的记住" : "正确拼写是 " + item.w);
      return;
    }
    vocabRevealed = true;
    renderVocab();
  }

  function renderTemplate() {
    $("view-template").innerHTML = `
      <div class="grid grid-2">
        <div class="card">
          <h3>只记四个步骤</h3>
          <p>Answer → Reason → Example → Result</p>
          <p>I think [直接回答问题].</p>
          <p>The main reason is that [解释原因].</p>
          <p>For example, [具体经历或细节].</p>
          <p>As a result, [产生的结果].</p>
          <h4>需要延长时</h4>
          <p>Another thing worth considering is ...</p>
          <p>This is particularly important because ...</p>
          <p>In my experience, ...</p>
          <p>That's why ...</p>
          <p class="note">正式考试用自己的语言直接回应题目。可以固定组织思路，避免整段背诵预制答案。这三天不背 30 套模板。</p>
        </div>
        <div class="card">
          <h3>看图四步</h3>
          <p>The photo shows [整体场景].</p>
          <p>In the foreground, [人物及动作].</p>
          <p>In the background, [环境细节].</p>
          <p>Judging by [可见依据], it seems that [合理推测].</p>
          <h4>互动听力总结</h4>
          <p>I spoke with [人物] about [主题].</p>
          <p>I explained that [问题].</p>
          <p>They suggested that [建议].</p>
          <p>In the end, we decided to [最终决定].</p>
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>卡顿时立即简化</h3>
        <table>${D.simplify.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>看图填空词库 · 选用，不必整段背诵</h3>
        <p><strong>场景</strong> ${D.photoBank.scene.join(" · ")}</p>
        <p><strong>动作</strong> ${D.photoBank.action.join(" · ")}</p>
        <p><strong>细节</strong> ${D.photoBank.detail.join(" · ")}</p>
        <p><strong>氛围</strong> ${D.photoBank.mood.join(" · ")}</p>
      </div>
    `;
  }

  function renderPlan() {
    $("view-plan").innerHTML = `
      <div class="card">
        <h3>分数路径</h3>
        <table>
          <tr><th>项目</th><th>12月21日</th><th>12月23日</th><th>今天目标</th><th>最终目标</th></tr>
          ${D.scores.map(s => `<tr><td>${s.name}</td><td>${s.d21}</td><td>${s.d23}</td><td>${s.today}</td><td>${s.final}</td></tr>`).join("")}
        </table>
        <p class="muted">官方模考已达到 110–120，说明 120 值得立即冲击。第三方模考 105 到 135 不能直接等同。</p>
      </div>
      <div class="grid grid-2" style="margin-top:16px">
        <div class="card">
          <h3>三种135分路径</h3>
          <table>
            <tr><th>路径</th><th>阅</th><th>写</th><th>听</th><th>说</th><th>总</th></tr>
            ${D.paths.map(p => `<tr><td>${p.name}</td><td>${p.r}</td><td>${p.w}</td><td>${p.l}</td><td>${p.s}</td><td>${p.o}</td></tr>`).join("")}
          </table>
          <p>主攻推荐型，优势补偿型作为备选。</p>
        </div>
        <div class="card">
          <h3>分数计算器</h3>
          <div class="grid grid-2">
            <label>阅读 <input type="number" id="scR" value="145" min="10" max="160" step="5"></label>
            <label>写作 <input type="number" id="scW" value="140" min="10" max="160" step="5"></label>
            <label>听力 <input type="number" id="scL" value="125" min="10" max="160" step="5"></label>
            <label>口语 <input type="number" id="scS" value="130" min="10" max="160" step="5"></label>
          </div>
          <p id="scOut" class="prompt"></p>
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>两次客观题诊断</h3>
        <table>
          <tr><th>题型</th><th>前一次</th><th>后一次</th><th>优先级</th><th>冲刺正确率</th></tr>
          ${D.diagnosis.map(x => `<tr><td>${x.type}</td><td>${x.a}</td><td>${x.b}</td><td>${x.p}</td><td>${x.goal}</td></tr>`).join("")}
        </table>
        <p>主要问题：实义词识别不完整；功能词遗漏；单复数、过去式、分词还原错误；互动听力对意图把握不足；口语输出跟不上思维速度。因此尽量使用短句。</p>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>12月25日至26日</h3>
        <table>
          <tr><th>训练内容</th><th>12月24日</th><th>12月25日</th><th>12月26日</th></tr>
          ${D.threeDay.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}
        </table>
      </div>
    `;
    const calc = () => {
      const r = Number($("scR").value), w = Number($("scW").value), l = Number($("scL").value), s = Number($("scS").value);
      const avg = (r + w + l + s) / 4;
      const overall = Math.round(avg / 5) * 5;
      $("scOut").textContent = "平均 " + avg.toFixed(2) + " → 总分 " + overall;
    };
    ["scR", "scW", "scL", "scS"].forEach(id => $(id).oninput = calc);
    calc();
  }

  function renderExam() {
    $("view-exam").innerHTML = `
      <div class="grid grid-2">
        <div class="card">
          <h3>正式考试决策</h3>
          <table>${D.decisions.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table>
          <p class="muted">模考区间不构成正式成绩保证。</p>
          <label>记录本次官方模考总分 <input type="number" id="mockInput" value="${state.mock || ""}" min="10" max="160" step="5"></label>
          <div class="btn-row"><button class="btn" id="saveMock">保存模考分</button></div>
        </div>
        <div class="card">
          <h3>出分时间</h3>
          <p>普通出分 48 小时，加急 12 小时。提交进入审核后无法再加急，且必须等上一场出结果才能考下一场。</p>
          <p>若 12月24日 23:30 完成并加急，预计最迟 12月25日 11:30 出分。</p>
          <p>若必须在 12月27日前拿到正式成绩，建议最迟 12月26日上午 10:00 前完成加急考试。</p>
          <p class="note">今天下午才开始备考时，今天达到 120 分模考水平可以争取；今天拿到 120 分认证成绩已经无法按官方时限确保。</p>
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>资料怎么用</h3>
        <table>${D.materials.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("")}</table>
        <h4>样题册重点页码</h4>
        <table>${D.pages.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("")}</table>
        <p class="muted">官方现行题型已加入互动口语，并取消 Read Aloud、Listen Then Speak。不要继续按旧版样题册的考试结构备考。</p>
      </div>
    `;
    $("saveMock").onclick = () => {
      state.mock = $("mockInput").value;
      if (Number(state.mock) >= 120) state.checks.c9 = true;
      save();
      toast("模考分已保存");
    };
  }

  document.getElementById("nav").onclick = (e) => {
    const btn = e.target.closest("button");
    if (btn) setView(btn.dataset.view);
  };
  document.addEventListener("keydown", (e) => {
    if (currentView !== "read" || window.__readMode !== "vocab") return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.code === "Space") { e.preventDefault(); if (!vocabRevealed) revealVocab(); }
    if (vocabRevealed && e.key === "1") rateVocab(0);
    if (vocabRevealed && e.key === "2") rateVocab(1);
    if (vocabRevealed && e.key === "3") rateVocab(2);
  });

  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () {};
  }

  setInterval(refreshStats, 15000);
  renderToday();
  refreshStats();
})();
