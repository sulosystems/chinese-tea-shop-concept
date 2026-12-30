// Page building, basket and brew timer. You should not need to edit this.
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => S.currency + Number(n).toFixed(2);

  document.documentElement.style.setProperty("--accent", S.brand.accent);
  document.title = S.brand.name + " | " + S.brand.tagline + " (concept)";
  document.querySelectorAll("[data-t]").forEach((el) => {
    el.textContent = el.dataset.t.split(".").reduce((o, k) => o[k], S);
  });

  // story
  const h = S.hero;
  $("steps").innerHTML =
    `<article class="step"><div><h1>${esc(h.title)}<em>${esc(h.accentTitle)}</em></h1><p>${esc(h.text)}</p>
     <div class="actions"><a class="btn" href="#shop">${esc(h.primaryButton)}</a><a class="btn alt" href="#brew">${esc(h.secondaryButton)}</a></div></div></article>` +
    S.story.map((s) => `<article class="step"><div><h2>${esc(s.title)}<em>${esc(s.accent)}</em></h2><p>${esc(s.text)}</p>
      <dl class="facts">${s.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div></article>`).join("");

  // shelf
  const types = ["All", ...new Set(S.teas.map((t) => t.type))];
  $("filters").innerHTML = types.map((t, i) => `<button type="button" class="ghost" aria-pressed="${i === 0}">${esc(t)}</button>`).join("");
  function shelf(type) {
    $("shelf").innerHTML = S.teas.filter((t) => type === "All" || t.type === type).map((t) => `
      <article class="tea" style="--liquor:${esc(t.liquor)}">
        <div class="art">${t.image ? `<img src="${esc(t.image)}" alt="${esc(t.name)}" loading="lazy">` : `<div class="tin" aria-hidden="true"><span>${esc(t.chinese)}</span></div>`}</div>
        <div class="body"><h3>${esc(t.name)}</h3>
          <p class="meta">${esc(t.type)} tea from ${esc(t.region)}</p><p>${esc(t.notes)}</p>
          <div class="buy"><span class="price">${money(t.price)} <small>/ ${esc(t.weight)}</small></span>
          <button type="button" class="btn" data-add="${esc(t.id)}">Add</button></div></div>
      </article>`).join("");
  }
  shelf("All");
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("filters").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    shelf(b.textContent);
  });

  // about, visit
  $("quotes").innerHTML = S.reviews.map((r) => `<blockquote><p>${esc(r.quote)}</p><cite>${esc(r.name)}, ${esc(r.detail)}</cite></blockquote>`).join("");
  $("hours").innerHTML = S.visit.hours.map(([d, t]) => `<tr><td>${esc(d)}</td><td>${esc(t)}</td></tr>`).join("");
  $("mail").textContent = S.visit.email; $("mail").href = "mailto:" + S.visit.email;
  $("faq").innerHTML = S.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  // basket
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem("teaCart")) || {}; } catch (e) {}
  const lines = () => S.teas.filter((t) => cart[t.id] > 0).map((t) => ({ t, q: cart[t.id] }));
  const total = () => lines().reduce((n, l) => n + l.q * l.t.price, 0);
  function drawCart() {
    const l = lines();
    $("cartCount").textContent = l.reduce((n, x) => n + x.q, 0);
    $("cartList").innerHTML = l.length ? l.map(({ t, q }) => `<li><div><b>${esc(t.name)}</b><br><small>${esc(t.weight)}, ${money(t.price)} each</small></div>
      <div class="qty"><button type="button" data-q="-1" data-id="${esc(t.id)}" aria-label="One less ${esc(t.name)}">-</button><span>${q}</span>
      <button type="button" data-q="1" data-id="${esc(t.id)}" aria-label="One more ${esc(t.name)}">+</button></div></li>`).join("")
      : "<li>Your basket is empty. Add a tea from the shelf.</li>";
    $("cartTotal").textContent = money(total());
    $("checkout").disabled = !l.length;
    try { localStorage.setItem("teaCart", JSON.stringify(cart)); } catch (e) {}
  }
  const change = (id, d) => { cart[id] = Math.max(0, (cart[id] || 0) + d); $("checkoutMsg").textContent = ""; drawCart(); };
  $("shelf").addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]"); if (!b) return;
    change(b.dataset.add, 1);
    b.textContent = "Added"; setTimeout(() => (b.textContent = "Add"), 900);
  });
  $("cartList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]"); if (b) change(b.dataset.id, Number(b.dataset.q));
  });
  $("cartOpen").onclick = () => $("cart").showModal();
  $("cartClose").onclick = () => $("cart").close();
  $("cart").addEventListener("click", (e) => { if (e.target === $("cart")) $("cart").close(); });
  $("checkout").onclick = () => {
    const c = S.checkout;
    const summary = lines().map(({ t, q }) => `${q} x ${t.name} (${t.weight}) ${money(q * t.price)}`).join("\n") + `\nSubtotal ${money(total())}`;
    if (c.mode === "link" && c.checkoutUrl) location.href = c.checkoutUrl;
    else if (c.mode === "email" && c.orderEmail)
      location.href = `mailto:${c.orderEmail}?subject=${encodeURIComponent("Tea order")}&body=${encodeURIComponent(summary + "\n\nName:\nAddress:\n")}`;
    else $("checkoutMsg").textContent = "Preview mode: payments are not connected yet.\n\n" + summary;
  };
  drawCart();

  // brew timer
  let timer = null;
  const tea = () => S.teas.find((t) => t.id === $("brewTea").value);
  const clock = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  $("brewTea").innerHTML = S.teas.map((t) => `<option value="${esc(t.id)}">${esc(t.name)} (${esc(t.type)})</option>`).join("");
  function reset() {
    clearInterval(timer); timer = null;
    const t = tea();
    $("brewTemp").textContent = `${t.temp}°C / ${Math.round(t.temp * 9 / 5 + 32)}°F`;
    $("brewSecs").textContent = t.seconds + " sec";
    $("clock").textContent = clock(t.seconds);
    $("bowl").style.setProperty("--liquor", t.liquor);
    $("liquid").style.transform = "scaleY(.06)";
    $("startTimer").textContent = "Start timer";
  }
  $("brewTea").onchange = reset;
  $("startTimer").onclick = () => {
    if (timer) return reset();
    const t = tea(), end = Date.now() + t.seconds * 1000;
    reset(); $("startTimer").textContent = "Stop";
    timer = setInterval(() => {
      const left = Math.max(0, end - Date.now());
      $("clock").textContent = left ? clock(Math.ceil(left / 1000)) : "Pour";
      $("liquid").style.transform = `scaleY(${0.06 + 0.94 * (1 - left / (t.seconds * 1000))})`;
      if (!left) { clearInterval(timer); timer = null; $("startTimer").textContent = "Start again"; }
    }, 100);
  };
  reset();
})();
