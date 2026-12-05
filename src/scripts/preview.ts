export function initProjectPreview() {
  const list = document.querySelector<HTMLElement>("[data-preview-list]");
  const host = document.querySelector<HTMLElement>("[data-preview-host]");
  if (!list || !host) return;
  if (!matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)").matches) return;

  const images = new Map<string, HTMLElement>();
  host.querySelectorAll<HTMLElement>("[data-preview-img]").forEach((img) => {
    images.set(img.dataset["previewImg"] ?? "", img);
  });

  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry?.isIntersecting) return;
      host.classList.add("is-armed");
      observer.disconnect();
    },
    { rootMargin: "50% 0px" },
  ).observe(list);

  const target = { x: 0, y: 0 };
  const pos = { x: 0, y: 0 };
  let tilt = 0;
  let raf = 0;
  let active = false;

  const render = () => {
    const dx = target.x - pos.x;
    pos.x += dx * 0.16;
    pos.y += (target.y - pos.y) * 0.16;
    tilt += (Math.max(-8, Math.min(8, dx * 0.08)) - tilt) * 0.12;
    const w = host.offsetWidth;
    const h = host.offsetHeight;
    host.style.transform = `translate3d(${pos.x - w / 2}px, ${pos.y - h / 2}px, 0) rotate(${tilt}deg)`;
    const settled = Math.abs(dx) < 0.2 && Math.abs(target.y - pos.y) < 0.2 && Math.abs(tilt) < 0.05;
    raf = active || !settled ? requestAnimationFrame(render) : 0;
  };

  list.addEventListener("pointermove", (e) => {
    target.x = e.clientX;
    target.y = e.clientY;
    if (!raf) raf = requestAnimationFrame(render);
  });

  list.querySelectorAll<HTMLElement>("[data-preview]").forEach((link) => {
    link.addEventListener("pointerenter", (e) => {
      if (!active) {
        pos.x = target.x = e.clientX;
        pos.y = target.y = e.clientY;
      }
      active = true;
      images.forEach((img, slug) => img.classList.toggle("is-current", slug === link.dataset["preview"]));
      host.classList.add("is-active");
      if (!raf) raf = requestAnimationFrame(render);
    });
  });

  list.addEventListener("pointerleave", () => {
    active = false;
    host.classList.remove("is-active");
  });
}
