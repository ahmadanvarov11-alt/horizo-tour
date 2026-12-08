/* ============================================================
   HORIZO TOUR — app.js
   Sahifalarni chizish, til almashtirish, animatsiyalar
   ============================================================ */

/* ---------- Til ---------- */
let LANG = localStorage.getItem("hz-lang") || "uz";
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || I18N.uz[k] || k;
const L = (o) => (o && (o[LANG] || o.uz)) || "";

function setLang(lang) {
  localStorage.setItem("hz-lang", lang);
  LANG = lang;
  document.documentElement.lang = lang;
  render();
}

/* ---------- Yordamchilar ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = () => document.body.dataset.page || "home";

function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}

/* ============================================================
   HEADER
   ============================================================ */
function headerHTML() {
  const p = page();
  const navItems = [
    ["journeys", "nav.journeys", "journeys.html"],
    ["stories", "nav.stories", "stories.html"],
    ["about", "nav.about", "about.html"]
  ];
  const isHome = p === "home";
  const nav = navItems.map(([id, key, href]) => {
    const active = p === id ? "active" : "";
    return `<a href="${href}" class="${active}">${t(key)}</a>`;
  }).join("");
  const anchors = ["services", "why", "process", "testimonials"].map(id =>
    `<a href="index.html#${id}">${t("nav." + (id === "why" ? "why" : id))}</a>`
  ).join("");

  const langBtns = ["uz", "ru", "en"].map(l =>
    `<button data-lang="${l}" class="${LANG === l ? "active" : ""}">${l.toUpperCase()}</button>`
  ).join("");

  return `
  <header class="header" id="header">
    <div class="container header__inner">
      <a href="index.html" class="logo">
        <span class="logo__mark">✈</span>HORIZO<span>TOUR</span>
      </a>
      <nav class="nav">
        <a href="index.html" class="${isHome ? "active" : ""}">${t("nav.home")}</a>
        ${nav}
        ${anchors}
      </nav>
      <div class="header__right">
        <div class="lang">${langBtns}</div>
        <a href="book.html" class="btn btn--primary btn--sm">${t("nav.book")} <span class="arr">→</span></a>
        <button class="burger" id="burger" aria-label="${t("menu")}">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
  <div class="mobile-menu" id="mobileMenu">
    <a href="index.html">${t("nav.home")}</a>
    <a href="journeys.html">${t("nav.journeys")}</a>
    <a href="stories.html">${t("nav.stories")}</a>
    <a href="about.html">${t("nav.about")}</a>
    <a href="book.html">${t("nav.book")}</a>
    <div class="lang">${langBtns}</div>
  </div>`;
}

/* ============================================================
   FOOTER + NEWSLETTER (har sahifada)
   ============================================================ */
function newsletterHTML() {
  return `
  <section class="newsletter">
    <div class="newsletter__inner">
      <h2>${t("news.title")}</h2>
      <p>${t("news.sub")}</p>
      <form class="newsletter__form" id="newsForm">
        <input type="email" placeholder="${t("news.ph")}" required>
        <button class="btn btn--primary" type="submit">${t("news.btn")} <span class="arr">→</span></button>
      </form>
    </div>
    <div class="newsletter__marquee">
      <div class="track">
        <span>${t("news.m1")}</span><span>${t("news.m2")}</span><span>${t("news.m3")}</span><span>${t("news.m4")}</span>
        <span>${t("news.m1")}</span><span>${t("news.m2")}</span><span>${t("news.m3")}</span><span>${t("news.m4")}</span>
      </div>
    </div>
  </section>`;
}

function footerHTML() {
  const contact = `
    <li><span class="ico">📞</span><div>${SITE.phone}</div></li>
    <li><span class="ico">✉️</span><div><a href="mailto:${SITE.email}">${SITE.email}</a></div></li>
    <li><span class="ico">📍</span><div>${L(SITE.address)}</div></li>
    <li><span class="ico">✈️</span><div><a href="${SITE.telegram}" target="_blank" rel="noopener">Telegram</a></div></li>`;
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div>
          <a href="index.html" class="logo"><span class="logo__mark">✈</span>HORIZO<span>TOUR</span></a>
          <p class="footer__about">${t("foot.about")}</p>
          <div class="footer__social">
            <a href="${SITE.telegram}" target="_blank" rel="noopener" aria-label="Telegram">✈</a>
            <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">◎</a>
            <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">f</a>
            <a href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="YouTube">▶</a>
          </div>
        </div>
        <div>
          <h4>${t("foot.links")}</h4>
          <div class="footer__links">
            <a href="index.html">${t("nav.home")}</a>
            <a href="journeys.html">${t("nav.journeys")}</a>
            <a href="stories.html">${t("nav.stories")}</a>
            <a href="about.html">${t("nav.about")}</a>
            <a href="book.html">${t("nav.book")}</a>
          </div>
        </div>
        <div>
          <h4>${t("foot.explore")}</h4>
          <div class="footer__links">
            ${JOURNEYS.slice(0, 5).map(j => `<a href="journey.html?id=${j.id}">${L(j.name)}</a>`).join("")}
          </div>
        </div>
        <div>
          <h4>${t("foot.contact")}</h4>
          <ul class="footer__contact">${contact}</ul>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} ${SITE.name}. ${t("foot.rights")}</span>
        <span>${t("foot.made")} ♥ ${SITE.name}</span>
      </div>
    </div>
  </footer>`;
}

/* ============================================================
   UMUMIY BO'LIMLAR
   ============================================================ */
function faqHTML() {
  return `
  <section class="section section--light" id="faq">
    <div class="container">
      <div class="faq-wrap">
        <div class="reveal">
          <span class="eyebrow">${t("faq.eyebrow")}</span>
          <h2 class="h2">${t("faq.title")}</h2>
          <p class="sub">${t("faq.sub")}</p>
          <a href="book.html" class="btn btn--dark" style="margin-top:26px">${t("faq.cta")} <span class="arr">→</span></a>
        </div>
        <div class="faq-list reveal reveal-d1">
          ${FAQ.map((f, i) => `
            <div class="faq-item" data-faq="${i}">
              <button class="faq-q">${L(f.q)}<span class="ico">+</span></button>
              <div class="faq-a"><p>${L(f.a)}</p></div>
            </div>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function destCardHTML(j, grid) {
  return `
  <article class="dest reveal${grid ? "" : ""}">
    <div class="dest__bg"><img src="${j.img}" alt="${L(j.name)}" loading="lazy"></div>
    <div class="dest__body">
      <h2 class="dest__name">${L(j.name)}</h2>
      <p class="dest__desc">${L(j.desc)}</p>
      <div class="dest__meta">
        <div>${t("dest.price")}<strong class="free">${t("dest.free")}</strong></div>
        <div>${t("dest.duration")}<strong>${L(j.duration)}</strong></div>
      </div>
      <div class="dest__foot">
        <a href="journey.html?id=${j.id}" class="btn btn--light">${t("dest.more")} <span class="arr">→</span></a>
        <div class="dest__tags">
          <span class="tag">${t("dest.ideal")} <b>${L(j.ideal)}</b></span>
          <span class="tag">${t("dest.transport")} <b>${L(j.transport)}</b></span>
        </div>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   BOSH SAHIFA
   ============================================================ */
function homeHTML() {
  const featured = JOURNEYS.filter(j => j.featured);
  const stats = [
    ["10", "+", "stat.1"], ["10", "", "stat.2"], ["5000", "+", "stat.3"],
    ["98", "%", "stat.4"], ["10", "+", "stat.5"]
  ];
  const marqueeWords = JOURNEYS.map(j => L(j.name));

  return `
  <!-- HERO -->
  <section class="hero">
    <div class="hero__bg" id="heroBg"></div>
    <div class="hero__inner">
      <h1 class="hero__title">${t("hero.title1")}<br><em>${t("hero.title2")}</em></h1>
      <p class="hero__text">${t("hero.text")}</p>
      <div class="hero__cta">
        <a href="book.html" class="btn btn--primary">${t("hero.cta")} <span class="arr">→</span></a>
        <a href="journeys.html" class="btn btn--ghost">${t("hero.cta2")} <span class="arr">→</span></a>
      </div>
      <div class="hero__rating">
        <span class="hero__stars">★★★★★</span>
        <b>4.9/5</b>
        <span><b>5000+</b> ${t("hero.rating")}</span>
      </div>
    </div>
    <div class="hero__marquee">
      <div class="track">
        ${marqueeWords.map(w => `<span>${w}</span>`).join("")}
        ${marqueeWords.map(w => `<span>${w}</span>`).join("")}
      </div>
    </div>
  </section>

  <!-- QUICK -->
  <section class="quick">
    <div class="container quick__grid">
      ${[1,2,3,4].map((n, i) => `
        <div class="quick__item reveal reveal-d${i}">
          <span class="quick__icon">${["🏝","🏛","🌊","🌴"][i]}</span>
          <div><strong>${t("quick." + n + "t")}</strong><small>${t("quick." + n + "d")}</small></div>
        </div>`).join("")}
    </div>
  </section>

  <!-- INTRO + STATS -->
  <section class="section intro">
    <div class="container">
      <div class="partners reveal">
        <span>${t("intro.partners")}</span><span>IATA</span><span>ASTA</span><span>UNWTO</span><span>TIKA</span>
      </div>
      <p class="intro__text reveal">${t("intro.text")}</p>
      <div class="stats">
        ${stats.map(([num, suf, key], i) => `
          <div class="stat${i === 2 ? " stat--wide" : ""} reveal reveal-d${i % 4}">
            <b><span class="count" data-count="${num}">0</span><i>${suf}</i></b>
            <span>${t(key)}</span>
          </div>`).join("")}
      </div>
      <div class="mosaic">
        <div class="mosaic__cell mosaic__cell--a reveal">
          <img src="img/road.jpg" alt="" loading="lazy">
          <div class="mosaic__badge"><b><span class="count" data-count="10">0</span><i>+</i></b><span>${t("stat.1")}</span></div>
        </div>
        <div class="mosaic__cell mosaic__cell--big reveal reveal-d1">
          <img src="img/maldiv.jpg" alt="" loading="lazy">
          <div class="mosaic__badge"><b><span class="count" data-count="5000">0</span><i>+</i></b><span>${t("stat.3")}</span></div>
        </div>
        <div class="mosaic__cell mosaic__cell--b reveal reveal-d2">
          <img src="img/airport.jpg" alt="" loading="lazy">
          <div class="mosaic__badge"><b><span class="count" data-count="98">0</span><i>%</i></b><span>${t("stat.4")}</span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- DESTINATIONS -->
  <section class="section section--light" id="destinations">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("dest.eyebrow")}</span>
        <h2 class="h2">${t("dest.title")}</h2>
        <p class="sub">${t("dest.sub")}</p>
      </div>
      <div style="margin-top:50px">
        ${featured.map(j => destCardHTML(j)).join("")}
      </div>
      <div class="center reveal" style="margin-top:14px">
        <a href="journeys.html" class="btn btn--dark">${t("dest.all")} <span class="arr">→</span></a>
      </div>
    </div>
  </section>

  <!-- STEPS -->
  <section class="section steps-wrap" id="process">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("steps.eyebrow")}</span>
        <h2 class="h2">${t("steps.title")}</h2>
        <p class="sub">${t("steps.sub")}</p>
      </div>
      <div class="steps">
        ${[1,2,3,4].map((n, i) => `
          <div class="step reveal reveal-d${i}">
            <div class="step__num">0${n}</div>
            <h3>${t("steps." + n + "t")}</h3>
            <p>${t("steps." + n + "d")}</p>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <!-- SERVICES -->
  <section class="section section--light" id="services">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("serv.eyebrow")}</span>
        <h2 class="h2">${t("serv.title")}</h2>
        <p class="sub">${t("serv.sub")}</p>
      </div>
      <div class="tabs reveal" id="servTabs">
        ${SERVICES.map((s, i) => `<button class="tab${i === 0 ? " active" : ""}" data-serv="${i}">${s.icon} ${L(s.tab)}</button>`).join("")}
      </div>
      <div id="servBody" class="reveal reveal-d1">${serviceBodyHTML(0)}</div>
    </div>
  </section>

  <!-- WHY -->
  <section class="section" id="why">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("why.eyebrow")}</span>
        <h2 class="h2">${t("why.title")}</h2>
        <p class="sub">${t("why.sub")}</p>
      </div>
      <div class="why-grid">
        ${WHY.map((w, i) => `
          <div class="why-card reveal reveal-d${i % 4}">
            <span class="why-card__icon">${w.i}</span>
            <div><strong>${L(w.t)}</strong><span>${L(w.d)}</span></div>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="section section--dark" id="testimonials">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("test.eyebrow")}</span>
        <h2 class="h2">${t("test.title")}</h2>
        <p class="sub">${t("test.sub")}</p>
      </div>
      <div id="testBody">${testBodyHTML(0)}</div>
      <div class="center" style="margin-top:26px" id="testDots">
        ${TESTIMONIALS.map((_, i) => `<button data-test="${i}" style="width:10px;height:10px;border-radius:50%;margin:0 5px;background:${i === 0 ? "#ffa600" : "rgba(255,255,255,.35)"}"></button>`).join("")}
      </div>
      <div class="t-stats reveal">
        <div class="t-stat"><b><span class="count" data-count="10">0</span>K+</b><span>${t("test.s1")}</span></div>
        <div class="t-stat"><b>4.9/5</b><span>${t("test.s2")}</span></div>
        <div class="t-stat"><b><span class="count" data-count="98">0</span>%</b><span>${t("test.s3")}</span></div>
        <div class="t-stat"><b><span class="count" data-count="20">0</span>+</b><span>${t("test.s4")}</span></div>
      </div>
    </div>
  </section>

  <!-- BLOG -->
  <section class="section" id="blog">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("blog.eyebrow")}</span>
        <h2 class="h2">${t("blog.title")}</h2>
        <p class="sub">${t("blog.sub")}</p>
      </div>
      <div class="blog-grid">
        ${postHTML(STORIES[0], true)}
        <div class="blog-side">
          ${STORIES.slice(1).map(s => postHTML(s, false)).join("")}
        </div>
      </div>
      <div class="center reveal" style="margin-top:40px">
        <a href="stories.html" class="btn btn--dark">${t("blog.all")} <span class="arr">→</span></a>
      </div>
    </div>
  </section>

  ${faqHTML()}
  ${newsletterHTML()}`;
}

function serviceBodyHTML(i) {
  const s = SERVICES[i];
  return `
  <div class="service service-fade">
    <div class="service__img"><img src="${s.img}" alt="${L(s.title)}" loading="lazy"></div>
    <div class="service__body">
      <h3>${s.icon} ${L(s.title)}</h3>
      <p>${L(s.desc)}</p>
      <ul class="service__features">
        ${s.features.map(f => `<li>${L(f)}</li>`).join("")}
      </ul>
      <div><a href="book.html" class="btn btn--primary">${t("serv.book")} <span class="arr">→</span></a></div>
    </div>
  </div>`;
}

function testBodyHTML(i) {
  const x = TESTIMONIALS[i];
  return `
  <div class="testimonial service-fade">
    <div class="testimonial__img"><img src="${x.img}" alt="${x.name}" loading="lazy"></div>
    <div class="testimonial__body">
      <div class="testimonial__quote">“</div>
      <p class="testimonial__text">${L(x.text)}</p>
      <div class="testimonial__who"><strong>${x.name}</strong><span>${L(x.role)}</span></div>
      <div style="margin-top:18px;color:#ffa600;letter-spacing:3px">★★★★★</div>
    </div>
  </div>`;
}

function postHTML(s, featured) {
  return `
  <a href="story.html?id=${s.id}" class="post ${featured ? "post--featured" : ""} reveal">
    <div class="post__img">
      <span class="post__cat">${L(s.cat)}</span>
      <img src="${s.img}" alt="${L(s.title)}" loading="lazy">
    </div>
    <div class="post__body">
      <div class="post__meta"><span>📅 ${L(s.date)}</span><span>⏱ ${L(s.read)}</span></div>
      <h3>${L(s.title)}</h3>
      <p>${L(s.excerpt)}</p>
      <span class="post__link">${t("blog.read")} <span class="arr">→</span></span>
    </div>
  </a>`;
}

/* ============================================================
   YO'NALISHLAR RO'YXATI
   ============================================================ */
function journeysHTML() {
  return `
  <section class="page-hero">
    <div class="page-hero__bg"><img src="img/hero.jpg" alt=""></div>
    <div class="page-hero__inner">
      <div class="breadcrumb"><a href="index.html">${t("nav.home")}</a><span>/</span>${t("ph.journeys.t")}</div>
      <h1>${t("ph.journeys.t")}</h1>
      <p>${t("ph.journeys.d")}</p>
      <a href="book.html" class="btn btn--primary">${t("hero.cta")} <span class="arr">→</span></a>
    </div>
  </section>

  <section class="section section--light">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("dest.eyebrow")}</span>
        <h2 class="h2">${t("dest.title")}</h2>
        <p class="sub">${t("dest.sub")}</p>
      </div>
      <div class="dest-grid" style="margin-top:50px">
        ${JOURNEYS.map(j => destCardHTML(j, true)).join("")}
      </div>
    </div>
  </section>
  ${faqHTML()}
  ${newsletterHTML()}`;
}

/* ============================================================
   YO'NALISH DETALI
   ============================================================ */
function journeyHTML() {
  const id = getParam("id");
  const idx = JOURNEYS.findIndex(j => j.id === id);
  if (idx === -1) return notFoundBlock(t("j.notfound"));
  const j = JOURNEYS[idx];
  const prev = JOURNEYS[(idx - 1 + JOURNEYS.length) % JOURNEYS.length];
  const next = JOURNEYS[(idx + 1) % JOURNEYS.length];

  return `
  <section class="page-hero">
    <div class="page-hero__bg"><img src="${j.img}" alt="${L(j.name)}"></div>
    <div class="page-hero__inner">
      <div class="breadcrumb"><a href="index.html">${t("nav.home")}</a><span>/</span><a href="journeys.html">${t("nav.journeys")}</a><span>/</span>${L(j.name)}</div>
      <h1>${L(j.name)}</h1>
      <p>${L(j.desc)}</p>
      <a href="book.html?id=${j.id}" class="btn btn--primary">${t("j.cta")} <span class="arr">→</span></a>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="j-detail">
        <div>
          <p class="j-lead reveal">${L(j.lead)}</p>
          <span class="eyebrow reveal">${t("j.days")}</span>
          <div class="days">
            ${j.days.map((d, i) => `
              <div class="day reveal reveal-d${i % 4}">
                <div class="day__num">0${i + 1}</div>
                <div>
                  <small>${i + 1} ${t("j.day")}</small>
                  <h4>${L(d.t)}</h4>
                  <p>${L(d.d)}</p>
                </div>
              </div>`).join("")}
          </div>
          <div class="j-nav reveal">
            <a href="journey.html?id=${prev.id}"><small>← ${t("j.prev")}</small><strong>${L(prev.name)}</strong></a>
            <a href="journey.html?id=${next.id}" class="next"><small>${t("j.next")} →</small><strong>${L(next.name)}</strong></a>
          </div>
        </div>
        <aside class="j-facts reveal reveal-d1">
          <h3>${t("j.facts")}</h3>
          <ul>
            <li><span>${t("j.start")}</span><strong class="free">${t("dest.free")}</strong></li>
            <li><span>${t("j.dur")}</span><strong>${L(j.duration)}</strong></li>
            <li><span>${t("j.ideal")}</span><strong>${L(j.ideal)}</strong></li>
            <li><span>${t("j.transport")}</span><strong>${L(j.transport)}</strong></li>
          </ul>
          <a href="book.html?id=${j.id}" class="btn btn--primary">${t("j.cta")} <span class="arr">→</span></a>
        </aside>
      </div>
    </div>
  </section>
  ${faqHTML()}
  ${newsletterHTML()}`;
}

/* ============================================================
   BUYURTMA SAHIFASI
   ============================================================ */
function bookHTML() {
  const sel = getParam("id") || "";
  return `
  <section class="page-hero">
    <div class="page-hero__bg"><img src="img/airport.jpg" alt=""></div>
    <div class="page-hero__inner">
      <div class="breadcrumb"><a href="index.html">${t("nav.home")}</a><span>/</span>${t("ph.book.t")}</div>
      <h1>${t("ph.book.t")}</h1>
      <p>${t("ph.book.d")}</p>
      <a href="journeys.html" class="btn btn--ghost">${t("ph.book.explore")} <span class="arr">→</span></a>
    </div>
  </section>

  <section class="section section--light">
    <div class="container" style="max-width:880px">
      <div class="center reveal">
        <span class="eyebrow">${t("form.eyebrow")}</span>
        <h2 class="h2">${t("form.title")}</h2>
        <p class="sub">${t("form.sub")}</p>
      </div>
      <div class="form-card reveal reveal-d1" style="margin-top:44px">
        <form id="bookForm" novalidate>
          <div class="form-grid">
            <div class="field">
              <label>${t("form.name")} <i>*</i></label>
              <input type="text" name="name" required placeholder="${t("form.name")}...">
            </div>
            <div class="field">
              <label>${t("form.phone")} <i>*</i></label>
              <input type="tel" name="phone" required placeholder="+998 90 000 00 00">
            </div>
            <div class="field">
              <label>${t("form.email")} <i>*</i></label>
              <input type="email" name="email" required placeholder="email@example.com">
            </div>
            <div class="field">
              <label>${t("form.dest")} <i>*</i></label>
              <select name="dest" required>
                <option value="">${t("form.destPh")}</option>
                ${JOURNEYS.map(j => `<option value="${j.id}" ${sel === j.id ? "selected" : ""}>${L(j.name)}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label>${t("form.group")}</label>
              <input type="number" name="group" min="1" max="100" value="2">
            </div>
            <div class="field">
              <label>${t("form.date")}</label>
              <input type="date" name="date">
            </div>
            <div class="field field--full">
              <label>${t("form.msg")}</label>
              <textarea name="msg" placeholder="${t("form.msgPh")}"></textarea>
            </div>
          </div>
          <div style="margin-top:26px">
            <button class="btn btn--primary" type="submit">${t("form.submit")} <span class="arr">→</span></button>
          </div>
          <p class="form-note">${t("form.note")}</p>
          <div class="form-success" id="formOk">${t("form.ok")}</div>
        </form>
      </div>
    </div>
  </section>
  ${faqHTML()}
  ${newsletterHTML()}`;
}

/* ============================================================
   BIZ HAQIMIZDA
   ============================================================ */
function aboutHTML() {
  return `
  <section class="page-hero">
    <div class="page-hero__bg"><img src="img/santorini.jpg" alt=""></div>
    <div class="page-hero__inner">
      <div class="breadcrumb"><a href="index.html">${t("nav.home")}</a><span>/</span>${t("ph.about.t")}</div>
      <h1>${t("ph.about.t")}</h1>
      <p>${t("ph.about.d")}</p>
      <a href="book.html" class="btn btn--primary">${t("hero.cta")} <span class="arr">→</span></a>
    </div>
  </section>

  <section class="section">
    <div class="container about-story">
      <div class="about-story__img reveal">
        <img src="img/hero.jpg" alt="${SITE.name}">
        <div class="about-story__exp"><b>${SITE.years}+</b><span>${t("about.exp")}</span></div>
      </div>
      <div class="reveal reveal-d1">
        <span class="eyebrow">${t("about.eyebrow")}</span>
        <h2 class="h2">${t("about.title")}</h2>
        <p>${t("about.p1")}</p>
        <p>${t("about.p2")}</p>
        <p>${t("about.p3")}</p>
        <a href="journeys.html" class="btn btn--dark" style="margin-top:14px">${t("dest.all")} <span class="arr">→</span></a>
      </div>
    </div>
  </section>

  <section class="section section--light">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("about.partners.eyebrow")}</span>
        <h2 class="h2">${t("about.partners.title")}</h2>
        <p class="sub">${t("about.partners.sub")}</p>
      </div>
      <div class="partners reveal" style="margin-top:40px;margin-bottom:0">
        <span>IATA</span><span>ASTA</span><span>UNWTO</span><span>TIKA</span><span>TUI</span><span>TourRadar</span>
      </div>
    </div>
  </section>

  <section class="section" id="team">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("about.team.eyebrow")}</span>
        <h2 class="h2">${t("about.team.title")}</h2>
        <p class="sub">${t("about.team.sub")}</p>
      </div>
      <div class="team-grid">
        ${TEAM.map((m, i) => `
          <div class="team-card reveal reveal-d${i % 4}">
            <div class="team-card__ava">${m.init}</div>
            <h3>${m.name}</h3>
            <span>${L(m.role)}</span>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section section--dark">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("test.eyebrow")}</span>
        <h2 class="h2">${t("test.title")}</h2>
      </div>
      <div id="testBody">${testBodyHTML(0)}</div>
      <div class="center" style="margin-top:26px" id="testDots">
        ${TESTIMONIALS.map((_, i) => `<button data-test="${i}" style="width:10px;height:10px;border-radius:50%;margin:0 5px;background:${i === 0 ? "#ffa600" : "rgba(255,255,255,.35)"}"></button>`).join("")}
      </div>
    </div>
  </section>

  ${faqHTML()}
  ${newsletterHTML()}`;
}

/* ============================================================
   BLOG RO'YXATI
   ============================================================ */
function storiesHTML() {
  return `
  <section class="page-hero">
    <div class="page-hero__bg"><img src="img/story-aurora.jpg" alt=""></div>
    <div class="page-hero__inner">
      <div class="breadcrumb"><a href="index.html">${t("nav.home")}</a><span>/</span>${t("ph.stories.t")}</div>
      <h1>${t("ph.stories.t")}</h1>
      <p>${t("ph.stories.d")}</p>
      <a href="book.html" class="btn btn--primary">${t("hero.cta")} <span class="arr">→</span></a>
    </div>
  </section>

  <section class="section section--light">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("blog.eyebrow")}</span>
        <h2 class="h2">${t("blog.title")}</h2>
        <p class="sub">${t("blog.sub")}</p>
      </div>
      <div class="stories-grid">
        ${STORIES.map(s => postHTML(s, false)).join("")}
      </div>
    </div>
  </section>
  ${faqHTML()}
  ${newsletterHTML()}`;
}

/* ============================================================
   MAQOLA
   ============================================================ */
function storyHTML() {
  const id = getParam("id");
  const s = STORIES.find(x => x.id === id);
  if (!s) return notFoundBlock(t("st.notfound"));
  const others = STORIES.filter(x => x.id !== id);

  return `
  <section class="page-hero">
    <div class="page-hero__bg"><img src="${s.img}" alt=""></div>
    <div class="page-hero__inner">
      <div class="breadcrumb"><a href="index.html">${t("nav.home")}</a><span>/</span><a href="stories.html">${t("ph.stories.t")}</a><span>/</span>${L(s.cat)}</div>
      <h1 style="font-size:clamp(30px,4.5vw,52px)">${L(s.title)}</h1>
      <div class="article__meta" style="color:rgba(255,255,255,.75)">
        <span>✍️ ${s.author}</span><span>📅 ${L(s.date)}</span><span>⏱ ${L(s.read)}</span>
      </div>
    </div>
  </section>

  <article class="section">
    <div class="article">
      <div class="article__cover reveal"><img src="${s.img}" alt="${L(s.title)}"></div>
      ${L(s.body).map((par, i) => {
        if (i === 2 && par.endsWith(":")) return `<h2>${par}</h2>`;
        if (par.startsWith("-")) return `<ul><li>${par.slice(2)}</li></ul>`;
        return `<p>${par}</p>`;
      }).join("")}
      <blockquote>${L(s.excerpt)}</blockquote>
      <div class="center" style="margin-top:36px">
        <a href="stories.html" class="btn btn--dark">← ${t("st.back")}</a>
      </div>
    </div>
  </article>

  <section class="section section--light">
    <div class="container">
      <div class="center reveal">
        <span class="eyebrow">${t("blog.eyebrow")}</span>
        <h2 class="h2">${t("st.more")}</h2>
      </div>
      <div class="stories-grid">
        ${others.map(x => postHTML(x, false)).join("")}
      </div>
    </div>
  </section>
  ${newsletterHTML()}`;
}

/* ============================================================
   404
   ============================================================ */
function notFoundBlock(msg) {
  return `
  <section class="err">
    <b>${t("err.code")}</b>
    <h1>${msg || t("err.title")}</h1>
    <p>${t("err.text")}</p>
    <a href="index.html" class="btn btn--primary">${t("err.cta")} <span class="arr">→</span></a>
  </section>
  ${newsletterHTML()}`;
}

function notFoundHTML() { return notFoundBlock(); }

/* ============================================================
   RENDER
   ============================================================ */
function render() {
  document.documentElement.lang = LANG;
  const header = $("#header-root");
  const app = $("#app");
  const foot = $("#footer-root");
  if (header) header.innerHTML = headerHTML();

  const p = page();
  const map = {
    home: homeHTML,
    journeys: journeysHTML,
    journey: journeyHTML,
    book: bookHTML,
    about: aboutHTML,
    stories: storiesHTML,
    story: storyHTML,
    notfound: notFoundHTML
  };
  if (app) app.innerHTML = (map[p] || homeHTML)();
  if (foot) foot.innerHTML = footerHTML();

  bindGlobal();
  initReveal();
  initCounters();
  initParallax();
  window.scrollTo(0, 0);
}

/* ============================================================
   HODISALAR
   ============================================================ */
function bindGlobal() {
  // Til tugmalari
  $$("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  // Burger
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      burger.classList.toggle("open");
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    });
    $$("a", menu).forEach(a => a.addEventListener("click", () => {
      burger.classList.remove("open"); menu.classList.remove("open");
      document.body.style.overflow = "";
    }));
  }

  // FAQ
  $$(".faq-q").forEach(q => q.addEventListener("click", () => {
    const item = q.parentElement;
    const open = item.classList.contains("open");
    $$(".faq-item").forEach(i => { i.classList.remove("open"); $(".faq-a", i).style.maxHeight = null; });
    if (!open) {
      item.classList.add("open");
      const a = $(".faq-a", item);
      a.style.maxHeight = a.scrollHeight + "px";
    }
  }));

  // Newsletter
  const news = $("#newsForm");
  if (news) news.addEventListener("submit", e => {
    e.preventDefault();
    news.innerHTML = `<div style="padding:14px;color:#ffa600;font-weight:600">${t("news.ok")}</div>`;
  });

  // Xizmatlar tablari
  const tabs = $("#servTabs");
  if (tabs) tabs.addEventListener("click", e => {
    const b = e.target.closest("[data-serv]");
    if (!b) return;
    $$(".tab", tabs).forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    $("#servBody").innerHTML = serviceBodyHTML(+b.dataset.serv);
  });

  // Testimonials dots
  const dots = $("#testDots");
  if (dots) dots.addEventListener("click", e => {
    const b = e.target.closest("[data-test]");
    if (!b) return;
    $("#testBody").innerHTML = testBodyHTML(+b.dataset.test);
    $$("[data-test]", dots).forEach(x => x.style.background = "rgba(255,255,255,.35)");
    b.style.background = "#ffa600";
  });

  // Buyurtma formasi
  const form = $("#bookForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach(f => {
      const bad = !f.value.trim();
      f.style.borderColor = bad ? "#e5484d" : "";
      if (bad) ok = false;
    });
    if (!ok) return;
    $("#formOk").classList.add("show");
    form.reset();
    $("#formOk").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Header scroll
  onScroll();
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(e => io.observe(e));
}

/* ---------- Counter raqamlar ---------- */
function initCounters() {
  const els = $$(".count");
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      const target = +el.dataset.count;
      const dur = 1600;
      const start = performance.now();
      const step = now => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: .5 });
  els.forEach(e => io.observe(e));
}

/* ---------- Hero parallax ---------- */
function initParallax() {
  const bg = $("#heroBg");
  if (bg) window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y < window.innerHeight) bg.style.transform = `translateY(${y * .28}px)`;
  }, { passive: true });
}

/* ---------- Header holati ---------- */
function onScroll() {
  const h = $("#header");
  if (!h) return;
  const set = () => h.classList.toggle("scrolled", window.scrollY > 40);
  window.removeEventListener("scroll", window.__hzScroll || (() => {}));
  window.__hzScroll = set;
  window.addEventListener("scroll", set, { passive: true });
  set();
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", render);
