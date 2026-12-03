// The menu bar, the same on every page. On a wide screen it is a thin bar: the name, four links and
// "Let's talk". Once the page has scrolled it gets a dark backing, so it stays readable over anything.
// It slides away on the way down and comes back on the way up. On a phone the links fold into a
// "Menu" button that opens a full-screen list.

import { site } from "./content.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// page: "home", "work" or "contact". The home page scrolls to its own sections instead of loading a page.
export function setupNav({ page }) {
  const nav = document.getElementById("nav");
  if (!nav) return { close() {} };
  const home = page === "home";
  const items = [
    { label: "Home", href: home ? "#top" : "index.html", current: home },
    { label: "Work", href: home ? "#" : "work.html", jump: home ? "work" : "", current: page === "work" },
    { label: "About", href: home ? "#about" : "index.html#about" },
    { label: "Record", href: home ? "#" : "index.html#story", jump: home ? "story" : "" },
    { label: "Contact", href: "contact.html", current: page === "contact" },
  ];

  // The full-screen list for phones.
  const menu = document.createElement("div");
  menu.className = "menu";
  menu.id = "menu";
  menu.hidden = true;
  menu.innerHTML = `
    <nav aria-label="Menu">
      <ol class="menu-links">${items.map((it, i) => `
        <li style="--i:${i}"><a href="${it.href}"${it.jump ? ` data-jump="${it.jump}"` : ""}${it.current ? ' aria-current="page"' : ""}><span>${String(i + 1).padStart(2, "0")}</span>${esc(it.label)}</a></li>`).join("")}
      </ol>
    </nav>
    <div class="menu-foot" style="--i:${items.length}">
      <p class="menu-status"><i class="dot live" aria-hidden="true"></i>Available for work · Remote or relocation</p>
      <a class="btn btn-lg" href="contact.html">${esc(site.hire?.cta || "Let's talk")} <span aria-hidden="true">↗</span></a>
      <a class="menu-mail" href="mailto:${esc(site.email)}">${esc(site.email)}</a>
      <p class="menu-social">
        <a href="${esc(site.links.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
        <a href="${esc(site.links.github)}" target="_blank" rel="noopener">GitHub ↗</a>
      </p>
    </div>`;
  document.body.appendChild(menu);

  const btn = document.createElement("button");
  btn.className = "nav-menu";
  btn.type = "button";
  btn.setAttribute("aria-controls", "menu");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = `<span class="nav-menu-word">Menu</span><i aria-hidden="true"></i>`;
  nav.appendChild(btn);

  let open = false, closing = 0;
  function setOpen(v) {
    if (v === open) return;
    open = v;
    clearTimeout(closing);
    btn.setAttribute("aria-expanded", String(v));
    $word().textContent = v ? "Close" : "Menu";
    nav.classList.toggle("menu-open", v);
    document.documentElement.classList.toggle("menu-lock", v);
    if (v) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("open")));
    } else {
      menu.classList.remove("open");
      closing = setTimeout(() => { menu.hidden = true; }, 450);
    }
  }
  const $word = () => btn.querySelector(".nav-menu-word");
  btn.addEventListener("click", () => setOpen(!open));
  // Picking a link closes the list; the page's own handlers then scroll or load as usual.
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) { setOpen(false); btn.focus(); } });
  window.addEventListener("resize", () => { if (open && innerWidth > 720) setOpen(false); });

  // A backing once the page has moved, and out of the way while reading down the page.
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("solid", y > 24);
    if (!open && Math.abs(y - lastY) > 6) {
      nav.classList.toggle("hide", y > lastY && y > 200);
      lastY = y;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  return { close: () => setOpen(false) };
}
