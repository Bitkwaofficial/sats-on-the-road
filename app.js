/* Sats On The Road: interactive bits */

// 1) Reveal on scroll
const revealEls = document.querySelectorAll(
  ".section-head, .card, .bignum, .story, .partner, .journey__map, .journey__legs, .cta__inner > *"
);
revealEls.forEach((el) => el.setAttribute("data-reveal", ""));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));

  // Failsafe: never leave content hidden. Reveal anything at/above the
  // viewport bottom (covers jump-nav to anchors, reload mid-page, fast scroll).
  const failsafe = () => {
    const vh = window.innerHeight;
    revealEls.forEach((el) => {
      if (el.classList.contains("in")) return;
      const top = el.getBoundingClientRect().top;
      if (top < vh) {
        el.classList.add("in");
        io.unobserve(el);
      }
    });
  };
  window.addEventListener("load", failsafe);
  window.addEventListener("hashchange", () => setTimeout(failsafe, 60));
  document.addEventListener("click", (e) => {
    if (e.target.closest('a[href^="#"]')) setTimeout(failsafe, 60);
  });
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// 2) Count up the hero stats
function countUp(el, target, dur = 1400) {
  const start = performance.now();
  const fmt = new Intl.NumberFormat("en-US");
  function tick(t) {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const v = Math.round(target * eased);
    el.textContent = fmt.format(v);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const numEls = document.querySelectorAll(".num[data-count]");
if ("IntersectionObserver" in window && numEls.length) {
  const io2 = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          const n = parseInt(e.target.dataset.count, 10);
          if (!isNaN(n)) countUp(e.target, n);
          io2.unobserve(e.target);
        }
      }
    },
    { threshold: 0.4 }
  );
  numEls.forEach((el) => io2.observe(el));
}

// 3) Gallery lightbox
(function galleryLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  const imgs = [...document.querySelectorAll(".gallery__wall .g-item img")];
  if (!imgs.length) return;
  const lbImg = lb.querySelector(".lightbox__img");
  const btnClose = lb.querySelector(".lightbox__close");
  const btnPrev = lb.querySelector(".lightbox__nav--prev");
  const btnNext = lb.querySelector(".lightbox__nav--next");
  let idx = 0;
  let opener;

  function show(i) {
    idx = (i + imgs.length) % imgs.length;
    lbImg.src = imgs[idx].dataset.full || imgs[idx].src;
    lbImg.alt = imgs[idx].alt || "";
  }
  function open(i) {
    opener = document.activeElement;
    show(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    lb.setAttribute("role","dialog");
    lb.setAttribute("aria-modal","true");
    btnClose.focus();
    document.body.style.overflow = "hidden";
  }
  function close() {
    lb.classList.remove("open");
    opener?.focus();
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  imgs.forEach((im, i) => {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'gallery-trigger';
    trigger.setAttribute('aria-label', im.alt || 'Photo ' + (i+1));
    im.replaceWith(trigger);
    trigger.append(im);
    trigger.onclick = () => open(i);
  });
  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", (e) => { e.stopPropagation(); show(idx - 1); });
  btnNext.addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === 'Tab') {
      const buttons = [...lb.querySelectorAll('button')];
      const active = buttons.indexOf(document.activeElement);
      e.preventDefault();
      buttons[(active + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
    }
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });
})();

// 4) Contact form → Formspree (async, stays on page)
(function contactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const btn = form.querySelector(".contact__submit");
  const note = form.querySelector(".contact__note");
  const S = (en, fr) => (document.documentElement.lang === "fr" ? fr : en);
  const defBtn = () => S("Send message →", "Envoyer le message →");
  const defNote = () =>
    S("Sends straight to the Sats On The Road inbox.", "Envoyé directement à la boîte de réception de Sats On The Road.");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = S("Sending…", "Envoi…");
    note.textContent = "";
    note.classList.remove("contact__note--ok", "contact__note--err");

    try {
      const res = await fetch(form.action, {
        signal: AbortSignal.timeout(18000),
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        form.reset();
        btn.textContent = S("Message sent ✓", "Message envoyé ✓");
        note.textContent = S("Thanks, we'll be in touch soon.", "Merci, nous vous répondrons bientôt.");
        note.classList.add("contact__note--ok");
        setTimeout(() => {
          btn.textContent = defBtn();
          btn.disabled = false;
          note.textContent = defNote();
          note.classList.remove("contact__note--ok");
        }, 5000);
      } else {
        throw new Error("bad response");
      }
    } catch (err) {
      btn.textContent = defBtn();
      btn.disabled = false;
      note.textContent = S(
        "Something went wrong. Email us at info@bitkwa.org.",
        "Une erreur est survenue. Écrivez-nous à info@bitkwa.org."
      );
      note.classList.add("contact__note--err");
    }
  });
})();

/* Mobile navigation: hamburger toggle for the section links */
(function mobileNav() {
  const nav = document.querySelector(".nav");
  const toggle = document.getElementById("navToggle");
  if (!nav || !toggle) return;

  function setOpen(open) {
    nav.dataset.nav = open ? "open" : "";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", () => setOpen(nav.dataset.nav !== "open"));

  // Close the menu after tapping a link or the CTA
  nav.querySelectorAll(".nav__links a, .nav__cta").forEach((a) =>
    a.addEventListener("click", () => setOpen(false))
  );
})();

/* Home icon → refresh / return to a fresh top of the page */
(function homeReload() {
  const brand = document.getElementById("navBrand");
  if (!brand) return;
  brand.addEventListener("click", (e) => {
    e.preventDefault();
    if (location.pathname === "/" && !location.search && !location.hash) location.reload();
    else location.href = "/";
  });
})();

/* Multi-page site: each path is a real page, so internal links navigate
   normally (no client-side section-scroll router). Same-page #anchors, if
   any, keep the browser's native smooth-scroll via CSS scroll-behavior. */

/* Back-to-top arrow in the footer */
(function backToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
})();

/* "See all" fold for Gallery & Partners */
(function seeAll() {
  document.querySelectorAll(".see-all").forEach((btn) => {
    const section = document.getElementById(btn.dataset.fold);
    if (!section) return;
    btn.addEventListener("click", () => {
      const open = section.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? btn.dataset.less : btn.dataset.more;
      if (!open) section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();

/* Pre-select the "Volunteer" topic when the footer link is used */
(function volunteerTopic() {
  const link = document.querySelector(".foot__volunteer");
  const sel = document.getElementById("cf-topic");
  if (!link || !sel) return;
  link.addEventListener("click", () => {
    const topic = link.dataset.topic;
    if (topic) setTimeout(() => { sel.value = topic; }, 50);
  });
})();

/* Countries disclosure: native keyboard/touch support, with dismissal. */
(function countriesNavigation() {
  const menu = document.getElementById('countriesMenu');
  if (!menu) return;
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  menu.addEventListener('focusout', (event) => {
    if (!menu.contains(event.relatedTarget)) menu.open = false;
  });
})();
