
(function () {
  try {
    var K = "sotr-consent";
    var el = document.getElementById("consent");
    if (!el) return;
    try { if (localStorage.getItem(K) === "1") return; } catch (e) {}
    el.hidden = false;
    var ok = document.getElementById("consentOk");
    if (ok) ok.addEventListener("click", function () {
      try { localStorage.setItem(K, "1"); } catch (e) {}
      el.hidden = true;
    });
  } catch (e) {}
})();
