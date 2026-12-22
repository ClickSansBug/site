// Engine of the animated screen at the top of the home page, ported from
// hero-anim-v6.js of the design: sheets float above the screen and the plan of
// a site is drawn on them, the sheets drop into the screen, a mouse builds the
// site (title, font, colour, information block, texts, button), publishes it,
// a request arrives, then the next trade. The visitor can touch the screen to
// change the colour. With reduced motion, the finished site of the first trade
// stays on screen (clarifications.md, FI 2nd session Q1).

export type HeroSite = {
  name: string;
  /** Address segment: votre-<url>.ch */
  url: string;
  /** Class of the site's own typeface, and of the alternative offered in the font menu. */
  font: string;
  otherFont: string;
  tints: string[];
  line: string;
  text: string;
  action: string;
  tabs: string[];
  block: { title: string; rows: [string, string][]; address: string };
  notification: [string, string];
};

export type HeroEngineContent = {
  sites: HeroSite[];
  publish: string;
  published: string;
  addressPrefix: string;
  addressSuffix: string;
  /** Tint on which the site's button and block text turn dark (Clicksansbug green). */
  darkTextTint: string;
};

const ICONS: Record<string, string> = {
  titre: '<path d="M5,6 H19 M12,6 V19"/>',
  bloc: '<path d="M4,4 H20 V20 H4 Z M8,9 H16 M8,13 H16 M8,17 H13"/>',
  texte: '<path d="M4,7 H20 M4,12 H20 M4,17 H14"/>',
  bouton: '<path d="M3,8 H21 V16 H3 Z M7,12 H17"/>',
};

const SCREEN = `<div class="ordi-ecran"><div class="e-barre"><i></i><i></i><i></i><span class="e-adr"></span><span class="publier"></span></div><div class="vue"><div class="defile"></div><div class="pile"></div><div class="outils"></div></div></div>`;

const DRAWING = `<svg class="ordi-dessin" viewBox="0 0 1000 830" aria-hidden="true">
    <path class="t" d="M20,792 H980"/>
    <g class="pied-ordi"><path class="plein" d="M446,626 H554 L572,760 H428 Z"/><rect class="plein" x="330" y="752" width="340" height="40" rx="20"/></g>
    <g class="pied-tel"><path class="plein" d="M464,626 H536 L550,766 H450 Z"/><rect class="plein" x="356" y="764" width="288" height="26" rx="13"/></g>
    <rect class="p t" x="86" y="26" width="828" height="606" rx="34"/>
    <path class="plein" d="M86,556 H914 V598 C914,617 898,632 880,632 H120 C102,632 86,617 86,598 Z"/>
    <g class="souris-bureau"><g transform="translate(92 0)"><path class="t" d="M704,786 C684,786 682,764 664,768 C648,772 654,792 630,792"/><path class="plein" d="M700,794 C700,768 724,752 758,752 C792,752 816,768 818,794 Z"/><path class="reflet" d="M744,758 L750,774"/></g></g>
  </svg>${SCREEN}`;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);

const siteMarkup = (m: HeroSite) =>
  `<div class="s-nav"><span class="s-logo">${escapeHtml(m.name)}</span><span class="s-tabs">${m.tabs.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}</span></div>
  <div class="s-gauche"><div class="s-titre">${escapeHtml(m.name)}</div><div class="s-ligne">${escapeHtml(m.line)}</div><div class="s-p">${escapeHtml(m.text)}</div><span class="s-bouton">${escapeHtml(m.action)}</span></div>
  <div class="s-bloc"><h4>${escapeHtml(m.block.title)}</h4><dl>${m.block.rows.map(([a, b]) => `<div><dt>${escapeHtml(a)}</dt><dd>${escapeHtml(b)}</dd></div>`).join("")}</dl><p>${escapeHtml(m.block.address)}</p></div>`;

const toolsMarkup = (m: HeroSite) => {
  const fonts: [string, string][] = [
    ["f-neutre", m.name],
    [m.otherFont, m.name],
    [m.font, m.name],
  ];
  return `<div class="palette">${Object.entries(ICONS)
    .map(([o, d]) => `<span class="o" data-o="${o}"><svg viewBox="0 0 24 24">${d}</svg></span>`)
    .join("")}<span class="teintes">${m.tints.map((c, i) => `<i style="--t:${c}" data-t="${i}"></i>`).join("")}</span></div>
  <div class="selection"><i style="left:0;top:0"></i><i style="right:-1.1em;top:0"></i><i style="left:0;bottom:-1.1em"></i><i style="right:-1.1em;bottom:-1.1em"></i></div>
  <div class="polices">${fonts.map(([f, n]) => `<span class="pol ${f}" data-f="${f}">${escapeHtml(n)}</span>`).join("")}</div>
  <div class="fantome"></div>
  <div class="notif"><svg viewBox="0 0 36 36"><circle class="notif-disc" cx="18" cy="18" r="16"/><path class="notif-tick" d="M11,18.5 L16,23.5 L25.5,13" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${escapeHtml(m.notification[0])}</b><span>${escapeHtml(m.notification[1])}</span></div>
  <div class="curseur"><svg viewBox="0 0 20 24"><path d="M2,1 L2,19 L6.6,14.8 L9.6,21.6 L12.8,20.2 L9.8,13.6 L16,13.4 Z"/></svg></div>`;
};

type Box = { x: number; y: number; w: number; h: number; cx: number; cy: number };

/** Starts the animation in `host`; returns a function that stops it. */
export function startHeroScene(host: HTMLElement, content: HeroEngineContent, calm: boolean): () => void {
  let stopped = false;
  const timers = new Set<number>();
  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        resolve();
      }, ms);
      timers.add(id);
    });
  const halt = () => new Promise<never>(() => {});
  const live = async () => {
    if (stopped) await halt();
  };

  // Pause while the screen is not visible or the tab is hidden.
  let visible = true;
  const waiting: (() => void)[] = [];
  const release = () => {
    if (visible && !document.hidden) waiting.splice(0).forEach((r) => r());
  };
  const ready = () =>
    visible && !document.hidden ? Promise.resolve() : new Promise<void>((resolve) => waiting.push(resolve));
  document.addEventListener("visibilitychange", release);

  const animate = (el: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) =>
    el
      .animate(keyframes, { fill: "forwards", easing: "cubic-bezier(.2, .7, .2, 1)", ...options })
      .finished.then(() => undefined)
      .catch(() => undefined);
  const smooth = (e: number) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2);
  const tween = (duration: number, step: (eased: number, raw: number) => void, ease = smooth) =>
    new Promise<void>((resolve) => {
      const t0 = performance.now();
      const frame = (t: number) => {
        if (stopped) return;
        const p = Math.min(1, (t - t0) / duration);
        step(ease(p), p);
        if (p < 1) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
  const locate = (el: HTMLElement, root: HTMLElement): Box => {
    let x = 0;
    let y = 0;
    let e: HTMLElement | null = el;
    while (e && e !== root) {
      x += e.offsetLeft;
      y += e.offsetTop;
      e = e.offsetParent as HTMLElement | null;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight, cx: x + el.offsetWidth / 2, cy: y + el.offsetHeight / 2 };
  };
  const type = async (el: HTMLElement, text: string, step = 42) => {
    el.textContent = "";
    for (const ch of text) {
      el.textContent += ch;
      await wait(step + Math.random() * step * 0.6);
    }
  };

  host.innerHTML = DRAWING;
  const view = host.querySelector<HTMLElement>(".vue")!;
  const scroller = view.querySelector<HTMLElement>(".defile")!;
  const stack = view.querySelector<HTMLElement>(".pile")!;
  const tools = view.querySelector<HTMLElement>(".outils")!;
  const address = host.querySelector<HTMLElement>(".e-adr")!;
  const publish = host.querySelector<HTMLElement>(".publier")!;
  publish.textContent = content.publish;
  const deskMouse = host.querySelector<SVGGElement>(".souris-bureau");
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      release();
    },
    { threshold: 0.15 },
  );
  observer.observe(host);

  let S: HTMLElement | null = null;
  let site: HeroSite = content.sites[0]!;
  let pos = { x: 0, y: 0 };
  let carried: { w: number; h: number } | null = null;
  let choice = 0;
  const $ = <T extends Element = HTMLElement>(s: string) => view.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string) => [...view.querySelectorAll<T>(s)];
  const u = () => view.offsetWidth / 100;

  const setAddress = (name: string) => {
    address.textContent = content.addressPrefix;
    const b = document.createElement("b");
    b.textContent = name;
    address.append(b, content.addressSuffix);
  };

  // The colour: set by the animation's mouse, or by the visitor's finger.
  const tint = (i: number, x: number, y: number) => {
    if (!S) return;
    choice = i;
    const c = site.tints[i]!;
    $$(".palette .teintes i").forEach((p) => p.classList.toggle("pris", Number(p.dataset.t) === i));
    S.style.setProperty("--c", c);
    S.style.setProperty(
      "--sur",
      c.toLowerCase() === content.darkTextTint.toLowerCase() ? "var(--color-night)" : "var(--color-white)",
    );
    S.classList.add("teinte");
    const wave = document.createElement("div");
    wave.className = "onde-couleur";
    Object.assign(wave.style, { left: `${x}px`, top: `${y}px`, borderColor: c });
    tools.append(wave);
    void animate(
      wave,
      [
        { transform: "scale(.2)", opacity: 1 },
        { transform: "scale(3.2)", opacity: 0 },
      ],
      { duration: 700, easing: "cubic-bezier(.2, .7, .3, 1)" },
    ).then(() => wave.remove());
  };
  const onPointerDown = (e: PointerEvent) => {
    if (!view.classList.contains("ferme") || !S) return;
    const P = view.getBoundingClientRect();
    const s = view.offsetWidth / P.width;
    tint((choice + 1) % site.tints.length, (e.clientX - P.left) * s, (e.clientY - P.top) * s);
  };
  view.addEventListener("pointerdown", onPointerDown);

  // The cursor, and the mouse on the desk that follows it.
  const place = (x: number, y: number) => {
    const cursor = $(".curseur");
    if (!cursor) return;
    cursor.style.transform = `translate(${x}px, ${y}px)`;
    if (deskMouse) deskMouse.style.transform = `translateX(${(x / view.offsetWidth - 0.5) * 90}px)`;
    if (carried) Object.assign($(".fantome")!.style, { left: `${x - carried.w / 2}px`, top: `${y - carried.h / 2}px` });
  };
  const go = (x: number, y: number, speed = 1) => {
    const a = { ...pos };
    const dx = x - a.x;
    const dy = y - a.y;
    const d = Math.hypot(dx, dy);
    const mx = a.x + dx / 2 - dy * 0.16;
    const my = a.y + dy / 2 + dx * 0.16;
    pos = { x, y };
    return tween(Math.min(760, 260 + (d / u()) * 6.5) * speed, (t) => {
      const s = 1 - t;
      place(s * s * a.x + 2 * s * t * mx + t * t * x, s * s * a.y + 2 * s * t * my + t * t * y);
    });
  };
  const click = async () => {
    const cursor = $(".curseur")!;
    cursor.classList.add("presse");
    await wait(120);
    cursor.classList.remove("presse");
    const ring = document.createElement("div");
    ring.className = "onde";
    Object.assign(ring.style, { left: `${pos.x}px`, top: `${pos.y}px` });
    tools.append(ring);
    void animate(
      ring,
      [
        { transform: "scale(.3)", opacity: 1 },
        { transform: "scale(1.4)", opacity: 0 },
      ],
      { duration: 450, easing: "ease-out" },
    ).then(() => ring.remove());
  };
  const inView = (el: HTMLElement) => {
    const P = view.getBoundingClientRect();
    const R = el.getBoundingClientRect();
    const s = view.offsetWidth / P.width;
    return { cx: (R.left - P.left + R.width / 2) * s, cy: (R.top - P.top + R.height / 2) * s };
  };
  const erasePlan = (el: HTMLElement) => $$(`.pile [data-i="${el.dataset.i}"]`).forEach((r) => r.classList.add("parti"));
  const drag = async (tool: string, target: HTMLElement, after: () => Promise<void>) => {
    const icon = $(`.palette [data-o="${tool}"]`)!;
    const b = locate(icon, view);
    await go(b.cx, b.cy);
    await click();
    icon.classList.add("pris");
    const ghost = $(".fantome")!;
    carried = { w: 14 * u(), h: 5 * u() };
    Object.assign(ghost.style, { width: `${carried.w}px`, height: `${carried.h}px` });
    place(pos.x, pos.y);
    void animate(
      ghost,
      [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 200 },
    );
    const t = locate(target, view);
    await go(Math.min(t.cx, t.x + 16 * u()), t.y + Math.min(t.h / 2, 4 * u()));
    const f0 = { x: pos.x - carried.w / 2, y: pos.y - carried.h / 2, w: carried.w, h: carried.h };
    carried = null;
    await click();
    icon.classList.remove("pris");
    await tween(280, (e) =>
      Object.assign(ghost.style, {
        left: `${f0.x + (t.x - f0.x) * e}px`,
        top: `${f0.y + (t.y - f0.y) * e}px`,
        width: `${f0.w + (t.w - f0.w) * e}px`,
        height: `${f0.h + (t.h - f0.h) * e}px`,
      }),
    );
    void animate(ghost, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 });
    await after();
  };

  // The plan, measured on the real site, spread over three sheets.
  const plan = () => {
    if (!S) return;
    const f = (n: number) => (n / u()).toFixed(2);
    const pieces: Record<number, string[]> = {
      1: [".s-logo", ".s-bloc", ".s-bouton"],
      2: [".s-titre", ".s-ligne", ".s-p", ".s-tabs"],
    };
    let id = 0;
    const sheets = ["", "", ""];
    for (let i = 0; i <= 12; i++) {
      const x = 6 + (i * 88) / 12;
      sheets[0] += `<line class="col trace" pathLength="1" x1="${x}" y1="0" x2="${x}" y2="60" style="--d:${120 + i * 30};--dur:.8s"/>`;
    }
    sheets[0] += `<line class="col trace" pathLength="1" x1="0" y1="8" x2="100" y2="8" style="--d:400;--dur:.9s"/>`;
    for (const [sheetKey, selectors] of Object.entries(pieces)) {
      const fe = Number(sheetKey);
      selectors.forEach((s, j) => {
        const el = S!.querySelector<HTMLElement>(s)!;
        const b = locate(el, S!);
        el.dataset.i = String(++id);
        const d = 700 + (fe - 1) * 500 + j * 130;
        if (s === ".s-titre" || s === ".s-p") {
          const lines = s === ".s-titre" ? Math.max(1, Math.round(b.h / (6.5 * u()))) : 2;
          for (let L = 0; L < lines; L++) {
            const y = b.y + ((L + 0.55) * b.h) / lines;
            const w = b.w * (L === lines - 1 && lines > 1 ? 0.6 : 0.92);
            let g = `M${f(b.x)},${f(y)}`;
            for (let x = b.x; x < b.x + w; x += 1.6 * u()) g += ` q.8,${(L % 2 ? -0.9 : 0.9) * (s === ".s-titre" ? 1.6 : 0.5)} 1.6,0`;
            sheets[fe] += `<path class="gri trace" data-i="${id}" pathLength="1" d="${g}" style="--d:${d + L * 120};--dur:.9s"/>`;
          }
        }
        sheets[fe] += `<rect class="bloc trace" data-i="${id}" pathLength="1" x="${f(b.x)}" y="${f(b.y)}" width="${f(b.w)}" height="${f(b.h)}" style="--d:${d};--dur:.7s"/>`;
        if (s === ".s-bloc") {
          sheets[fe] += `<path class="ligne trace" data-i="${id}" pathLength="1" d="M${f(b.x + 3.5 * u())},${f(b.y + 7 * u())} H${f(b.x + b.w * 0.6)}" style="--d:${d + 200};--dur:.6s"/>`;
          for (let L = 0; L < 3; L++) {
            const y = b.y + (17 + L * 5.6) * u();
            sheets[fe] += `<path class="ligne trace" data-i="${id}" pathLength="1" d="M${f(b.x + 3.5 * u())},${f(y)} H${f(b.x + b.w - 3.5 * u())}" style="--d:${d + 320 + L * 110};--dur:.6s"/>`;
          }
        }
      });
    }
    stack.innerHTML = sheets
      .map((h) => `<div class="feuille"><svg viewBox="0 0 100 60" preserveAspectRatio="none">${h}</svg></div>`)
      .join("");
  };

  const EXPLODED = "translateY(-4%) rotateX(56deg) rotateZ(-30deg) scale(.8)";
  const EXPLODED_2 = "translateY(-4%) rotateX(56deg) rotateZ(-21deg) scale(.8)";
  const FLAT = "translateY(0%) rotateX(0deg) rotateZ(0deg) scale(1)";
  const z = (i: number, plus = 0) => `translateZ(${i * 12 + plus}em)`;
  const moveTo = async (el: HTMLElement, to: string, options: KeyframeAnimationOptions) => {
    const from = el.dataset.t ?? "none";
    const a = el.animate([{ transform: from }, { transform: to }], { fill: "forwards", ...options });
    el.dataset.t = to;
    await a.finished.catch(() => undefined);
    el.style.transform = to;
    a.cancel();
  };

  const build = async () => {
    const m = site;
    choice = 0;
    // The site is ready but hidden; the plan is measured on the final version.
    scroller.innerHTML = `<div class="site edition ${m.font} m-blanc">${siteMarkup(m)}</div>`;
    S = scroller.firstChild as HTMLElement;
    tools.innerHTML = toolsMarkup(m);
    address.textContent = "";
    publish.className = "publier";
    publish.textContent = content.publish;
    if (calm) {
      S.classList.remove("edition");
      tint(0, 50 * u(), 30 * u());
      setAddress(m.url);
      publish.classList.add("fait");
      publish.textContent = content.published;
      view.classList.add("ferme");
      return;
    }
    plan();
    S.classList.replace(m.font, "f-neutre");
    const parts = [".s-logo", ".s-tabs", ".s-titre", ".s-ligne", ".s-p", ".s-bouton", ".s-bloc"].map(
      (s) => S!.querySelector<HTMLElement>(s)!,
    );
    parts.forEach((el) => el.classList.add("r"));
    S.querySelectorAll(".s-bloc h4, .s-bloc dl > div, .s-bloc p").forEach((el) => el.classList.add("r"));
    const title = S.querySelector<HTMLElement>(".s-titre")!;
    title.textContent = " ";
    scroller.style.opacity = "0";
    view.classList.remove("ferme");

    // 1. The sheets fall above the screen, the plan is drawn on them.
    const sheets = [...stack.children] as HTMLElement[];
    stack.classList.remove("plat");
    stack.style.transform = EXPLODED;
    stack.dataset.t = EXPLODED;
    sheets.forEach((f, i) => {
      f.style.transform = z(i, 40);
      f.dataset.t = z(i, 40);
      f.style.opacity = "0";
    });
    for (const [i, f] of sheets.entries()) {
      void animate(f, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 }).then(() => {
        f.style.opacity = "1";
      });
      void moveTo(f, z(i), { duration: 800, easing: "cubic-bezier(.2, .8, .3, 1.06)" });
      f.classList.add("dessine");
      await wait(260);
    }
    await moveTo(stack, EXPLODED_2, { duration: 1500, easing: "cubic-bezier(.45, 0, .55, 1)" });
    // 2. They settle and enter the screen.
    sheets.forEach((f) => void moveTo(f, z(0), { duration: 1100, easing: "cubic-bezier(.65, 0, .25, 1)" }));
    await moveTo(stack, FLAT, { duration: 1100, easing: "cubic-bezier(.65, 0, .25, 1)" });
    scroller.style.opacity = "1";
    stack.classList.add("plat");
    view.classList.add("ferme");
    await live();

    // 3. The mouse builds.
    pos = { x: 84 * u(), y: 54 * u() };
    place(pos.x, pos.y);
    void animate($(".curseur")!, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    $(".palette")!.classList.add("on");
    await wait(450);
    await drag("titre", title, async () => {
      title.classList.add("on");
      erasePlan(title);
      await type(title, m.name, 36);
    });
    // A double click on the title, then its typeface is chosen.
    const tb = locate(title, view);
    await go(tb.x + Math.min(tb.w, 30 * u()) * 0.6, tb.cy);
    await click();
    await wait(70);
    await click();
    const selection = $(".selection")!;
    Object.assign(selection.style, {
      left: `${tb.x}px`,
      top: `${tb.y}px`,
      width: `${Math.min(tb.w, title.scrollWidth)}px`,
      height: `${tb.h}px`,
    });
    selection.classList.add("on");
    const fontMenu = $(".polices")!;
    Object.assign(fontMenu.style, { left: `${tb.x}px`, top: `${tb.y + tb.h + 2 * u()}px` });
    fontMenu.classList.add("on");
    await wait(300);
    for (const p of $$(".polices .pol")) {
      const b = locate(p, view);
      await go(b.x + 6 * u(), b.cy, 0.55);
      $$(".polices .pol").forEach((x) => x.classList.toggle("sur", x === p));
      await wait(p.dataset.f === m.font ? 100 : 190);
    }
    await click();
    void title
      .animate(
        [
          { opacity: 1, filter: "blur(0)" },
          { opacity: 0, filter: "blur(.3em)" },
        ],
        { duration: 160, fill: "none", easing: "cubic-bezier(.2, .7, .2, 1)" },
      )
      .finished.then(() => {
        S?.classList.replace("f-neutre", m.font);
        title.animate(
          [
            { opacity: 0, transform: "scale(.96)", filter: "blur(.3em)" },
            { opacity: 1, transform: "none", filter: "blur(0)" },
          ],
          { duration: 420, fill: "none", easing: "cubic-bezier(.2, .7, .2, 1)" },
        );
      })
      .catch(() => undefined);
    fontMenu.classList.remove("on");
    selection.classList.remove("on");
    await wait(320);
    // The colour: the mouse clicks the chosen swatch.
    const swatch = $(`.palette [data-t="${choice}"]`)!;
    const pb = locate(swatch, view);
    await go(pb.cx, pb.cy);
    await click();
    tint(choice, pb.cx, pb.cy);
    await wait(420);
    // The information block opens, then its lines arrive.
    const block = S.querySelector<HTMLElement>(".s-bloc")!;
    await drag("bloc", block, async () => {
      block.classList.add("on");
      erasePlan(block);
      await wait(420);
      for (const el of block.querySelectorAll(".r")) {
        el.classList.add("on");
        await wait(110);
      }
    });
    // The texts arrive in a cascade.
    await drag("texte", S.querySelector<HTMLElement>(".s-ligne")!, async () => {
      for (const s of [".s-ligne", ".s-p", ".s-logo", ".s-tabs"]) {
        const el = S!.querySelector<HTMLElement>(s)!;
        el.classList.add("on");
        erasePlan(el);
        await wait(130);
      }
    });
    await drag("bouton", S.querySelector<HTMLElement>(".s-bouton")!, async () => {
      const b = S!.querySelector<HTMLElement>(".s-bouton")!;
      b.classList.add("on");
      erasePlan(b);
      await wait(300);
    });
    $$(".pile .col").forEach((c) => c.classList.add("parti"));
    // Publish: the palette leaves, the site takes its place.
    const P = inView(publish);
    await go(P.cx, P.cy);
    await click();
    publish.classList.add("fait");
    publish.textContent = content.published;
    $(".palette")!.classList.remove("on");
    S.classList.remove("edition");
    const b = document.createElement("b");
    address.textContent = content.addressPrefix;
    address.append(b);
    void go(70 * u(), 48 * u());
    for (const ch of m.url) {
      b.textContent += ch;
      await wait(45);
    }
    address.insertAdjacentText("beforeend", content.addressSuffix);

    // 4. A request arrives.
    await wait(700);
    await animate(
      $(".notif")!,
      [
        { transform: "translateY(150%)", opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 650, easing: "cubic-bezier(.2, .9, .3, 1.15)" },
    );
    void animate($(".curseur")!, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
    await wait(2800);
    // Closing: the screen empties from the top.
    const close = view.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], {
      duration: 550,
      easing: "cubic-bezier(.55, 0, .75, .2)",
      fill: "forwards",
    });
    publish.classList.add("cache");
    await close.finished.catch(() => undefined);
    S = null;
    scroller.innerHTML = "";
    tools.innerHTML = "";
    stack.innerHTML = "";
    close.cancel();
    address.textContent = "";
    await wait(250);
  };

  void (async () => {
    for (let i = 0; !stopped; i++) {
      // Reduced motion: the first trade stays on screen.
      if (calm && i > 0) return;
      await ready();
      if (stopped) return;
      site = content.sites[i % content.sites.length]!;
      await build();
    }
  })();

  return () => {
    stopped = true;
    timers.forEach((id) => window.clearTimeout(id));
    observer.disconnect();
    document.removeEventListener("visibilitychange", release);
    view.removeEventListener("pointerdown", onPointerDown);
    host.innerHTML = "";
  };
}
