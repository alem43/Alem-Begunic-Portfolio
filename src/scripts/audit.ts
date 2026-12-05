const ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"] as const;
const METRICS = [
  ["first-contentful-paint", "First Contentful Paint"],
  ["largest-contentful-paint", "Largest Contentful Paint"],
  ["total-blocking-time", "Total Blocking Time"],
  ["cumulative-layout-shift", "Cumulative Layout Shift"],
  ["speed-index", "Speed Index"],
] as const;
const MAX_FIXES = 5;

interface Audit {
  title: string;
  score: number | null;
  scoreDisplayMode?: string;
  displayValue?: string;
  metricSavings?: Record<string, number>;
  details?: { type?: string; overallSavingsMs?: number; data?: string };
}

interface LighthouseResult {
  finalDisplayedUrl?: string;
  finalUrl?: string;
  categories: Record<string, { score: number | null; auditRefs: { id: string; weight: number }[] }>;
  audits: Record<string, Audit>;
}

interface Strings {
  running: string;
  errorInvalid: string;
  errorFailed: string;
  errorQuota: string;
  noFixes: string;
  scores: { performance: string; accessibility: string; bestPractices: string; seo: string };
}

export function normalizeUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!/^https?:$/.test(url.protocol) || !url.hostname.includes(".")) return null;
    return url.href;
  } catch {
    return null;
  }
}

function rating(score: number | null): "is-good" | "is-ok" | "is-bad" {
  if (score === null) return "is-ok";
  if (score >= 0.9) return "is-good";
  if (score >= 0.5) return "is-ok";
  return "is-bad";
}

function savings(a: Audit): number {
  const m = a.metricSavings ?? {};
  return (
    (m["LCP"] ?? 0) +
    (m["FCP"] ?? 0) +
    (m["TBT"] ?? 0) +
    (m["CLS"] ?? 0) * 1000 +
    (a.details?.overallSavingsMs ?? 0)
  );
}

export function topFixes(lhr: LighthouseResult): Audit[] {
  const perfIds = new Set(lhr.categories["performance"]?.auditRefs.map((r) => r.id) ?? []);
  const performance = [...perfIds]
    .map((id) => lhr.audits[id])
    .filter(
      (a): a is Audit =>
        !!a &&
        a.score !== null &&
        a.score < 0.9 &&
        (a.scoreDisplayMode === "metricSavings" || a.details?.type === "opportunity"),
    )
    .sort((a, b) => savings(b) - savings(a));

  const others = (["accessibility", "seo", "best-practices"] as const)
    .flatMap((cat) => lhr.categories[cat]?.auditRefs.filter((r) => r.weight > 0).map((r) => r.id) ?? [])
    .map((id) => lhr.audits[id])
    .filter((a): a is Audit => !!a && a.score === 0);

  const seen = new Set<string>();
  return [...performance, ...others]
    .filter((a) => (seen.has(a.title) ? false : (seen.add(a.title), true)))
    .slice(0, MAX_FIXES);
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function render(root: HTMLElement, lhr: LighthouseResult, strings: Strings) {
  const results = root.querySelector<HTMLElement>("[data-audit-results]");
  const urlEl = root.querySelector<HTMLElement>("[data-result-url]");
  const shot = root.querySelector<HTMLImageElement>("[data-result-shot]");
  const scoresEl = root.querySelector<HTMLElement>("[data-result-scores]");
  const metricsEl = root.querySelector<HTMLElement>("[data-result-metrics]");
  const fixesEl = root.querySelector<HTMLElement>("[data-result-fixes]");
  if (!results || !urlEl || !shot || !scoresEl || !metricsEl || !fixesEl) return;

  urlEl.textContent = (lhr.finalDisplayedUrl ?? lhr.finalUrl ?? "")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  const screenshot = lhr.audits["final-screenshot"]?.details?.data;
  if (screenshot?.startsWith("data:image/")) {
    shot.src = screenshot;
    shot.hidden = false;
  } else {
    shot.hidden = true;
  }

  const labels: Record<(typeof CATEGORIES)[number], string> = {
    performance: strings.scores.performance,
    accessibility: strings.scores.accessibility,
    "best-practices": strings.scores.bestPractices,
    seo: strings.scores.seo,
  };
  scoresEl.replaceChildren(
    ...CATEGORIES.map((cat) => {
      const score = lhr.categories[cat]?.score ?? null;
      const value = score === null ? "–" : String(Math.round(score * 100));
      const wrap = el("div", `score ${rating(score)}`);
      const dd = el("dd");
      dd.append(value);
      const bar = el("span", "bar");
      const fill = el("span");
      fill.style.width = `${score === null ? 0 : Math.round(score * 100)}%`;
      bar.append(fill);
      dd.append(bar);
      wrap.append(el("dt", undefined, labels[cat]), dd);
      return wrap;
    }),
  );

  metricsEl.replaceChildren(
    ...METRICS.flatMap(([id, name]) => {
      const audit = lhr.audits[id];
      if (!audit?.displayValue) return [];
      const row = el("div");
      row.append(el("dt", undefined, name), el("dd", rating(audit.score), audit.displayValue));
      return [row];
    }),
  );

  const fixes = topFixes(lhr);
  fixesEl.replaceChildren(
    ...(fixes.length
      ? fixes.map((a) => {
          const li = el("li");
          li.append(el("span", "fix__title", a.title.replace(/`/g, "")));
          if (a.displayValue) li.append(el("span", "fix__value", a.displayValue));
          return li;
        })
      : [el("li", undefined, strings.noFixes)]),
  );

  results.hidden = false;
}

export function initAudit() {
  const root = document.querySelector<HTMLElement>("[data-audit]");
  const form = root?.querySelector<HTMLFormElement>("[data-audit-form]");
  const input = form?.querySelector<HTMLInputElement>("input[name='url']");
  const status = root?.querySelector<HTMLElement>("[data-audit-status]");
  const submit = form?.querySelector<HTMLButtonElement>("button[type='submit']");
  const stringsEl = root?.querySelector<HTMLScriptElement>("[data-audit-strings]");
  if (!root || !form || !input || !status || !submit || !stringsEl) return;

  const strings = JSON.parse(stringsEl.textContent ?? "{}") as Strings;
  const { locale = "en", key = "" } = root.dataset;
  let controller: AbortController | undefined;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const url = normalizeUrl(input.value);
    if (!url) {
      status.dataset["state"] = "error";
      status.textContent = strings.errorInvalid;
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");

    controller?.abort();
    controller = new AbortController();
    const params = new URLSearchParams({ url, strategy: "mobile", locale });
    CATEGORIES.forEach((c) => params.append("category", c));
    if (key) params.set("key", key);

    form.setAttribute("aria-busy", "true");
    submit.disabled = true;
    status.dataset["state"] = "pending";
    status.textContent = strings.running;

    try {
      const res = await fetch(`${ENDPOINT}?${params}`, { signal: controller.signal });
      if (res.status === 429) throw new Error("quota");
      const data = (await res.json()) as { lighthouseResult?: LighthouseResult };
      if (!res.ok || !data.lighthouseResult) throw new Error("failed");
      render(root, data.lighthouseResult, strings);
      status.dataset["state"] = "done";
      status.textContent = "";
      root.querySelector<HTMLElement>("[data-audit-results] h2")?.focus({ preventScroll: true });
      root.querySelector("[data-audit-results]")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      status.dataset["state"] = "error";
      status.textContent = (err as Error).message === "quota" ? strings.errorQuota : strings.errorFailed;
    } finally {
      form.removeAttribute("aria-busy");
      submit.disabled = false;
    }
  });
}
