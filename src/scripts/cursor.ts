const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary, label";

export function initCursor() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  dot.setAttribute("aria-hidden", "true");
  ring.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot);

  const target = { x: -100, y: -100 };
  const dotPos = { x: -100, y: -100 };
  const ringPos = { x: -100, y: -100 };
  let scale = 1;
  let raf = 0;

  const render = () => {
    dotPos.x += (target.x - dotPos.x) * 0.35;
    dotPos.y += (target.y - dotPos.y) * 0.35;
    ringPos.x += (target.x - ringPos.x) * 0.14;
    ringPos.y += (target.y - ringPos.y) * 0.14;

    dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${scale})`;

    const settled = Math.abs(target.x - ringPos.x) < 0.1 && Math.abs(target.y - ringPos.y) < 0.1;
    raf = settled ? 0 : requestAnimationFrame(render);
  };

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(render);
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      document.body.classList.add("has-cursor");
      wake();
    },
    { passive: true },
  );

  document.addEventListener("pointerover", (e) => {
    const hit = (e.target as Element | null)?.closest(INTERACTIVE);
    scale = hit ? 1.6 : 1;
    ring.classList.toggle("is-active", Boolean(hit));
    wake();
  });

  document.addEventListener("pointerdown", () => {
    scale *= 0.8;
    wake();
  });

  document.addEventListener("pointerup", () => {
    scale /= 0.8;
    wake();
  });

  document.documentElement.addEventListener("pointerleave", () => {
    document.body.classList.remove("has-cursor");
  });
}
