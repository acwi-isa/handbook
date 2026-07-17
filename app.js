/* =============================================================================
   ACWI FACILITY HANDBOOK — ENGINE
   Renders content.js into a wiki-style page: sidebar TOC, search,
   auto-linked glossary terms with click/hover definitions.
   No build step, no dependencies. Safe to embed in an iframe.
   ============================================================================= */
(function () {
  "use strict";

  var DATA = window.HANDBOOK;
  var GLOSSARY_SECTION_ID = "glossary";

  /* ---------- helpers ---------- */
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    if (html != null) n.innerHTML = html;
    return n;
  }
  function slug(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function textOf(html) {
    var d = document.createElement("div"); d.innerHTML = html;
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }
  function scrollTopOf(s) {
    return s === window ? (window.scrollY || document.documentElement.scrollTop || 0) : s.scrollTop;
  }

  /* =========================================================================
     GLOSSARY MATCHING
     Build one regex from all terms (+ aliases), longest first so multi-word
     terms win over shorter ones. Allow an optional trailing "s" for plurals.
     ========================================================================= */
  var glossByKey = {};   // normalized term text -> entry
  var glossRegex = null;

  function buildGlossary() {
    var patterns = [];
    DATA.glossary.forEach(function (g) {
      g.slug = slug(g.term);
      var forms = [g.term].concat(g.aliases || []);
      forms.forEach(function (f) {
        glossByKey[f.toLowerCase()] = g;
        // also register a plural key so lookups on matched text succeed
        glossByKey[f.toLowerCase() + "s"] = g;
        var p = escapeRe(f);
        if (!/s$/i.test(f)) p += "s?";   // optional plural
        patterns.push(p);
      });
    });
    // longest patterns first
    patterns.sort(function (a, b) { return b.length - a.length; });
    glossRegex = new RegExp("\\b(" + patterns.join("|") + ")\\b", "gi");
  }

  function lookup(matchText) {
    var t = matchText.toLowerCase();
    if (glossByKey[t]) return glossByKey[t];
    if (t.slice(-1) === "s" && glossByKey[t.slice(0, -1)]) return glossByKey[t.slice(0, -1)];
    return null;
  }

  // Walk text nodes inside `root`, wrapping the FIRST occurrence of each
  // glossary term (per root) in a <span class="gloss">. Skips headings,
  // existing links, and the glossary list itself.
  function linkGlossary(root) {
    var linked = {};   // term.slug -> true (first-occurrence-per-section)
    var SKIP = { A: 1, H2: 1, H3: 1, H4: 1, BUTTON: 1, SCRIPT: 1, STYLE: 1 };
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = node.parentNode;
        while (p && p !== root) {
          if (SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
          if (p.classList && (p.classList.contains("gloss") || p.classList.contains("no-gloss")))
            return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
      var text = node.nodeValue;
      glossRegex.lastIndex = 0;
      var m, ranges = [];
      while ((m = glossRegex.exec(text))) {
        var entry = lookup(m[0]);
        if (!entry) continue;
        if (linked[entry.slug]) continue;      // already linked once in this section
        linked[entry.slug] = true;
        ranges.push({ start: m.index, end: m.index + m[0].length, entry: entry, raw: m[0] });
      }
      if (!ranges.length) return;
      // rebuild the node with wrapped spans
      var frag = document.createDocumentFragment();
      var cursor = 0;
      ranges.forEach(function (r) {
        if (r.start > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, r.start)));
        var span = el("span", { "class": "gloss", "data-term": r.entry.slug, "tabindex": "0", "role": "button" });
        span.textContent = r.raw;
        frag.appendChild(span);
        cursor = r.end;
      });
      if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  /* =========================================================================
     POPOVER
     ========================================================================= */
  var pop, popPinned = false, hideTimer = null;

  function buildPopover() {
    pop = el("div", { id: "gloss-pop" });
    document.body.appendChild(pop);
    pop.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
    pop.addEventListener("mouseleave", function () { if (!popPinned) scheduleHide(); });
    document.addEventListener("click", function (e) {
      if (popPinned && !pop.contains(e.target) && !(e.target.classList && e.target.classList.contains("gloss")))
        hidePop();
    });
    window.addEventListener("scroll", function () { if (popPinned) hidePop(); }, true);
  }

  function renderPop(entry) {
    var more = entry.see
      ? '<div class="gp-more"><a href="#' + entry.see + '" data-nav="' + entry.see + '">Read more &rarr;</a></div>'
      : "";
    pop.innerHTML =
      '<button class="gp-close" aria-label="Close">&times;</button>' +
      '<div class="gp-term">' + entry.term + "</div>" +
      '<div class="gp-def">' + entry.definition + "</div>" + more;
    pop.querySelector(".gp-close").addEventListener("click", hidePop);
    var mm = pop.querySelector("[data-nav]");
    if (mm) mm.addEventListener("click", function (e) {
      e.preventDefault(); hidePop(); goToAnchor(this.getAttribute("data-nav"));
    });
  }

  function positionPop(target) {
    var r = target.getBoundingClientRect();
    pop.style.visibility = "hidden";
    pop.classList.add("show");
    var pw = pop.offsetWidth, ph = pop.offsetHeight;
    var vw = document.documentElement.clientWidth;
    var left = r.left;
    if (left + pw > vw - 12) left = vw - pw - 12;
    if (left < 12) left = 12;
    var top = r.bottom + 8;
    if (top + ph > document.documentElement.clientHeight - 12 && r.top - ph - 8 > 12)
      top = r.top - ph - 8;   // flip above
    pop.style.left = left + "px";
    pop.style.top = top + "px";
    pop.style.visibility = "";
  }

  function showPop(target, pinned) {
    var entry = DATA.glossary.find(function (g) { return g.slug === target.getAttribute("data-term"); });
    if (!entry) return;
    clearTimeout(hideTimer);
    popPinned = !!pinned;
    renderPop(entry);
    positionPop(target);
    pop.classList.add("show");
  }
  function scheduleHide() { hideTimer = setTimeout(hidePop, 180); }
  function hidePop() { popPinned = false; pop.classList.remove("show"); }

  function wireGlossEvents(root) {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
    root.addEventListener("mouseover", function (e) {
      var t = e.target.closest && e.target.closest(".gloss");
      if (t && canHover && !popPinned) { clearTimeout(hideTimer); showPop(t, false); }
    });
    root.addEventListener("mouseout", function (e) {
      var t = e.target.closest && e.target.closest(".gloss");
      if (t && canHover && !popPinned) scheduleHide();
    });
    root.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest(".gloss");
      if (t) { e.preventDefault(); showPop(t, true); }
    });
    root.addEventListener("keydown", function (e) {
      var t = e.target.closest && e.target.closest(".gloss");
      if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showPop(t, true); }
    });
  }

  /* =========================================================================
     RENDER
     ========================================================================= */
  var contentEl, tocEl, scroller, sectionEls = [];

  function renderMeta() {
    var m = DATA.meta;
    document.title = m.title + " — " + m.org;
    var header = el("div", { "class": "doc-header" });
    header.innerHTML =
      '<div class="eyebrow">' + m.org + "</div>" +
      "<h1>" + m.title + "</h1>";
    var meta = el("div", { "class": "doc-meta" });
    meta.innerHTML =
      '<span class="chip">📍 ' + m.address + "</span>" +
      '<span class="chip">✉️ <a href="mailto:' + m.email + '">' + m.email + "</a></span>" +
      '<span class="chip">📞 <a href="tel:' + m.phone.replace(/[^0-9]/g, "") + '">' + m.phone + "</a></span>" +
      '<span class="chip">Effective <strong>' + m.effective + "</strong></span>" +
      '<span class="chip">Updated <strong>' + m.updated + "</strong></span>";
    contentEl.appendChild(header);
    contentEl.appendChild(meta);
  }

  function renderSections() {
    DATA.sections.forEach(function (sec, i) {
      var s = el("section", { "class": "sec", id: sec.id });
      var h2 = el("h2", null, '<span class="sec-count">' + (i + 1) + "</span>" + sec.title);
      s.appendChild(h2);
      var body = el("div");
      body.innerHTML = sec.html;
      // add hover anchors to h3s
      body.querySelectorAll("h3[id]").forEach(function (h) {
        var a = el("a", { "class": "anchor", href: "#" + h.id, "aria-hidden": "true" }, "#");
        h.appendChild(a);
      });
      while (body.firstChild) s.appendChild(body.firstChild);
      contentEl.appendChild(s);
      sectionEls.push(s);
    });
    renderGlossarySection();
  }

  function renderGlossarySection() {
    var s = el("section", { "class": "sec", id: GLOSSARY_SECTION_ID });
    s.appendChild(el("h2", null, '<span class="sec-count">' + (DATA.sections.length + 1) + "</span>Glossary"));
    s.appendChild(el("p", { "class": "no-gloss" }, "The following terms are used throughout this handbook. You'll also see them <span class=\"gloss-demo\">underlined</span> in the text above — hover or tap any underlined term for a quick definition."));

    var terms = DATA.glossary.slice().sort(function (a, b) {
      return a.term.toLowerCase().localeCompare(b.term.toLowerCase());
    });

    var index = el("div", { "class": "gloss-index no-gloss" });
    terms.forEach(function (g) {
      index.appendChild(el("a", { href: "#gloss-" + g.slug, "data-nav": "gloss-" + g.slug }, g.term));
    });
    s.appendChild(index);

    var list = el("div", { "class": "glossary-list no-gloss" });
    terms.forEach(function (g) {
      var e = el("div", { "class": "g-entry", id: "gloss-" + g.slug });
      var more = g.see ? ' <a class="g-more" href="#' + g.see + '" data-nav="' + g.see + '">Read more &rarr;</a>' : "";
      e.innerHTML = '<div class="g-term">' + g.term + "</div>" +
                    '<div class="g-def">' + g.definition + more + "</div>";
      list.appendChild(e);
    });
    s.appendChild(list);
    contentEl.appendChild(s);
    sectionEls.push(s);

    // wire "Read more" / index jumps
    s.querySelectorAll("[data-nav]").forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); goToAnchor(this.getAttribute("data-nav")); });
    });
  }

  /* =========================================================================
     SIDEBAR / TOC
     ========================================================================= */
  function buildTOC() {
    var ul = el("ul");
    DATA.sections.forEach(function (sec) {
      ul.appendChild(tocItem(sec.id, sec.title, subHeadings(sec)));
    });
    ul.appendChild(tocItem(GLOSSARY_SECTION_ID, "Glossary", []));
    tocEl.appendChild(ul);
  }
  function subHeadings(sec) {
    var d = document.createElement("div"); d.innerHTML = sec.html;
    return Array.prototype.map.call(d.querySelectorAll("h3[id]"), function (h) {
      return { id: h.id, title: h.textContent };
    });
  }
  function tocItem(id, title, subs) {
    var li = el("li");
    var a = el("a", { "class": "sec-link", href: "#" + id, "data-target": id }, title);
    a.addEventListener("click", function (e) { e.preventDefault(); goToAnchor(id); });
    li.appendChild(a);
    if (subs.length) {
      var subUl = el("ul", { "class": "sub" });
      subs.forEach(function (h) {
        var sa = el("a", { href: "#" + h.id, "data-target": h.id }, h.title);
        sa.addEventListener("click", function (e) { e.preventDefault(); goToAnchor(h.id); });
        subUl.appendChild(el("li", null).appendChild(sa).parentNode);
      });
      li.appendChild(subUl);
    }
    return li;
  }

  /* =========================================================================
     NAVIGATION / SCROLL SPY
     ========================================================================= */
  function goToAnchor(id) {
    exitSearch();
    var target = document.getElementById(id);
    if (!target) return;
    closeNav();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    // brief highlight for glossary entries
    if (target.classList.contains("g-entry")) {
      target.style.transition = "background .3s"; target.style.background = "var(--accent-soft)";
      setTimeout(function () { target.style.background = ""; }, 900);
    }
  }

  function scrollSpy() {
    var links = tocEl.querySelectorAll("[data-target]");
    var map = {};
    links.forEach(function (l) { map[l.getAttribute("data-target")] = l; });
    var ids = Object.keys(map);
    var best = null, bestTop = -Infinity;
    ids.forEach(function (id) {
      var e = document.getElementById(id);
      if (!e) return;
      var top = e.getBoundingClientRect().top;
      if (top <= 120 && top > bestTop) { bestTop = top; best = id; }
    });
    links.forEach(function (l) { l.classList.remove("active"); });
    if (best && map[best]) {
      map[best].classList.add("active");
      // also light up parent section link
      var section = map[best].closest("li");
      var top = section && section.querySelector(".sec-link");
      if (top) top.classList.add("active");
    }
  }

  /* =========================================================================
     SEARCH
     ========================================================================= */
  var searchIndex = [];
  function buildSearchIndex() {
    DATA.sections.forEach(function (sec) {
      var d = document.createElement("div"); d.innerHTML = sec.html;
      // section intro (text before first h3)
      var blocks = [];
      var current = { id: sec.id, crumb: sec.title, title: sec.title, text: "" };
      Array.prototype.forEach.call(d.childNodes, function (node) {
        if (node.nodeName === "H3" || node.nodeName === "H4") {
          if (current.text.trim()) blocks.push(current);
          current = {
            id: node.id || sec.id,
            crumb: sec.title,
            title: node.textContent.replace(/#$/, "").trim(),
            text: ""
          };
        } else {
          current.text += " " + (node.textContent || "");
        }
      });
      if (current.text.trim()) blocks.push(current);
      blocks.forEach(function (b) { b.text = b.text.replace(/\s+/g, " ").trim(); searchIndex.push(b); });
    });
    DATA.glossary.forEach(function (g) {
      searchIndex.push({ id: "gloss-" + g.slug, crumb: "Glossary", title: g.term, text: textOf(g.definition) });
    });
  }

  function runSearch(q) {
    q = q.trim().toLowerCase();
    if (q.length < 2) { exitSearch(); return; }
    var terms = q.split(/\s+/);
    var hits = searchIndex.map(function (b) {
      var hay = (b.title + " " + b.text).toLowerCase();
      var score = 0, all = true;
      terms.forEach(function (t) {
        var inTitle = b.title.toLowerCase().indexOf(t) !== -1;
        var inText = hay.indexOf(t) !== -1;
        if (!inText) all = false;
        if (inTitle) score += 5;
        if (inText) score += 1;
      });
      return all ? { b: b, score: score } : null;
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });

    renderResults(hits, q, terms);
  }

  function snippet(text, terms) {
    var lower = text.toLowerCase(), idx = -1;
    terms.forEach(function (t) { var i = lower.indexOf(t); if (i !== -1 && (idx === -1 || i < idx)) idx = i; });
    if (idx === -1) idx = 0;
    var start = Math.max(0, idx - 40);
    var frag = (start > 0 ? "…" : "") + text.slice(start, start + 160) + (text.length > start + 160 ? "…" : "");
    terms.forEach(function (t) {
      frag = frag.replace(new RegExp("(" + escapeRe(t) + ")", "gi"), "<mark>$1</mark>");
    });
    return frag;
  }

  function renderResults(hits, q, terms) {
    sectionEls.forEach(function (s) { s.style.display = "none"; });
    document.querySelector(".doc-header").style.display = "none";
    document.querySelector(".doc-meta").style.display = "none";
    var box = document.getElementById("search-results");
    if (!box) { box = el("div", { id: "search-results", "class": "search-results" }); contentEl.appendChild(box); }
    box.style.display = "block";
    if (!hits.length) {
      box.innerHTML = '<div class="search-empty">No results for “' + q + '”.</div>';
      return;
    }
    box.innerHTML = '<div class="sr-head">' + hits.length + ' result' + (hits.length > 1 ? "s" : "") + ' for “' + q + '”</div>';
    hits.slice(0, 40).forEach(function (h) {
      var a = el("a", { "class": "sr-item", href: "#" + h.b.id });
      a.innerHTML = '<div class="sr-crumb">' + h.b.crumb + "</div>" +
        '<div class="sr-title">' + h.b.title + "</div>" +
        '<div class="sr-snippet">' + snippet(h.b.text || h.b.title, terms) + "</div>";
      a.addEventListener("click", function (e) { e.preventDefault(); goToAnchor(h.b.id); });
      box.appendChild(a);
    });
  }

  function exitSearch() {
    var box = document.getElementById("search-results");
    if (box) box.style.display = "none";
    sectionEls.forEach(function (s) { s.style.display = ""; });
    var dh = document.querySelector(".doc-header"), dm = document.querySelector(".doc-meta");
    if (dh) dh.style.display = ""; if (dm) dm.style.display = "";
  }

  /* =========================================================================
     MOBILE NAV + MISC
     ========================================================================= */
  function openNav() { document.querySelector(".app").classList.add("nav-open"); }
  function closeNav() { document.querySelector(".app").classList.remove("nav-open"); }

  /* =========================================================================
     INIT
     ========================================================================= */
  function init() {
    buildGlossary();

    var app = el("div", { "class": "app" });
    app.innerHTML =
      '<aside class="sidebar">' +
        '<div class="sidebar-head"><div class="eyebrow">' + DATA.meta.org + '</div>' +
        '<h1>' + DATA.meta.title + '</h1></div>' +
        '<div class="search-wrap"><input type="search" id="search" placeholder="Search the handbook…" autocomplete="off" aria-label="Search"></div>' +
        '<nav class="toc" id="toc"></nav>' +
      '</aside>' +
      '<div class="backdrop"></div>' +
      '<div class="main">' +
        '<div class="topbar"><button class="menu-btn" aria-label="Menu">☰</button><h1>' + DATA.meta.title + '</h1></div>' +
        '<div class="content" id="content"></div>' +
      '</div>';
    document.body.appendChild(app);
    document.body.appendChild(el("button", { id: "to-top", "aria-label": "Back to top" }, "↑"));

    contentEl = document.getElementById("content");
    tocEl = document.getElementById("toc");
    scroller = window;   // the page/body is the scroll container

    renderMeta();
    renderSections();
    buildTOC();
    buildSearchIndex();
    buildPopover();

    // auto-link glossary across the whole content, then wire events
    linkGlossary(contentEl);
    wireGlossEvents(contentEl);

    // search
    var searchInput = document.getElementById("search");
    var t;
    searchInput.addEventListener("input", function () {
      clearTimeout(t); var v = this.value;
      t = setTimeout(function () { runSearch(v); }, 120);
    });
    searchInput.addEventListener("keydown", function (e) { if (e.key === "Escape") { this.value = ""; exitSearch(); } });

    // mobile nav
    app.querySelector(".menu-btn").addEventListener("click", openNav);
    app.querySelector(".backdrop").addEventListener("click", closeNav);

    // back to top
    var toTop = document.getElementById("to-top");
    toTop.addEventListener("click", function () { scroller.scrollTo({ top: 0, behavior: "smooth" }); });

    // scroll spy + to-top visibility
    var ticking = false;
    scroller.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        scrollSpy();
        toTop.classList.toggle("show", scrollTopOf(scroller) > 500);
        ticking = false;
      });
    }, { passive: true });
    scrollSpy();

    // open to hash if present
    if (location.hash) {
      var id = location.hash.slice(1);
      setTimeout(function () { goToAnchor(id); }, 60);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
