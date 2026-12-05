interface Country {
  name: string;
  path: string;
}

const OPTIONS = 4;

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export function initCountryGame() {
  const root = document.querySelector<HTMLElement>("[data-game]");
  const data = root?.querySelector<HTMLScriptElement>("[data-game-data]");
  const map = root?.querySelector<SVGSVGElement>("[data-game-map]");
  const shape = root?.querySelector<SVGPathElement>("[data-game-shape]");
  const options = root?.querySelector<HTMLElement>("[data-game-options]");
  const feedback = root?.querySelector<HTMLElement>("[data-game-feedback]");
  const next = root?.querySelector<HTMLButtonElement>("[data-game-next]");
  const streakEl = root?.querySelector<HTMLElement>("[data-game-streak]");
  const bestEl = root?.querySelector<HTMLElement>("[data-game-best]");
  if (!root || !data || !map || !shape || !options || !feedback || !next || !streakEl || !bestEl) return;

  const countries = JSON.parse(data.textContent ?? "[]") as Country[];
  if (countries.length < OPTIONS) return;

  let streak = 0;
  let best = 0;
  try {
    best = Number(localStorage.getItem("country-best")) || 0;
  } catch {
    /* storage blocked: best score lasts for this visit */
  }
  bestEl.textContent = String(best);

  let queue: Country[] = [];

  const round = () => {
    if (queue.length === 0) queue = shuffle(countries);
    const answer = queue.pop()!;
    const choices = shuffle([
      answer,
      ...shuffle(countries.filter((c) => c !== answer)).slice(0, OPTIONS - 1),
    ]);

    shape.setAttribute("d", answer.path);
    map.classList.remove("is-right");
    feedback.textContent = "";
    next.hidden = true;

    options.replaceChildren(
      ...choices.map((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice.name;
        button.addEventListener("click", () => {
          const right = choice === answer;
          options.querySelectorAll("button").forEach((b) => {
            b.disabled = true;
            if (b.textContent === answer.name) b.classList.add("is-correct");
          });
          if (right) {
            streak += 1;
            map.classList.add("is-right");
            feedback.textContent = `Correct, it’s ${answer.name}.`;
            if (streak > best) {
              best = streak;
              bestEl.textContent = String(best);
              try {
                localStorage.setItem("country-best", String(best));
              } catch {
                /* storage blocked */
              }
            }
          } else {
            streak = 0;
            button.classList.add("is-wrong");
            feedback.textContent = `Not quite, that was ${answer.name}.`;
          }
          streakEl.textContent = String(streak);
          next.hidden = false;
          next.focus();
        });
        return button;
      }),
    );
  };

  next.addEventListener("click", round);
  round();
}
