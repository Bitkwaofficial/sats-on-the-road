// SOTR waitlist form. The same-origin endpoint verifies the Google Apps Script
// acknowledgement before this page shows a successful signup.
(function waitlist() {
  var form = document.getElementById("waitlistForm");
  if (!form) return;

  var QUEUE_KEY = "sotr-waitlist-queue";

  var fr = function () { return document.documentElement.lang === "fr"; };
  var S = function (en, frTxt) { return fr() ? frTxt : en; };

  var requestedCountry = new URLSearchParams(location.search).get("country");
  var countryInput = document.getElementById("wl-country");
  if (countryInput && Array.from(countryInput.options).some(function (option) { return option.value === requestedCountry; })) {
    countryInput.value = requestedCountry;
  }

  var roleInput = document.getElementById("wl-role");
  var roleBtns = form.parentElement.querySelectorAll(".join__role");
  var merchantFields = form.querySelectorAll(".field--merchant");
  var doneBox = document.getElementById("waitlistDone");
  var submitBtn = form.querySelector(".join__submit");

  function setRole(role) {
    roleInput.value = role;
    roleBtns.forEach(function (b) {
      var on = b.dataset.role === role;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    merchantFields.forEach(function (f) { f.hidden = role !== "merchant"; });
  }
  roleBtns.forEach(function (b) {
    b.addEventListener("click", function () { setRole(b.dataset.role); });
  });
  setRole("merchant");

  const status = document.getElementById('signupStatus');
  const saved = document.getElementById('savedSignup');
  const retry = document.createElement('button');
  const discard = document.createElement('button');
  const note = document.createElement('p');
  saved.append(note, retry, discard);
  retry.type = discard.type = 'button';
  retry.textContent = S('Retry saved signup','Réessayer l’inscription');
  discard.textContent = S('Remove from this device','Effacer de cet appareil');
  let queue = [];
  try {
    const old = JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
    if (Array.isArray(old)) queue = old;
  } catch {}
  function describe() {
    saved.hidden = !queue.length;
    note.textContent = S('Earlier signups on this device were not confirmed. Retry or remove the oldest entry. Remaining entries — ', 'Des inscriptions précédentes restent à confirmer. Réessayez ou effacez la plus ancienne. Nombre restant — ') + queue.length;
  }
  describe();
  function removeFirst() {
    const rest = queue.slice(1);
    if (rest.length) localStorage.setItem(QUEUE_KEY,JSON.stringify(rest));
    else localStorage.removeItem(QUEUE_KEY);
    queue = rest;
    describe();
  }
  discard.onclick = () => {
    try { removeFirst(); } catch { note.textContent = S('Could not clear browser storage.','Impossible d’effacer le stockage local.'); }
  };
  async function submit(payload, legacy) {
    if (submitBtn.disabled) return;
    retry.disabled = discard.disabled = submitBtn.disabled = true;
    const label = submitBtn.textContent;
    submitBtn.textContent = S('Joining…','Envoi…');
    const message = legacy ? note : status;
    message.textContent = '';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 22000);
    try {
      const result = await fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
      if (!result.ok || (await result.json()).ok !== true) {
        if (result.status === 400) {
          message.textContent = S('Check your name, location, phone number and email.','Vérifiez votre nom, lieu, téléphone et e-mail.');
          return;
        }
        throw new Error();
      }
      if (legacy) {
        try { removeFirst(); } catch {
          note.textContent = S('Confirmed. Clear browser storage before retrying.','Inscription confirmée. Effacez le stockage local.');
          retry.hidden = true;
          return;
        }
        status.textContent = S('Saved signup confirmed.','Inscription enregistrée et confirmée.');
      } else showDone(payload);
    } catch {
      message.textContent = S('Signup not confirmed. Check your connection and try again or email sotrglobal@gmail.com.','Inscription non confirmée. Réessayez ou écrivez à sotrglobal@gmail.com.');
    } finally {
      clearTimeout(timer);
      retry.disabled = discard.disabled = submitBtn.disabled = false;
      submitBtn.textContent = label;
    }
  }
  retry.onclick = () => submit(queue[0], true);

  function showDone(payload) {
    form.hidden = true;
    if (doneBox) {
      doneBox.hidden = false;
      doneBox.focus();
      var msg = S(
        "I just joined the Sats On The Road waitlist. Bitcoin payments coming to Africa, join me:",
        "Je viens de rejoindre la liste d'attente Sats On The Road. Les paiements Bitcoin arrivent en Afrique, rejoignez-moi :"
      );
      var url = "https://satsontheroad.africa/join";
      var x = document.getElementById("wlShareX");
      var wa = document.getElementById("wlShareWa");
      if (x) x.href = "https://twitter.com/intent/tweet?via=satsontheroad&text=" + encodeURIComponent(msg) + "&url=" + encodeURIComponent(url);
      if (wa) wa.href = "https://wa.me/?text=" + encodeURIComponent(msg + " " + url);
      doneBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Ignore automated submissions.
    if (form.website && form.website.value) return;

    var role = roleInput.value;
    var required = [form.name, form.country, form.city, form.phone];
    for (var i = 0; i < required.length; i++) {
      if (required[i] && !required[i].value.trim()) {
        required[i].focus();
        required[i].reportValidity && required[i].reportValidity();
        return;
      }
    }

    var params = new URLSearchParams(location.search);
    var payload = {
      role: role,
      name: form.name.value.trim(),
      business: role === "merchant" && form.business ? form.business.value.trim() : "",
      category: role === "merchant" && form.category ? form.category.value : "",
      country: form.country.value,
      city: form.city.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      source: params.get("src") || "website",
      city_ref: params.get("city") || "",
      website: "", // honeypot (empty for real users)
    };

    submit(payload, false);
  });
})();
