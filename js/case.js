// The case study: one tall page inside a sheet that slides up over whatever page is showing.
// Its parts rise into place as they are scrolled to, a line across the top shows how far down you are,
// and the steps of "how it works" light up one after another. The home page and the work page both use it.

import { site, projects } from "./content.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad2 = (n) => String(n).padStart(2, "0");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// The page says how to stop its own scrolling while the sheet is open, and what "Work with me" does.
let hooks = { lock() {}, hire() {} };
let seen = null;

// A project's picture is the file its `image:` line names in content.js. (A promise, so the pages that
// use it do not need to change if pictures are ever found some other way.)
export function findImage(p) {
  return Promise.resolve(p.image || null);
}

function openSheet(el) {
  el._lastFocus = document.activeElement;
  el.hidden = false;
  hooks.lock(true);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("open")));
  setTimeout(() => $(".sheet-panel", el).focus({ preventScroll: true }), 50);
}

export function closeSheet(el = $("#case")) {
  if (el.hidden) return;
  el.classList.remove("open");
  hooks.lock(false);
  setTimeout(() => { el.hidden = true; }, 750);
  el._lastFocus?.focus?.({ preventScroll: true });
}

function caseScroll() {
  const panel = $("#case .sheet-panel"), room = panel.scrollHeight - panel.clientHeight;
  $("#cs-bar").style.transform = `scaleX(${room > 0 ? clamp(panel.scrollTop / room, 0, 1) : 0})`;
  const top = panel.getBoundingClientRect().top;
  // The header gets a backing once the opening words have scrolled under it.
  panel.classList.toggle("cs-scrolled", panel.scrollTop > 40);
  // The tab of the part being read is marked.
  const secs = $$("[data-sec]", panel);
  let cur = 0;
  secs.forEach((el, k) => { if (el.getBoundingClientRect().top - top < panel.clientHeight * 0.35) cur = k; });
  $$(".cs-tabs a", panel).forEach((a, k) => a.classList.toggle("on", k === cur));
  // The steps of the architecture light up one after another as they are read.
  const flow = $(".cs-flow", panel);
  if (!flow) return;
  const box = flow.getBoundingClientRect();
  const p = clamp((top + panel.clientHeight * 0.62 - box.top) / Math.max(box.height, 1), 0, 1);
  flow.style.setProperty("--p", p.toFixed(3));
  const steps = $$(":scope > li", flow);
  steps.forEach((li, j) => li.classList.toggle("on", p >= (j + 0.35) / steps.length));
}

// One part of the case study: a numbered label on the left (on top on a phone), the content beside it.
const part = (id, no, title, html, extra = "") =>
  `<section class="cs-sec${extra}" id="cs-${id}" data-sec><header class="cs-sec-head" data-cs><span>${pad2(no)}</span><h3>${esc(title)}</h3></header><div class="cs-sec-body">${html}</div></section>`;

export function openCase(id) {
  const i = projects.findIndex((p) => p.id === id);
  if (i < 0) return;
  const p = projects[i], next = projects[(i + 1) % projects.length], t = p.tech || {};
  const body = $("#case-body"), sheet = $("#case"), panel = $(".sheet-panel", sheet);
  // The parts this project has. Older entries without a `tech` block still get a full page from their steps.
  const parts = [];
  parts.push(["overview", "Overview", `
    ${t.overview ? `<p class="cs-text">${esc(t.overview)}</p>` : ""}
    <div class="cs-result" data-cs><strong>${esc(p.metric.value)}</strong><span>${esc(p.metric.label)}</span></div>
    ${t.specs?.length ? `<dl class="cs-specs" data-cs>${t.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}`]);
  const arch = t.architecture?.length ? t.architecture : p.flow.map((name) => ({ name, text: "" }));
  parts.push(["architecture", t.architecture?.length ? "Architecture" : "How it works", `
    <ol class="cs-flow${t.architecture?.length ? " cs-arch" : ""}">${arch.map((a, j) => `
      <li><span>${pad2(j + 1)}</span><div><b>${esc(a.name)}</b>${a.text ? `<p>${esc(a.text)}</p>` : ""}</div></li>`).join("")}
    </ol>`]);
  if (t.decisions?.length) parts.push(["decisions", "Key decisions", `
    <div class="cs-cards">${t.decisions.map((d) => `<article class="cs-card" data-cs><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p></article>`).join("")}</div>`]);
  if (t.challenges?.length) parts.push(["challenges", "Problems solved", `
    <ol class="cs-probs">${t.challenges.map((c, j) => `
      <li data-cs><span>${pad2(j + 1)}</span><div><p class="cs-prob"><em>Problem</em>${esc(c.problem)}</p><p class="cs-sol"><em>Solution</em>${esc(c.solution)}</p></div></li>`).join("")}
    </ol>`]);
  parts.push(["built", "What I built", `
    <ol class="cs-built">${p.built.map((line, j) => `<li data-cs><span>${pad2(j + 1)}</span><p>${esc(line)}</p></li>`).join("")}</ol>`]);
  parts.push(["stack", "Built with", `<ul class="cs-stack" data-cs>${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`]);

  body.innerHTML = `
    <header class="cs-hero">
      <p class="cs-kicker"><span>${pad2(i + 1)} / ${pad2(projects.length)}</span>${esc(p.kind)}</p>
      <h2 class="cs-title" id="case-title">${esc(p.title)}</h2>
      <p class="cs-lead">${esc(p.summary)}</p>
      <dl class="cs-facts">
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Status</dt><dd>${esc(p.status)}</dd></div>
        <div><dt>Result</dt><dd>${esc(p.metric.value)} <small>${esc(p.metric.label)}</small></dd></div>
        ${p.link ? `<div><dt>Link</dt><dd><a href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label)} ↗</a></dd></div>` : ""}
      </dl>
    </header>
    <nav class="cs-tabs" aria-label="Parts of this case study">${parts.map(([pid, title], k) => `<a href="#cs-${pid}" data-tab="${pid}"><span>${pad2(k + 1)}</span>${esc(title)}</a>`).join("")}</nav>
    <figure class="cs-shot" data-cs hidden></figure>
    ${parts.map(([pid, title, html], k) => part(pid, k + 1, title, html)).join("")}
    <footer class="cs-end">
      <button class="cs-next" type="button" data-go="${next.id}"><span>Next project</span><strong>${esc(next.title)} →</strong></button>
      <a class="btn btn-lg" href="${esc(site.hire.href)}" data-hire>${esc(site.hire.cta)} <span aria-hidden="true">↗</span></a>
    </footer>`;
  $("#cs-name", sheet).textContent = p.title;
  // The tabs scroll the sheet to their part instead of changing the page's address.
  $$(".cs-tabs a", body).forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const target = $(`#cs-${a.dataset.tab}`, body);
    const head = $(".cs-top", sheet).offsetHeight + $(".cs-tabs", body).offsetHeight;
    panel.scrollTo({ top: target.offsetTop - head - 8, behavior: reduceMotion ? "auto" : "smooth" });
  }));
  $("[data-go]", body).addEventListener("click", (e) => openCase(e.currentTarget.dataset.go));
  // "Work with me" closes the case study and goes where the page says.
  $("[data-hire]", body).addEventListener("click", (e) => {
    e.preventDefault();
    closeSheet(sheet);
    setTimeout(() => hooks.hire(), 120);
  });
  // The project's picture, if it has one, sits under the opening words.
  findImage(p).then((src) => {
    const shot = $(".cs-shot", body);
    if (!src || !shot || $("#case-title", body)?.textContent !== p.title) return;
    shot.innerHTML = `<img src="${esc(src)}" alt="">`;
    shot.hidden = false;
  });
  panel.scrollTop = 0;
  if (seen) seen.disconnect();
  if ("IntersectionObserver" in window && !reduceMotion) {
    seen = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); seen.unobserve(en.target); }
    }), { root: panel, threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$("[data-cs]", body).forEach((el) => seen.observe(el));
  } else {
    $$("[data-cs]", body).forEach((el) => el.classList.add("in"));
  }
  caseScroll();
  if (sheet.hidden) openSheet(sheet);
}

// Call once per page. `lock(true/false)` stops and restarts the page's own scrolling; `hire()` is what
// the "Work with me" button at the end of a case study does.
export function setupCase(pageHooks) {
  hooks = { ...hooks, ...pageHooks };
  const sheet = $("#case");
  sheet.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeSheet(sheet); });
  $(".sheet-panel", sheet).addEventListener("scroll", caseScroll, { passive: true });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(sheet); });
  // Any button that names a project opens its case study.
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-id]");
    if (b) openCase(b.dataset.id);
  });
}
