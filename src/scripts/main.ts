import { initCursor } from "./cursor";

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function initTheme() {
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  if (!button) return;

  const sync = () => {
    const next = root.dataset["theme"] === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", `Switch to ${next} theme`);
  };

  button.addEventListener("click", () => {
    const next = root.dataset["theme"] === "dark" ? "light" : "dark";
    root.dataset["theme"] = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable, theme still applies for this visit */
    }
    sync();
  });

  sync();
}

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  const sentinel = document.querySelector<HTMLElement>(".hero");
  if (!header || !sentinel) return;

  new IntersectionObserver(([entry]) => header.classList.toggle("is-scrolled", !entry?.isIntersecting), {
    rootMargin: "-80% 0px 0px 0px",
  }).observe(sentinel);

  const links = [...header.querySelectorAll<HTMLAnchorElement>('.nav a[href^="#"]')];
  const sections = links
    .map((a) => document.querySelector<HTMLElement>(a.hash))
    .filter((s): s is HTMLElement => s !== null);

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const a of links) {
          if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => spy.observe(s));

  const menu = document.getElementById("mobile-menu");
  menu?.querySelectorAll("[data-menu-link]").forEach((link) => {
    link.addEventListener("click", () => menu.hidePopover());
  });
}

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  items.forEach((el) => io.observe(el));
}

function initClock() {
  const el = document.querySelector<HTMLTimeElement>("[data-clock]");
  const timeZone = el?.dataset["clock"];
  if (!el || !timeZone) return;

  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
  const tick = () => {
    const now = new Date();
    el.textContent = fmt.format(now);
    el.dateTime = now.toISOString();
  };
  tick();
  setInterval(tick, 30_000);
}

function initCopy() {
  const button = document.querySelector<HTMLButtonElement>("[data-copy]");
  const label = button?.querySelector<HTMLElement>("[data-copy-label]");
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  if (!button || !label || !navigator.clipboard) {
    button?.remove();
    return;
  }

  let timer: number | undefined;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset["copy"] ?? "");
      label.textContent = "Copied";
      if (status) status.textContent = "Email address copied to clipboard";
    } catch {
      label.textContent = "Copy failed";
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = "Copy email";
      if (status) status.textContent = "";
    }, 2000);
  });
}

function initParticles() {
  const host = document.querySelector<HTMLElement>("[data-particles]");
  if (!host || reducedMotion.matches) return;
  if (!matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)").matches) return;

  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;

  // Load the WebGL field on the first mouse movement so it never competes with the initial render.
  window.addEventListener(
    "pointermove",
    () => {
      import("./particles")
        .then(({ mountParticles }) => mountParticles(host))
        .catch(() => {
          /* WebGL unavailable: the hero stays static */
        });
    },
    { once: true, passive: true },
  );
}

initTheme();
initHeader();
initReveal();
initClock();
initCopy();
initParticles();
if (!reducedMotion.matches) initCursor();
