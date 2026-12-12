// Apple-inspired interactions: scroll reveal, typed hero, counters, tilt,
// cursor spotlight, live clock, copy email, publication filters.
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  root.classList.add("ax-js");

  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = doc.querySelector(".ax-toast");
    if (!el) {
      el = doc.createElement("div");
      el.className = "ax-toast";
      el.setAttribute("role", "status");
      doc.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-on");
    }, 2200);
  }

  /* ---------- Navbar: glass on scroll, hide/reveal, sliding hover pill ---------- */
  function initNav() {
    var nav = doc.getElementById("navbar");
    if (!nav) return;
    var hasHero = !!doc.querySelector(".ax-hero");
    var collapse = nav.querySelector(".navbar-collapse");
    var lastY = window.scrollY;
    var ticking = false;

    function menuOpen() {
      return collapse && (collapse.classList.contains("show") || collapse.classList.contains("collapsing"));
    }

    function update() {
      ticking = false;
      var y = window.scrollY;
      nav.classList.toggle("ax-scrolled", y > 8);
      nav.classList.toggle("ax-over-hero", hasHero && y <= 8 && !menuOpen());
      // Hide when scrolling down past the fold, reveal as soon as the reader scrolls up.
      if (!reduceMotion && !menuOpen() && y > 320 && y > lastY + 6) {
        root.classList.add("ax-nav-hidden");
      } else if (y < lastY - 6 || y <= 320) {
        root.classList.remove("ax-nav-hidden");
      }
      lastY = y;
    }
    update();
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    // Reveal the bar when the pointer reaches the top edge or focus enters it.
    doc.addEventListener("pointermove", function (e) {
      if (e.clientY < 12) root.classList.remove("ax-nav-hidden");
    });
    nav.addEventListener("focusin", function () {
      root.classList.remove("ax-nav-hidden");
    });

    // Stagger index for the mobile menu animation.
    $all(".navbar-nav > li", nav).forEach(function (li, i) {
      li.style.setProperty("--i", i);
    });
    if (collapse && window.jQuery) {
      window.jQuery(collapse).on("show.bs.collapse hidden.bs.collapse", update);
    }

    // Sliding pill that follows the hovered link and rests on the current page.
    var list = nav.querySelector(".navbar-nav");
    if (!list) return;
    var links = $all(".nav-item > a.nav-link", list);
    if (!links.length) return;
    var pill = doc.createElement("span");
    pill.className = "ax-nav-pill";
    pill.setAttribute("aria-hidden", "true");
    list.insertBefore(pill, list.firstChild);
    var activeLink = list.querySelector(".nav-item.active > a.nav-link");
    var wide = window.matchMedia("(min-width: 576px)");

    function place(link, instant) {
      if (!link || !wide.matches) {
        pill.classList.remove("is-on");
        return;
      }
      var lr = list.getBoundingClientRect();
      var r = link.getBoundingClientRect();
      if (instant) pill.classList.add("no-anim");
      pill.style.width = r.width + "px";
      pill.style.height = r.height + "px";
      pill.style.transform = "translate(" + (r.left - lr.left) + "px," + (r.top - lr.top) + "px)";
      pill.classList.add("is-on");
      pill.classList.toggle("is-rest", link === activeLink);
      if (instant) {
        void pill.offsetWidth;
        pill.classList.remove("no-anim");
      }
    }

    links.forEach(function (link) {
      link.addEventListener("pointerenter", function () {
        place(link);
      });
      link.addEventListener("focus", function () {
        place(link);
      });
    });
    list.addEventListener("pointerleave", function () {
      place(activeLink);
    });
    list.addEventListener("focusout", function (e) {
      if (!list.contains(e.relatedTarget)) place(activeLink);
    });
    function rest() {
      place(activeLink, true);
    }
    window.addEventListener("resize", rest);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(rest);
    rest();
  }

  /* ---------- Theme toggle: spin the icon on click ---------- */
  function initThemeToggle() {
    var btn = doc.getElementById("light-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      btn.classList.remove("ax-spin");
      void btn.offsetWidth;
      btn.classList.add("ax-spin");
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var items = $all(".ax-reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Typed rotating words ---------- */
  function initTyped() {
    var el = doc.querySelector(".ax-typed");
    if (!el) return;
    var words;
    try {
      words = JSON.parse(el.getAttribute("data-words"));
    } catch (e) {
      return;
    }
    if (!words || words.length < 2 || reduceMotion) return;
    var w = 0;
    var i = words[0].length;
    var deleting = true;
    var hold = 2200;
    function tick() {
      var word = words[w];
      if (deleting) {
        i--;
        el.textContent = word.slice(0, i);
        if (i <= 0) {
          deleting = false;
          w = (w + 1) % words.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 34);
      } else {
        word = words[w];
        i++;
        el.textContent = word.slice(0, i);
        if (i >= word.length) {
          deleting = true;
          setTimeout(tick, hold);
          return;
        }
        setTimeout(tick, 62);
      }
    }
    setTimeout(tick, hold + 600);
  }

  /* ---------- Count-up numbers ---------- */
  function initCounters() {
    var nums = $all(".ax-count");
    if (!nums.length) return;
    function run(el) {
      var to = parseFloat(el.getAttribute("data-to")) || 0;
      if (reduceMotion) {
        el.textContent = to;
        return;
      }
      var start = null;
      var dur = 1400;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(to * eased);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) {
      nums.forEach(run);
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            run(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    nums.forEach(function (el) {
      el.textContent = "0";
      io.observe(el);
    });
  }

  /* ---------- Hero: tilt photo + parallax aurora ---------- */
  function initHero() {
    var hero = doc.querySelector(".ax-hero");
    if (!hero || reduceMotion || !finePointer) return;
    var tilt = hero.querySelector("[data-tilt]");
    var raf = null;
    var last = null;
    hero.addEventListener("pointermove", function (e) {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var r = hero.getBoundingClientRect();
        var px = (last.clientX - r.left) / r.width - 0.5;
        var py = (last.clientY - r.top) / r.height - 0.5;
        hero.style.setProperty("--px", px.toFixed(3));
        hero.style.setProperty("--py", py.toFixed(3));
        if (tilt) {
          var t = tilt.getBoundingClientRect();
          var tx = (last.clientX - t.left) / t.width;
          var ty = (last.clientY - t.top) / t.height;
          var inside = tx >= -0.15 && tx <= 1.15 && ty >= -0.15 && ty <= 1.15;
          tilt.style.setProperty("--ry", inside ? ((tx - 0.5) * 14).toFixed(2) + "deg" : "0deg");
          tilt.style.setProperty("--rx", inside ? ((0.5 - ty) * 14).toFixed(2) + "deg" : "0deg");
          tilt.style.setProperty("--gx", (tx * 100).toFixed(1) + "%");
          tilt.style.setProperty("--gy", (ty * 100).toFixed(1) + "%");
        }
      });
    });
    hero.addEventListener("pointerleave", function () {
      hero.style.setProperty("--px", 0);
      hero.style.setProperty("--py", 0);
      if (tilt) {
        tilt.style.setProperty("--rx", "0deg");
        tilt.style.setProperty("--ry", "0deg");
      }
    });
  }

  /* ---------- Cursor spotlight on cards ---------- */
  function initSpotlight() {
    if (!finePointer) return;
    $all(".ax-spot").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  /* ---------- Live local clock ---------- */
  function initClock() {
    var el = doc.querySelector(".ax-clock");
    if (!el) return;
    var out = el.querySelector(".ax-clock-time");
    var tz = el.getAttribute("data-tz");
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz || undefined });
    } catch (e) {
      fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
    }
    function render() {
      out.textContent = fmt.format(new Date()) + " local time";
    }
    render();
    setInterval(render, 15000);
  }

  /* ---------- Email: decode + copy ---------- */
  function decodeEmail(s) {
    try {
      return decodeURIComponent(s);
    } catch (e) {
      return s;
    }
  }

  function initEmail() {
    $all(".ax-email-text[data-email]").forEach(function (el) {
      el.textContent = decodeEmail(el.getAttribute("data-email"));
    });
    $all(".ax-email-copy[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = decodeEmail(btn.getAttribute("data-copy"));
        var label = btn.querySelector("span");
        var done = function () {
          btn.classList.add("is-done");
          if (label) label.textContent = "Copied";
          toast("Email address copied to clipboard");
          setTimeout(function () {
            btn.classList.remove("is-done");
            if (label) label.textContent = "Copy";
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done, function () {
            toast(value);
          });
        } else {
          toast(value);
        }
      });
    });
  }

  /* ---------- Publications: filter chips (year / type) ---------- */
  function initPubFilter() {
    var bar = doc.querySelector("[data-pub-filter]");
    if (!bar) return;
    var scope = doc.querySelector(".publications");
    if (!scope) return;
    var items = $all("ol.bibliography > li", scope);
    if (!items.length) return;

    // Tag every entry with its year (from the preceding year heading) and venue badge.
    var groups = [];
    var currentYear = "";
    $all("h2.bibliography, ol.bibliography", scope).forEach(function (node) {
      if (node.tagName === "H2") {
        currentYear = node.textContent.trim();
        groups.push({ heading: node, list: null });
      } else {
        if (groups.length) groups[groups.length - 1].list = node;
        $all(":scope > li", node).forEach(function (li) {
          li.setAttribute("data-year", currentYear);
          var badge = li.querySelector(".abbr abbr");
          li.setAttribute("data-venue", badge ? badge.textContent.trim() : "");
        });
      }
    });

    var filters = [{ key: "all", label: "All", test: null }];
    var years = [];
    items.forEach(function (li) {
      var y = li.getAttribute("data-year");
      if (y && years.indexOf(y) === -1) years.push(y);
    });
    years.forEach(function (y) {
      filters.push({ key: "y:" + y, label: y, attr: "data-year", value: y });
    });
    var venues = [];
    items.forEach(function (li) {
      var v = li.getAttribute("data-venue");
      if (v && venues.indexOf(v) === -1) venues.push(v);
    });
    venues.forEach(function (v) {
      filters.push({ key: "v:" + v, label: v, attr: "data-venue", value: v });
    });

    function count(f) {
      if (!f.attr) return items.length;
      return items.filter(function (li) {
        return li.getAttribute(f.attr) === f.value;
      }).length;
    }

    filters.forEach(function (f, idx) {
      var b = doc.createElement("button");
      b.type = "button";
      b.className = "ax-filter-btn" + (idx === 0 ? " is-active" : "");
      b.innerHTML = "";
      b.appendChild(doc.createTextNode(f.label));
      var c = doc.createElement("span");
      c.className = "ax-filter-count";
      c.textContent = count(f);
      b.appendChild(c);
      b.addEventListener("click", function () {
        $all(".ax-filter-btn", bar).forEach(function (x) {
          x.classList.remove("is-active");
        });
        b.classList.add("is-active");
        items.forEach(function (li) {
          var show = !f.attr || li.getAttribute(f.attr) === f.value;
          li.classList.toggle("ax-pub-hidden", !show);
        });
        groups.forEach(function (g) {
          if (!g.list) return;
          var visible = $all(":scope > li", g.list).some(function (li) {
            return !li.classList.contains("ax-pub-hidden");
          });
          g.heading.classList.toggle("ax-pub-hidden", !visible);
          g.list.classList.toggle("ax-pub-hidden", !visible);
        });
      });
      bar.appendChild(b);
    });
  }

  function init() {
    initNav();
    initThemeToggle();
    initReveal();
    initTyped();
    initCounters();
    initHero();
    initSpotlight();
    initClock();
    initEmail();
    initPubFilter();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
