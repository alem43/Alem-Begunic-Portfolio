import Lenis from "lenis";

export function initSmoothScroll(onScroll?: () => void) {
  const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
  if (onScroll) lenis.on("scroll", onScroll);

  document.addEventListener("click", (e) => {
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (link.pathname !== location.pathname || link.origin !== location.origin) return;

    const hash = link.hash;
    if (hash === "#top") {
      e.preventDefault();
      lenis.scrollTo(0);
      history.pushState(null, "", location.pathname + location.search);
      return;
    }

    const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (!target) return;

    e.preventDefault();
    lenis.scrollTo(target, {
      onComplete: () => target.focus({ preventScroll: true }),
    });
    history.pushState(null, "", hash);
  });

  // Keyboard focus in the project row jumps the page; stop any momentum so it stays there.
  document.addEventListener("scroll-jump", (e) => {
    lenis.scrollTo((e as CustomEvent<number>).detail, { immediate: true, force: true });
  });

  document.getElementById("mobile-menu")?.addEventListener("toggle", (e) => {
    if ((e as ToggleEvent).newState === "open") lenis.stop();
    else lenis.start();
  });
}
