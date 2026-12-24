document.documentElement.classList.add("js");

// ---- Iframe loading overlays ----
document.querySelectorAll(".map-body").forEach((body) => {
  const frame = body.querySelector("iframe");
  const loader = body.querySelector(".map-loading");
  if (!frame || !loader) return;
  const hide = () => loader.classList.add("hide");
  let alreadyLoaded = false;
  try {
    const doc = frame.contentDocument;
    alreadyLoaded = !!(doc && doc.URL && doc.URL !== "about:blank" && doc.readyState === "complete");
  } catch (e) {
    alreadyLoaded = false;
  }
  if (alreadyLoaded) {
    hide();
  } else {
    frame.addEventListener("load", () => setTimeout(hide, 350));
  }
  // safety net in case load event is missed
  setTimeout(hide, 12000);
});

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// ---- Active nav link ----
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

// ---- Copy code buttons ----
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const wrap = btn.closest(".code-wrap");
    const code = wrap ? wrap.querySelector("pre") : null;
    if (!code) return;
    const text = code.innerText;
    try {
      await navigator.clipboard.writeText(text);
      const old = btn.textContent;
      btn.textContent = "已复制 ✓";
      setTimeout(() => (btn.textContent = old), 1500);
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents(code);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      btn.textContent = "已选中";
      setTimeout(() => (btn.textContent = "复制"), 1500);
    }
  });
});

// ---- Subtle hero visual parallax ----
const visual = document.querySelector(".visual-card");
if (visual && window.matchMedia("(pointer: fine)").matches) {
  const hero = document.querySelector(".hero");
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    visual.style.transform = `rotate(${1.2 - x * 2.2}deg) translate(${x * 6}px, ${y * 6}px)`;
  });
  hero.addEventListener("mouseleave", () => {
    visual.style.transform = "";
  });
}
