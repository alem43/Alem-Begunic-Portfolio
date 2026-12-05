export function initIntro() {
  const root = document.documentElement;
  if (!root.classList.contains("intro")) return;

  const intro = document.querySelector<HTMLElement>("[data-intro]");
  if (!intro) {
    root.classList.remove("intro");
    return;
  }

  const finish = () => {
    intro.remove();
    root.classList.remove("intro");
    window.removeEventListener("keydown", skip);
  };

  const skip = () => intro.classList.add("is-skipping");

  intro.addEventListener("animationend", (e) => {
    if (e.target === intro) finish();
  });
  intro.addEventListener("pointerdown", skip);
  window.addEventListener("keydown", skip);
}
