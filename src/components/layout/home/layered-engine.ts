// Behaviour of « Comment ça marche » on the home page, ported from
// accueil-eclate-v9.js (computer) and the inline script of the phone page:
// - computer: the layers spread once when the section arrives (1.4 s), then the
//   labels appear; hovering a step, a label or a layer lights it up;
// - phone: the layers spread once (class `vu`).

const SVG_NS = "http://www.w3.org/2000/svg";

/** Computer: draws the exploded view and wires the hover states. Returns a cleanup. */
export function startLayeredDesk(section: HTMLElement, calm: boolean): () => void {
  const pile = section.querySelector<HTMLElement>(".ve-pile")!;
  const scene = section.querySelector<HTMLElement>(".ve-scene")!;
  const layers = [...section.querySelectorAll<HTMLElement>(".ve-c")];
  const labels = [...section.querySelectorAll<HTMLElement>(".ve-etq")];
  const svg = section.querySelector<SVGSVGElement>(".ve-rappels")!;
  const text = section.querySelector<HTMLElement>(".ve-texte")!;
  const steps = [...section.querySelectorAll<HTMLElement>(".ve-pas li")];
  let shift = 0;
  let t = calm ? 1 : 0;
  let stopped = false;
  const timers: number[] = [];

  svg.replaceChildren();
  const lines = labels.map(() => {
    const l = document.createElementNS(SVG_NS, "line");
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("r", "4");
    svg.append(l, c);
    return [l, c] as const;
  });
  const corners = layers.map((layer) => [...layer.querySelectorAll<HTMLElement>(".ve-corner")]);
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  const clamp01 = (x: number, a: number, b: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));
  const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);

  const draw = () => {
    if (stopped || !scene.offsetParent) return;
    const open = easeOut(clamp01(t, 0, 0.75));
    const label = clamp01(t, 0.55, 1);
    const sc = scene.getBoundingClientRect();
    const widest = Math.max(...labels.map((e) => e.offsetWidth));
    const free = sc.width - widest - 70;
    pile.style.left = `${free / 2}px`;
    pile.style.setProperty("--s", String(Math.min(0.78, Math.max(0.5, free / 600))));
    pile.style.setProperty("--gap", `${lerp(0, 118, open)}px`);
    section.style.setProperty("--etq", String(label));
    // Centres the drawing vertically on the left column.
    const rects = layers.map((c) => c.getBoundingClientRect());
    const middle = (Math.min(...rects.map((q) => q.top)) + Math.max(...rects.map((q) => q.bottom))) / 2;
    const tr = text.getBoundingClientRect();
    shift += (tr.top + tr.bottom) / 2 - middle;
    pile.style.top = `calc(60% + ${shift}px)`;
    const points = corners
      .map((cs) => cs.map((i) => i.getBoundingClientRect()).reduce((a, b) => (b.left > a.left ? b : a)))
      .map((q) => ({ x: q.left - sc.left, y: q.top - sc.top }));
    const xE = Math.min(Math.max(...points.map((q) => q.x)) + 56, sc.width - widest);
    const ys = points.map((q) => q.y);
    const order = ys.map((_, i) => i).sort((a, b) => ys[a]! - ys[b]!);
    for (let k = 1; k < order.length; k++) {
      const i = order[k]!;
      const j = order[k - 1]!;
      if (ys[i]! < ys[j]! + 62) ys[i] = ys[j]! + 62;
    }
    labels.forEach((e, i) => {
      e.style.transform = `translate(${xE}px, ${ys[i]! - e.offsetHeight / 2}px)`;
      const [l, c] = lines[i]!;
      l.setAttribute("x1", String(points[i]!.x));
      l.setAttribute("y1", String(points[i]!.y));
      l.setAttribute("x2", String(xE - 14));
      l.setAttribute("y2", String(ys[i]));
      c.setAttribute("cx", String(points[i]!.x));
      c.setAttribute("cy", String(points[i]!.y));
      l.style.opacity = String(label);
      c.style.opacity = String(label);
    });
  };

  // A step lights its layers: "vous" = the green layer, "nous" = the three middle ones, "ligne" = going live.
  const light = (link: string | null) => {
    steps.forEach((e) => e.classList.toggle("allume", e.dataset.lien === link));
    const on = (i: number) => (link === "vous" ? i === 4 : link === "nous" ? i > 0 && i < 4 : link === "ligne" ? i === 0 : false);
    layers.forEach((c, i) => c.classList.toggle("allume", on(i)));
    labels.forEach((e, i) => e.classList.toggle("allume", on(i)));
  };
  let hovered = false;
  const linkOf = (i: number) => (i === 4 ? "vous" : i === 0 ? "ligne" : "nous");
  const stopStory = () => timers.splice(0).forEach((id) => window.clearTimeout(id));
  const cleanups: (() => void)[] = [];
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
    el.addEventListener(type, fn);
    cleanups.push(() => el.removeEventListener(type, fn));
  };
  steps.forEach((e) => {
    on(e, "mouseenter", () => {
      hovered = true;
      stopStory();
      light(e.dataset.lien ?? null);
    });
    on(e, "mouseleave", () => light(null));
  });
  labels.forEach((e, i) => {
    on(e, "mouseenter", () => {
      hovered = true;
      stopStory();
      light(linkOf(i));
    });
    on(e, "mouseleave", () => light(null));
  });
  on(pile, "pointerover", (e) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>(".ve-c");
    if (!c) return;
    hovered = true;
    stopStory();
    const i = layers.indexOf(c);
    light(linkOf(i));
    layers.forEach((x, k) => x.classList.toggle("allume", k === i));
    labels.forEach((x, k) => x.classList.toggle("allume", k === i));
  });
  on(pile, "pointerleave", () => light(null));
  // Once on arrival, after the opening: 1, then 2, then 3, then rest.
  const tell = () => {
    if (hovered) return;
    (["vous", "nous", "ligne", null] as const).forEach((l, k) =>
      timers.push(
        window.setTimeout(() => {
          if (!hovered) light(l);
        }, k * 1300),
      ),
    );
  };
  const play = () => {
    const start = performance.now();
    const step = (now: number) => {
      if (stopped) return;
      t = Math.min(1, (now - start) / 1400);
      draw();
      if (t < 1) requestAnimationFrame(step);
      else timers.push(window.setTimeout(tell, 300));
    };
    requestAnimationFrame(step);
  };
  let observer: IntersectionObserver | null = null;
  if (!calm) {
    observer = new IntersectionObserver(
      (entries, o) => {
        if (entries[0]?.isIntersecting) {
          o.disconnect();
          play();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
  }
  const onResize = () => requestAnimationFrame(draw);
  window.addEventListener("resize", onResize);
  draw();

  return () => {
    stopped = true;
    stopStory();
    observer?.disconnect();
    window.removeEventListener("resize", onResize);
    cleanups.forEach((fn) => fn());
  };
}

/** Phone: the layers spread once when the section reaches the screen. */
export function startLayeredPhone(section: HTMLElement): () => void {
  const observer = new IntersectionObserver(
    (entries, o) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          section.classList.add("vu");
          o.disconnect();
        }
      });
    },
    { threshold: 0.35 },
  );
  observer.observe(section);
  return () => observer.disconnect();
}
