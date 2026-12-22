(() => {
  const WA_NUMBER = "201061177606";
  const THEME_KEY = "clara_store_site_theme";
  const RATES = {
    EGP: { r: 1, s: "ج.م", d: 0 },
    USD: { r: 1 / 50, s: "$", d: 2 },
    SAR: { r: 3.75 / 50, s: "ر.س", d: 2 }
  };
  const PROMOS = {
    CLARA10: { type: "percent", value: 10, label: "خصم 10%" },
    WELCOME: { type: "flat", value: 15, label: "خصم 15 ج.م" }
  };

  const PAYMENTS = [
    { id: "vf", short: "فودافون كاش", title: "فودافون كاش / انستا باي", items: ["01227572645", "01006604940", "01061177606"] },
    { id: "insta", short: "انستا باي", title: "انستا باي (InstaPay)", items: ["clara", "01061177606", "01006604940"] },
    { id: "fawry", short: "فوري", title: "فوري (Fawry)", items: ["01061177606"] }
  ];

  const GAMES = [
    {
      slug: "pubg",
      nameAr: "ببجي موبايل",
      nameEn: "PUBG Mobile",
      currency: "شدات UC",
      cat: "mobile",
      badge: "ID / QR",
      featured: true,
      img: "./assets/pubg.webp",
      idLabel: "أدخل معرّف اللاعب (Player ID)",
      idPh: "5123456789",
      idHint: "افتح لعبة ببجي موبايل ← اضغط على صورة ملفك الشخصي أعلى اليسار ← انسخ رقم الـ ID بجانب اسمك.",
      pkgs: [
        { id: 1, m: "id", a: "60 UC", b: "", e: 60 },
        { id: 2, m: "id", a: "325 UC", b: "", e: 260 },
        { id: 3, m: "id", a: "660 UC", b: "", e: 510, pop: true },
        { id: 4, m: "id", a: "985 UC", b: "", e: 770 },
        { id: 5, m: "id", a: "1,800 UC", b: "", e: 1300 },
        { id: 6, m: "id", a: "3,850 UC", b: "", e: 2500 },
        { id: 7, m: "id", a: "8,100 UC", b: "", e: 5000 },
        { id: 101, m: "qr", a: "325 UC", b: "", e: 240 },
        { id: 102, m: "qr", a: "660 UC", b: "", e: 440, pop: true },
        { id: 103, m: "qr", a: "985 UC", b: "", e: 680 },
        { id: 104, m: "qr", a: "1,320 UC", b: "", e: 880 },
        { id: 105, m: "qr", a: "1,800 UC", b: "", e: 1180 },
        { id: 106, m: "qr", a: "2,460 UC", b: "", e: 1610 },
        { id: 107, m: "qr", a: "3,850 UC", b: "", e: 2300 },
        { id: 108, m: "qr", a: "8,100 UC", b: "", e: 4500 },
        { id: 109, m: "qr", a: "16,200 UC", b: "", e: 9500 },
        { id: 110, m: "qr", a: "2,000 - 2,300 UC", b: "عرض جديد · طلب واحد يومياً", e: 1370 },
        { id: 111, m: "qr", a: "4,100 - 4,600 UC", b: "عرض جديد · طلب واحد يومياً", e: 2680 },
        { id: 112, m: "qr", a: "9,000 - 9,700 UC", b: "عرض جديد · طلب واحد يومياً", e: 5340 },
        { id: 113, m: "qr", a: "17,500 - 20,000 UC", b: "عرض جديد · طلب واحد يومياً", e: 10680 }
      ]
    },
    {
      slug: "efootball",
      nameAr: "إي فوتبول (بيس)",
      nameEn: "eFootball / PES",
      currency: "كوينز eFootball (أندرويد)",
      cat: "mobile",
      badge: "أندرويد · مباشر",
      featured: true,
      img: "./assets/efootball.webp",
      idLabel: "أدخل User ID في إي فوتبول",
      idPh: "ASDF-123-456-789",
      idHint: "من القائمة الرئيسية ← Extras ← ثم User Information ← انسخ رقم الـ User ID الخاص بحساب كونامي.",
      pkgs: [
        { id: 1, m: "id", a: "130 كوينز", b: "", e: 65 },
        { id: 2, m: "id", a: "300 كوينز", b: "", e: 175 },
        { id: 3, m: "id", a: "550 كوينز", b: "", e: 300 },
        { id: 4, m: "id", a: "750 كوينز", b: "", e: 400 },
        { id: 5, m: "id", a: "1,040 كوينز", b: "", e: 520, pop: true },
        { id: 6, m: "id", a: "2,130 كوينز", b: "", e: 1050 },
        { id: 7, m: "id", a: "3,250 كوينز", b: "", e: 1400 },
        { id: 8, m: "id", a: "5,700 كوينز", b: "", e: 2350 },
        { id: 9, m: "id", a: "12,800 كوينز", b: "", e: 5000 }
      ]
    },
    {
      slug: "freefire",
      nameAr: "فري فاير",
      nameEn: "Free Fire",
      currency: "جواهر Diamonds",
      cat: "mobile",
      badge: "مباشر بالـ ID",
      featured: true,
      img: "./assets/freefire.webp",
      idLabel: "أدخل معرّف اللاعب (Player ID)",
      idPh: "2491827364",
      idHint: "ادخل على حسابك في فري فاير ← اضغط على الصورة الشخصية بالأعلى ← انسخ الرقم الظاهر أسفل الاسم.",
      pkgs: [
        { id: 1, m: "id", a: "100 جوهرة", b: "+10 مجاناً", e: 50 },
        { id: 2, m: "id", a: "310 جوهرة", b: "+31 مجاناً", e: 145 },
        { id: 3, m: "id", a: "520 جوهرة", b: "+52 مجاناً", e: 240, pop: true },
        { id: 4, m: "id", a: "1,060 جوهرة", b: "+106 مجاناً", e: 475 },
        { id: 5, m: "id", a: "2,180 جوهرة", b: "+218 مجاناً", e: 950 },
        { id: 6, m: "id", a: "5,600 جوهرة", b: "+560 مجاناً", e: 2380 }
      ]
    },
    {
      slug: "codm",
      nameAr: "كول أوف ديوتي موبايل",
      nameEn: "Call of Duty Mobile",
      currency: "نقاط CP",
      cat: "mobile",
      badge: "دبل CP",
      featured: false,
      img: "./assets/codm.webp",
      idLabel: "أدخل Player UID",
      idPh: "6742819203847561",
      idHint: "اضغط على اسمك أعلى الشاشة ← تبويب Basic ← انسخ رقم الـ UID أسفل صورتك داخل اللعبة.",
      pkgs: [
        { id: 1, m: "id", a: "400+400 CP", b: "الإجمالي 800 CP", e: 250 },
        { id: 2, m: "id", a: "800+800 CP", b: "الإجمالي 1,600 CP", e: 480, pop: true },
        { id: 3, m: "id", a: "2,000+2,000 CP", b: "الإجمالي 4,000 CP", e: 1250 },
        { id: 4, m: "id", a: "4,000+4,000 CP", b: "الإجمالي 8,000 CP", e: 2400 },
        { id: 5, m: "id", a: "8,000+8,000 CP", b: "الإجمالي 16,000 CP", e: 4900 }
      ]
    },
    {
      slug: "valorant",
      nameAr: "فالورانت",
      nameEn: "Valorant",
      currency: "نقاط VP",
      cat: "pc",
      badge: "Riot ID مباشر",
      featured: false,
      img: "./assets/valorant.webp",
      idLabel: "أدخل Riot ID مع التاج",
      idPh: "PlayerName#EGY",
      idHint: "افتح اللعبة أو Riot Client ← مرّر المؤشر على صورتك لتظهر صيغة الاسم مع الرمز مثل: Name#1234.",
      pkgs: [
        { id: 1, m: "id", a: "475 VP", b: "", e: 260 },
        { id: 2, m: "id", a: "1,000 VP", b: "الأكثر طلباً", e: 520, pop: true },
        { id: 3, m: "id", a: "2,050 VP", b: "+50 بونص", e: 1030 },
        { id: 4, m: "id", a: "3,650 VP", b: "+150 بونص", e: 1790 },
        { id: 5, m: "id", a: "5,350 VP", b: "+350 بونص", e: 2590 }
      ]
    },
    {
      slug: "roblox",
      nameAr: "روبلوكس",
      nameEn: "Roblox",
      currency: "بطاقات Robux",
      cat: "cards",
      badge: "كود فوري",
      featured: false,
      img: "./assets/roblox.webp",
      idLabel: "أدخل اسم المستخدم في Roblox",
      idPh: "GamerStar_2026",
      idHint: "سيصلك كود الاسترداد لتفعيله في حسابك على Roblox.com/redeem.",
      pkgs: [
        { id: 1, m: "id", a: "400 Robux", b: "كود عالمي", e: 260 },
        { id: 2, m: "id", a: "800 Robux", b: "الأكثر طلباً", e: 505, pop: true },
        { id: 3, m: "id", a: "1,700 Robux", b: "كود عالمي", e: 1020 },
        { id: 4, m: "id", a: "4,500 Robux", b: "قيمة مميزة", e: 2520 }
      ]
    }
  ];

  const FAQS = [
    { q: "هل أحتاج لإرسال كلمة مرور حسابي؟", a: "لا إطلاقاً لشحن الـ ID. الشحن يتم بالـ ID فقط، أما باقات الـ QR فيتم التنسيق عليها مباشرة عبر واتساب 01061177606." },
    { q: "إيه أهم خطوة بعد التحويل؟", a: "أهم حاجة إرفاق صورة بالوصل بتاع التحويل في رسالة الواتساب عشان طلبك يتراجع ويتنفذ فوراً." },
    { q: "ما الفرق بين شحن ID وشحن QR في ببجي؟", a: "شحن الـ ID يتم مباشرة برقم الحساب، أما شحن الـ QR فأوفر في السعر ويتم بالتنسيق عبر واتساب. وعروض الـ QR الجديدة متاحة لطلب واحد فقط يومياً لكل حساب." },
    { q: "إيه طرق الدفع المتاحة؟", a: "فودافون كاش / انستا باي (01227572645 · 01006604940 · 01061177606)، انستا باي (clara)، وفوري (01061177606)." }
  ];

  let state = {
    cur: "EGP",
    cat: "all",
    q: "",
    activeSlug: "pubg",
    activeMethod: "id",
    activePkgId: 3,
    activePay: "vf",
    promo: null
  };

  const fmt = (egp) => {
    const c = RATES[state.cur];
    const v = egp * c.r;
    if (state.cur === "USD") return `$${v.toFixed(c.d)}`;
    return `${v.toLocaleString("en-US", { maximumFractionDigits: c.d })} ${c.s}`;
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  let toastTimer;
  const toast = (msg) => {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  };

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  } catch {}

  function renderHero() {
    const [g1, g2, g3] = GAMES.filter((g) => g.featured);
    const side = (g) => `
      <button type="button" class="tile tile-sm" data-open-game="${g.slug}">
        <img src="${g.img}" alt="" aria-hidden="true" class="tile-bg" />
        <div class="tile-scrim"></div>
        <div class="tile-content">
          <img src="${g.img}" alt="${esc(g.nameAr)}" class="tile-icon" />
          <div>
            <div class="tile-name">${esc(g.nameAr)}</div>
            <div class="tile-sub">${esc(g.currency)}</div>
          </div>
        </div>
      </button>`;
    document.getElementById("heroShowcase").innerHTML = `
      <button type="button" class="tile tile-big" data-open-game="${g1.slug}">
        <img src="${g1.img}" alt="" aria-hidden="true" class="tile-bg" />
        <div class="tile-scrim"></div>
        <div class="tile-content">
          <span class="tile-badge">الأكثر طلباً · ID / QR</span>
          <img src="${g1.img}" alt="${esc(g1.nameAr)}" class="tile-icon" />
          <div>
            <div class="tile-name">${esc(g1.nameAr)}</div>
            <div class="tile-sub">${esc(g1.nameEn)} · ${esc(g1.currency)}</div>
          </div>
        </div>
      </button>
      <div class="showcase-side">${side(g2)}${side(g3)}</div>`;
  }

  function renderGames() {
    const q = state.q.trim().toLowerCase();
    const list = GAMES.filter((g) => {
      const catOk = state.cat === "all" || g.cat === state.cat;
      const qOk = !q || g.nameAr.toLowerCase().includes(q) || g.nameEn.toLowerCase().includes(q) || g.currency.toLowerCase().includes(q);
      return catOk && qOk;
    });
    const grid = document.getElementById("gamesGrid");
    const empty = document.getElementById("emptyGames");
    if (!list.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");
    grid.innerHTML = list.map((g) => {
      const minE = Math.min(...g.pkgs.map((p) => p.e));
      return `
        <button type="button" class="game-card" data-open-game="${g.slug}">
          <div class="game-cover">
            <img src="${g.img}" alt="" aria-hidden="true" class="tile-bg" loading="lazy" />
            <div class="tile-scrim"></div>
            <span class="game-pill">${esc(g.badge)}</span>
            <div class="game-cover-inner">
              <img src="${g.img}" alt="${esc(g.nameAr)}" class="game-icon" loading="lazy" />
              <div>
                <div class="game-title">${esc(g.nameAr)}</div>
                <div class="game-meta">${esc(g.nameEn)}</div>
                <div class="game-meta">${esc(g.currency)}</div>
              </div>
            </div>
          </div>
          <div class="game-foot">
            <div><span class="price-from">يبدأ من</span><span class="price-val tnum">${fmt(minE)}</span></div>
            <span class="btn btn-outline btn-sm">اشحن الآن</span>
          </div>
        </button>`;
    }).join("");
  }

  function renderPayments() {
    document.getElementById("paymentCards").innerHTML = PAYMENTS.map((p) => `
      <div class="card">
        <h3 style="margin:0 0 10px; font-size:16px;">${esc(p.title)}</h3>
        ${p.items.map((it) => `
          <div class="pay-row">
            <span class="pay-val mono" dir="ltr">${esc(it)}</span>
            <button type="button" class="btn-xs" data-copy="${esc(it)}">نسخ</button>
          </div>`).join("")}
      </div>`).join("");
  }

  function renderFaq() {
    document.getElementById("faqList").innerHTML = FAQS.map((f, i) => `
      <div class="faq-item">
        <button type="button" class="faq-q" data-faq="${i}" aria-expanded="false">
          <span>${esc(f.q)}</span>
          <span>+</span>
        </button>
        <div class="faq-a hidden" data-faq-body="${i}">${esc(f.a)}</div>
      </div>`).join("");
  }

  function activeGame() { return GAMES.find((g) => g.slug === state.activeSlug); }
  function activePkg() { const g = activeGame(); return g.pkgs.find((p) => p.id === state.activePkgId) || g.pkgs[0]; }

  function calcTotal() {
    const pkg = activePkg();
    let disc = 0;
    if (state.promo) {
      disc = state.promo.type === "percent" ? Math.round((pkg.e * state.promo.value) / 100) : state.promo.value;
    }
    return { sub: pkg.e, disc, total: Math.max(0, pkg.e - disc) };
  }

  function updateModalTotal() {
    const { sub, disc, total } = calcTotal();
    document.getElementById("modalTotal").textContent = fmt(total);
    const strike = document.getElementById("modalStrike");
    const tag = document.getElementById("discountTag");
    if (disc > 0 && state.promo) {
      strike.textContent = fmt(sub);
      strike.classList.remove("hidden");
      tag.textContent = `(${state.promo.label})`;
      tag.classList.remove("hidden");
    } else {
      strike.classList.add("hidden");
      tag.classList.add("hidden");
    }
  }

  function renderModal() {
    const g = activeGame();
    document.getElementById("modalIcon").src = g.img;
    document.getElementById("modalTitle").textContent = g.nameAr;
    document.getElementById("modalSub").textContent = `${g.nameEn} · ${g.currency}`;

    const methods = ["id", "qr"].filter((m) => g.pkgs.some((p) => p.m === m));
    if (!methods.includes(state.activeMethod)) state.activeMethod = methods[0];
    const mGrid = document.getElementById("methodGrid");
    if (methods.length > 1) {
      mGrid.classList.remove("hidden");
      mGrid.innerHTML = methods.map((m) => `
        <button type="button" class="choice ${m === state.activeMethod ? "active" : ""}" data-method="${m}" style="text-align:center;">
          <div style="font-weight:800; font-size:13px;">${m === "qr" ? "شحن بالكيو آر (QR)" : "شحن عن طريق ID"}</div>
          <div style="font-size:11px; color:var(--muted);">${m === "qr" ? "أوفر سعراً" : "شحن مباشر بالرقم"}</div>
        </button>`).join("");
    } else {
      mGrid.classList.add("hidden");
    }

    const labelEl = document.getElementById("playerLabel");
    const inputEl = document.getElementById("playerInput");
    const helpBtn = document.getElementById("helpToggleBtn");
    const helpBox = document.getElementById("helpBox");
    if (state.activeMethod === "qr") {
      labelEl.textContent = "رقم واتساب أو Player ID للتنسيق للـ QR";
      inputEl.placeholder = "010xxxxxxxx أو Player ID";
      helpBtn.textContent = "كيف يتم شحن QR؟";
      helpBox.textContent = "بعد إرسال الطلب وصورة وصل التحويل على واتساب 01061177606، ابعت كود الـ QR وهيتم الشحن فوراً.";
    } else {
      labelEl.textContent = g.idLabel;
      inputEl.placeholder = g.idPh;
      helpBtn.textContent = "أين أجد الـ ID؟";
      helpBox.textContent = g.idHint;
    }

    const visible = g.pkgs.filter((p) => p.m === state.activeMethod);
    if (!visible.some((p) => p.id === state.activePkgId)) {
      state.activePkgId = (visible.find((p) => p.pop) || visible[0]).id;
    }
    document.getElementById("pkgGrid").innerHTML = visible.map((p) => `
      <button type="button" class="choice ${p.id === state.activePkgId ? "active" : ""}" data-pkg="${p.id}">
        ${p.pop ? `<span class="pkg-pop">الأكثر مبيعاً</span>` : ""}
        <div class="pkg-amt">${esc(p.a)}</div>
        ${p.b ? `<div class="pkg-bonus">${esc(p.b)}</div>` : ""}
        <div class="pkg-price tnum">${fmt(p.e)}</div>
      </button>`).join("");

    document.getElementById("payTabs").innerHTML = PAYMENTS.map((p) => `
      <button type="button" class="choice ${p.id === state.activePay ? "active" : ""}" data-pay="${p.id}" style="text-align:center; font-size:12px; font-weight:700; padding:8px;">${esc(p.short)}</button>`).join("");

    const pm = PAYMENTS.find((p) => p.id === state.activePay);
    document.getElementById("payBox").innerHTML = `
      <div style="font-weight:700;">حوّل على أحد أرقام / حسابات ${esc(pm.title)}:</div>
      <div class="pay-dest-grid">
        ${pm.items.map((it) => `
          <div class="pay-row" style="margin-top:0; background:var(--card);">
            <span class="mono" style="font-weight:800; font-size:13px;" dir="ltr">${esc(it)}</span>
            <button type="button" class="btn-xs" data-copy="${esc(it)}">نسخ</button>
          </div>`).join("")}
      </div>`;
    updateModalTotal();
  }

  function openModal(slug) {
    state.activeSlug = slug;
    state.activeMethod = "id";
    const g = activeGame();
    const list = g.pkgs.filter((p) => p.m === "id");
    state.activePkgId = (list.find((p) => p.pop) || list[0]).id;
    state.promo = null;
    document.getElementById("playerInput").value = "";
    document.getElementById("promoInput").value = "";
    document.getElementById("promoMsg").classList.add("hidden");
    document.getElementById("modalError").classList.add("hidden");
    document.getElementById("helpBox").classList.add("hidden");
    renderModal();
    document.getElementById("modalWrap").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    document.getElementById("modalWrap").classList.add("hidden");
    document.body.style.overflow = "";
  }

  document.body.addEventListener("click", (e) => {
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      navigator.clipboard?.writeText(cp.dataset.copy).catch(() => {});
      return toast(`تم نسخ: ${cp.dataset.copy}`);
    }
    const og = e.target.closest("[data-open-game]");
    if (og) return openModal(og.dataset.openGame);
    const mt = e.target.closest("[data-method]");
    if (mt) { state.activeMethod = mt.dataset.method; return renderModal(); }
    const pk = e.target.closest("[data-pkg]");
    if (pk) { state.activePkgId = Number(pk.dataset.pkg); return renderModal(); }
    const py = e.target.closest("[data-pay]");
    if (py) { state.activePay = py.dataset.pay; return renderModal(); }
    const ct = e.target.closest("[data-cat]");
    if (ct) {
      state.cat = ct.dataset.cat;
      document.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("active", b.dataset.cat === state.cat));
      return renderGames();
    }
    const fq = e.target.closest("[data-faq]");
    if (fq) {
      const idx = fq.dataset.faq;
      const body = document.querySelector(`[data-faq-body="${idx}"]`);
      const open = body.classList.toggle("hidden");
      fq.setAttribute("aria-expanded", String(!open));
      fq.querySelector("span:last-child").textContent = open ? "+" : "−";
    }
  });

  document.getElementById("currencySelect").addEventListener("change", (e) => {
    state.cur = e.target.value;
    renderGames();
    if (!document.getElementById("modalWrap").classList.contains("hidden")) updateModalTotal(), renderModal();
  });
  document.getElementById("searchInput").addEventListener("input", (e) => { state.q = e.target.value; renderGames(); });
  document.getElementById("resetSearchBtn").addEventListener("click", () => {
    state.q = ""; state.cat = "all"; document.getElementById("searchInput").value = "";
    document.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("active", b.dataset.cat === "all"));
    renderGames();
  });
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const isDark = cur ? cur === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  });
  document.getElementById("copyPromoBtn").addEventListener("click", () => {
    navigator.clipboard?.writeText("CLARA10").catch(() => {});
    toast("تم نسخ كود الخصم: CLARA10");
  });
  document.getElementById("helpToggleBtn").addEventListener("click", () => {
    document.getElementById("helpBox").classList.toggle("hidden");
  });
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeModal);
  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    const msg = document.getElementById("promoMsg");
    if (!code) { state.promo = null; msg.classList.add("hidden"); return updateModalTotal(); }
    const found = PROMOS[code];
    if (!found) {
      state.promo = null;
      msg.textContent = "كود الخصم غير صحيح. جرّب CLARA10 أو WELCOME";
      msg.style.color = "var(--error)";
      msg.classList.remove("hidden");
      return updateModalTotal();
    }
    state.promo = { code, ...found };
    msg.textContent = `تم تطبيق كود ${code} (${found.label})`;
    msg.style.color = "var(--success)";
    msg.classList.remove("hidden");
    updateModalTotal();
    toast(`تم تطبيق خصم ${code}`);
  });

  document.getElementById("sendWaBtn").addEventListener("click", () => {
    const err = document.getElementById("modalError");
    const pid = document.getElementById("playerInput").value.trim();
    if (!pid || pid.length < 3) {
      err.textContent = state.activeMethod === "qr"
        ? "يرجى كتابة رقم الواتساب أو الـ Player ID للتنسيق للـ QR"
        : "يرجى كتابة رقم الحساب (Player ID) بشكل صحيح";
      err.classList.remove("hidden");
      return document.getElementById("playerInput").focus();
    }
    err.classList.add("hidden");
    const g = activeGame();
    const p = activePkg();
    const pm = PAYMENTS.find((x) => x.id === state.activePay);
    const { total } = calcTotal();
    const ref = `CL-${Math.floor(100000 + Math.random() * 899999)}`;
    const lines = [
      `مرحباً Clara Store، طلب شحن جديد:`,
      `رقم الطلب: ${ref}`,
      `اللعبة: ${g.nameAr}`,
      `طريقة الشحن: ${state.activeMethod === "qr" ? "شحن QR" : "شحن ID"}`,
      `الباقة: ${p.a}${p.b ? ` (${p.b})` : ""}`,
      `الـ ID / التواصل: ${pid}`,
      `طريقة التحويل: ${pm.title}`,
      state.promo ? `كود الخصم: ${state.promo.code}` : null,
      `الإجمالي: ${fmt(total)}`,
      `---`,
      `سأرفق صورة وصل التحويل الآن.`
    ].filter(Boolean);
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    toast(`تم فتح واتساب بطلب رقم ${ref}`);
  });

  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  renderHero();
  renderGames();
  renderPayments();
  renderFaq();
})();
