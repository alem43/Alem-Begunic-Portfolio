// Same conditions as the pinned layout in Work.astro.
const PINNED =
  "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 900px) and (min-height: 560px)";

/**
 * Moves the project row sideways 1:1 with vertical scroll while the section is pinned.
 * Returns the update function so smooth scrolling can call it in the same frame it moves the page.
 */
export function initReel(): (() => void) | undefined {
  const reel = document.querySelector<HTMLElement>("[data-reel]");
  const pin = reel?.querySelector<HTMLElement>(".reel__pin");
  const track = reel?.querySelector<HTMLElement>("[data-reel-track]");
  if (!reel || !pin || !track) return undefined;

  const pinned = matchMedia(PINNED);
  let start = 0;
  let travel = 0;

  const update = () => {
    if (!pinned.matches) return;
    const x = Math.min(Math.max(window.scrollY - start, 0), travel);
    track.style.transform = `translate3d(${-x}px, 0, 0)`;
  };

  const measure = () => {
    if (!pinned.matches) {
      track.style.transform = "";
      return;
    }
    start = reel.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(pin).top);
    travel = Math.max(0, reel.offsetHeight - pin.offsetHeight);
    update();
  };

  // Mouse focus must not move the row, or the click would land on something else.
  track.addEventListener("focusin", (e) => {
    const target = e.target as HTMLElement;
    const item = target.closest<HTMLElement>("li");
    if (!pinned.matches || !item || !target.matches(":focus-visible")) return;
    const x = item.offsetLeft - (pin.clientWidth - item.offsetWidth) / 2;
    const top = start + Math.min(Math.max(x, 0), travel);
    window.scrollTo({ top, behavior: "instant" });
    document.dispatchEvent(new CustomEvent("scroll-jump", { detail: top }));
  });

  window.addEventListener("scroll", update, { passive: true });
  pinned.addEventListener("change", measure);
  new ResizeObserver(measure).observe(document.body);
  measure();
  return update;
}
