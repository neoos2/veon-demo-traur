// Small page behaviours: call sheets, menu, package switch, header border, line of contact.
const calls = Array.from(document.querySelectorAll<HTMLDetailsElement>("details[data-call]"));
const menu = document.querySelector<HTMLDetailsElement>("details[data-menu]");
const all = menu ? [...calls, menu] : calls;

all.forEach((d) => {
  d.addEventListener("toggle", () => {
    if (d.open) all.forEach((o) => { if (o !== d) o.open = false; });
  });
});
document.querySelectorAll<HTMLElement>("[data-call-close]").forEach((el) =>
  el.addEventListener("click", () => {
    const d = el.closest("details");
    if (d) { d.open = false; d.querySelector("summary")?.focus(); }
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  all.forEach((d) => {
    if (d.open) { d.open = false; d.querySelector("summary")?.focus(); }
  });
});
document.addEventListener("click", (e) => {
  const t = e.target as Node;
  all.forEach((d) => { if (d.open && !d.contains(t)) d.open = false; });
});
menu?.querySelectorAll("[data-menu-link]").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));

// Поховання / Кремація
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-panel]"));
  const show = (key: string) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tab === key)));
    panels.forEach((p) => { p.hidden = p.dataset.panel !== key; });
  };
  buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.tab ?? "burial")));
  show("burial");
});

// header border after scrolling
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// line of contact grows when the steps come into view
const line = document.querySelector<HTMLElement>("[data-line]");
if (line) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) line.classList.add("line-on");
  else {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { line.classList.add("line-on"); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(line);
  }
}

// bottom call bar hides while the hero action is visible (phones only)
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const heroAct = document.querySelector<HTMLElement>("[data-hero-act]");
if (bar && heroAct && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    const barSheetOpen = bar.querySelector("details")?.open;
    if (!barSheetOpen) bar.classList.toggle("is-away", e.isIntersecting);
  }).observe(heroAct);
}
