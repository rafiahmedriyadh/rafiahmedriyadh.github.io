/* ===========================================================
   Rafi Ahmed Riyadh — Portfolio Scripts
   =========================================================== */

/* ---------- Contact email ----------
   Messages submitted through the form are delivered to this address.
   Delivery goes through FormSubmit (formsubmit.co) — a free service
   that needs no account. NOTE: the FIRST message sent to a new address
   triggers a one-time confirmation email; approve it once and all
   future messages arrive automatically.                          */
const CONTACT_EMAIL = "utfkut13@gmail.com";

/* ---------- Portfolio data (edit / add items here) ----------
   category: "ebooks" | "covers" | "projects"
   style: "book" shows a book mockup, "label" shows a text title
   image: optional — set a URL to use a real thumbnail instead     */
const portfolioItems = [
  { title: "RafiOn", category: "projects", style: "label",
    desc: "The flagship business venture of Rafi Ahmed Riyadh — Owner, Founder & CEO.",
    longDesc: "RafiOn is the company founded, owned and led by Rafi Ahmed Riyadh as its Chief Executive Officer, and the core of his entrepreneurial journey.",
    gradient: "linear-gradient(135deg,#1e293b,#3b82f6)", link: "#contact" },
  { title: "rafiahmed.store", category: "projects", style: "label",
    desc: "The official digital storefront and home of Rafi's online presence.",
    longDesc: "A branded online space that brings together Rafi's work, ventures and contact points in one place.",
    gradient: "linear-gradient(135deg,#0f766e,#3b82f6)", link: "https://rafiahmed.store" },
  { title: "cxrafi — Digital Content", category: "projects", style: "label",
    desc: "AI-assisted short-form reels and visual storytelling on Instagram.",
    longDesc: "AI-generated visuals and sound design combined into scroll-stopping short-form content on Instagram — @cxrafi.",
    gradient: "linear-gradient(135deg,#7c3aed,#06b6d4)", link: "https://www.instagram.com/cxrafi" },
];

const categoryLabels = { projects: "Project" };

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function thumbHTML(item) {
  if (item.image) return `<img src="${item.image}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover">`;
  return item.style === "book"
    ? `<div class="book-mock"><span>${item.title}</span></div>`
    : `<div class="thumb-label">${item.title}</div>`;
}

/* ---------- Theme toggle ---------- */
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);
$("#themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* ---------- Navbar: scroll state, mobile menu, active link ---------- */
const navbar = $("#navbar");
const menuBtn = $("#menuBtn");
const navLinks = $("#navLinks");

const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navLinks.classList.toggle("open");
});
$$("#navLinks a").forEach((a) =>
  a.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const id = e.target.id === "hero" ? "about" : e.target.id;
        $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
["hero", "about", "portfolio", "contact"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) spy.observe(el);
});

/* ---------- Portfolio rendering & filtering ---------- */
const grid = $("#portfolioGrid");

function renderPortfolio(filter = "all") {
  const items = portfolioItems
    .map((item, i) => ({ ...item, i }))
    .filter((item) => filter === "all" || item.category === filter);
  grid.innerHTML = items
    .map(
      (item, idx) => `
      <article class="p-card" data-index="${item.i}" style="animation-delay:${idx * 60}ms" tabindex="0">
        <div class="p-thumb" style="background:${item.gradient}">
          ${thumbHTML(item)}
          <div class="p-overlay"><span>Quick View</span></div>
        </div>
        <div class="p-info">
          <span class="tag">${categoryLabels[item.category]}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </article>`
    )
    .join("");
}
renderPortfolio();

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  $$(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderPortfolio(btn.dataset.filter);
});

/* ---------- Lightbox modal ---------- */
const modal = $("#modal");
function openModal(index) {
  const item = portfolioItems[index];
  $("#modalThumb").style.background = item.gradient;
  $("#modalThumb").innerHTML = thumbHTML(item);
  $("#modalTag").textContent = categoryLabels[item.category];
  $("#modalTitle").textContent = item.title;
  $("#modalDesc").textContent = item.longDesc || item.desc;
  const link = $("#modalLink");
  link.href = item.link;
  const internal = item.link.startsWith("#");
  link.textContent = internal ? "Request Similar Work" : "View Project";
  link.target = internal ? "_self" : "_blank";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".p-card");
  if (card) openModal(card.dataset.index);
});
grid.addEventListener("keydown", (e) => {
  const card = e.target.closest(".p-card");
  if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(card.dataset.index); }
});
$$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeModal));
$("#modalLink").addEventListener("click", (e) => { if (e.currentTarget.getAttribute("href").startsWith("#")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------- Scroll reveal ---------- */
const revealer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); revealer.unobserve(e.target); }
    });
  },
  { threshold: 0.12 }
);
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealer.observe(el);
});

/* ---------- Animated counters ---------- */
const counterObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
$$(".counter").forEach((c) => counterObs.observe(c));

/* ---------- Live age from date of birth ---------- */
(function setAge() {
  const el = $("#ageNow");
  if (!el) return;
  const dob = new Date(2007, 11, 25); // December 25, 2007
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const beforeBirthday =
    now.getMonth() < dob.getMonth() ||
    (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate());
  if (beforeBirthday) age -= 1;
  el.textContent = String(age);
})();

/* ---------- Contact form: validation + real email delivery ----------
   Delivery uses FormSubmit (formsubmit.co) — a free relay that needs no
   account or API key. Note: the very first submission to a new address
   sends a one-time confirmation email; after approving it, all future
   messages are delivered automatically.                              */
const form = $("#contactForm");
const status = $("#formStatus");
const submitBtn = $("#submitBtn");

function setError(input, msg) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", !!msg);
  $(".error", field).textContent = msg || "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let ok = true;

  if (name.length < 2) { setError(form.name, "Please enter your name."); ok = false; } else setError(form.name);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError(form.email, "Please enter a valid email address."); ok = false; } else setError(form.email);
  if (message.length < 10) { setError(form.message, "Message should be at least 10 characters."); ok = false; } else setError(form.message);

  if (!ok) {
    status.className = "form-status fail";
    status.textContent = "Please fix the highlighted fields and try again.";
    return;
  }

  // --- Send the message to the inbox ---
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending…";
  status.className = "form-status";
  status.textContent = "";

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        _subject: `Portfolio message from ${name}`,
        _replyto: email,
      }),
    });
    const data = await res.json().catch(() => ({}));
    const sent = res.ok && (data.success === "true" || data.success === true || res.status === 200);
    if (!sent) throw new Error("Delivery failed");

    status.className = "form-status success";
    status.textContent = `Thanks, ${name}! Your message has been sent — I'll get back to you soon.`;
    form.reset();
  } catch (err) {
    status.className = "form-status fail";
    status.innerHTML =
      'Online sending is not active yet or failed. Email me directly: ' +
      `<a href="mailto:${CONTACT_EMAIL}?subject=Portfolio message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}" style="color:inherit;text-decoration:underline">${CONTACT_EMAIL}</a>`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
    setTimeout(() => { status.className = "form-status"; status.textContent = ""; }, 9000);
  }
});

$$("input, textarea", form).forEach((el) => el.addEventListener("input", () => setError(el)));

/* ---------- Footer year ---------- */
$("#year").textContent = new Date().getFullYear();
