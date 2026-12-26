// The line that moves sideways while the page scrolls down, ported from the
// « Comment ça marche » part of pages-ordi.js.

const L = 290;
const END = 2720;
const RAIL_WIDTH = 3100;
const SCROLL = 2600;

/** Starts the track in `track` (.pr-piste); returns a cleanup. */
export function startTrack(track: HTMLElement, stepTemplate: string): () => void {
  const sticky = track.querySelector<HTMLElement>(".pr-colle")!;
  const rail = track.querySelector<HTMLElement>(".pr-rail")!;
  const steps = [...track.querySelectorAll<HTMLElement>(".pr-st")];
  const count = track.querySelector<HTMLElement>(".pr-num")!;
  steps.forEach((st) => {
    st.style.left = `${st.dataset.x}px`;
    st.style.top = `${L}px`;
  });
  const paths = [...track.querySelectorAll<HTMLElement>(".pr-op")];
  paths.forEach((o) => (o.style.left = `${o.dataset.x}px`));
  // Each path option sits on its own line.
  if (paths[0]) paths[0].style.top = `${140 - 92}px`;
  if (paths[1]) paths[1].style.top = `${L + 30}px`;

  const lines = `<path d="M0,${L} H${RAIL_WIDTH}"/><path d="M1010,${L} C1120,${L} 1120,140 1230,140 H1600 C1710,140 1710,${L} 1780,${L}"/>`;
  rail.insertAdjacentHTML(
    "afterbegin",
    `<svg width="${RAIL_WIDTH}" height="520" viewBox="0 0 ${RAIL_WIDTH} 520" aria-hidden="true"><defs><clipPath id="prc"><rect class="prc" x="0" y="0" width="0" height="520"/></clipPath></defs><g class="base">${lines}</g><g class="plein" clip-path="url(#prc)">${lines}</g></svg><i class="pr-tete"></i>`,
  );
  rail.style.width = `${RAIL_WIDTH}px`;
  const rect = rail.querySelector(".prc")!;
  const head = rail.querySelector<HTMLElement>(".pr-tete")!;
  head.style.top = `${L}px`;

  const update = () => {
    track.style.height = `${sticky.offsetHeight + SCROLL}px`;
    const p = Math.min(1, Math.max(0, (84 - track.getBoundingClientRect().top) / SCROLL));
    const width = sticky.clientWidth;
    const x = 130 + p * (END - 130);
    const tx = Math.min(Math.max(0, x - width * 0.45), RAIL_WIDTH - width);
    rail.style.transform = `translateX(${-tx}px)`;
    rect.setAttribute("width", String(x));
    head.style.left = `${x}px`;
    let n = 0;
    steps.forEach((st) => {
      const seen = Number(st.dataset.x) <= x + 2;
      st.classList.toggle("vu", seen);
      if (seen) n++;
    });
    const step = Math.max(1, n);
    count.textContent = stepTemplate.replace("{n}", String(step));
    // At the sixth step, the link to the quote replaces « Faites défiler ».
    sticky.classList.toggle("au-bout", step === 6);
    sticky.style.setProperty("--p", p.toFixed(3));
    // Left-edge fade, faded in over the first 80px of travel (clarifications.md, FI modification 2026-12-26, Q1).
    sticky.style.setProperty("--fade", Math.min(1, tx / 80).toFixed(3));
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  // The trade of the address follows the word of the closing title (café, cabinet…).
  // integration-allow: DOM attribute selector, not a Tailwind class
  const word = document.querySelector("#contact [data-rotating-word]");
  const live = track.querySelector(".pr-mot");
  const plain = (s: string) =>
    [...s]
      .map((c) => c.normalize("NFD")[0]?.toLowerCase() ?? "")
      .join("")
      .replace(/[^a-z]/g, "");
  const observer = new MutationObserver(() => {
    const w = plain(word?.textContent ?? "");
    if (w && live) live.textContent = w;
  });
  if (word) observer.observe(word, { childList: true, subtree: true, characterData: true });

  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
    observer.disconnect();
    rail.querySelector("svg")?.remove();
    head.remove();
  };
}
