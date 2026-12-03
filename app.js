(function () {
  "use strict";

  // ---------- 链接 ----------
  var ENGINES = {
    google: function (q) { return "https://www.google.com/search?udm=2&q=" + encodeURIComponent(q); },
    bing: function (q) { return "https://www.bing.com/images/search?q=" + encodeURIComponent(q); },
    baidu: function (q) { return "https://image.baidu.com/search/index?tn=baiduimage&word=" + encodeURIComponent(q); }
  };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var engine = store.get("engine") || "google";
  function img(q) { return (ENGINES[engine] || ENGINES.google)(q); }
  function wiki(t) { return "https://en.wikipedia.org/wiki/" + encodeURIComponent(t); }
  function zhwiki(t) { return "https://zh.wikipedia.org/wiki/" + encodeURIComponent(t); }
  function powo(t) { return "https://powo.science.kew.org/results?q=" + encodeURIComponent(t); }

  // 术语的看图关键词：去掉括号与冒号后内容里的结构词，斜杠换空格，加 botany
  function termQuery(en) {
    var s = en.replace(/\(.*?\)/g, " ").replace(/[\/:+,]/g, " ").replace(/\s+/g, " ").trim();
    return s + " botany";
  }

  // ---------- 数据整理 ----------
  var TERMS = [];
  window.TERM_SECTIONS.forEach(function (sec) {
    sec[3].forEach(function (grp) {
      grp[1].forEach(function (r) {
        TERMS.push({ sec: sec[0], group: grp[0], en: r[0], zh: r[1], note: r[2] || "" });
      });
    });
  });

  var CLADE_NAME = {};
  window.CLADES.forEach(function (c) { CLADE_NAME[c[0]] = c; });
  var TAXA = window.TAXA.map(function (r) {
    return {
      clade: r[0], order: r[1], orderZh: r[2], family: r[3], familyZh: r[4],
      genera: r[5].split("|").map(function (g) {
        var i = g.indexOf(" ");
        return { lat: g.slice(0, i), zh: g.slice(i + 1) };
      }),
      note: r[6] || "", wiki: r[7] || r[3]
    };
  });

  // ---------- 工具 ----------
  var $ = function (s) { return document.querySelector(s); };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function hl(s, q) {
    var e = esc(s);
    if (!q) return e;
    var i = s.toLowerCase().indexOf(q);
    if (i < 0) return e;
    return esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + q.length)) + "</mark>" + esc(s.slice(i + q.length));
  }
  function a(href, text, cls) {
    return '<a class="' + (cls || "lk") + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + text + "</a>";
  }

  var state = { view: "terms", q: "", termSec: "all", clade: "all", deck: "terms", dir: "en" };
  var main = $("#main"), chips = $("#chips"), count = $("#count");

  // ---------- 形态术语 ----------
  function matchTerm(t, q) {
    return !q || (t.en + " " + t.zh + " " + t.note + " " + t.group).toLowerCase().indexOf(q) >= 0;
  }
  function renderTerms() {
    var q = state.q;
    var counts = {};
    TERMS.forEach(function (t) { if (matchTerm(t, q)) counts[t.sec] = (counts[t.sec] || 0) + 1; });
    var total = 0; for (var k in counts) total += counts[k];

    chips.innerHTML = chip("all", "全部", total, state.termSec) +
      window.TERM_SECTIONS.map(function (s) { return chip(s[0], s[1], counts[s[0]] || 0, state.termSec); }).join("");

    var html = "";
    window.TERM_SECTIONS.forEach(function (s) {
      if (state.termSec !== "all" && state.termSec !== s[0]) return;
      var body = "";
      s[3].forEach(function (g) {
        var rows = TERMS.filter(function (t) { return t.sec === s[0] && t.group === g[0] && matchTerm(t, q); });
        if (!rows.length) return;
        if (g[0]) body += '<h3 class="group">' + esc(g[0]) + "</h3>";
        body += '<div class="terms">' + rows.map(function (t) {
          return '<div class="term"><div class="en">' + hl(t.en, q) + '</div><div class="zh">' + hl(t.zh, q) + "</div>" +
            a(img(termQuery(t.en)), "看图", "look") +
            (t.note ? '<div class="note">' + hl(t.note, q) + "</div>" : "") + "</div>";
        }).join("") + "</div>";
      });
      if (body) html += '<section class="block"><h2>' + esc(s[1]) + "<small>" + esc(s[2]) + "</small></h2>" + body + "</section>";
    });
    main.innerHTML = html || '<p class="empty">没有找到匹配的术语。</p>';
    var shown = state.termSec === "all" ? total : (counts[state.termSec] || 0);
    count.textContent = "显示 " + shown + " / " + TERMS.length + " 条术语";
  }

  // ---------- 目科属 ----------
  function matchTaxon(t, q) {
    if (!q) return true;
    var hay = [t.order, t.orderZh, t.family, t.familyZh, t.note].concat(
      t.genera.map(function (g) { return g.lat + " " + g.zh; })).join(" ").toLowerCase();
    return hay.indexOf(q) >= 0;
  }
  function renderTaxa() {
    var q = state.q;
    var counts = {}, total = 0;
    TAXA.forEach(function (t) { if (matchTaxon(t, q)) { counts[t.clade] = (counts[t.clade] || 0) + 1; total++; } });

    chips.innerHTML = chip("all", "全部", total, state.clade) +
      window.CLADES.map(function (c) { return chip(c[0], c[1], counts[c[0]] || 0, state.clade); }).join("");

    var html = "";
    window.CLADES.forEach(function (c) {
      if (state.clade !== "all" && state.clade !== c[0]) return;
      var fams = TAXA.filter(function (t) { return t.clade === c[0] && matchTaxon(t, q); });
      if (!fams.length) return;
      html += '<section class="block"><h2>' + esc(c[1]) + "<small>" + esc(c[2]) + "</small></h2>";
      var lastOrder = "";
      fams.forEach(function (t, i) {
        if (t.order !== lastOrder) {
          if (i) html += "</div>";
          html += '<div class="order"><b>' + hl(t.order, q) + "</b><span>" + hl(t.orderZh, q) + '</span></div><div class="fams">';
          lastOrder = t.order;
        }
        html += famCard(t, q);
      });
      html += "</div></section>";
    });
    main.innerHTML = html || '<p class="empty">没有找到匹配的科或属。</p>';
    var shown = state.clade === "all" ? total : (counts[state.clade] || 0);
    var gen = 0; TAXA.forEach(function (t) { gen += t.genera.length; });
    count.textContent = "显示 " + shown + " / " + TAXA.length + " 科 · 共 " + gen + " 属";
  }
  function famCard(t, q) {
    return '<article class="fam"><div class="hd"><span class="lat">' + hl(t.family, q) + '</span><span class="cn">' + hl(t.familyZh, q) + "</span></div>" +
      '<div class="links">' + a(img(t.family + " plant"), "看图") + a(wiki(t.wiki), "Wikipedia") +
      a(zhwiki(t.familyZh), "中文维基") + a(powo(t.family), "POWO") + "</div>" +
      '<ul class="genera">' + t.genera.map(function (g) {
        return "<li><i>" + hl(g.lat, q) + '</i><span class="gcn">' + hl(g.zh, q) + '</span><span class="gl">' +
          a(img(g.lat + " plant"), "图", "") + a(powo(g.lat), "POWO", "") + "</span></li>";
      }).join("") + "</ul>" +
      (t.note ? '<div class="note">' + hl(t.note, q) + "</div>" : "") + "</article>";
  }

  // ---------- 抽认卡 ----------
  var card = null, seen = 0, known = 0;
  function pool() {
    var q = state.q;
    if (state.deck === "terms") return TERMS.filter(function (t) { return matchTerm(t, q); }).map(function (t) {
      return { en: t.en, zh: t.zh, extra: t.note, tag: secName(t.sec), q: termQuery(t.en) };
    });
    var out = [];
    TAXA.filter(function (t) { return matchTaxon(t, q); }).forEach(function (t) {
      if (state.deck !== "genera") out.push({ en: t.family, zh: t.familyZh, extra: t.order + " " + t.orderZh, tag: "科", q: t.family + " plant", latin: true });
      if (state.deck !== "families") t.genera.forEach(function (g) {
        out.push({ en: g.lat, zh: g.zh, extra: t.family + " " + t.familyZh, tag: "属", q: g.lat + " plant", latin: true });
      });
    });
    return out;
  }
  function secName(id) {
    for (var i = 0; i < window.TERM_SECTIONS.length; i++) if (window.TERM_SECTIONS[i][0] === id) return window.TERM_SECTIONS[i][1];
    return "";
  }
  function nextCard() {
    var p = pool();
    card = p.length ? p[Math.floor(Math.random() * p.length)] : null;
    if (card) card.flipped = false;
  }
  function renderCards() {
    chips.innerHTML = "";
    var p = pool();
    if (!card) nextCard();
    var opt = function (key, val, label) {
      return '<button class="chip' + (state[key] === val ? " on" : "") + '" data-set="' + key + '" data-val="' + val + '">' + label + "</button>";
    };
    var html = '<div class="cards"><div class="opts">' +
      opt("deck", "terms", "形态术语") + opt("deck", "families", "科") + opt("deck", "genera", "属") + opt("deck", "taxa", "科+属") +
      "</div><div class=\"opts\">" + opt("dir", "en", "看英文 → 想中文") + opt("dir", "zh", "看中文 → 想英文") + "</div>";
    if (!card) {
      html += '<p class="empty">当前搜索条件下没有卡片。</p></div>';
    } else {
      var front = state.dir === "en" ? card.en : card.zh, back = state.dir === "en" ? card.zh : card.en;
      var fStyle = card.latin && state.dir === "en" ? ' style="font-style:italic"' : "";
      var bStyle = card.latin && state.dir === "zh" ? ' style="font-style:italic"' : "";
      html += '<div class="flash" id="flash" tabindex="0"><span class="tag">' + esc(card.tag) + "</span>" +
        '<div class="front"' + fStyle + ">" + esc(front) + "</div>" +
        (card.flipped
          ? '<div class="back"' + bStyle + ">" + esc(back) + "</div>" + (card.extra ? '<div class="extra">' + esc(card.extra) + "</div>" : "") +
            '<div class="hint">' + a(img(card.q), "看图") + "</div>"
          : '<div class="hint">点击卡片或按空格翻面</div>') +
        "</div>" +
        '<div class="nav">' +
        (card.flipped
          ? '<button class="btn" data-act="again">还不熟</button><button class="btn primary" data-act="know">认识了</button>'
          : '<button class="btn" data-act="flip">翻面</button><button class="btn" data-act="skip">跳过</button>') +
        "</div>" +
        '<div class="score">本轮 ' + seen + " 张 · 认识 " + known + " 张 · 卡池 " + p.length + " 张</div></div>";
    }
    main.innerHTML = html;
    count.textContent = "抽认卡：随机抽取，可配合搜索框缩小范围（如输入 Ericales 或 花冠）";
  }
  function cardAct(act) {
    if (!card) return;
    if (act === "flip") { card.flipped = true; }
    else if (act === "know") { seen++; known++; nextCard(); }
    else if (act === "again" || act === "skip") { if (act === "again") seen++; nextCard(); }
    renderCards();
  }

  // ---------- 通用 ----------
  function chip(id, label, n, cur) {
    return '<button class="chip' + (cur === id ? " on" : "") + (n ? "" : " zero") + '" data-chip="'+ id + '">' + esc(label) + '<span class="n">' + n + "</span></button>";
  }
  function render() {
    document.querySelectorAll(".tabs a").forEach(function (el) {
      var on = el.getAttribute("data-view") === state.view;
      el.classList.toggle("on", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (state.view === "taxa") renderTaxa();
    else if (state.view === "cards") renderCards();
    else renderTerms();
  }
  function fromHash() {
    var h = (location.hash || "#terms").slice(1);
    state.view = h === "taxa" || h === "cards" ? h : "terms";
    render();
  }

  var t0;
  $("#q").addEventListener("input", function (e) {
    clearTimeout(t0);
    t0 = setTimeout(function () {
      state.q = e.target.value.trim().toLowerCase();
      if (state.view === "cards") nextCard();
      render();
    }, 120);
  });
  var sel = $("#engine");
  sel.value = engine;
  sel.addEventListener("change", function () { engine = sel.value; store.set("engine", engine); render(); });

  chips.addEventListener("click", function (e) {
    var b = e.target.closest("[data-chip]");
    if (!b) return;
    var id = b.getAttribute("data-chip");
    if (state.view === "taxa") state.clade = id; else state.termSec = id;
    render();
    window.scrollTo({ top: 0 });
  });
  main.addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    var s = e.target.closest("[data-set]");
    if (s) { state[s.getAttribute("data-set")] = s.getAttribute("data-val"); nextCard(); render(); return; }
    var b = e.target.closest("[data-act]");
    if (b) { cardAct(b.getAttribute("data-act")); return; }
    if (e.target.closest("#flash") && card && !card.flipped) cardAct("flip");
  });
  document.addEventListener("keydown", function (e) {
    if (state.view !== "cards" || e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    if (e.key === " ") { e.preventDefault(); cardAct(card && card.flipped ? "know" : "flip"); }
    else if (e.key === "ArrowRight") cardAct(card && card.flipped ? "know" : "skip");
    else if (e.key === "ArrowLeft" && card && card.flipped) cardAct("again");
  });
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
