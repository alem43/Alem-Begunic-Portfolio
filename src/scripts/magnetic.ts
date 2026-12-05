const STRENGTH = 0.28;
const LABEL_STRENGTH = 0.14;

export function initMagnetic() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-magnetic]")) {
    const label = el.querySelector<HTMLElement>("[data-magnetic-label]");

    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      el.classList.add("is-magnetic");
      el.style.transform = `translate3d(${x * STRENGTH}px, ${y * STRENGTH}px, 0)`;
      if (label) label.style.transform = `translate3d(${x * LABEL_STRENGTH}px, ${y * LABEL_STRENGTH}px, 0)`;
    });

    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-magnetic");
      el.style.transform = "";
      if (label) label.style.transform = "";
    });
  }
}
