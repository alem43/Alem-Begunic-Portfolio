import { initCursor } from "./cursor";
import { initIntro } from "./intro";
import { initMagnetic } from "./magnetic";
import { initProjectPreview } from "./preview";
import { initSplitText } from "./split";

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function initTheme() {
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  if (!button) return;

  const sync = () => {
    const next = root.dataset["theme"] === "dark" ? "light" : "dark";
    const label = next === "light" ? button.dataset["labelLight"] : button.dataset["labelDark"];
    if (label) button.setAttribute("aria-label", label);
  };

  const apply = () => {
    const next = root.dataset["theme"] === "dark" ? "light" : "dark";
    root.dataset["theme"] = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable, theme still applies for this visit */
    }
    sync();
  };

  button.addEventListener("click", () => {
    if (!document.startViewTransition || reducedMotion.matches) {
      apply();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    root.classList.add("theme-switching");
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 650,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {
        /* transition skipped: the theme is already applied */
      });
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  });

  sync();
}

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;

  const sentinel = document.querySelector<HTMLElement>("[data-header-sentinel]");
  if (sentinel) {
    new IntersectionObserver(([entry]) => header.classList.toggle("is-scrolled", !entry?.isIntersecting), {
      rootMargin: "-80% 0px 0px 0px",
    }).observe(sentinel);
  } else {
    header.classList.add("is-scrolled");
  }

  const links = [...header.querySelectorAll<HTMLAnchorElement>(".nav a")].filter(
    (a) => a.pathname === location.pathname && a.hash,
  );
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
  if (!reducedMotion.matches) initSplitText();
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

function initCopy() {
  const button = document.querySelector<HTMLButtonElement>("[data-copy]");
  const label = button?.querySelector<HTMLElement>("[data-copy-label]");
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  if (!button || !label || !navigator.clipboard) {
    button?.remove();
    return;
  }

  const { copy = "", copyDefault = "", copyDone = "", copyFailed = "", copyAnnounce = "" } = button.dataset;
  let timer: number | undefined;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy);
      label.textContent = copyDone;
      if (status) status.textContent = copyAnnounce;
    } catch {
      label.textContent = copyFailed;
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = copyDefault;
      if (status) status.textContent = "";
    }, 2000);
  });
}

function initOfferLinks() {
  const message = document.querySelector<HTMLTextAreaElement>("#form-message");
  if (!message) return;
  document.querySelectorAll<HTMLAnchorElement>("[data-offer]").forEach((link) => {
    link.addEventListener("click", () => {
      if (!message.value.trim()) message.value = `${link.dataset["offer"] ?? ""}\n\n`;
    });
  });
}

function initContactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  const status = form?.querySelector<HTMLElement>("[data-form-status]");
  const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!form || !status || !submit) return;

  const { sending = "", success = "", error = "" } = form.dataset;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submit.disabled = true;
    status.dataset["state"] = "pending";
    status.textContent = sending;

    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error("Request failed");
      status.dataset["state"] = "success";
      status.textContent = success;
      form.reset();
    } catch {
      status.dataset["state"] = "error";
      status.textContent = error;
    } finally {
      submit.disabled = false;
    }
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

function initDesktopMotion() {
  const desktop = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!desktop || reducedMotion.matches) return;

  initCursor();
  initMagnetic();
  initProjectPreview();
  import("./smooth-scroll")
    .then(({ initSmoothScroll }) => initSmoothScroll())
    .catch(() => {
      /* native scrolling stays in place */
    });
}

initIntro();
initTheme();
initHeader();
initReveal();
initCopy();
initContactForm();
initOfferLinks();
initParticles();
initDesktopMotion();
