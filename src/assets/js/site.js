// Header: slides away when scrolling down, comes back when scrolling up.
const header = document.querySelector("[data-header]");
const menu = header.querySelector(".menu-button");
const setMenu = (open) => {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
let lastY = scrollY;
let jumpUntil = 0; // stay hidden while jumping to a section, so the heading isn't covered
addEventListener("scroll", () => {
  const y = scrollY;
  if (Math.abs(y - lastY) < 6) return;
  const jumping = performance.now() < jumpUntil;
  header.classList.toggle("away", y > 60 && (y > lastY || jumping) && !header.classList.contains("open"));
  lastY = y;
}, { passive: true });
header.addEventListener("focusin", () => header.classList.remove("away"));
menu.addEventListener("click", () => setMenu(!header.classList.contains("open")));
document.addEventListener("click", (e) => {
  if (!e.target.closest('a[href*="#"]')) return;
  setMenu(false);
  jumpUntil = performance.now() + 1200;
});
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

// Testimonials: a swipeable row; arrows are added when JS is available and the height follows the visible quotes.
document.querySelectorAll("[data-carousel]").forEach((box) => {
  const track = box.querySelector(".track");
  const slides = [...track.children];
  const step = () => slides[0].getBoundingClientRect().width;
  const fit = () => {
    const first = Math.round(track.scrollLeft / step());
    const shown = Math.max(1, Math.round(track.clientWidth / step()));
    track.style.height = Math.max(...slides.slice(first, first + shown).map((s) => s.offsetHeight)) + "px";
  };
  const arrows = box.querySelector(".arrows");
  arrows.hidden = false;
  const [prev, next] = arrows.children;
  const go = (dir) => {
    const max = track.scrollWidth - track.clientWidth;
    const atEnd = dir > 0 ? track.scrollLeft > max - 5 : track.scrollLeft < 5;
    track.scrollTo({ left: atEnd ? (dir > 0 ? 0 : max) : track.scrollLeft + dir * step(), behavior: "smooth" });
  };
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  let timer;
  track.addEventListener("scroll", () => { clearTimeout(timer); timer = setTimeout(fit, 120); }, { passive: true });
  addEventListener("resize", fit);
  document.fonts.ready.then(fit);
  fit();
});
