(function () {
  "use strict";

  const LESSONS = window.LESSONS || [];
  const WYKLADY = window.WYKLADY || [];
  const PORADNIKI = window.PORADNIKI || [];
  // Dwie wersje językowe strony: polska w katalogu głównym, angielska w en/ (własne index.html i content/).
  // Trasy (#/lekcja/…, #/wyklad/…) i id są wspólne, dlatego postęp i przełącznik języka działają w obu.
  const EN = document.documentElement.lang === "en";
  const tr = (pl, en) => (EN ? en : pl);
  const lname = id => id.replace("_cd", tr(" (cd.)", " (cont.)"));
  const LANG_NAMES = { c: "C", py: "Python", java: "Java", cpp: "C++", kt: "Kotlin" };
  const HL = { c: "c", py: "python", java: "java", cpp: "cpp", kt: "kotlin" };
  const isOop = l => l && l.track === "oop";
  const view = document.getElementById("view");
  const pad = n => String(n).padStart(2, "0");

  // ---------- preferencje (tylko dla wygody, w przeglądarce studenta) ----------
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem("ktr:" + key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("ktr:" + key, JSON.stringify(value)); } catch (e) { /* brak storage */ }
    }
  };
  let lang = store.get("lang", "both");
  let done = new Set(store.get("done", []));
  // „fs2”: rozmiar kodu w zwykłym widoku. Stary klucz „fs” pomijamy – wcześniejsze wersje
  // zapisywały w nim też powiększenie z pełnego ekranu (do 22 px).
  let codeFs = Math.max(11, Math.min(18, store.get("fs2", 13)));
  let lastSearch = "";
  let cheatTrack = "all";

  // ---------- ikony ----------
  const svg = d => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    expand: svg('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
    shrink: svg('<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>'),
    copy: svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
    check: svg('<path d="M20 6 9 17l-5-5"/>'),
    dock: svg('<path d="M15 18l-6-6 6-6"/>'),
    compare: svg('<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>'),
    swap: svg('<path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3"/>'),
    warn: svg('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>'),
    code: svg('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
    layers: svg('<path d="m12 2 10 5-10 5L2 7l10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>')
  };

  // ---------- motyw ----------
  const sysDark = () => window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = () => (document.documentElement.dataset.theme || (sysDark() ? "dark" : "light")) === "dark";
  function applyTheme() {
    const dark = isDark();
    document.getElementById("hl-light").disabled = dark;
    document.getElementById("hl-dark").disabled = !dark;
    const b = document.getElementById("theme-toggle");
    b.innerHTML = dark ? ICON.sun : ICON.moon;
    b.title = dark ? tr("Jasny motyw", "Light theme") : tr("Ciemny motyw", "Dark theme");
  }
  // ---------- pomoc ----------
  const help = document.getElementById("help");
  const openHelp = () => { help.hidden = false; document.body.classList.add("help-open"); document.getElementById("help-close").focus(); };
  const closeHelp = () => { help.hidden = true; document.body.classList.remove("help-open"); };
  document.getElementById("help-btn").addEventListener("click", openHelp);
  document.getElementById("help-close").addEventListener("click", closeHelp);
  help.addEventListener("click", e => { if (e.target === help) closeHelp(); });
  document.addEventListener("keydown", e => {
    if (!help.hidden && e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); closeHelp(); return; }
    const t = e.target, typing = t.closest && t.closest("input, textarea, [contenteditable], .CodeMirror");
    if (e.key === "?" && !typing && !e.metaKey && !e.ctrlKey) { e.preventDefault(); help.hidden ? openHelp() : closeHelp(); }
  }, true);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const t = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    store.set("theme", t);
    applyTheme();
    route();          // Playground dobiera motyw przy tworzeniu edytora
  });

  // ---------- pomocnicze ----------
  const esc = s => String(s).replace(/[&<>"']/g, ch =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  // polska typografia: jednoliterowy spójnik lub przyimek nie zostaje na końcu wiersza
  // (dwa przebiegi, bo sąsiednie spójniki, np. „i w domu”, dzielą spację)
  const SIEROTKA = /(^|[\s(„"])([aiouwzAIOUWZ]) +/g;
  const sierotki = s => EN ? s : s.replace(SIEROTKA, "$1$2\u00a0").replace(SIEROTKA, "$1$2\u00a0");
  // `kod` -> <code>kod</code>, reszta escapowana; twarde spacje tylko poza kodem
  const inline = s => String(s).split("`").map((part, i) =>
    i % 2 ? `<code>${esc(part)}</code>` : esc(sierotki(part))).join("");
  const langsShown = () => (lang === "both" ? ["c", "py"] : [lang]);
  const setFs = v => {
    codeFs = Math.max(11, Math.min(18, v));
    store.set("fs2", codeFs);
    document.documentElement.style.setProperty("--code-fs", codeFs + "px");
    document.querySelectorAll(".fs").forEach(e => { e.textContent = codeFs + "px"; });
    refreshEditors();
  };
  // Pełny ekran: czcionka kodu i wyniku dopasowana do miejsca (rzutnik), A−/A+ dodaje poprawkę
  let focusDelta = store.get("fsFocus", 0);
  const stepFs = d => {
    if (focus) { focusDelta = Math.max(-12, Math.min(24, focusDelta + d)); store.set("fsFocus", focusDelta); fitFocus(); }
    else setFs(codeFs + d);
  };
  function visibleLines(box) {
    const dom = box.querySelectorAll(".CodeMirror-line");
    if (dom.length) return Array.from(dom, d => d.textContent);
    const pre = box.querySelector("pre");
    return pre ? pre.textContent.replace(/\n$/, "").split("\n") : [];
  }
  let fitted = 0;
  function fitFocus() {
    if (!focus) return;
    const el = focus.el, bottom = el.getBoundingClientRect().bottom;
    let boxes;
    if (focus.kind === "code") {
      boxes = Array.from(el.querySelectorAll(".compare-grid > .panel:not(.docked) .panel-body"))
        .map(b => ({ b, extra: b.closest(".panel").dataset.key === "kt" ? 6 : 0 }));  // miejsce na wynik pod kodem
    } else {
      const area = el.querySelector(".code-area") || el.querySelector(".extra-code pre") || el.querySelector(".panel-body");
      const below = area && area.closest(".executable-fragment") && getComputedStyle(area.closest(".executable-fragment")).display !== "grid";
      boxes = area ? [{ b: area, extra: below ? 6 : 0 }] : [];
    }
    let fs = 40;
    boxes.forEach(({ b, extra }) => {
      const lines = visibleLines(b.closest(".panel, .editor-frame, .extra-code") || b);
      if (!lines.length) return;
      const r = b.getBoundingClientRect();
      const w = r.width - 56, h = bottom - r.top - 40;
      const maxLen = Math.max(24, ...lines.map(x => x.length));
      const byWidth = w / (maxLen * 0.61), byHeight = h / ((lines.length + extra) * 1.6);
      // najważniejsze, żeby wiersze się mieściły; długi kod może się przewijać w pionie, ale nie poniżej 16 px
      fs = Math.min(fs, byHeight >= byWidth ? byWidth : Math.max(byHeight, Math.min(byWidth, 16)));
    });
    const auto = Math.max(12, Math.min(36, Math.floor(fs)));
    const size = Math.max(10, Math.min(48, auto + focusDelta));
    el.style.setProperty("--code-fs", size + "px");
    document.documentElement.style.setProperty("--hint-fs", size + "px");   // lista podpowiedzi jest poza ramką
    el.querySelectorAll(".fs").forEach(e => { e.textContent = size + "px"; e.title = `${tr("dopasowane do ekranu", "fitted to the screen")}: ${auto}px, ${tr("poprawka", "adjustment")}: ${focusDelta > 0 ? "+" : ""}${focusDelta}`; });
    if (size !== fitted) { fitted = size; refreshEditors(); }
  }
  window.addEventListener("resize", e => { if (e.isTrusted && focus) fitFocus(); });

  // CodeMirror w Playground musi przeliczyć wymiary po zmianie rozmiaru ramki lub czcionki
  function refreshEditors() {
    setTimeout(() => {
      document.querySelectorAll(".CodeMirror").forEach(cm => { if (cm.CodeMirror) cm.CodeMirror.refresh(); });
      window.dispatchEvent(new Event("resize"));
    }, 30);
  }

  function ktBlock(code, extraAttrs) {
    return `<div class="kt-host"><div class="kt-run" theme="${isDark() ? "darcula" : "idea"}" ` +
      `match-brackets="true" auto-indent="true" data-autocomplete="true" ${extraAttrs || ""}>${esc(code)}</div></div>`;
  }

  // Fallback: Playground niedostępny (offline, błąd) — pokaż kod statycznie z kolorowaniem
  function staticKotlin(n) {
    if (!n.isConnected || n.getAttribute("data-kotlin-playground-initialized") === "true") return;
    const pre = document.createElement("pre");
    pre.innerHTML = `<code class="language-kotlin">${esc(n.textContent)}</code>`;
    n.replaceWith(pre);
    if (window.hljs) window.hljs.highlightElement(pre.firstChild);
  }

  // Sprawdzenie, czy serwer kompilacji jest osiągalny (np. strona otwarta jako plik lokalny)
  let serverCheck = null;
  function checkServer() {
    if (serverCheck) return;
    serverCheck = fetch("https://api.kotlinlang.org/versions")
      .then(r => { if (!r.ok) throw new Error(r.status); })
      .catch(() => {
        const b = document.createElement("div");
        b.className = "offline-banner";
        b.innerHTML = tr("Nie można połączyć się z serwerem kompilacji Kotlina, więc kod nie da się uruchomić " +
          "(przycisk ▶ nie pojawi się w edytorze). Otwórz stronę przez adres http(s), np. z GitHub Pages, " +
          "a nie jako plik z dysku, i sprawdź połączenie z internetem.",
          "Cannot connect to the Kotlin compilation server, so the code cannot be run " +
          "(the ▶ button will not appear in the editor). Open the page through an http(s) address, e.g. from GitHub Pages, " +
          "not as a file from disk, and check your internet connection.");
        document.querySelector(".topbar").after(b);
      });
  }

  function mountPlaygrounds(root) {
    checkServer();
    const nodes = Array.from(root.querySelectorAll(".kt-run"));
    if (!nodes.length) return;
    if (typeof window.KotlinPlayground !== "function") { nodes.forEach(staticKotlin); return; }
    // Playground przyjmuje pojedynczy Node albo selektor (NodeList ma w v1 błąd),
    // a obiekt opcji musi być przekazany jawnie.
    nodes.forEach(n => {
      try {
        Promise.resolve(window.KotlinPlayground(n, {}))
          .catch(err => { console.error(err); staticKotlin(n); });
      } catch (err) {
        console.error(err);
        staticKotlin(n);
      }
    });
  }

  function highlight(root) {
    if (!window.hljs) return;
    root.querySelectorAll("pre code[class^='language-']").forEach(el => window.hljs.highlightElement(el));
  }

  // kopiowanie: dla Kotlina bieżąca treść edytora (z poprawkami studenta)
  function copyFrom(btn, fallback) {
    const host = btn.closest(".panel, .editor-frame");
    const cm = host && host.querySelector(".CodeMirror");
    const text = cm && cm.CodeMirror ? cm.CodeMirror.getValue() : fallback;
    const ok = () => { btn.innerHTML = ICON.check; setTimeout(() => { btn.innerHTML = ICON.copy; }, 1200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, () => {});
  }

  // ---------- nawigacja ----------
  function renderSidebar(activeId) {
    const item = l =>
      `<li><a href="#/lekcja/${l.id}" class="${l.id === activeId ? "active" : ""} ${done.has(l.id) ? "done" : ""}">` +
      `<span class="num">${pad(LESSONS.indexOf(l) + 1)}</span><span>${esc(l.title)}</span></a></li>`;
    const syntax = LESSONS.filter(l => !isOop(l)), oop = LESSONS.filter(isOop);
    const count = n => EN ? `${n} ${n === 1 ? "lesson" : "lessons"}` : `${n} ${n === 1 ? "lekcja" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? "lekcje" : "lekcji"}`;
    document.getElementById("lesson-list").innerHTML =
      `<li class="group">${tr("Składnia", "Syntax")} <small>${count(syntax.length)}</small></li>${syntax.map(item).join("")}` +
      (oop.length ? `<li class="group">${tr("Obiektowo", "Objects")} <small>${count(oop.length)}</small></li>${oop.map(item).join("")}` : "") +
      (PORADNIKI.length ? `<li class="group">${tr("Poradniki", "Guides")}</li>` + PORADNIKI.map(g =>
        `<li><a href="#/poradnik/${g.id}" class="${activeId === "poradnik:" + g.id ? "active" : ""}"><span class="num">§</span><span>${esc(g.title)}</span></a></li>`).join("") : "") +
      (WYKLADY.length ? `<li class="group">${tr("Przykłady z wykładów", "Lecture examples")}</li>` + WYKLADY.map(w =>
        `<li><a href="#/wyklad/${w.id}" class="${activeId === "wyklad:" + w.id ? "active" : ""}"><span class="num">${esc(w.id.replace("_cd", "+"))}</span><span>${tr("Wykład", "Lecture")} ${esc(lname(w.id))}</span></a></li>`).join("") : "");
    const a = document.querySelector(".sidebar a.active");
    if (a && a.scrollIntoView && window.innerWidth > 860) a.scrollIntoView({ block: "nearest" });
  }

  function setMode(mode) {
    document.querySelectorAll(".modes a").forEach(a => a.classList.toggle("active", a.dataset.mode === mode));
  }

  function setLangButtons() {
    document.querySelectorAll(".compare button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  }

  // ---------- tryb pełnoekranowy ----------
  let focus = null;   // { kind: "code" | "exercise", el, keys, visible:Set, weights:{} }
  const backdrop = document.createElement("div");
  backdrop.className = "focus-backdrop";
  document.body.appendChild(backdrop);
  backdrop.addEventListener("click", () => closeFocus());

  function openCodeFocus(zone, visibleKeys) {
    if (focus) closeFocus();
    const keys = Array.from(zone.querySelectorAll(".compare-grid > .panel")).map(p => p.dataset.key);
    focus = { kind: "code", el: zone, keys, visible: new Set(visibleKeys || keys), weights: {} };
    keys.forEach(k => { focus.weights[k] = 1; });
    zone.classList.add("focus");
    // uchwyty do zmiany proporcji między kolumnami
    const panels = zone.querySelectorAll(".compare-grid > .panel");
    panels.forEach((p, i) => {
      if (i === panels.length - 1) return;
      const s = document.createElement("div");
      s.className = "splitter";
      s.title = tr("Przeciągnij, aby zmienić proporcje", "Drag to change the proportions");
      s.addEventListener("pointerdown", startDrag);
      p.after(s);
    });
    backdrop.classList.add("on");
    document.body.classList.add("focus-open");
    layoutFocus();
    setTimeout(fitFocus, 80);
    zone.querySelector(".btn-close").focus({ preventScroll: true });
  }

  function openExerciseFocus(box) {
    if (focus) closeFocus();
    focus = { kind: "exercise", el: box };
    box.classList.add("focus");
    backdrop.classList.add("on");
    document.body.classList.add("focus-open");
    box.querySelectorAll(".ex-max").forEach(b => { b.innerHTML = ICON.shrink; b.title = tr("Zamknij pełny ekran", "Close full screen"); });
    refreshEditors();
    setTimeout(fitFocus, 80);
    setTimeout(fitFocus, 1200);      // edytor mógł się dopiero załadować
  }

  function closeFocus() {
    if (!focus) return;
    const el = focus.el;
    el.classList.remove("focus");
    el.style.removeProperty("--code-fs");
    document.documentElement.style.removeProperty("--hint-fs");
    el.querySelectorAll(".fs").forEach(e => { e.textContent = codeFs + "px"; e.title = ""; });
    fitted = 0;
    el.querySelectorAll(".splitter").forEach(s => s.remove());
    el.querySelectorAll(".compare-grid > .panel").forEach(p => { p.style.flex = ""; p.classList.remove("docked"); });
    el.querySelectorAll(".ex-max").forEach(b => { b.innerHTML = ICON.expand; b.title = tr("Pełny ekran", "Full screen"); });
    el.querySelectorAll('[data-act="max"]').forEach(b => { b.innerHTML = ICON.expand; b.title = `${tr("Powiększ: tylko", "Enlarge: only")} ${LANG_NAMES[b.closest(".panel").dataset.key]}`; });
    backdrop.classList.remove("on");
    document.body.classList.remove("focus-open");
    focus = null;
    refreshEditors();
  }

  function layoutFocus() {
    if (!focus || focus.kind !== "code") return;
    const zone = focus.el;
    const panels = Array.from(zone.querySelectorAll(".compare-grid > .panel"));
    panels.forEach(p => {
      const k = p.dataset.key, on = focus.visible.has(k);
      p.classList.toggle("docked", !on);
      p.style.flex = on ? `${focus.weights[k]} 1 0` : "";
    });
    zone.querySelectorAll(".splitter").forEach(s => {
      const a = s.previousElementSibling, b = s.nextElementSibling;
      s.classList.toggle("off", a.classList.contains("docked") || b.classList.contains("docked"));
    });
    panels.forEach(p => {
      const b = p.querySelector('[data-act="max"]'), solo = focus.visible.size === 1 && focus.visible.has(p.dataset.key);
      b.innerHTML = solo ? ICON.shrink : ICON.expand;
      b.title = solo ? tr("Przywróć poprzednią wielkość", "Restore previous size") : `${tr("Powiększ: tylko", "Enlarge: only")} ${LANG_NAMES[p.dataset.key]}`;
    });
    const vis = focus.keys.filter(k => focus.visible.has(k)).join(",");
    zone.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("on", b.dataset.view === vis));
    const n = focus.visible.size, w = focus.weights;
    const equal = focus.keys.every(k => !focus.visible.has(k) || Math.abs(w[k] - 1) < 1e-6);
    const ktFocus = n > 1 && Math.abs(w.kt - 1.5 * (n - 1)) < 1e-6 && focus.keys.every(k => k === "kt" || !focus.visible.has(k) || Math.abs(w[k] - 1) < 1e-6);
    zone.querySelectorAll("[data-ratio]").forEach(b =>
      b.classList.toggle("on", (b.dataset.ratio === "equal" && equal) || (b.dataset.ratio === "kt" && ktFocus)));
    refreshEditors();
    setTimeout(fitFocus, 60);
  }

  function startDrag(e) {
    const s = e.currentTarget;
    if (s.classList.contains("off")) return;
    const a = s.previousElementSibling, b = s.nextElementSibling;
    const ka = a.dataset.key, kb = b.dataset.key;
    const wa = a.getBoundingClientRect().width, wb = b.getBoundingClientRect().width;
    const sum = focus.weights[ka] + focus.weights[kb], x0 = e.clientX;
    s.classList.add("drag");
    document.body.classList.add("dragging");
    s.setPointerCapture(e.pointerId);
    const move = ev => {
      const na = Math.max(120, Math.min(wa + wb - 120, wa + ev.clientX - x0));
      focus.weights[ka] = sum * na / (wa + wb);
      focus.weights[kb] = sum - focus.weights[ka];
      a.style.flex = `${focus.weights[ka]} 1 0`;
      b.style.flex = `${focus.weights[kb]} 1 0`;
    };
    const up = () => {
      s.classList.remove("drag");
      document.body.classList.remove("dragging");
      s.removeEventListener("pointermove", move);
      s.removeEventListener("pointerup", up);
      s.removeEventListener("pointercancel", up);
      layoutFocus();
    };
    s.addEventListener("pointermove", move);
    s.addEventListener("pointerup", up);
    s.addEventListener("pointercancel", up);
    e.preventDefault();
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && focus) { e.preventDefault(); closeFocus(); }
  }, true);

  function fontSeg() {
    return `<div class="seg" title="${tr("Rozmiar czcionki kodu", "Code font size")}"><button type="button" data-fs="-1" aria-label="${tr("Mniejsza czcionka", "Smaller font")}">A−</button>` +
      `<span class="fs">${codeFs}px</span><button type="button" data-fs="1" aria-label="${tr("Większa czcionka", "Larger font")}">A+</button></div>`;
  }
  const closeBtn = `<button type="button" class="btn-close">${ICON.shrink}<span>${tr("Zamknij", "Close")}</span><kbd>Esc</kbd></button>`;

  // ---------- widok lekcji ----------
  function renderLesson(id) {
    closeFocus();
    const idx = LESSONS.findIndex(l => l.id === id);
    const l = LESSONS[idx];
    if (!l) { location.hash = "#/"; return; }

    const oop = isOop(l);
    setMode(oop ? "oop" : "path");
    document.body.classList.toggle("oop", oop);
    renderSidebar(id);

    // lekcje obiektowe: Kotlin i Java obok siebie, C++ i Python w uzupełnieniach
    const shown = oop ? ["java"] : langsShown();
    const order = oop ? ["kt", "java"] : [...shown, "kt"];
    const runnable = l.runnable !== false;
    const hint = {
      java: tr("to samo w Javie", "the same in Java"),
      kt: runnable ? tr("kod można edytować · podpowiedzi: Ctrl+Spacja", "editable code · suggestions: Ctrl+Space")
                   : tr("uruchom w IntelliJ", "run it in IntelliJ")
    };
    const pairTitle = k => `${tr("Powiększ: tylko", "Enlarge: only")} ${LANG_NAMES[k]}`;
    const panel = k => `
      <section class="panel ${k}" data-key="${k}">
        <div class="panel-head">
          <span class="badge ${k}">${LANG_NAMES[k]}</span>
          ${hint[k] ? `<span class="hint">${hint[k]}</span>` : ""}
          <div class="tools">
            <button type="button" class="tool" data-act="max" title="${pairTitle(k)}">${ICON.expand}</button>
            <button type="button" class="tool" data-act="copy" title="${tr("Kopiuj kod", "Copy code")}">${ICON.copy}</button>
          </div>
        </div>
        <div class="panel-body">${k === "kt"
          ? ktBlock(l.kt, runnable ? "" : "data-highlight-only")
          : `<pre><code class="language-${HL[k]}">${esc(l[k])}</code></pre>`}</div>
        <div class="dock-label" title="${tr("Rozwiń", "Expand")} ${LANG_NAMES[k]}"><span class="badge ${k}">${k === "kt" ? "Kt" : k === "java" ? "Java" : LANG_NAMES[k]}</span><span class="vert">${LANG_NAMES[k]}</span>${ICON.expand}</div>
      </section>`;

    // widoki w trybie pełnoekranowym
    const srcKeys = order.filter(k => k !== "kt");
    const views = [];
    if (srcKeys.length > 1) views.push([order, tr("Wszystkie", "All")]);
    srcKeys.forEach(k => views.push([order.filter(x => x === k || x === "kt"), `${LANG_NAMES[k]} + Kotlin`]));
    order.forEach(k => views.push([[k], `${tr("Tylko", "Only")} ${LANG_NAMES[k]}`]));
    const viewBtns = views.map(([ks, label]) => `<button type="button" data-view="${ks.join(",")}">${label}</button>`).join("");

    const traps = oop ? l.traps : l.traps.filter(t => shown.includes(t.from));
    const extras = l.extras || [];
    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    const atoms = Array.isArray(l.atom) ? l.atom : (l.atom ? [l.atom] : []);
    const ex = l.exercise;
    const num = pad(idx + 1);

    view.innerHTML = `
      <div class="lesson-meta">
        <span class="pill">${oop ? tr("Obiektowo", "Objects") : tr("Składnia", "Syntax")} · ${tr("lekcja", "lesson")} ${num}</span>
        ${l.lecture ? `<span class="pill plain">${tr("Wykład", "Lecture")} ${esc(l.lecture)}</span>` : ""}
        ${l.labs ? `<span class="pill plain">${tr("Przyda się", "Useful for")}: ${esc(l.labs)}</span>` : ""}
        <span class="progress">${tr("Ukończono", "Completed")} ${done.size} ${tr("z", "of")} ${LESSONS.length}
          <span class="progress-bar"><span style="width:${Math.round(100 * done.size / LESSONS.length)}%"></span></span></span>
      </div>
      <header class="lesson-head">
        <h1><span class="num">${num}</span>${esc(sierotki(l.title))}</h1>
        ${atoms.length ? `<div class="refs"><span class="label">Atomic Kotlin:</span>${atoms.map(a => `<span class="ref-chip">${tr("„", "“")}${esc(a)}”</span>`).join("")}</div>` : ""}
        <p class="intro">${inline(l.intro)}</p>
      </header>

      <section class="code-zone" id="code-zone">
        <h2><span class="h-ico">${ICON.compare}</span>${tr("Porównanie kodu", "Code comparison")}
          <span class="h-side">${fontSeg()}<button type="button" class="btn small ghost" data-act="focus" title="${tr("Pokaż kod na całym ekranie", "Show the code on the full screen")}">${ICON.expand}${tr("Pełny ekran", "Full screen")}</button></span></h2>
        <div class="focus-bar">
          <div class="focus-title"><span class="num">${num}</span>${esc(l.title)}</div>
          <div class="seg"><span class="seg-label">${tr("Widok", "View")}:</span>${viewBtns}</div>
          ${order.length > 1 ? `<div class="seg"><span class="seg-label">${tr("Proporcje", "Proportions")}:</span><button type="button" data-ratio="equal">${tr("Równe", "Equal")}</button><button type="button" data-ratio="kt">Kotlin 60%</button></div>` : ""}
          ${fontSeg()}
          ${closeBtn}
        </div>
        <div class="compare-grid cols-${order.length}">${order.map(panel).join("")}</div>
      </section>

      <h2><span class="h-ico">${ICON.swap}</span>${tr("Co się zmienia", "What changes")}</h2>
      <ul class="changes">${l.changes.map(c => `<li>${inline(c)}</li>`).join("")}</ul>

      ${traps.length ? `<h2><span class="h-ico">${ICON.warn}</span>${tr("Pułapki", "Pitfalls")}</h2>${traps.map(t =>
        `<div class="trap">${t.from ? `<span class="tag ${t.from}">${tr("z", "from")} ${LANG_NAMES[t.from]}</span>` : ""}<div>${inline(t.text)}</div></div>`).join("")}` : ""}

      ${extras.length ? `<h2><span class="h-ico">${ICON.layers}</span>${tr("Dla porównania", "For comparison")}</h2>${extras.map(x => `
        <details class="extra ${x.lang}">
          <summary><span class="badge ${x.lang}">${LANG_NAMES[x.lang]}</span>${inline(x.title)}</summary>
          <div class="extra-box">
          <div class="focus-bar">
            <div class="focus-title"><span class="badge ${x.lang}">${LANG_NAMES[x.lang]}</span>${inline(x.title)}</div>
            ${fontSeg()}
            ${closeBtn}
          </div>
          <div class="ex-body">
            <p>${inline(x.text)}</p>
            ${x.code ? `<div class="extra-code"><div class="tools">
                <button type="button" class="tool ex-max" title="${tr("Pełny ekran", "Full screen")}">${ICON.expand}</button>
                <button type="button" class="tool" data-act="copy-x" title="${tr("Kopiuj kod", "Copy code")}">${ICON.copy}</button></div>
              <pre><code class="language-${HL[x.lang]}">${esc(x.code)}</code></pre></div>` : ""}
          </div>
          </div>
        </details>`).join("")}` : ""}

      ${ex ? `
      <h2><span class="h-ico">${ICON.code}</span>${tr("Spróbuj sam", "Try it yourself")}</h2>
      <div class="exercise" id="exercise">
        <div class="focus-bar">
          <div class="focus-title"><span class="num">${num}</span>${tr("Spróbuj sam", "Try it yourself")}: ${esc(l.title)}</div>
          ${fontSeg()}
          ${closeBtn}
        </div>
        <div class="ex-body">
          <p class="task">${inline(ex.task)}</p>
          <div class="expected-row"><span class="label">${tr("Oczekiwany wynik", "Expected output")}:</span><pre class="expected-out">${esc(ex.expected)}</pre></div>
          <div class="editor-frame">
            <div class="editor-head"><span class="dots"><i></i><i></i><i></i></span>${tr("Zadanie", "Task")}.kt
              <div class="tools">
                <button type="button" class="tool ex-max" title="${tr("Pełny ekran", "Full screen")}">${ICON.expand}</button>
                <button type="button" class="tool" data-act="copy-ex" title="${tr("Kopiuj kod", "Copy code")}">${ICON.copy}</button>
              </div></div>
            ${ktBlock(ex.starter)}
          </div>
          <div class="btn-row">
            <button type="button" class="btn" id="show-solution">${tr("Pokaż rozwiązanie", "Show solution")}</button>
          </div>
          <div class="solution" id="solution" hidden></div>
        </div>
      </div>` : ""}

      <div class="lesson-foot">
        <div class="left">
          <button type="button" class="btn ${done.has(l.id) ? "" : "primary"}" id="mark-done">
            ${done.has(l.id) ? tr("Oznacz jako nieprzerobione", "Mark as not done") : `${ICON.check} ${tr("Przerobione", "Done")}`}</button>
          ${prev ? `<a class="prev-link" href="#/lekcja/${prev.id}">← ${esc(prev.title)}</a>` : ""}
        </div>
        ${next ? `<a class="next-card" href="#/lekcja/${next.id}"><span><small>${tr("Następna lekcja", "Next lesson")}${isOop(next) && !oop ? tr(" · Obiektowo", " · Objects") : ""}</small><strong>${esc(next.title)}</strong></span><span class="arrow">→</span></a>`
               : `<a class="next-card" href="#/sciaga"><span><small>${tr("Koniec ścieżki", "End of the path")}</small><strong>${tr("Przejdź do ściągi", "Go to the cheat sheet")}</strong></span><span class="arrow">→</span></a>`}
      </div>`;

    highlight(view);
    mountPlaygrounds(view);

    const zone = document.getElementById("code-zone");
    zone.addEventListener("click", e => {
      const t = e.target.closest("button, .dock-label");
      if (!t) return;
      const p = t.closest(".panel");
      if (t.classList.contains("dock-label")) {
        focus.prevVisible = null; focus.visible.add(p.dataset.key); layoutFocus();
      } else if (t.dataset.act === "focus") {
        openCodeFocus(zone);
      } else if (t.dataset.act === "max") {
        const k = p.dataset.key;
        const solo = focus && focus.visible.size === 1 && focus.visible.has(k);
        if (solo) {                                   // drugie kliknięcie: powrót do poprzedniej wielkości
          if (focus.prevVisible) { focus.visible = focus.prevVisible; focus.prevVisible = null; layoutFocus(); }
          else closeFocus();
        } else if (focus) {
          focus.prevVisible = new Set(focus.visible); focus.visible = new Set([k]); layoutFocus();
        } else openCodeFocus(zone, [k]);
      } else if (t.dataset.act === "copy") {
        copyFrom(t, p.dataset.key === "kt" ? l.kt : l[p.dataset.key]);
      } else if (t.dataset.view) {
        focus.prevVisible = null; focus.visible = new Set(t.dataset.view.split(",")); layoutFocus();
      } else if (t.dataset.ratio) {
        const n = focus.visible.size;
        focus.keys.forEach(k => { focus.weights[k] = 1; });
        if (t.dataset.ratio === "kt" && n > 1) focus.weights.kt = 1.5 * (n - 1);
        layoutFocus();
      } else if (t.dataset.fs) {
        stepFs(Number(t.dataset.fs));
      } else if (t.classList.contains("btn-close")) {
        closeFocus();
      }
    });

    view.querySelectorAll(".extra-box").forEach((box, i) => box.addEventListener("click", e => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.classList.contains("ex-max")) focus && focus.el === box ? closeFocus() : openExerciseFocus(box);
      else if (t.classList.contains("btn-close")) closeFocus();
      else if (t.dataset.fs) stepFs(Number(t.dataset.fs));
      else if (t.dataset.act === "copy-x") copyFrom(t, extras[i].code);
    }));

    if (ex) {
      const box = document.getElementById("exercise");
      box.addEventListener("click", e => {
        const t = e.target.closest("button");
        if (!t) return;
        if (t.classList.contains("ex-max")) focus && focus.el === box ? closeFocus() : openExerciseFocus(box);
        else if (t.classList.contains("btn-close")) closeFocus();
        else if (t.dataset.fs) stepFs(Number(t.dataset.fs));
        else if (t.dataset.act === "copy-ex") copyFrom(t, ex.starter);
      });
      document.getElementById("show-solution").addEventListener("click", e => {
        const sol = document.getElementById("solution");
        if (sol.hidden) {
          sol.innerHTML = `<div class="editor-frame"><div class="editor-head"><span class="dots"><i></i><i></i><i></i></span>${tr("Rozwiązanie", "Solution")}.kt</div>${ktBlock(ex.solution)}</div>`;
          sol.hidden = false;
          mountPlaygrounds(sol);
          e.currentTarget.textContent = tr("Ukryj rozwiązanie", "Hide solution");
        } else {
          sol.hidden = true; sol.innerHTML = "";
          e.currentTarget.textContent = tr("Pokaż rozwiązanie", "Show solution");
        }
      });
    }
    document.getElementById("mark-done").addEventListener("click", () => {
      done.has(l.id) ? done.delete(l.id) : done.add(l.id);
      store.set("done", [...done]);
      renderLesson(l.id);
    });
  }

  // ---------- przykłady z wykładów ----------
  const MODE = {
    run: ["", ""],
    wrap: [tr("main dopisany", "main added"), tr("Kod ze slajdu jest wstawiony do funkcji `main()`, żeby dało się go uruchomić.",
      "The code from the slide is placed inside a `main()` function so that it can be run.")],
    split: [tr("main dopisany", "main added"), tr("Na końcu dopisano funkcję `main()` z instrukcjami ze slajdu.",
      "A `main()` function with the statements from the slide has been added at the end.")],
    decl: [tr("same deklaracje", "declarations only"), tr("Slajd zawiera same deklaracje. Wypróbuj je w dopisanej na końcu funkcji `main()`.",
      "The slide contains only declarations. Try them out in the `main()` function added at the end.")],
    frag: [tr("fragment", "fragment"), tr("Fragment, który zakłada kod spoza slajdu, więc nie uruchomi się samodzielnie.",
      "A fragment that relies on code outside the slide, so it will not run on its own.")]
  };

  // Playground ładowany dopiero, gdy przykład zbliża się do ekranu (na stronie jest ich kilkadziesiąt)
  let lazyObs = null;
  function mountLazy(root) {
    if (lazyObs) lazyObs.disconnect();
    if (!("IntersectionObserver" in window)) { mountPlaygrounds(root); return; }
    lazyObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { lazyObs.unobserve(e.target); mountPlaygrounds(e.target); }
    }), { rootMargin: "600px 0px" });
    root.querySelectorAll(".example").forEach(el => lazyObs.observe(el));
  }

  // numer przykładu; scalony z kilku bloków (ciąg dalszy na kolejnych slajdach): „#7–8”
  const exNum = e => "#" + e.n + (e.to && e.to !== e.n ? "–" + e.to : "");

  // sekcja wykładu linkuje do lekcji (id) albo do poradnika („poradnik:id”)

  function sideLink(target) {

    if (!target) return "";

    const g = target.startsWith("poradnik:") && PORADNIKI.find(x => x.id === target.slice(9));

    if (g) return `<span class="h-side"><a class="btn small ghost" href="#/poradnik/${g.id}">${tr("Poradnik", "Guide")}: ${esc(g.title)} →</a></span>`;

    const l = LESSONS.find(x => x.id === target);

    return l ? `<span class="h-side"><a class="btn small ghost" href="#/lekcja/${l.id}">${tr("Lekcja", "Lesson")}: ${esc(l.title)} →</a></span>` : "";

  }


  function renderLecture(id, n) {
    closeFocus();
    const w = WYKLADY.find(x => x.id === id);
    // przykłady nieprzetłumaczonego jeszcze wykładu: otwórz polską wersję
    if (!w && EN) { location.replace("../" + location.hash); return; }
    if (!w) { location.hash = "#/"; return; }
    setMode("lecture");
    document.body.classList.remove("oop");
    renderSidebar("wyklad:" + id);
    const sections = [];
    w.examples.forEach(e => {
      const last = sections[sections.length - 1];
      if (last && last.title === e.section) last.items.push(e); else sections.push({ title: e.section, lesson: e.lesson, items: [e] });
    });
    const runnable = w.examples.filter(e => e.mode !== "frag").length;
    view.innerHTML = `<div class="lecture-root">
      <div class="lesson-meta"><span class="pill">${tr("Przykłady z wykładu", "Examples from lecture")} ${esc(lname(w.id))}</span>
        <span class="pill plain">${w.examples.length} ${tr("przykładów", "examples")} · ${runnable} ${tr("do uruchomienia", "runnable")}</span>
        <span class="progress"><span class="seg-label">${tr("Czcionka kodu", "Code font")}:</span>${fontSeg()}</span></div>
      <header class="lesson-head">
        <h1><span class="num">${esc(lname(w.id))}</span>${esc(sierotki(w.title))}</h1>
        <p class="intro">${inline(tr("Kod ze slajdów wykładu, gotowy do uruchomienia i zmieniania. Na slajdzie kliknij ▶ przy przykładzie, żeby trafić prosto do niego. Gdy przykład korzysta z klas z wcześniejszych slajdów, są one ukryte nad kodem i rozwiniesz je przyciskiem w edytorze. Podczas pisania edytor podpowiada nazwy (także Ctrl+Spacja).",
          "Code from the lecture slides, ready to run and change. On a slide, click ▶ next to an example to go straight to it. When an example uses classes from earlier slides, they are hidden above the code, and you can expand them with a button in the editor. The editor suggests names as you type (also with Ctrl+Space)."))}</p>
      </header>
      ${sections.map(sec => `
        <h2><span class="h-ico">${ICON.code}</span>${esc(sec.title)}
          ${sideLink(sec.lesson)}</h2>
        ${sec.items.map(e => `
          <section class="example panel kt ${e.mode}" id="ex-${e.n}">
            <div class="focus-bar">
              <div class="focus-title"><span class="num">${exNum(e)}</span>${inline(e.slide)}</div>
              ${fontSeg()}
              ${closeBtn}
            </div>
            <div class="panel-head">
              <span class="badge kt">${exNum(e)}</span><span class="hint ex-slide">${inline(e.slide)}</span>
              ${MODE[e.mode][0] ? `<span class="pill plain">${MODE[e.mode][0]}</span>` : ""}
              <div class="tools">
                <button type="button" class="tool ex-max" title="${tr("Pełny ekran", "Full screen")}">${ICON.expand}</button>
                <button type="button" class="tool" data-act="copy" title="${tr("Kopiuj kod", "Copy code")}">${ICON.copy}</button></div>
            </div>
            ${MODE[e.mode][1] ? `<p class="ex-note">${inline(MODE[e.mode][1])}</p>` : ""}
            <div class="panel-body">${ktBlock(e.code, e.mode === "frag" ? "data-highlight-only" : "")}</div>
          </section>`).join("")}`).join("")}</div>`;
    view.querySelectorAll(".example [data-act=copy]").forEach(b => b.addEventListener("click", () => {
      const e = w.examples.find(x => "ex-" + x.n === b.closest(".example").id);
      copyFrom(b, e.code.replace(/^\/\/sample(Start|End)\n/gm, ""));
    }));
    view.querySelector(".lecture-root").addEventListener("click", ev => {
      const t = ev.target.closest("button");
      if (!t) return;
      const box = t.closest(".example");
      if (t.dataset.fs) stepFs(Number(t.dataset.fs));
      else if (t.classList.contains("btn-close")) closeFocus();
      else if (box && t.classList.contains("ex-max")) {
        if (focus && focus.el === box) closeFocus();
        else { mountPlaygrounds(box); openExerciseFocus(box); }
      }
    });
    mountLazy(view);
    if (n) {
      // numer z wnętrza scalonego przykładu (np. 8 w „#7–8”) prowadzi do jego początku
      const hit = w.examples.find(x => x.n <= Number(n) && Number(n) <= (x.to || x.n));
      const el = hit && document.getElementById("ex-" + hit.n);
      if (el) {
        mountPlaygrounds(el);
        el.classList.add("target");
        // ponownie po załadowaniu edytorów powyżej (zmieniają wysokość strony)
        [50, 900, 2000].forEach(t => setTimeout(() => { if (location.hash.endsWith("/" + n)) el.scrollIntoView({ block: "start" }); }, t));
        return true;
      }
    }
  }

  // ---------- ściąga ----------
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function allCheats() {
    return LESSONS.flatMap(l => l.cheats.map(c => ({ ...c, lesson: l })));
  }

  function renderCheat() {
    closeFocus();
    setMode("cheat");
    document.body.classList.remove("oop");
    renderSidebar(null);
    view.innerHTML = `
      <header class="lesson-head cheat-head">
        <h1>${tr("Ściąga", "Cheat sheet")}</h1>
        <p class="intro">${tr(`Wpisz, co znasz z ${lang === "both" ? "C lub Pythona" : LANG_NAMES[lang]}, np. <code>range</code>, <code>printf</code>, <code>ternary</code>, <code>stała</code>. Wpisy z Javy (z lekcji obiektowych) są widoczne zawsze, np. <code>static</code>, <code>extends</code>.`,
          `Type something you know from ${lang === "both" ? "C or Python" : LANG_NAMES[lang]}, e.g. <code>range</code>, <code>printf</code>, <code>ternary</code>, <code>constant</code>. Entries from Java (from the lessons on objects) are always visible, e.g. <code>static</code>, <code>extends</code>.`)}</p>
      </header>
      <div class="cheat-controls">
        <input class="search" id="search" type="search" placeholder="${tr("Szukaj konstrukcji, np. printf, range, static…", "Search for a construct, e.g. printf, range, static…")}" autocomplete="off" value="${esc(lastSearch)}">
        <div class="filter-pills" id="cheat-filter">
          <button type="button" data-t="all">${tr("Wszystkie", "All")}</button>
          <button type="button" data-t="syntax">${tr("Składnia", "Syntax")}</button>
          <button type="button" data-t="oop">${tr("Obiektowo", "Objects")}</button>
        </div>
      </div>
      <div class="cheat-count" id="cheat-count"></div>
      <div id="cheat-results"></div>`;
    const input = document.getElementById("search");
    input.addEventListener("input", () => { lastSearch = input.value; fillCheat(); });
    document.getElementById("cheat-filter").addEventListener("click", e => {
      const b = e.target.closest("button");
      if (b) { cheatTrack = b.dataset.t; fillCheat(); }
    });
    fillCheat();
    input.focus();
  }

  function fillCheat() {
    document.querySelectorAll("#cheat-filter button").forEach(b => b.classList.toggle("on", b.dataset.t === cheatTrack));
    const shown = langsShown();
    const words = norm(lastSearch).split(/\s+/).filter(Boolean);
    const candidates = allCheats()
      .filter(c => c.from === "java" || shown.includes(c.from))
      .filter(c => cheatTrack === "all" || (cheatTrack === "oop") === isOop(c.lesson));
    const matches = fields => c => words.every(w => norm(fields(c)).includes(w));
    // najpierw dopasowania w samych wpisach; słowa kluczowe lekcji tylko, gdy nic nie pasuje
    let rows = words.length ? candidates.filter(matches(c => [c.src, c.kt, c.note].join(" "))) : candidates;
    if (words.length && !rows.length)
      rows = candidates.filter(matches(c => [c.src, c.kt, c.note, c.lesson.title, c.lesson.keywords].join(" ")));
    document.getElementById("cheat-count").textContent =
      words.length ? `${tr("Wyniki", "Results")}: ${rows.length}` : `${tr("Wszystkie wpisy", "All entries")}: ${rows.length}`;
    const groups = [];
    rows.forEach(c => {
      const g = groups[groups.length - 1];
      if (g && g.lesson === c.lesson) g.rows.push(c); else groups.push({ lesson: c.lesson, rows: [c] });
    });
    document.getElementById("cheat-results").innerHTML = rows.length ? groups.map(g => `
      <section class="cheat-group">
        <h3><span class="num">${pad(LESSONS.indexOf(g.lesson) + 1)}</span><a href="#/lekcja/${g.lesson.id}">${esc(g.lesson.title)}</a></h3>
        ${g.rows.map(c => `
          <div class="cheat-row">
            <div class="cheat-cell ${c.from}"><span class="tag ${c.from}">${LANG_NAMES[c.from]}</span>${esc(c.src)}</div>
            <div class="cheat-cell kt"><span class="tag">Kotlin</span>${esc(c.kt)}</div>
            <div class="cheat-note">${inline(c.note || "")}</div>
          </div>`).join("")}
      </section>`).join("")
      : `<p class="empty">${tr("Brak wpisów. Spróbuj innego słowa, zmień filtr albo przełącz „Porównuj z” na „oba”.",
          "No entries. Try another word, change the filter or switch “Compare with” to “both”.")}</p>`;
  }

  // ---------- poradniki ----------
  function renderGuide(id) {
    closeFocus();
    const g = PORADNIKI.find(x => x.id === id);
    if (!g) { location.hash = "#/"; return; }
    setMode("guide");
    document.body.classList.remove("oop");
    renderSidebar("poradnik:" + id);
    const link = ([label, href]) => `<a class="btn small ghost" href="${esc(href)}">${inline(label)} →</a>`;
    view.innerHTML = `<div class="guide-root">
      <div class="lesson-meta"><span class="pill">${tr("Poradnik", "Guide")}</span></div>
      <header class="lesson-head">
        <h1>${esc(sierotki(g.title))}</h1>
        <p class="intro">${inline(g.intro)}</p>
      </header>
      ${g.sections.map(sec => `
        <section class="guide-sec">
          <h2><span class="h-ico">${ICON.layers}</span>${inline(sec.title)}</h2>
          ${(sec.text || []).map(t => `<p>${inline(t)}</p>`).join("")}
          ${sec.fig ? `<figure class="guide-fig"><div class="guide-fig-img"><img src="${esc(sec.fig.src)}" alt="${esc(sec.fig.alt)}" loading="lazy"></div>${sec.fig.caption ? `<figcaption>${inline(sec.fig.caption)}</figcaption>` : ""}</figure>` : ""}
          ${sec.list ? `<ul class="guide-list">${sec.list.map(t => `<li>${inline(t)}</li>`).join("")}</ul>` : ""}
          ${sec.code ? `<div class="kt-host guide-code"><pre><code class="language-${sec.lang || "kotlin"}">${esc(sec.code)}</code></pre></div>` : ""}
          ${(sec.after || []).map(t => `<p>${inline(t)}</p>`).join("")}
          ${sec.notes ? `<ul class="guide-list">${sec.notes.map(t => `<li>${inline(t)}</li>`).join("")}</ul>` : ""}
          ${sec.links ? `<p class="guide-links">${sec.links.map(link).join(" ")}</p>` : ""}
        </section>`).join("")}</div>`;
    highlight(view);
  }

  // ---------- router ----------
  const langLink = document.getElementById("lang-switch");
  function route() {
    const h = location.hash;
    if (langLink) langLink.href = (EN ? "../" : "en/") + h;      // ta sama lekcja lub wykład w drugim języku
    if (h.startsWith("#/lekcja/")) renderLesson(decodeURIComponent(h.slice(9)));
    else if (h === "#/sciaga") renderCheat();
    else if (h.startsWith("#/poradnik/")) renderGuide(decodeURIComponent(h.slice(11)));
    else if (h === "#/obiektowo" && LESSONS.some(isOop)) renderLesson(LESSONS.find(isOop).id);
    else if (h.startsWith("#/wyklad/")) {
      const [id, n] = decodeURIComponent(h.slice(9)).split("/");
      if (renderLecture(id, n)) { view.focus({ preventScroll: true }); return; }
    }
    else if (LESSONS.length) renderLesson(LESSONS[0].id);
    view.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  document.querySelectorAll(".compare button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    store.set("lang", lang);
    setLangButtons();
    route();
  }));

  window.addEventListener("hashchange", route);
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSys = () => { if (!document.documentElement.dataset.theme) { applyTheme(); route(); } };
    if (mq.addEventListener) mq.addEventListener("change", onSys); else if (mq.addListener) mq.addListener(onSys);
  }
  document.documentElement.style.setProperty("--code-fs", codeFs + "px");
  applyTheme();
  setLangButtons();
  route();
})();
