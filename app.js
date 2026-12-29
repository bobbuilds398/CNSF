(function () {
  "use strict";

  var CATS = window.QUIZ_CATEGORIES || [];
  var ALL = window.QUIZ_QUESTIONS || [];
  var COUNTS = [10, 20, 40, 0]; // 0 = toutes
  var LEVEL_NAMES = { base: "Bases", avance: "Avancé" };
  var LEVEL_IDS = Object.keys(LEVEL_NAMES);
  var LETTERS = ["1", "2", "3", "4", "5", "6"];

  var GLOSSARY = window.QUIZ_GLOSSARY || {};

  var $ = function (id) { return document.getElementById(id); };

  // ---------- Acronymes : sens entre parenthèses ----------
  function norm(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }
  var acronymRe = (function () {
    var keys = Object.keys(GLOSSARY).sort(function (a, b) { return b.length - a.length; });
    if (!keys.length) return null;
    return new RegExp("(?<![\\p{L}\\p{N}_.\\-/])(" + keys.map(escapeRe).join("|") + ")(?![\\p{L}\\p{N}_\\-/])", "gu");
  })();
  // Le texte donne-t-il déjà le sens de ce sigle juste à côté ?
  // Cas couverts : « Sens complet (SIGLE) », « SIGLE (sens complet) », « SIGLE signifie sens complet ».
  function covers(chunk, meaning) {
    var win = norm(chunk);
    var words = norm(meaning.split(",")[0]).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3; });
    if (!words.length) return false;
    var hits = words.filter(function (w) { return win.indexOf(w) !== -1; }).length;
    return hits / words.length >= 0.6;
  }
  function alreadyExplained(text, index, len, meaning) {
    var before = text.slice(Math.max(0, index - meaning.length - 5), index);
    var after = text.slice(index + len);
    if (/\(\s*$/.test(before) && covers(before, meaning)) return true;
    if (/^\s*(\(|:|=|signifie|désigne|veut dire|est l'acronyme|correspond)/i.test(after) && covers(after.slice(0, 160), meaning)) return true;
    return false;
  }
  // Renvoie un fragment DOM où chaque sigle est suivi de son sens entre parenthèses.
  function withAcronyms(text, q, skip) {
    var frag = document.createDocumentFragment();
    if (!text) return frag;
    if (skip === true || !acronymRe) { frag.appendChild(document.createTextNode(text)); return frag; }
    var local = (q && q.glossary) || {};
    var last = 0;
    text.replace(acronymRe, function (m, key, offset) {
      var meaning = local[key] || GLOSSARY[key];
      if (!meaning || (skip && skip.indexOf(key) !== -1) || alreadyExplained(text, offset, m.length, meaning)) return m;
      frag.appendChild(document.createTextNode(text.slice(last, offset + m.length)));
      var span = document.createElement("span");
      span.className = "acr";
      span.textContent = " (" + meaning + ")";
      frag.appendChild(span);
      last = offset + m.length;
      return m;
    });
    frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }
  function fill(el, text, q, skip) {
    el.textContent = "";
    el.appendChild(withAcronyms(text, q, skip));
  }
  // Dans l'énoncé et les propositions, on ne donne pas le sens quand il serait la réponse.
  function stemSkip(q) {
    return q.no_expand || null;
  }
  // Dans une fiche : même règle, sur tout le texte sauf le code, les schémas et la liste des sigles.
  function expandIn(root) {
    if (!acronymRe) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.parentNode.closest("code, pre, svg, .no-acr")) nodes.push(walker.currentNode);
    }
    nodes.forEach(function (n) { n.parentNode.replaceChild(withAcronyms(n.nodeValue), n); });
  }
  var state = {
    selectedCats: CATS.map(function (c) { return c.id; }),
    level: "tous", // "base", "avance" ou "tous"
    count: 20,
    queue: [],
    index: 0,
    picked: [],
    answered: false,
    results: [], // résultat du premier essai de chaque question : {q, ok, tries}
    byId: {}
  };

  // ---------- Répétition espacée (inspirée d'Anki) ----------
  // Pendant une session : une question ratée revient quelques questions plus tard,
  // jusqu'à ce qu'elle soit réussie.
  // D'un quiz à l'autre : les questions jamais posées passent d'abord. Quelques anciennes
  // erreurs s'y ajoutent, jamais au début. Une question réussie ne revient que lorsqu'il
  // n'y a plus assez de nouvelles.
  var RELEARN_GAP = [3, 5];          // une question ratée revient après 3 à 5 questions
  var INTERVALS = [0, 1, 3, 7, 14, 30]; // délai en jours avant de revoir, selon la boîte
  var DAY = 86400000;

  function loadStats() { return store("reseau-srs") || {}; }
  function saveStats(stats) { store("reseau-srs", stats); }
  // Historique d'une question : n = fois posée, ok et ko = bonnes et mauvaises réponses du
  // premier coup, last = date de la dernière réponse. box vaut 0 si cette réponse était fausse.
  function history(stats, id) {
    var s = stats[id];
    if (!s) return null;
    if (s.n === undefined) { // enregistré avant l'historique : on reconstitue le minimum connu
      s.ok = s.box;
      s.ko = s.box ? 0 : 1;
      s.n = s.ok + s.ko;
      s.last = s.due - INTERVALS[s.box] * DAY;
    }
    return s;
  }
  function recordFirstTry(id, ok) {
    var stats = loadStats();
    var s = history(stats, id) || { box: 0, due: 0, n: 0, ok: 0, ko: 0 };
    s.n++;
    if (ok) s.ok++; else s.ko++;
    s.last = Date.now();
    s.box = ok ? Math.min(s.box + 1, INTERVALS.length - 1) : 0;
    s.due = s.last + INTERVALS[s.box] * DAY;
    stats[id] = s;
    saveStats(stats);
  }
  function plural(n, one, many) { return n + " " + (n > 1 ? many : one); }
  function historyText(s) {
    return "posée " + s.n + " fois, " + plural(s.ok, "bonne réponse", "bonnes réponses") + " et " +
      plural(s.ko, "mauvaise", "mauvaises") + " du premier coup";
  }
  // Questions dont la dernière réponse du premier coup était fausse.
  function missed(pool) {
    var stats = loadStats();
    return pool.filter(function (q) { return stats[q.id] && stats[q.id].box === 0; });
  }

  var OLD_ERRORS = 0.2; // part maximale d'anciennes erreurs dans un quiz
  // Choisit les questions d'un quiz (count = 0 : toutes celles du choix).
  function compose(pool, count, mix) {
    var stats = loadStats(), now = Date.now();
    var order = mix ? shuffle : function (a) { return a.slice(); };
    var fresh = [], errors = [], relapse = [], known = [];
    order(pool).forEach(function (q) {
      var s = history(stats, q.id);
      if (!s) fresh.push(q);
      else if (s.box === 0) errors.push(q);
      else if (s.ko && s.due <= now) relapse.push(q); // ratée autrefois, réussie depuis, à vérifier
      else known.push(q);
    });
    var byAge = function (a, b) { return stats[a.id].last - stats[b.id].last; };
    errors = errors.sort(byAge).concat(relapse.sort(byAge));
    known.sort(byAge);
    var size = count ? Math.min(count, pool.length) : pool.length;
    var old = errors.slice(0, count ? Math.floor(size * OLD_ERRORS) : errors.length);
    var main = fresh.concat(known).slice(0, size - old.length);
    // Choix trop petit pour respecter la limite : on complète avec d'autres erreurs.
    old = errors.slice(0, size - main.length);
    var nbNew = Math.min(fresh.length, main.length);
    var list = main.slice(), start = Math.ceil(main.length / 4);
    old.forEach(function (q) {
      list.splice(start + Math.floor(Math.random() * (list.length - start + 1)), 0, q);
    });
    return { list: list, fresh: nbNew, old: old.length, known: main.length - nbNew };
  }

  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var FICHES = window.QUIZ_FICHES || [];
  var currentFiche = 0;

  function show(name) {
    ["revise", "fiche", "home", "quiz", "result"].forEach(function (s) {
      $("screen-" + s).hidden = s !== name;
    });
    var isMenu = name === "home" || name === "revise";
    $("mode-tabs").hidden = !isMenu;
    $("btn-home").hidden = isMenu || (name === "fiche" && retours.length > 0);
    if (name !== "fiche") { retours = []; showRetour(); }
    $("tab-revise").classList.toggle("active", name === "revise");
    $("tab-test").classList.toggle("active", name === "home");
    if (isMenu) {
      $("progress-label").textContent = "";
      setBar(0);
      store("reseau-mode", name);
    }
    if (name === "home") renderCompletion();
    window.scrollTo(0, 0);
    currentScreen = name;
    saveSession();
  }

  // ---------- Reprise après rechargement ----------
  // Le navigateur d'un téléphone peut recharger la page quand on revient dessus :
  // on garde l'écran, la fiche ouverte, la position de lecture et la session de quiz.
  var currentScreen = "revise";
  var restoring = false;
  function saveSession() {
    if (restoring) return;
    var s = { screen: currentScreen, scroll: window.scrollY || 0 };
    if (currentScreen === "fiche" && FICHES[currentFiche]) {
      s.fiche = FICHES[currentFiche].id;
      s.retours = retours;
    }
    if ((currentScreen === "quiz" || currentScreen === "result") && state.queue.length) {
      s.quiz = {
        queue: state.queue.map(function (it) { return { id: it.q.id, order: it.order, attempt: it.attempt, tag: it.tag }; }),
        index: state.index,
        picked: state.picked,
        answered: state.answered,
        lastOk: state.lastOk,
        comeBack: state.comeBack,
        results: state.results.map(function (r) { return { id: r.q.id, ok: r.ok, tries: r.tries }; }),
        total: state.total,
        mastered: state.mastered,
        doShuffle: state.doShuffle,
        pass: state.pass
      };
      // Gardé à part : on peut quitter le quiz, lire des fiches et le reprendre plus tard.
      if (currentScreen === "quiz") store("reseau-quiz", s.quiz);
    }
    store("reseau-session", s);
  }
  // Remet en mémoire et affiche un quiz enregistré. Renvoie faux s'il n'est plus utilisable.
  function loadQuiz(z, screen) {
    var byId = {};
    ALL.forEach(function (q) { byId[q.id] = q; });
    var ok = z && Array.isArray(z.queue) && z.queue.length &&
      z.queue.every(function (it) { return byId[it.id] && byId[it.id].options.length === it.order.length; }) &&
      z.results.every(function (r) { return byId[r.id]; });
    if (!ok) return false;
    state.queue = z.queue.map(function (it) { return { q: byId[it.id], order: it.order, attempt: it.attempt, tag: it.tag }; });
    state.index = Math.min(z.index, state.queue.length - 1);
    state.results = z.results.map(function (r) { return { q: byId[r.id], ok: r.ok, tries: r.tries }; });
    state.byId = {};
    state.results.forEach(function (r) { state.byId[r.q.id] = r; });
    state.total = z.total;
    state.mastered = z.mastered;
    state.doShuffle = z.doShuffle;
    state.pass = !!z.pass;
    if (screen === "result") { renderResult(); return true; }
    var picked = (z.picked || []).slice();
    show("quiz");
    renderQuestion();
    picked.forEach(function (orig) { togglePick(orig); });
    if (z.answered) {
      state.answered = true;
      state.lastOk = z.lastOk;
      state.comeBack = z.comeBack;
      renderFeedback();
    }
    saveSession();
    return true;
  }
  function resumeQuiz(y) {
    if (!loadQuiz(store("reseau-quiz"))) {
      forgetQuiz();
      renderHome();
      show("home");
      return;
    }
    window.scrollTo(0, y || 0);
  }
  function forgetQuiz() {
    try { localStorage.removeItem("reseau-quiz"); } catch (e) {}
  }
  function restoreSession() {
    var s = store("reseau-session");
    if (!s || !s.screen) return false;
    try {
      restoring = true;
      if (s.screen === "fiche") {
        var i = FICHES.map(function (f) { return f.id; }).indexOf(s.fiche);
        if (i === -1) return false;
        openFiche(i, { retours: Array.isArray(s.retours) ? s.retours : [] });
      } else if ((s.screen === "quiz" || s.screen === "result") && s.quiz) {
        if (!loadQuiz(s.quiz, s.screen)) return false;
      } else if (s.screen === "home") {
        show("home");
      } else {
        show("revise");
      }
    } finally {
      restoring = false;
    }
    currentScreen = s.screen;
    var y = s.scroll || 0;
    window.scrollTo(0, y);
    requestAnimationFrame(function () { window.scrollTo(0, y); saveSession(); });
    return true;
  }
  var scrollTimer = null;
  window.addEventListener("scroll", function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(saveSession, 200);
  }, { passive: true });
  window.addEventListener("pagehide", saveSession);
  document.addEventListener("visibilitychange", function () { if (document.hidden) saveSession(); });

  // ---------- Réviser ----------
  function sectionTitle(id) {
    var c = CATS.filter(function (c) { return c.id === id; })[0];
    return c ? c.title : id;
  }
  function renderFicheList() {
    var box = $("fiche-list");
    box.innerHTML = "";
    var sections = [];
    FICHES.forEach(function (f) { if (sections.indexOf(f.section) === -1) sections.push(f.section); });
    var rank = function (id) { var i = CATS.map(function (c) { return c.id; }).indexOf(id); return i === -1 ? 99 : i; };
    sections.sort(function (x, y) { return rank(x) - rank(y); });
    FICHES.sort(function (x, y) { return rank(x.section) - rank(y.section) || (x.id < y.id ? -1 : 1); });
    sections.forEach(function (sec) {
      var g = document.createElement("div");
      g.className = "fiche-group";
      var h = document.createElement("h2");
      h.appendChild(withAcronyms(sectionTitle(sec)));
      g.appendChild(h);
      FICHES.forEach(function (f, i) {
        if (f.section !== sec) return;
        var b = document.createElement("button");
        b.className = "fiche-link";
        b.appendChild(withAcronyms(f.title));
        if (f.level === "avance") {
          var tag = document.createElement("span");
          tag.className = "level-tag";
          tag.textContent = "Avancé";
          b.appendChild(tag);
        }
        if (f.summary) {
          var sm = document.createElement("small");
          sm.textContent = f.summary;
          b.appendChild(sm);
        }
        b.addEventListener("click", function () { openFiche(i); });
        g.appendChild(b);
      });
      box.appendChild(g);
    });
    if (!FICHES.length) box.textContent = "Aucune fiche pour l'instant.";
  }
  // Schéma lu étape par étape : l'étape en cours ressort, avec son explication dessous.
  function guide(fig) {
    var total = Number(fig.dataset.n), step = 1;
    var nav = document.createElement("div");
    nav.className = "pas-nav";
    function button(label, cls, onClick) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = label; b.className = cls;
      b.addEventListener("click", onClick);
      nav.appendChild(b);
      return b;
    }
    var prev = button("←", "pas-prev", function () { go(step - 1); });
    prev.setAttribute("aria-label", "Étape précédente");
    var next = button("", "pas-next", function () { go(step + 1); });
    var all = button("Tout voir", "pas-all", function () {
      var guided = fig.classList.toggle("guide");
      all.textContent = guided ? "Tout voir" : "Pas à pas";
      prev.hidden = next.hidden = !guided;
    });
    function go(n) {
      step = n;
      Array.prototype.forEach.call(fig.querySelectorAll("[data-s]"), function (e) {
        var s = Number(e.getAttribute("data-s"));
        e.classList.toggle("on", s === step);
        e.classList.toggle("vu", s < step);
      });
      prev.disabled = step === 1;
      next.disabled = step === total;
      next.textContent = "Étape " + step + " / " + total + " →";
    }
    fig.classList.add("guide");
    fig.querySelector(".pas-txt").setAttribute("aria-live", "polite");
    fig.appendChild(nav);
    fig.goTo = go;
    go(1);
  }
  // Endroit d'une fiche où un terme est expliqué : sa définition d'abord, sinon sa première mention.
  function findTerm(root, term) {
    var name = term.split(",")[0];
    var re = new RegExp("(^|[^\\wÀ-ÿ])" + escapeRe(name) + "(s|es)?(?![\\wÀ-ÿ])", GLOSSARY[term] ? "" : "i");
    var start = new RegExp("^(le |la |les |l')?" + escapeRe(name) + "(s|es)?(?![\\wÀ-ÿ/])", "i");
    var best = null, bestScore = 0;
    var textOf = function (el) { // un espace entre deux blocs voisins, pour ne pas coller leurs mots
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), s = [];
      while (w.nextNode()) s.push(w.currentNode.nodeValue);
      return s.join(" ").trim();
    };
    Array.prototype.forEach.call(root.querySelectorAll("h2, h3, li, p, tr, figcaption"), function (el) {
      if (el.closest("details") || !re.test(textOf(el))) return;
      var head = el.querySelector(el.tagName === "TR" ? "td" : "strong");
      var defined = Array.prototype.some.call(el.querySelectorAll("strong"), function (s) { return start.test(s.textContent); });
      var keySentence = el.previousElementSibling && el.previousElementSibling.tagName === "H1";
      var score = 1;
      if (/^H[23]$/.test(el.tagName)) score = start.test(el.textContent) ? 3 : 1.5;
      else if (head && start.test(head.textContent) && (el.tagName === "TR" || el.tagName === "LI" && el.textContent.indexOf(head.textContent) === 0)) score = 5;
      else if (keySentence) score = 2;
      else if (defined) score = 4;
      if (score > bestScore) { best = el; bestScore = score; }
    });
    return best || Array.prototype.filter.call(root.querySelectorAll("figure"), function (f) { return re.test(f.textContent); })[0] || null;
  }
  // Écrans d'où l'on vient par un lien, du plus ancien au plus récent :
  // { quiz: true, y } pour une question, { id, y } pour une fiche.
  var retours = [];
  function showRetour() {
    var r = retours[retours.length - 1];
    $("btn-retour").hidden = !r;
    $("app-title").hidden = !!r;
    if (r) $("btn-retour").textContent = "← " + (r.quiz ? "Retour au quiz" : "Retour aux acronymes");
  }
  function ficheIndex(id) { return FICHES.map(function (f) { return f.id; }).indexOf(id); }
  function followLink(id, term) {
    var i = ficheIndex(id);
    if (i === -1) return;
    openFiche(i, { term: term, retours: retours.concat({ id: FICHES[currentFiche].id, y: window.scrollY || 0 }) });
  }
  function openQuestionFiche() {
    var q = state.queue[state.index].q;
    openFiche(ficheIndex(q.fiche), { term: q.fiche_terme, retours: [{ quiz: true, y: window.scrollY || 0 }] });
  }
  function goBack() {
    var r = retours[retours.length - 1];
    if (r.quiz) { resumeQuiz(r.y); return; }
    openFiche(ficheIndex(r.id), { retours: retours.slice(0, -1) });
    window.scrollTo(0, r.y);
  }
  // opts.term : terme à montrer ; opts.retours : écrans où le bouton de retour ramène.
  function openFiche(i, opts) {
    var term = opts && opts.term;
    retours = (opts && opts.retours) || [];
    showRetour();
    currentFiche = i;
    var f = FICHES[i];
    fill($("f-section"), sectionTitle(f.section) + (f.level === "avance" ? " · Avancé" : ""));
    $("f-body").innerHTML = f.html; // HTML généré par tools/build.py à partir des fichiers fiches/*.md
    Array.prototype.forEach.call($("f-body").querySelectorAll("table"), function (t) {
      var w = document.createElement("div");
      w.className = "table-wrap";
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
    Array.prototype.forEach.call($("f-body").querySelectorAll("a[href^='http']"), function (a) {
      a.target = "_blank"; a.rel = "noopener";
    });
    Array.prototype.forEach.call($("f-body").querySelectorAll("a.vers"), function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        followLink(a.getAttribute("href").slice(1), a.dataset.terme);
      });
    });
    var target = term ? findTerm($("f-body"), term) : null;
    expandIn($("f-body"));
    Array.prototype.forEach.call($("f-body").querySelectorAll(".pas"), guide);
    $("btn-fiche-prev").disabled = i === 0;
    $("btn-fiche-next").disabled = i === FICHES.length - 1;
    show("fiche");
    $("progress-label").textContent = (i + 1) + " / " + FICHES.length;
    setBar((i + 1) / FICHES.length);
    if (target) {
      var fig = target.closest(".pas");
      if (fig && target.dataset.s) fig.goTo(Number(target.dataset.s));
      target.classList.add("cible");
      target.scrollIntoView({ block: "center" });
    }
  }

  // ---------- Score de complétion ----------
  function renderCompletion() {
    var stats = loadStats();
    var acquired = function (q) { return stats[q.id] && stats[q.id].box > 0; };
    var n = ALL.filter(acquired).length;
    $("c-score").textContent = n + " / " + ALL.length + " questions acquises (" + Math.round(n / ALL.length * 100) + " %)";
    var seen = ALL.filter(function (q) { return stats[q.id]; }).length;
    $("c-seen").textContent = plural(ALL.length - seen, "question jamais posée", "questions jamais posées") + ", " +
      plural(seen - n, "à revoir", "à revoir") + ".";
    renderHistory();
    $("c-bar").style.width = (n / ALL.length * 100) + "%";
    var ul = $("c-detail");
    ul.innerHTML = "";
    CATS.forEach(function (c) {
      var qs = ALL.filter(function (q) { return q.category === c.id; });
      if (!qs.length) return;
      var li = document.createElement("li");
      var a = document.createElement("span");
      a.appendChild(withAcronyms(c.title));
      var b = document.createElement("span");
      b.textContent = qs.filter(acquired).length + " / " + qs.length;
      li.appendChild(a); li.appendChild(b);
      ul.appendChild(li);
    });
  }
  var resetTimer = null;
  function resetCompletion() {
    var btn = $("btn-reset");
    if (!resetTimer) {
      btn.textContent = "Confirmer la remise à zéro";
      resetTimer = setTimeout(function () { btn.textContent = "Remettre à zéro"; resetTimer = null; }, 4000);
      return;
    }
    clearTimeout(resetTimer); resetTimer = null;
    btn.textContent = "Remettre à zéro";
    try { localStorage.removeItem("reseau-srs"); localStorage.removeItem("reseau-best"); } catch (e) {}
    renderCompletion();
    updateStart();
  }

  // Liste des questions déjà posées, les erreurs d'abord, puis les plus récentes.
  function renderHistory() {
    var ul = $("history-list");
    ul.innerHTML = "";
    if (!$("history").open) return;
    var stats = loadStats();
    ALL.filter(function (q) { return history(stats, q.id); }).sort(function (a, b) {
      var x = stats[a.id], y = stats[b.id];
      return (x.box > 0) - (y.box > 0) || y.last - x.last;
    }).forEach(function (q) {
      var s = stats[q.id];
      var li = document.createElement("li");
      var p = document.createElement("div");
      p.appendChild(withAcronyms(q.question, q, stemSkip(q)));
      var d = document.createElement("div");
      d.className = s.box ? "hist-ok" : "hist-ko";
      d.textContent = "Dernière réponse " + (s.box ? "juste" : "fausse") + ", le " + new Date(s.last).toLocaleDateString("fr-FR") + ".";
      var h = document.createElement("div");
      h.className = "muted";
      h.textContent = "Question " + historyText(s) + ".";
      li.appendChild(p); li.appendChild(d); li.appendChild(h);
      ul.appendChild(li);
    });
    if (!ul.children.length) ul.textContent = "Aucune question posée pour l'instant.";
  }

  // Questions des catégories et du niveau choisis.
  function selection() {
    return ALL.filter(function (q) {
      return state.selectedCats.indexOf(q.category) !== -1 && (state.level === "tous" || q.level === state.level);
    });
  }

  function setBar(ratio) { $("progress-bar").style.width = Math.round(ratio * 100) + "%"; }

  // ---------- Accueil ----------
  function renderHome() {
    var paused = store("reseau-quiz");
    $("resume-box").hidden = !paused;
    if (paused) {
      $("resume-text").textContent = paused.mastered + " / " + paused.total + " acquises. Tu reprendras à la question où tu t'es arrêté, avec tes réponses.";
    }
    resetStart();
    var saved = store("reseau-prefs");
    if (saved && Array.isArray(saved.cats)) {
      state.selectedCats = saved.cats.filter(function (id) {
        return CATS.some(function (c) { return c.id === id; });
      });
      // Une catégorie ajoutée depuis la dernière visite est cochée d'office.
      if (Array.isArray(saved.known)) {
        CATS.forEach(function (c) { if (saved.known.indexOf(c.id) === -1) state.selectedCats.push(c.id); });
      } else state.selectedCats = CATS.map(function (c) { return c.id; });
      if (typeof saved.count === "number") state.count = saved.count;
      if (saved.level === "tous" || LEVEL_NAMES[saved.level]) state.level = saved.level;
    }
    var list = $("category-list");
    list.innerHTML = "";
    CATS.forEach(function (c) {
      var n = ALL.filter(function (q) { return q.category === c.id && (state.level === "tous" || q.level === state.level); }).length;
      var label = document.createElement("label");
      label.className = "card";
      var box = document.createElement("input");
      box.type = "checkbox";
      box.checked = state.selectedCats.indexOf(c.id) !== -1;
      box.addEventListener("change", function () {
        if (box.checked) state.selectedCats.push(c.id);
        else state.selectedCats = state.selectedCats.filter(function (x) { return x !== c.id; });
        savePrefs();
        renderLevels();
        label.classList.toggle("selected", box.checked);
        updateStart();
      });
      label.classList.toggle("selected", box.checked);
      var txt = document.createElement("div");
      txt.innerHTML = "<strong></strong><span></span>";
      fill(txt.lastChild, n + (n > 1 ? " questions. " : " question. ") + c.description);
      fill(txt.firstChild, c.title);
      label.appendChild(box);
      label.appendChild(txt);
      list.appendChild(label);
    });

    renderLevels();

    var chips = $("count-list");
    chips.innerHTML = "";
    COUNTS.forEach(function (n) {
      var b = document.createElement("button");
      b.className = "chip" + (state.count === n ? " selected" : "");
      b.textContent = n === 0 ? "Toutes" : String(n);
      b.addEventListener("click", function () {
        state.count = n;
        Array.prototype.forEach.call(chips.children, function (el) { el.classList.remove("selected"); });
        b.classList.add("selected");
        updateStart();
      });
      chips.appendChild(b);
    });

    updateStart();
  }

  // Deux cases à cocher : bases, avancé, ou les deux.
  function renderLevels() {
    var levels = $("level-list");
    levels.innerHTML = "";
    LEVEL_IDS.forEach(function (id) {
      var on = state.level === "tous" || state.level === id;
      var n = ALL.filter(function (q) { return q.level === id && state.selectedCats.indexOf(q.category) !== -1; }).length;
      var b = document.createElement("button");
      b.className = "chip" + (on ? " selected" : "");
      b.textContent = (on ? "✓ " : "") + LEVEL_NAMES[id] + " (" + n + ")";
      b.setAttribute("aria-pressed", String(on));
      b.addEventListener("click", function () {
        var other = LEVEL_IDS.filter(function (x) { return x !== id; })[0];
        if (on && state.level !== "tous") return; // au moins un niveau reste coché
        state.level = on ? other : "tous";
        savePrefs();
        renderHome();
      });
      levels.appendChild(b);
    });
  }

  function updateStart() {
    var pool = selection();
    $("btn-start").disabled = pool.length === 0;
    $("pool-size").textContent = pool.length ? pool.length + (pool.length > 1 ? " questions correspondent" : " question correspond") + " à ton choix." : "Aucune question ne correspond à ton choix.";
    var c = compose(pool, state.count, true);
    var parts = [];
    if (c.fresh) parts.push(plural(c.fresh, "nouvelle question", "nouvelles questions"));
    if (c.old) parts.push(plural(c.old, "ancienne erreur", "anciennes erreurs"));
    if (c.known) parts.push(plural(c.known, "question déjà réussie", "questions déjà réussies"));
    $("mix").textContent = parts.length ? "Ton prochain quiz : " + parts.join(", ") + "." : "";
    var nbMissed = missed(ALL).length;
    $("pass-box").hidden = !nbMissed;
    $("pass-text").textContent = plural(nbMissed, "question n'a pas été trouvée", "questions n'ont pas été trouvées") +
      " du premier coup la dernière fois, toutes catégories confondues.";
    var best = store("reseau-best");
    var lines = [];
    if (best) lines.push("Dernier score : " + best.score + " / " + best.total + " (" + best.date + ").");
    $("best-score").textContent = lines.join(" ");
  }

  // Un quiz commencé ne se remplace qu'après confirmation.
  var startTimer = null, startAsked = null;
  function resetStart() {
    clearTimeout(startTimer); startTimer = startAsked = null;
    $("btn-start").textContent = store("reseau-quiz") ? "Commencer un nouveau quiz" : "Commencer";
    $("btn-pass").textContent = "Faire la passe finale";
  }
  function askStart(btn, go) {
    if (store("reseau-quiz") && startAsked !== btn) {
      resetStart();
      startAsked = btn;
      btn.textContent = "Confirmer : remplacer le quiz commencé";
      startTimer = setTimeout(resetStart, 4000);
      return;
    }
    resetStart();
    go();
  }

  function savePrefs() {
    store("reseau-prefs", {
      cats: state.selectedCats, count: state.count, level: state.level,
      known: CATS.map(function (c) { return c.id; })
    });
  }

  // Sans argument : nouveau quiz. Avec une liste : passe finale sur ces questions.
  function start(questions) {
    savePrefs();
    var doShuffle = $("opt-shuffle").checked;
    state.doShuffle = doShuffle;
    state.pass = !!questions;
    var pool = !questions ? compose(selection(), state.count, doShuffle).list : doShuffle ? shuffle(questions) : questions;
    state.queue = pool.map(function (q) { return makeItem(q, 1); });
    state.index = 0;
    state.results = [];
    state.byId = {};
    state.total = pool.length;
    state.mastered = 0;
    if (!state.queue.length) return;
    show("quiz");
    renderQuestion();
  }

  function makeItem(q, attempt) {
    var order = q.options.map(function (_, i) { return i; });
    if (state.doShuffle) order = shuffle(order);
    // Étiquette fixée au tirage : elle décrit ce qui était connu avant ce quiz.
    var past = loadStats()[q.id];
    var tag = attempt > 1 ? "À revoir" : !past ? "Nouvelle" : past.ko || !past.box ? "Ancienne erreur" : "Déjà réussie";
    return { q: q, order: order, attempt: attempt, tag: tag };
  }

  function updateProgress(extra) {
    var left = state.queue.length - state.index - (extra || 0);
    $("progress-label").textContent = state.mastered + " / " + state.total + " acquises";
    setBar(state.mastered / state.total);
    return left;
  }

  // ---------- Question ----------
  function renderQuestion() {
    var item = state.queue[state.index];
    var q = item.q;
    state.picked = [];
    state.answered = false;
    state.lastOk = null;
    state.comeBack = "";
    updateProgress();
    fill($("q-theme"), (item.tag ? item.tag + " · " : "") + LEVEL_NAMES[q.level] + " · " + (q.theme || ""), q, stemSkip(q));
    fill($("q-text"), q.question, q, stemSkip(q));
    $("q-figure").innerHTML = q.figure || ""; // SVG du dépôt, inséré par tools/build.py
    $("q-figure").hidden = !q.figure;
    $("q-code").textContent = q.code || "";
    $("q-code").hidden = !q.code;
    $("q-multi").hidden = q.answers.length < 2 || /plusieurs réponses/i.test(q.question);
    var ol = $("q-options");
    ol.innerHTML = "";
    item.order.forEach(function (orig, pos) {
      var li = document.createElement("li");
      li.className = "option";
      li.setAttribute("role", "button");
      li.setAttribute("aria-pressed", "false");
      li.tabIndex = 0;
      li.dataset.orig = orig;
      li.innerHTML = '<span class="num"></span><span class="body"><span class="label"></span></span>';
      li.querySelector(".num").textContent = LETTERS[pos];
      fill(li.querySelector(".label"), q.options[orig], q, stemSkip(q));
      var toggle = function () { togglePick(orig); };
      li.addEventListener("click", toggle);
      li.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
      ol.appendChild(li);
    });
    $("q-feedback").hidden = true;
    $("btn-validate").hidden = false;
    $("btn-validate").disabled = true;
    $("btn-next").hidden = true;
    window.scrollTo(0, 0);
    saveSession();
  }

  function togglePick(orig) {
    if (state.answered) return;
    var li = $("q-options").querySelector('[data-orig="' + orig + '"]');
    if (!li) return;
    var k = state.picked.indexOf(orig);
    if (k === -1) state.picked.push(orig); else state.picked.splice(k, 1);
    li.classList.toggle("picked", k === -1);
    li.setAttribute("aria-pressed", String(k === -1));
    $("btn-validate").disabled = state.picked.length === 0;
    saveSession();
  }

  function validate() {
    var item = state.queue[state.index];
    var q = item.q;
    state.answered = true;
    var ok = q.answers.length === state.picked.length &&
      q.answers.every(function (a) { return state.picked.indexOf(a) !== -1; });
    if (item.attempt === 1) {
      var r = { q: q, ok: ok, tries: 1 };
      state.results.push(r);
      state.byId[q.id] = r;
      recordFirstTry(q.id, ok);
    } else {
      state.byId[q.id].tries = item.attempt;
    }
    var comeBack = "";
    if (ok) {
      state.mastered++;
    } else {
      // Remet la question un peu plus loin dans la file, avec les propositions remélangées.
      var gap = RELEARN_GAP[0] + Math.floor(Math.random() * (RELEARN_GAP[1] - RELEARN_GAP[0] + 1));
      var pos = Math.min(state.index + 1 + gap, state.queue.length);
      state.queue.splice(pos, 0, makeItem(q, item.attempt + 1));
      var after = pos - state.index - 1;
      comeBack = after > 0
        ? "Cette question reviendra dans " + after + (after > 1 ? " questions." : " question.")
        : "Cette question va revenir tout de suite.";
    }
    state.lastOk = ok;
    state.comeBack = comeBack;
    renderFeedback();
    saveSession();
  }

  // Affiche la correction de la question courante (après validation ou après une reprise).
  function renderFeedback() {
    var q = state.queue[state.index].q;
    var ok = state.lastOk, comeBack = state.comeBack || "";
    Array.prototype.forEach.call($("q-options").children, function (li) {
      var orig = Number(li.dataset.orig);
      var isAns = q.answers.indexOf(orig) !== -1;
      var isPicked = state.picked.indexOf(orig) !== -1;
      li.classList.add("locked");
      li.classList.remove("picked");
      var tag = "";
      if (isAns && isPicked) { li.classList.add("correct"); tag = "Bonne réponse"; }
      else if (isAns) { li.classList.add("missed"); tag = "Bonne réponse non cochée"; }
      else if (isPicked) { li.classList.add("wrong"); tag = "Mauvaise réponse"; }
      var body = li.querySelector(".body");
      if (tag) {
        var t = document.createElement("span");
        t.className = "tag why";
        t.textContent = tag;
        body.insertBefore(t, body.firstChild);
      }
      var why = (q.options_explanations || [])[orig];
      if (why) {
        var w = document.createElement("span");
        w.className = "why";
        w.appendChild(withAcronyms(why, q));
        body.appendChild(w);
      }
    });

    var v = $("q-verdict");
    v.textContent = ok ? "Bonne réponse" : "Pas tout à fait";
    v.className = "verdict " + (ok ? "ok" : "ko");
    fill($("q-explanation"), q.explanation || "", q);
    fill($("q-source"), q.source ? "Source : " + q.source : "", q);
    var past = history(loadStats(), q.id);
    $("q-history").textContent = past ? "Historique : " + historyText(past) + "." : "";
    $("q-again").textContent = comeBack;
    $("q-again").hidden = !comeBack;
    $("q-feedback").hidden = false;
    $("btn-validate").hidden = true;
    $("btn-next").hidden = false;
    $("btn-next").textContent = state.index + 1 < state.queue.length ? "Question suivante" : "Voir le résultat";
    updateProgress();
  }

  function next() {
    state.index++;
    if (state.index < state.queue.length) renderQuestion();
    else renderResult();
  }

  // ---------- Résultat ----------
  function renderResult() {
    var good = state.results.filter(function (r) { return r.ok; }).length;
    var total = state.results.length;
    $("r-score").textContent = good + " / " + total;
    $("r-detail").textContent = Math.round((good / total) * 100) + " % de réussite du premier coup. Toutes les questions ratées ont été reposées jusqu'à être réussies.";
    if (!restoring && !state.pass) store("reseau-best", { score: good, total: total, date: new Date().toLocaleDateString("fr-FR") });
    var wrong = state.results.filter(function (r) { return !r.ok; });
    var ol = $("r-wrong");
    ol.innerHTML = "";
    wrong.forEach(function (r) {
      var li = document.createElement("li");
      var p = document.createElement("div");
      p.appendChild(withAcronyms(r.q.question, r.q, stemSkip(r.q)));
      var a = document.createElement("div");
      a.className = "ans";
      var t = document.createElement("div");
      t.className = "muted";
      t.textContent = "Réussie au " + (r.tries === 2 ? "2e" : r.tries + "e") + " essai";
      a.appendChild(withAcronyms("Réponse : " + r.q.answers.map(function (i) { return r.q.options[i]; }).join(" ; "), r.q, stemSkip(r.q)));
      li.appendChild(p);
      li.appendChild(a);
      li.appendChild(t);
      ol.appendChild(li);
    });
    $("r-wrong-title").hidden = wrong.length === 0;
    $("btn-retry-wrong").hidden = wrong.length === 0;
    $("btn-retry-wrong").textContent = "Passe finale : refaire " + (wrong.length > 1 ? "les " + wrong.length + " questions ratées" : "la question ratée") + " du premier coup";
    show("result");
    forgetQuiz();
    $("progress-label").textContent = "Terminé";
    setBar(1);
  }

  // ---------- Événements ----------
  $("btn-start").addEventListener("click", function () { askStart(this, function () { start(); }); });
  $("btn-pass").addEventListener("click", function () { askStart(this, function () { start(missed(ALL)); }); });
  $("history").addEventListener("toggle", renderHistory);
  $("btn-resume").addEventListener("click", function () { resumeQuiz(); });
  $("btn-quit").addEventListener("click", function () { renderHome(); show("home"); });
  $("btn-q-fiche").addEventListener("click", openQuestionFiche);
  $("btn-validate").addEventListener("click", validate);
  $("btn-next").addEventListener("click", next);
  $("btn-home").addEventListener("click", function () {
    if (!$("screen-fiche").hidden) { show("revise"); return; }
    renderHome(); show("home");
  });
  $("tab-revise").addEventListener("click", function () { show("revise"); });
  $("tab-test").addEventListener("click", function () { renderHome(); show("home"); });
  $("btn-fiche-prev").addEventListener("click", function () { if (currentFiche > 0) openFiche(currentFiche - 1, { retours: retours }); });
  $("btn-fiche-next").addEventListener("click", function () { if (currentFiche < FICHES.length - 1) openFiche(currentFiche + 1, { retours: retours }); });
  $("btn-retour").addEventListener("click", goBack);
  $("btn-reset").addEventListener("click", resetCompletion);
  $("btn-restart").addEventListener("click", function () { renderHome(); show("home"); });
  $("btn-retry-wrong").addEventListener("click", function () {
    start(state.results.filter(function (r) { return !r.ok; }).map(function (r) { return r.q; }));
  });

  renderHome();
  renderFicheList();
  if (!restoreSession()) show(store("reseau-mode") === "home" ? "home" : "revise");
})();
