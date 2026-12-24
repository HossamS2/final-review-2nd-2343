/* Operating Systems revision site — quiz engine */
(function () {
  'use strict';

  var BANK = window.OS_QUESTIONS;
  var SUBJ = 'os';
  var TOTAL = BANK.length;
  var KEY = 'osq-nada-pink-os';
  var LETTERS = ['A', 'B', 'C', 'D'];
  var ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#04120c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.2 5.2L20 6.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="#1a0308" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4-3 5-3 9a3 3 0 006 0c0-1 0-2-1-3 3 1 5 4 5 7a7 7 0 11-14 0C5 9 11 7 12 2z" fill="#fb923c"/></svg>',
    happy: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" fill="#34d399" opacity=".18"/><circle cx="24" cy="24" r="14" stroke="#34d399" stroke-width="2.4"/><circle cx="19" cy="21" r="2" fill="#34d399"/><circle cx="29" cy="21" r="2" fill="#34d399"/><path d="M17 28c2 3 4.5 4.5 7 4.5S29 31 31 28" stroke="#34d399" stroke-width="2.4" stroke-linecap="round"/></svg>',
    think: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" fill="#ff5470" opacity=".16"/><circle cx="24" cy="24" r="14" stroke="#ff5470" stroke-width="2.4"/><circle cx="19" cy="21" r="2" fill="#ff5470"/><circle cx="29" cy="21" r="2" fill="#ff5470"/><path d="M18 30h12" stroke="#ff5470" stroke-width="2.4" stroke-linecap="round"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 8.5a5 5 0 010 7"/><path d="M19.5 6a8.5 8.5 0 010 12"/></svg>',
    checkSmall: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.2 5.2L20 6.5"/></svg>',
    crossSmall: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>'
  };


  var state = {
    active: null,          // indexes into QUESTIONS for the current run
    answers: {},           // question id -> chosen option index
    i: 0,
    streak: 0,
    best: 0,
    elapsed: 0,
    running: false,
    sound: true,
    finished: false
  };

  var $ = function (id) { return document.getElementById(id); };
  var timer = null;

  /* ---------------- storage ---------------- */
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        active: state.active, answers: state.answers, i: state.i,
        streak: state.streak, best: state.best, elapsed: state.elapsed,
        sound: state.sound, finished: state.finished
      }));
    } catch (e) { /* private mode: the quiz still works without saving */ }
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || !Array.isArray(d.active) || !d.active.length) return null;
      return d;
    } catch (e) { return null; }
  }
  function wipe() { try { localStorage.removeItem(KEY); } catch (e) {} }

  /* ---------------- views ---------------- */
  function show(id) {
    ['view-home', 'view-quiz', 'view-report', 'view-review'].forEach(function (v) {
      var el = $(v);
      if (el) el.classList.toggle('d-none', v !== id);
    });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    $('topProgress').classList.toggle('d-none', id === 'view-home');
    if (id !== 'view-home') $('topProgress').classList.remove('d-none');
  }

  /* ---------------- sound ---------------- */
  var actx = null;
  function beep(freq, dur, type) {
    if (!state.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, actx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + dur + 0.02);
    } catch (e) {}
  }
  function soundGood() { beep(660, 0.14, 'triangle'); setTimeout(function () { beep(880, 0.16, 'triangle'); }, 90); }
  function soundBad() { beep(220, 0.22, 'sawtooth'); }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('toastNote');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------------- timer ---------------- */
  function fmt(s) {
    s = Math.max(0, Math.floor(s));
    var m = Math.floor(s / 60);
    return m + ':' + String(s % 60).padStart(2, '0');
  }
  function startTimer() {
    stopTimer();
    state.running = true;
    timer = setInterval(function () {
      state.elapsed++;
      $('timerVal').textContent = fmt(state.elapsed);
      if (state.elapsed % 10 === 0) save();
    }, 1000);
  }
  function stopTimer() { state.running = false; if (timer) { clearInterval(timer); timer = null; } }

  /* ---------------- quiz ---------------- */
  function startRun(indexes, fresh) {
    state.active = indexes.slice();
    if (fresh) { indexes.forEach(function (qi) { delete state.answers[BANK[qi].id]; }); }
    state.i = 0;
    state.streak = 0;
    state.finished = false;
    if (fresh) { state.elapsed = 0; }
    show('view-quiz');
    $('timerVal').textContent = fmt(state.elapsed);
    renderQuestion();
    startTimer();
    save();
  }

  function currentQ() { return BANK[state.active[state.i]]; }

  function renderQuestion() {
    var q = currentQ();
    $('qCounter').textContent = 'Question ' + (state.i + 1) + ' of ' + state.active.length;
    $('qTopic').textContent = q.topic;
    var d = $('qDiff');
    d.textContent = q.diff;
    d.className = 'tag tag-diff tag-' + q.diff;
    $('qSrc').textContent = q.src;
    $('qText').textContent = q.q;

    var answered = state.answers[q.id] !== undefined;
    var wrap = $('optionsWrap');
    wrap.innerHTML = '';
    q.opts.forEach(function (opt, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (answered ? ' locked' : '');
      b.setAttribute('data-idx', idx);
      b.innerHTML = '<span class="key">' + LETTERS[idx] + '</span><span class="txt"></span><span class="mark"></span>';
      b.querySelector('.txt').textContent = opt.t;
      b.addEventListener('click', function () { answer(idx); });
      wrap.appendChild(b);
    });

    $('feedback').classList.add('d-none');
    $('btnNext').disabled = true;
    $('btnNext').textContent = (state.i === state.active.length - 1) ? 'See my report →' : 'Next question →';

    if (answered) { paintAnswer(state.answers[q.id], true); }
    updateProgress();
  }

  function paintAnswer(chosen, quiet) {
    var q = currentQ();
    var opts = Array.prototype.slice.call($('optionsWrap').children);
    opts.forEach(function (b, idx) {
      b.classList.add('locked');
      b.classList.remove('dim');
      b.querySelector('.mark').textContent = '';
      if (idx === q.a) {
        b.classList.add('correct');
        b.querySelector('.mark').innerHTML = ICON.check;
      } else if (idx === chosen) {
        b.classList.add('wrong');
        b.querySelector('.mark').innerHTML = ICON.cross;
      } else {
        b.classList.add('dim');
      }
    });

    var fb = $('feedback');
    var right = chosen === q.a;
    fb.className = 'feedback ' + (right ? 'good' : 'bad-fb');
    $('fbMascot').innerHTML = right ? ICON.happy : ICON.think;
    $('fbTitle').textContent = right ? 'Correct' : 'Not quite — here is why';
    $('fbBody').textContent = q.why;

    var list = $('fbList');
    list.innerHTML = '';
    q.opts.forEach(function (opt, idx) {
      if (idx === q.a) return;
      var li = document.createElement('li');
      if (idx === chosen) li.className = 'own';
      li.innerHTML = '<b>' + LETTERS[idx] + '.</b> <span></span>';
      li.querySelector('span').textContent = opt.why;
      list.appendChild(li);
    });
    fb.classList.remove('d-none');
    $('btnNext').disabled = false;
    if (!quiet) { save(); }
  }

  function answer(idx) {
    var q = currentQ();
    if (state.answers[q.id] !== undefined) return;
    state.answers[q.id] = idx;
    var right = idx === q.a;
    if (right) {
      state.streak++;
      if (state.streak > state.best) state.best = state.streak;
      soundGood();
      burst(innerWidth < 560 ? 14 : 28);
      if (state.streak >= 3) toast(state.streak + ' correct in a row');
    } else {
      state.streak = 0;
      soundBad();
    }
    paintAnswer(idx, false);
    updateProgress();
  }

  function updateProgress() {
    var answered = state.active.filter(function (qi) { return state.answers[BANK[qi].id] !== undefined; }).length;
    var pct = Math.max(2, Math.round((answered / state.active.length) * 100));
    $('progressBar').style.width = pct + '%';
    $('progressEl').setAttribute('aria-valuenow', String(answered));
    $('progressEl').setAttribute('aria-valuemax', String(state.active.length));
    var score = state.active.filter(function (qi) {
      var q = BANK[qi]; return state.answers[q.id] === q.a;
    }).length;
    $('scoreVal').textContent = score;
    $('streakVal').innerHTML = state.streak + ' <span class="flame" aria-hidden="true">' + ICON.flame + '</span>';
    $('topProgressText').textContent = answered + ' / ' + state.active.length;
  }

  function next() {
    if (state.answers[currentQ().id] === undefined) { toast('Pick an answer first'); return; }
    if (state.i >= state.active.length - 1) { finish(); return; }
    state.i++;
    renderQuestion();
    save();
  }

  /* ---------------- finish + report ---------------- */
  function finish() {
    stopTimer();
    state.finished = true;
    save();
    renderReport();
    show('view-report');
    var pct = Math.round((correctCount() / state.active.length) * 100);
    if (pct >= 60) burst(innerWidth < 560 ? 70 : 160);
    beep(520, 0.12, 'triangle');
    setTimeout(function () { beep(780, 0.18, 'triangle'); }, 110);
  }

  function correctCount() {
    return state.active.filter(function (qi) {
      var q = BANK[qi];
      return state.answers[q.id] === q.a;
    }).length;
  }

  function verdict(pct) {
    if (pct === 100) return 'Perfect. Nothing on this sheet can surprise you now.';
    if (pct >= 90) return 'Exam ready. Only a detail or two left to polish.';
    if (pct >= 75) return 'Strong. Read the misses below once and you are there.';
    if (pct >= 55) return 'Solid base. The wrong ones are your revision list.';
    if (pct >= 35) return 'Halfway. Go through the quick review, then retry the misses.';
    return 'Start with the quick review page, then run this again. It sticks the second time.';
  }

  function renderReport() {
    var total = state.active.length;
    var right = correctCount();
    var answered = state.active.filter(function (qi) { return state.answers[BANK[qi].id] !== undefined; }).length;
    var pct = Math.round((right / total) * 100);

    $('repPercent').textContent = pct + '%';
    $('repScore').textContent = right + ' / ' + total;
    $('repRing').style.setProperty('--p', pct);
    $('repVerdict').textContent = verdict(pct);
    $('repCorrect').textContent = right;
    $('repWrong').textContent = answered - right;
    $('repTime').textContent = fmt(state.elapsed);
    $('repStreak').textContent = state.best;

    // topic bars
    var order = [], map = {};
    state.active.forEach(function (qi) {
      var q = BANK[qi];
      if (!map[q.topic]) { map[q.topic] = { t: q.topic, right: 0, all: 0 }; order.push(map[q.topic]); }
      map[q.topic].all++;
      if (state.answers[q.id] === q.a) map[q.topic].right++;
    });
    var bars = $('topicBars');
    bars.innerHTML = '';
    order.forEach(function (row) {
      var p = Math.round((row.right / row.all) * 100);
      var el = document.createElement('div');
      el.className = 'tbar';
      el.innerHTML = '<span></span><div class="track"><div class="fill" style="width:0%"></div></div><span class="num">' +
        row.right + '/' + row.all + '</span>';
      el.querySelector('span').textContent = row.t;
      bars.appendChild(el);
      setTimeout(function () { el.querySelector('.fill').style.width = p + '%'; }, 60);
    });

    // every question
    var list = $('reviewList');
    list.innerHTML = '';
    state.active.forEach(function (qi, n) {
      var q = BANK[qi];
      var chosen = state.answers[q.id];
      var ok = chosen === q.a;
      var row = document.createElement('details');
      row.className = 'rrow ' + (ok ? 'good' : 'bad');
      var yourTxt = chosen === undefined ? 'No answer' : LETTERS[chosen] + '. ' + q.opts[chosen].t;
      row.innerHTML =
        '<summary><span class="badge-state">' + (ok ? ICON.checkSmall : ICON.crossSmall) + '</span>' +
        '<span class="rq"><small>' + q.topic + ' · Q' + (n + 1) + '</small><span class="qt"></span></span>' +
        '<span class="tag tag-src">' + q.src + '</span></summary>' +
        '<div class="rbody">' +
          '<div class="line"><b>Question</b><span class="full"></span></div>' +
          '<div class="line"><b>Your answer</b><span class="your"></span></div>' +
          '<div class="line"><b>Correct</b><span class="corr"></span></div>' +
          '<div class="expl"></div>' +
          (chosen !== undefined && !ok ? '<div class="line"><b>Why yours is wrong</b><span class="wrongwhy"></span></div>' : '') +
        '</div>';
      row.querySelector('.qt').textContent = q.q;
      row.querySelector('.full').textContent = q.q;
      row.querySelector('.your').textContent = yourTxt;
      row.querySelector('.corr').textContent = LETTERS[q.a] + '. ' + q.opts[q.a].t;
      row.querySelector('.expl').textContent = q.why;
      if (chosen !== undefined && !ok) row.querySelector('.wrongwhy').textContent = q.opts[chosen].why;
      list.appendChild(row);
    });
  }

  /* ---------------- confetti ---------------- */
  var cvs = $('confetti'), ctx = cvs.getContext('2d'), parts = [], raf = null;
  function sizeCanvas() { cvs.width = window.innerWidth; cvs.height = window.innerHeight; }
  sizeCanvas();
  window.addEventListener('resize', sizeCanvas);

  function burst(n) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = ['#ff2e7e', '#ff9ec9', '#ffd166', '#ff7ab8', '#ffe3f0'];
    for (var k = 0; k < n; k++) {
      parts.push({
        x: cvs.width / 2 + (Math.random() - 0.5) * 260,
        y: cvs.height * 0.34 + (Math.random() - 0.5) * 120,
        vx: (Math.random() - 0.5) * 7,
        vy: Math.random() * -6 - 2,
        r: 3 + Math.random() * 5,
        c: colors[Math.floor(Math.random() * colors.length)],
        life: 70 + Math.random() * 50,
        rot: Math.random() * 6
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    parts.forEach(function (p) {
      p.vy += 0.14; p.x += p.vx; p.y += p.vy; p.life--; p.rot += 0.08;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 45));
      ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 1.3);
      ctx.restore();
    });
    parts = parts.filter(function (p) { return p.life > 0 && p.y < cvs.height + 40; });
    if (parts.length) { raf = requestAnimationFrame(tick); }
    else { ctx.clearRect(0, 0, cvs.width, cvs.height); raf = null; }
  }

  /* ---------------- wiring ---------------- */
  function allIndexes() { return BANK.map(function (_, i) { return i; }); }

  function resetState() {
    state.active = allIndexes();
    state.answers = {};
    state.i = 0;
    state.streak = 0;
    state.best = 0;
    state.elapsed = 0;
    state.finished = false;
  }

  $('btnStart').addEventListener('click', function () {
    resetState();
    startRun(allIndexes(), true);
  });

  $('btnReview').addEventListener('click', function () { show('view-review'); });
  $('btnBackHome').addEventListener('click', function () { show('view-home'); });
  $('brandHome').addEventListener('click', function (e) {
    e.preventDefault(); stopTimer(); show('view-home'); refreshResume();
  });

  $('btnNext').addEventListener('click', next);

  $('btnQuit').addEventListener('click', function () {
    stopTimer(); save(); refreshResume(); show('view-home');
    toast('Progress saved — continue any time');
  });

  $('btnSound').addEventListener('click', function () {
    state.sound = !state.sound;
    $('soundIcon').innerHTML = state.sound ? ICON.soundOn : ICON.soundOff;
    $('btnSound').setAttribute('aria-pressed', String(state.sound));
    $('btnSound').title = state.sound ? 'Sound on' : 'Sound off';
    save();
    if (state.sound) beep(700, 0.1, 'triangle');
  });

  $('btnPrint').addEventListener('click', function () { window.print(); });

  $('btnRestart').addEventListener('click', function () {
    wipe(); resetState(); refreshResume(); show('view-home');
  });

  $('btnRetryWrong').addEventListener('click', function () {
    var wrong = state.active.filter(function (qi) {
      var q = BANK[qi];
      return state.answers[q.id] !== q.a;
    });
    if (!wrong.length) { toast('Nothing wrong to retry — perfect run'); return; }
    startRun(wrong, true);
  });

  document.addEventListener('keydown', function (e) {
    if ($('view-quiz').classList.contains('d-none')) return;
    if (e.key >= '1' && e.key <= '4') {
      var idx = parseInt(e.key, 10) - 1;
      if (idx < currentQ().opts.length) { answer(idx); }
    } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
      if (!$('btnNext').disabled) next();
    }
  });

  function refreshResume() {
    var d = load();
    var box = $('resumeBox');
    if (d && !d.finished && Object.keys(d.answers || {}).length > 0) {
      box.classList.remove('d-none');
      $('resumeText').textContent = 'Question ' + (d.i + 1) + ' of ' + d.active.length + ' · ' + fmt(d.elapsed || 0) + ' on the clock';
    } else {
      box.classList.add('d-none');
    }
  }

  $('btnResume').addEventListener('click', function () {
    var d = load();
    if (!d) return;
    state.active = d.active;
    state.answers = d.answers || {};
    state.i = Math.min(d.i || 0, d.active.length - 1);
    state.streak = d.streak || 0;
    state.best = d.best || 0;
    state.elapsed = d.elapsed || 0;
    show('view-quiz');
    $('timerVal').textContent = fmt(state.elapsed);
    renderQuestion();
    startTimer();
  });

  $('btnResumeReset').addEventListener('click', function () {
    wipe(); resetState(); refreshResume(); startRun(allIndexes(), true);
  });


  /* ---------------- subjects ---------------- */
  function subjectCfg(id) { return window.SUBJECTS[id]; }

  function paintSubject(id) {
    var cfg = subjectCfg(id);
    document.body.setAttribute('data-subject', id);
    var eb = $('heroEyebrow'), ld = $('heroLead'), st = $('topicStrip');
    if (eb) eb.innerHTML = '<span class="dot"></span> ' + cfg.eyebrow;
    var hn = $('heroSubjectName'); if (hn) hn.textContent = cfg.name;
    var hc = $('heroSubjectCount'); if (hc) hc.textContent = cfg.questions.length + ' questions · report at the end';
    if (ld) ld.textContent = cfg.lead;
    if (st) {
      st.innerHTML = cfg.topics.map(function (t, i) {
        return '<div class="topic-pill"><span>' + String(i + 1).padStart(2, '0') + '</span> ' + t + '</div>';
      }).join('');
    }
    var sub = $('brandSub'); if (sub) sub.textContent = cfg.subtitle;
    var rt = $('reviewTitle'); if (rt) rt.textContent = cfg.reviewTitle;
    var os = $('reviewOS'), dg = $('reviewDigital');
    if (os && dg) { os.classList.toggle('d-none', id !== 'os'); dg.classList.toggle('d-none', id !== 'digital'); }
    var tag = $('stickerTag'); if (tag) tag.textContent = cfg.sticker;
    var fs = $('footSubject'); if (fs) fs.textContent = cfg.foot;
    var chip = $('chipCount'); if (chip) chip.textContent = cfg.questions.length + ' questions';
    var total = $('qTotal'); if (total) total.textContent = cfg.questions.length;
    Array.prototype.forEach.call(document.querySelectorAll('.subj-btn'), function (b) {
      var on = b.getAttribute('data-subject') === id;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', String(on));
    });
  }

  function setSubject(id) {
    if (!window.SUBJECTS[id]) return;
    SUBJ = id;
    BANK = window.SUBJECTS[id].questions;
    TOTAL = BANK.length;
    KEY = 'osq-nada-pink-' + id;
    resetState();
    paintSubject(id);
    show('view-home');
    var d = load();
    if (d) { state.sound = d.sound !== false; state.best = d.best || 0; }
    refreshResume();
    paintSubjectCards();
    try { localStorage.setItem('osq-pink-subject', id); } catch (e) {}
  }

  Array.prototype.forEach.call(document.querySelectorAll('.subj-btn'), function (b) {
    b.addEventListener('click', function () { setSubject(b.getAttribute('data-subject')); });
  });


  /* ---------------- subjects + schedule sections ---------------- */
  var SCHEDULE = [
    { iso:'2026-12-26', day:'Saturday',    date:'26 / 12 / 2026', subject:'Intro. D.B.',          site:false },
    { iso:'2026-12-30', day:'Wednesday', date:'30 / 12 / 2026', subject:'Linux Essentials',     site:false },
    { iso:'2027-01-02', day:'Saturday',    date:'2 / 1 / 2027',   subject:'Program. Essent. C++', site:false },
    { iso:'2027-01-09', day:'Saturday',    date:'9 / 1 / 2027',   subject:'Digital Engineering',  site:true  },
    { iso:'2027-01-13', day:'Wednesday', date:'13 / 1 / 2027',  subject:'Web Programming',      site:false },
    { iso:'2027-01-16', day:'Saturday',    date:'16 / 1 / 2027',  subject:'Operating System',     site:true  }
  ];

  function nextExamIndex() {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    for (var i = 0; i < SCHEDULE.length; i++) {
      var d = new Date(SCHEDULE[i].iso + 'T00:00:00');
      if (d >= now) return i;
    }
    return -1;
  }

  function renderSchedule() {
    var wrap = $('scheduleWrap');
    if (!wrap) return;
    var nx = nextExamIndex();
    var rows = SCHEDULE.map(function (e, i) {
      var cls = 'reveal' + (i === nx ? ' is-next' : '');
      var tag = e.site ? '<span class="tag-site">on this site</span>' : '';
      return '<tr class="' + cls + '" style="animation-delay:' + (i * 70) + 'ms">' +
        '<td class="c-day" data-label="Day">' + e.day + '</td>' +
        '<td class="c-date" data-label="Date">' + e.date + '</td>' +
        '<td class="c-subject" data-label="Subject">' + e.subject + tag + '</td>' +
        '<td class="c-time" data-label="Time">1:00 – 3:00 PM</td>' +
        '<td class="c-hall" data-label="Hall">H1B–H2A · R:A 101</td>' +
        '</tr>';
    }).join('');
    var nxRow = nx >= 0 ? SCHEDULE[nx] : null;
    var callout = nxRow
      ? '<div class="next-callout"><span class="nc-dot"></span><span class="nc-label">Next exam</span>' +
        '<strong>' + nxRow.day + ' ' + nxRow.date + ' · ' + nxRow.subject + '</strong></div>'
      : '';
    wrap.innerHTML = callout + '<table class="sched-table"><thead><tr>' +
      '<th>Day</th><th>Date</th><th>Subject</th><th>Time</th><th>Hall</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table>';
    revealOnScroll();
    setTimeout(function () {
      Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (el) { el.classList.add('in'); });
    }, 2200);
  }

  function revealOnScroll() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  function savedFor(id) {
    try {
      var raw = localStorage.getItem('osq-nada-pink-' + id);
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || !Array.isArray(d.active) || !d.active.length) return null;
      return d;
    } catch (e) { return null; }
  }

  function paintSubjectCards() {
    Array.prototype.forEach.call(document.querySelectorAll('.subject-card'), function (card) {
      var id = card.getAttribute('data-subject');
      var d = savedFor(id);
      var out = card.querySelector('[data-progress]');
      var rep = card.querySelector('.sc-report');
      var answered = 0, total = window.SUBJECTS[id].questions.length, done = false;
      if (d) {
        answered = Object.keys(d.answers || {}).length;
        done = !!d.finished;
      }
      if (out) {
        out.innerHTML = d
          ? (done ? 'Last attempt finished · <b>' + answered + ' / ' + total + '</b> answered' : 'In progress · <b>' + answered + ' / ' + total + '</b> answered')
          : 'Not started yet';
      }
      if (rep) { rep.disabled = !done; rep.title = done ? 'Open your last report' : 'Finish a run first'; }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.subject-card'), function (card) {
    var id = card.getAttribute('data-subject');
    card.querySelector('.sc-start').addEventListener('click', function () {
      setSubject(id);
      startRun(allIndexes(), true);
    });
    card.querySelector('.sc-review').addEventListener('click', function () {
      setSubject(id);
      show('view-review');
    });
    card.querySelector('.sc-report').addEventListener('click', function () {
      var d = savedFor(id);
      if (!d || !d.finished) return;
      setSubject(id);
      state.active = d.active;
      state.answers = d.answers || {};
      state.i = Math.min(d.i || 0, d.active.length - 1);
      state.streak = d.streak || 0;
      state.best = d.best || 0;
      state.elapsed = d.elapsed || 0;
      state.finished = true;
      show('view-report');
      renderReport();
    });
  });

  /* ---------------- boot ---------------- */
  (function boot() {
    var saved = 'os';
    try { saved = localStorage.getItem('osq-pink-subject') || 'os'; } catch (e) {}
    if (!window.SUBJECTS[saved]) saved = 'os';
    SUBJ = saved; BANK = window.SUBJECTS[saved].questions; TOTAL = BANK.length; KEY = 'osq-nada-pink-' + saved;
    paintSubject(saved);
    var d = load();
    if (d) {
      state.sound = d.sound !== false;
      state.best = d.best || 0;
    }
    $('soundIcon').innerHTML = state.sound ? ICON.soundOn : ICON.soundOff;
    $('btnSound').setAttribute('aria-pressed', String(state.sound));
    resetState();
    refreshResume();
    renderSchedule();
    paintSubjectCards();
  })();
})();

/* ---------------- splash / intro ---------------- */
(function () {
  var sp = document.getElementById('splash');
  if (!sp) return;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var done = false;
  function remove() {
    if (sp.parentNode) sp.parentNode.removeChild(sp);
  }
  function kill() {
    if (done) return;
    done = true;
    setTimeout(remove, reduced ? 40 : 380);
  }
  function skip() {
    if (done) return;
    sp.classList.add('sp-skip');
    kill();
  }
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, skip, { passive: true });
  });
  setTimeout(kill, reduced ? 1700 : 4950);
})();
