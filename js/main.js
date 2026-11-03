/* =====================================================================
   Kelash Portfolio - behaviour and animations (no need to edit for content).
   All content (text, images, links) lives in index.html.
   Parts:  1 Typing effect | 2 Scroll animations | 3 Certificate viewer
           4 Navigation    | 5 Theme toggle
   ===================================================================== */
const $ = s => document.querySelector(s);

/* 1. TYPING EFFECT (words come from data-roles in index.html, Section 2) */
const typed = $("#typed"), roles = typed.dataset.roles.split("|");
let ri = 0, ci = 0, del = false;
(function type() {
  const r = roles[ri];
  typed.textContent = r.slice(0, ci);
  if (!del && ci === r.length) { del = true; return setTimeout(type, 1400); }
  if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  ci += del ? -1 : 1;
  setTimeout(type, del ? 35 : 75);
})();

/* 2. SCROLL ANIMATIONS: fade-in, counters (About) and skill bars (Skills) */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = e.target; t.classList.add("in");
  t.querySelectorAll("[data-w]").forEach(i => i.style.width = i.dataset.w + "%");
  t.querySelectorAll("[data-n]").forEach(c => {
    const n = +c.dataset.n, s = c.dataset.s || ""; let k = 0;
    const st = setInterval(() => { k += n / 40; if (k >= n) { k = n; clearInterval(st); } c.textContent = (n % 1 ? k.toFixed(1) : Math.round(k)) + s; }, 30);
  });
  io.unobserve(t);
}), { threshold: .15 });
document.querySelectorAll(".rv").forEach(e => io.observe(e));

/* 3. CERTIFICATE VIEWER (Section 7 cards open the popup in Section 10) */
document.querySelectorAll(".cert").forEach(card => card.addEventListener("click", () => {
  const img = card.querySelector("img");
  $("#lbph").innerHTML = `<img alt="${img.alt}" src="${img.getAttribute("src")}">`;
  $("#lbt").textContent = card.querySelector("b").textContent;
  $("#lbs").textContent = card.querySelector("span").textContent;
  $("#lb").classList.add("on");
}));
$("#lb").onclick = () => $("#lb").classList.remove("on");
addEventListener("keydown", e => { if (e.key === "Escape") $("#lb").classList.remove("on"); });

/* 4. NAVIGATION: mobile menu + highlight the current section */
$("#menu").onclick = () => $("#links").classList.toggle("open");
document.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => $("#links").classList.remove("open")));
const secs = [...document.querySelectorAll("main section")], lk = [...document.querySelectorAll(".links a")];
addEventListener("scroll", () => {
  let c = secs[0].id;
  secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) c = s.id; });
  lk.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + c));
}, { passive: true });

/* 5. LIGHT / DARK THEME BUTTON */
$("#theme").onclick = () => {
  const d = document.documentElement, dark = getComputedStyle(d).colorScheme === "dark";
  d.dataset.theme = dark ? "light" : "dark";
};
