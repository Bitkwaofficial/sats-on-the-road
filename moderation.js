
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const hash = new URLSearchParams(location.hash.slice(1));
  if (hash.get("t")) $("token").value = hash.get("t");
  const token = () => $("token").value.trim();

  let pending = [];
  let published = [];

  async function api(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ "x-admin-token": token() }, opts.headers || {});
    const r = await fetch(path, opts);
    return { status: r.status, body: await r.json().catch(() => ({})) };
  }

  function cardHtml(m, kind, i) {
    const buttons = kind === "pending"
      ? '<button class="primary" data-act="approve">Approve</button><button class="reject" data-act="reject">Reject</button>'
      : '<button class="remove" data-act="unpublish">Remove</button>';
    return `<div class="card" data-kind="${kind}" data-idx="${i}">
        <p class="msg">${esc(m.msg)}</p>
        <div class="meta"><b>${esc(m.name || "Anonymous")}</b>${m.place ? " · " + esc(m.place) : ""}${m.date ? " · " + esc(m.date) : ""}</div>
        <div class="actions">${buttons}</div>
      </div>`;
  }

  async function loadList(endpoint, listEl, countEl, emptyEl, kind) {
    const r = await api(endpoint);
    if (r.status === 401) { $("status").innerHTML = '<span class="err">Invalid token.</span>'; return false; }
    if (r.status !== 200) { countEl.innerHTML = '<span class="err">error</span>'; return true; }
    const items = (r.body && r.body.items) || [];
    if (kind === "pending") pending = items; else published = items;
    countEl.textContent = "(" + items.length + ")";
    emptyEl.hidden = items.length > 0;
    listEl.innerHTML = items.map((m, i) => cardHtml(m, kind, i)).join("");
    return true;
  }

  async function loadAll() {
    $("status").textContent = "Loading…";
    const ok = await loadList("/api/wall/pending", $("pendingList"), $("pendingCount"), $("pendingEmpty"), "pending");
    if (ok) await loadList("/api/wall/approved", $("pubList"), $("pubCount"), $("pubEmpty"), "published");
    if ($("status").textContent === "Loading…") $("status").textContent = "";
  }

  async function moderate(payload, card) {
    card.querySelectorAll("button").forEach((b) => (b.disabled = true));
    const r = await api("/api/wall/moderate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (r.status === 200 && r.body && r.body.ok) {
      const list = card.parentElement;
      card.remove();
      const count = list.querySelectorAll(".card").length;
      if (list === $("pendingList")) { $("pendingCount").textContent = "(" + count + ")"; $("pendingEmpty").hidden = count > 0; }
      else { $("pubCount").textContent = "(" + count + ")"; $("pubEmpty").hidden = count > 0; }
    } else {
      card.querySelectorAll("button").forEach((b) => (b.disabled = false));
      alert("Failed: " + (r.body && r.body.error ? r.body.error : r.status));
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const card = btn.closest(".card");
    if (!card) return;
    const kind = card.getAttribute("data-kind");
    const item = (kind === "pending" ? pending : published)[+card.getAttribute("data-idx")] || {};
    const action = btn.getAttribute("data-act");
    // Send id when present plus content, so unpublish works even for older
    // published notes that predate ids (matched by content server-side).
    moderate({
      action: action,
      id: item.id || "",
      name: item.name || "",
      place: item.place || "",
      msg: item.msg || "",
      date: item.date || "",
    }, card);
  });

  $("load").addEventListener("click", loadAll);
  if (token()) loadAll();
})();
