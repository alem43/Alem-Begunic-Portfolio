const STAGGER_MS = 18;

function splitNode(node: Node, counter: { i: number }) {
  for (const child of [...node.childNodes]) {
    if (child.nodeType === Node.TEXT_NODE) {
      const parts = (child.textContent ?? "").split(/(\s+)/);
      const fragment = document.createDocumentFragment();
      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          fragment.append(" ");
          continue;
        }
        const word = document.createElement("span");
        word.className = "word";
        word.setAttribute("aria-hidden", "true");
        for (const ch of part) {
          const char = document.createElement("span");
          char.className = "char";
          char.textContent = ch;
          char.style.setProperty("--d", `${counter.i++ * STAGGER_MS}ms`);
          word.append(char);
        }
        fragment.append(word);
      }
      child.replaceWith(fragment);
    } else if (child.nodeType === Node.ELEMENT_NODE) {
      splitNode(child, counter);
    }
  }
}

export function initSplitText() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-split]")) {
    const label = el.textContent?.replace(/\s+/g, " ").trim();
    if (!label) continue;
    el.setAttribute("aria-label", label);
    splitNode(el, { i: 0 });
    el.classList.add("is-split");
  }
}
