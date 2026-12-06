// Builds the Ashmaz Technologies site into ./dist
// Usage: node build.mjs   (no dependencies)
// Edit products.json and site.config.json to change what the site shows.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mockups } from "./src/mockups.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, "dist");
const readJSON = (f) => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
const cfg = readJSON("site.config.json");
const products = readJSON("products.json").filter((p) => p.visible).sort((a, b) => a.order - b.order);
const year = new Date().getFullYear();

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---- words (English first, Bahasa Melayu second) ----
const S = {
  "nav.products": ["Products", "Produk"],
  "nav.about": ["About", "Tentang"],
  "nav.contact": ["Contact", "Hubungi"],
  "brand.sub": ["Software studio, Malaysia", "Studio perisian, Malaysia"],
  "hero.lede": [
    "We make apps that help communities run better: mosques sharing their kuliah, landlords tracking rent, homestay owners taking bookings and runners staying on track. Each one started with a real problem we wanted solved.",
    "Kami membina app yang membantu komuniti berjalan lebih lancar: masjid berkongsi kuliah, tuan rumah memantau sewa, pemilik homestay menerima tempahan dan pelari kekal bersemangat. Setiap satu bermula daripada masalah sebenar yang kami mahu selesaikan.",
  ],
  "hero.cta1": ["See our products", "Lihat produk kami"],
  "hero.cta2": ["Email us", "E-mel kami"],
  "spot.kicker": ["Our newest app", "App terbaru kami"],
  "spot.more": ["About IlmuHub", "Tentang IlmuHub"],
  "products.h2": ["What we've built", "Apa yang kami bina"],
  "products.lede": [
    "Some are live and some are on their way. You can ask us about any of them.",
    "Ada yang sudah digunakan dan ada yang dalam perjalanan. Tanya kami tentang mana-mana satu.",
  ],
  "mock.note": ["Screens are illustrations with sample data.", "Skrin ialah ilustrasi dengan data contoh."],
  "btn.details": ["See details", "Lihat butiran"],
  "btn.ask": ["Ask us about it", "Tanya kami"],
  "status.live": ["Live", "Sedia digunakan"],
  "status.beta": ["Beta", "Beta"],
  "status.almost": ["Almost ready", "Hampir siap"],
  "status.wip": ["In development", "Dalam pembangunan"],
  "about.h2": ["Built by someone who needed them", "Dibina oleh orang yang memerlukannya"],
  "about.p1": [
    `Ashmaz Technologies is a one-person software studio in Malaysia, run by ${cfg.founder.name}. Most of our products began as a fix for a problem close to home, and grew once they worked.`,
    `Ashmaz Technologies ialah studio perisian satu orang di Malaysia, diusahakan oleh ${cfg.founder.name}. Kebanyakan produk kami bermula sebagai penyelesaian kepada masalah sendiri, dan berkembang selepas ia berjaya.`,
  ],
  "about.origins": ["Where some of them started", "Dari mana sebahagiannya bermula"],
  "about.o1": ["A family pickleball day that needed brackets", "Hari pickleball keluarga yang perlukan bracket"],
  "about.o2": ["Our own rental houses, and too many bank statements", "Rumah sewa sendiri, dan terlalu banyak penyata bank"],
  "about.o3": ["Our own homestay, Sky28 @ Sireh", "Homestay sendiri, Sky28 @ Sireh"],
  "about.p2": [
    "When a subject needs expertise we don't have, we build with people who do. VTE Toolkit is made together with practising doctors.",
    "Bila sesuatu bidang perlukan kepakaran yang kami tiada, kami membina bersama mereka yang pakar. VTE Toolkit dibina bersama doktor yang bertugas.",
  ],
  "about.p3": [
    "Have a problem in your community or business that an app could fix? Tell us about it.",
    "Ada masalah dalam komuniti atau perniagaan anda yang boleh diselesaikan dengan app? Ceritakan kepada kami.",
  ],
  "founder.role": ["Founder", "Pengasas"],
  "founder.text": [
    "Designs, builds and looks after every Ashmaz product.",
    "Mereka bentuk, membina dan menjaga setiap produk Ashmaz.",
  ],
  "contact.h2": ["Let's talk", "Jom berbincang"],
  "contact.lede": [
    "Ask about a product, request a demo, or tell us what you'd like built. We reply by email.",
    "Tanya tentang produk, minta demo, atau ceritakan apa yang anda mahu dibina. Kami balas melalui e-mel.",
  ],
  "contact.hello": ["Products and enquiries", "Produk dan pertanyaan"],
  "contact.support": ["Help with an app you use", "Bantuan untuk app yang anda guna"],
  "contact.wa": ["Chat on WhatsApp", "Sembang di WhatsApp"],
  "foot.products": ["Products", "Produk"],
  "foot.privacy": ["Privacy policies", "Dasar privasi"],
  "foot.reg": ["Registered in Malaysia", "Berdaftar di Malaysia"],
  "pp.crumb": ["All products", "Semua produk"],
  "pp.feats": ["What it does", "Apa yang ia boleh buat"],
  "pp.ctaLede": [
    "Email us and tell us how you would use it. We'll get back to you.",
    "E-mel kami dan ceritakan bagaimana anda akan menggunakannya. Kami akan hubungi anda.",
  ],
  "pp.privacy": ["Privacy policy", "Dasar privasi"],
  "pp.others": ["More from Ashmaz", "Lagi dari Ashmaz"],
  "lang.label": ["Tukar ke Bahasa Melayu", "Switch to English"],
};
const dict = Object.fromEntries(Object.entries(S).map(([k, [en, ms]]) => [k, { en, ms }]));
for (const p of products) {
  for (const f of ["category", "tagline", "summary", "audience"]) dict[`p.${p.slug}.${f}`] = p[f];
  p.features.forEach((x, i) => (dict[`p.${p.slug}.f${i}`] = x));
  p.links.forEach((l, i) => (dict[`p.${p.slug}.l${i}`] = l.label));
  dict[`p.${p.slug}.cta`] = { en: `Interested in ${p.name}?`, ms: `Berminat dengan ${p.name}?` };
}
// t(): text in English, swapped to Malay in the browser when chosen
const t = (key, tag = "span", attrs = "") => {
  const v = dict[key];
  if (!v) throw new Error(`Missing words for ${key}`);
  return `<${tag} data-i="${key}"${attrs ? " " + attrs : ""}>${esc(v.en)}</${tag}>`;
};

const mailto = (subject) => `mailto:${cfg.email.hello}?subject=${encodeURIComponent(subject)}`;
const wa = () => (cfg.whatsapp.visible ? `https://wa.me/${cfg.whatsapp.number}` : null);
const badge = (s) => t(`status.${s}`, "span", `class="badge s-${s}"`);
const arrow = `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const tick = `<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10" fill="currentColor" opacity=".14"/><path d="m6.5 11.3 3 3 6-6.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// ---- hero picture: products travelling the logo's orbit ----
function orbitSVG(base) {
  const cx = 280, cy = 235, th = (-16 * Math.PI) / 180;
  const ring = (rx, ry) => {
    let d = "";
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const x = cx + rx * Math.cos(a) * Math.cos(th) - ry * Math.sin(a) * Math.sin(th);
      const y = cy + rx * Math.cos(a) * Math.sin(th) + ry * Math.sin(a) * Math.cos(th);
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d + "Z";
  };
  const outer = ring(262, 158), inner = ring(170, 96);
  const chip = (p, d, dur, frac) => {
    const w = Math.round(p.name.length * 9.4 + 42);
    return `<g class="chip"><rect x="${-w / 2}" y="-18" width="${w}" height="36" rx="18"/><circle cx="${-w / 2 + 18}" cy="0" r="6" fill="${p.accent}"/><text x="${-w / 2 + 31}" y="5">${esc(p.name)}</text>
      <animateMotion dur="${dur}s" repeatCount="indefinite" begin="${(-dur * frac).toFixed(2)}s" path="${d}"/></g>`;
  };
  const o = products.slice(0, 4), n = products.slice(4, 7);
  return `<svg viewBox="0 10 560 450" role="img" aria-label="Ashmaz products orbiting the company mark">
    <defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#1B4080"/><stop offset="1" stop-color="#2AA3AE"/></linearGradient></defs>
    <path d="${outer}" fill="none" stroke="url(#sw)" stroke-width="2.5" opacity=".55"/>
    <path d="${inner}" fill="none" stroke="url(#sw)" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" opacity=".7"/>
    <circle class="core" cx="${cx}" cy="${cy}" r="70"/>
    <image href="${base}assets/mark.png" x="${cx - 52}" y="${cy - 40}" width="104" height="76"/>
    ${o.map((p, i) => chip(p, outer, 72, i / o.length)).join("")}
    ${n.map((p, i) => chip(p, inner, 54, i / n.length + 0.25)).join("")}
  </svg>`;
}

// ---- shared page parts ----
const head = (title, desc, base, canonical) => `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${esc(canonical)}">
<link rel="icon" type="image/png" href="${base}assets/favicon.png"><link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Source+Sans+3:wght@400;600&display=swap">
<link rel="stylesheet" href="${base}assets/site.css">
</head><body>`;

const header = (base, onHome) => `<header class="top"><div class="wrap">
  <a class="brand" href="${base}index.html"><img src="${base}assets/mark.png" alt="" width="38" height="28"><span>${esc(cfg.company)}${t("brand.sub", "small")}</span></a>
  <nav class="nav" aria-label="Main">
    <a href="${onHome ? "" : base + "index.html"}#products">${t("nav.products")}</a>
    <a href="${onHome ? "" : base + "index.html"}#about">${t("nav.about")}</a>
    <a href="${onHome ? "" : base + "index.html"}#contact">${t("nav.contact")}</a>
    <button class="lang" id="lang" type="button" aria-label="${esc(S["lang.label"][0])}"><b>EN</b> / BM</button>
  </nav>
</div></header>`;

const contact = () => `<section class="band contact" id="contact"><div class="wrap">
  <div>${t("contact.h2", "h2")}${t("contact.lede", "p", 'class="lede"')}</div>
  <div class="mail">
    <a href="${mailto("Enquiry from ashmaz.app")}">${t("contact.hello", "small")}<strong>${esc(cfg.email.hello)}</strong></a>
    <a href="mailto:${cfg.email.support}">${t("contact.support", "small")}<strong>${esc(cfg.email.support)}</strong></a>
    ${wa() ? `<a href="${wa()}">${t("contact.wa", "small")}<strong>+${esc(cfg.whatsapp.number)}</strong></a>` : ""}
  </div>
</div></section>`;

const footer = (base) => `<footer class="foot"><div class="wrap">
  <div><span class="plate"><img src="${base}assets/logo.png" alt="${esc(cfg.company)}: ${esc(cfg.tagline)}" width="230" height="61"></span>
    <p>${t("foot.reg")}, BRN ${esc(cfg.brn)}</p><p>© ${year} ${esc(cfg.company)}</p></div>
  <div>${t("foot.products", "h4")}<ul>${products.map((p) => `<li><a href="${base}${p.slug}/index.html">${esc(p.name)}</a></li>`).join("")}</ul></div>
  <div>${t("foot.privacy", "h4")}<ul>${products.filter((p) => p.privacy).map((p) => `<li><a href="${esc(p.privacy)}">${esc(p.name)}</a></li>`).join("")}</ul></div>
</div></footer>`;

const script = (base) => `<script id="i18n" type="application/json">${JSON.stringify(dict).replace(/</g, "\\u003c")}</script>
<script src="${base}assets/site.js"></script>
${cfg.analytics.cloudflareToken ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${esc(cfg.analytics.cloudflareToken)}"}'></script>` : ""}
</body></html>`;

const linkBtns = (p, extraClass = "") =>
  p.links.map((l, i) => `<a class="btn ${l.primary ? "solid" : "line"} ${extraClass}" href="${esc(l.url)}">${t(`p.${p.slug}.l${i}`)}</a>`).join("");

// ---- home ----
function home() {
  const base = "";
  const star = products.find((p) => p.highlight);
  const rest = products.filter((p) => p !== star);
  const desc = `${cfg.company}: ${cfg.tagline} Apps for mosques, landlords, homestay owners, runners and clinicians in Malaysia.`;
  return `${head(`${cfg.company}`, desc, base, cfg.siteUrl + "/")}
${header(base, true)}
<main>
<section class="band hero"><div class="wrap">
  <div><h1>${esc(cfg.tagline)}</h1>${t("hero.lede", "p", 'class="lede"')}
    <div class="btns"><a class="btn solid" href="#products">${t("hero.cta1")}</a><a class="btn line" href="#contact">${t("hero.cta2")}</a></div></div>
  <div class="orbit">${orbitSVG(base)}</div>
</div></section>
${star ? `<section class="band spot" aria-labelledby="spot-h"><div class="wrap">
  <div>${mockups[star.mockup]()}</div>
  <div class="copy">${t("spot.kicker", "p", 'class="kicker"')}
    ${t(`p.${star.slug}.tagline`, "h2", 'id="spot-h"')}
    ${t(`p.${star.slug}.summary`, "p", 'class="lede"')}
    <ul>${star.features.slice(0, 3).map((_, i) => `<li>${t(`p.${star.slug}.f${i}`)}</li>`).join("")}</ul>
    <div class="btns">${linkBtns(star)}<a class="btn line" href="${star.slug}/index.html">${t("spot.more")}</a></div>
  </div>
</div></section>` : ""}
<section class="band" id="products"><div class="wrap">
  ${t("products.h2", "h2")}${t("products.lede", "p", 'class="lede" style="margin-top:14px"')}
  <div class="list">${rest.map((p) => `
    <article class="row">
      <div class="shot">${mockups[p.mockup]()}</div>
      <div>
        <h3>${esc(p.name)}</h3>
        <div class="meta">${badge(p.status)}${t(`p.${p.slug}.category`)}<span>${esc(p.platform)}</span></div>
        ${t(`p.${p.slug}.tagline`, "p", 'class="tag"')}
        ${t(`p.${p.slug}.summary`, "p", 'class="sum"')}
        <div class="btns"><a class="btn solid" href="${p.slug}/index.html">${t("btn.details")}</a>${p.links.length ? linkBtns({ ...p, links: p.links.map((l) => ({ ...l, primary: false })) }) : `<a class="btn line" href="${mailto(`About ${p.name}`)}">${t("btn.ask")}</a>`}</div>
      </div>
    </article>`).join("")}
  </div>
  ${t("mock.note", "p", 'class="note" style="margin-top:16px"')}
</div></section>
<section class="band about" id="about"><div class="wrap">
  <div class="founder">
    ${cfg.founder.photo ? `<img class="avatar" src="${esc(cfg.founder.photo)}" alt="${esc(cfg.founder.name)}">` : `<div class="avatar" aria-hidden="true">${esc(cfg.founder.name.split(" ").map((w) => w[0]).join(""))}</div>`}
    <h3>${esc(cfg.founder.name)}</h3>${t("founder.role", "p", 'style="font-weight:600;color:var(--teal);margin-bottom:8px"')}${t("founder.text", "p")}
  </div>
  <div class="story">
    ${t("about.h2", "h2")}${t("about.p1", "p", 'class="lede"')}
    <div>${t("about.origins", "h3", 'style="font-size:18px;margin:8px 0 6px"')}
      <ul class="origins">
        <li><b>Playoff</b>${t("about.o1")}</li>
        <li><b>SewaTrack</b>${t("about.o2")}</li>
        <li><b>Emarstay</b>${t("about.o3")}</li>
      </ul></div>
    ${t("about.p2", "p")}
    ${t("about.p3", "p", 'style="font-weight:600"')}
  </div>
</div></section>
${contact()}
</main>
${footer(base)}
${script(base)}`;
}

// ---- product page ----
function productPage(p) {
  const base = "../";
  const others = products.filter((x) => x !== p);
  return `${head(`${p.name}: ${p.tagline.en} | ${cfg.company}`, p.summary.en, base, `${cfg.siteUrl}/${p.slug}/`)}
${header(base, false)}
<main>
<section class="band phero" style="padding-top:28px"><div class="wrap">
  <div>
    <a class="crumb" href="${base}index.html#products">${t("pp.crumb")}</a>
    <div class="meta" style="margin-top:18px"><b style="font-family:var(--head);color:var(--ink);font-size:18px">${esc(p.name)}</b>${badge(p.status)}${t(`p.${p.slug}.category`)}<span>${esc(p.platform)}</span></div>
    ${t(`p.${p.slug}.tagline`, "h1")}
    ${t(`p.${p.slug}.summary`, "p", 'class="lede"')}
    ${t(`p.${p.slug}.audience`, "p", 'class="aud"')}
    <div class="btns">${linkBtns(p)}<a class="btn ${p.links.length ? "line" : "solid"}" href="${mailto(`About ${p.name}`)}">${t("btn.ask")}</a></div>
  </div>
  <div class="stage">${mockups[p.mockup]()}</div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap">
  ${t("pp.feats", "h2")}
  <ul class="feats">${p.features.map((_, i) => `<li>${tick}${t(`p.${p.slug}.f${i}`)}</li>`).join("")}</ul>
  <p class="note" style="margin-top:20px">${t("mock.note")}${p.privacy ? ` <a href="${esc(p.privacy)}">${t("pp.privacy")}</a>` : ""}</p>
</div></section>
<section class="band" style="background:var(--mist)"><div class="wrap">
  ${t(`p.${p.slug}.cta`, "h2")}${t("pp.ctaLede", "p", 'class="lede" style="margin:14px 0 24px"')}
  <div class="btns"><a class="btn solid" href="${mailto(`About ${p.name}`)}">${esc(cfg.email.hello)} ${arrow}</a></div>
  ${t("pp.others", "h3", 'style="font-size:18px;margin-top:44px"')}
  <div class="others">${others.map((o) => `<a href="${base}${o.slug}/index.html">${esc(o.name)}</a>`).join("")}</div>
</div></section>
</main>
${footer(base)}
${script(base)}`;
}

// ---- write ----
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "assets"), { recursive: true });
for (const f of fs.readdirSync(path.join(root, "assets"))) fs.copyFileSync(path.join(root, "assets", f), path.join(out, "assets", f));
fs.copyFileSync(path.join(root, "src/site.css"), path.join(out, "assets/site.css"));
fs.copyFileSync(path.join(root, "src/site.js"), path.join(out, "assets/site.js"));
fs.writeFileSync(path.join(out, "index.html"), home());
for (const p of products) {
  fs.mkdirSync(path.join(out, p.slug), { recursive: true });
  fs.writeFileSync(path.join(out, p.slug, "index.html"), productPage(p));
}
fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${cfg.siteUrl}/</loc></url>\n${products.map((p) => `<url><loc>${cfg.siteUrl}/${p.slug}/</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
console.log(`Built ${products.length} products into dist/`);
