// build.js — static multi-page generator for Sats On The Road.
// Stitches src/base.html + partials + sections/pages into finished HTML at the
// repo root (index.html, mission.html, ...). Run: `node build.js`.
// Source of truth = src/. Generated root .html files are committed & served.
// UTF-8 throughout (Node default) — safe for the site's box-drawing/₿/→ chars.
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const SRC = path.join(ROOT, "src");
const ORIGIN = "https://satsontheroad.africa";

const read = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const partial = (n) => read(path.join(SRC, "partials", n + ".html")).trim();
const section = (n) => read(path.join(SRC, "sections", n + ".html")).trim();

const base = read(path.join(SRC, "base.html"));
const cfg = JSON.parse(read(path.join(SRC, "pages.json")));
const { email, profiles } = require("./src/contact.json");
const TICKER = partial("ticker");
const HEADER = partial("header");
const FOOTER = partial("footer");
const SOCIAL_FOOTER = partial("social-footer").replace("{{FOOTER_PROFILES}}", profileLinks(true));
const CONTACT_PROFILES = profileLinks(false);
const CONSENT = partial("consent");
const SCRIPTS = partial("scripts");
const imageManifest = JSON.parse(read(path.join(SRC, "image-manifest.json")));
let assetMap = {};

// Use the same destinations for the contact cards, footer and organization metadata.
function profileLinks(inFooter) {
  return profiles.map(({ name, label, url, icon }) => {
    const mark = `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" fill-rule="evenodd"><path d="${icon}"/></svg>`;
    const content = inFooter ? `${mark}${esc(name)}` :
      `<span class="channel__ico">${mark}</span>
            <span class="channel__body">
              <span class="channel__label">${esc(name)}</span>
              <span class="channel__val">${esc(label)}</span>
            </span>`;
    return `<li${inFooter ? "" : ' class="channel channel--social"'}><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${content}</a></li>`;
  }).join("\n        ");
}

function renderContact(html) {
  return html.replace("{{SOCIAL_FOOTER}}", SOCIAL_FOOTER)
    .replace("{{CONTACT_PROFILES}}", CONTACT_PROFILES)
    .replaceAll("{{EMAIL}}", esc(email));
}

function optimizeResources(html) {
  html = html.replace(/<img\b[^>]*>/g, (tag) => {
    const source = tag.match(/\ssrc="([^"]+)"/);
    if (!source) return tag;
    const image = imageManifest[source[1].replace(/^\//, "")];
    if (image) {
      if (!/\swidth=/.test(tag)) tag = tag.replace(/\s*\/?>$/, ` width="${image.width}" height="${image.height}" />`);
      if (!/\sdecoding=/.test(tag)) tag = tag.replace(/\s*\/?>$/, ' decoding="async" />');
    }
    return tag.replace(/\s(src|data-full)="([^"]+)"/g, (match, attr, url) => {
      const optimized = imageManifest[url.replace(/^\//, "")];
      return optimized ? ` ${attr}="${optimized.src}"` : match;
    }).replace(/srcset="([^"]+)"/g, (_, sources) => 'srcset="' + sources.split(',').map(source => {
      const [url, size] = source.trim().split(/\s+/);
      return (imageManifest[url.replace(/^\//, "")]?.src || url) + (size ? ' ' + size : '');
    }).join(', ') + '"');
  });
  return html.replace(/\b(src|href)="([^"]+)"/g, (match, attr, url) => {
    const optimized = assetMap[url.replace(/^\//, "")];
    if (optimized) return `${attr}="${optimized}"`;
    return url.startsWith('/') || url.startsWith('#') || url.includes(':') ? match : `${attr}="/${url}"`;
  });
}

// Compact per-page header (guarantees one <h1> per subpage).
const PAGE_HERO = {
  learn: { label: "Bitcoin for beginners" },
  mission:  { label: "Mission",   h1: "The Mission",          sub: "Why we drive." },
  journey:  { label: "Journey",   h1: "The Journey",          sub: "Every kilometre of the route." },
  movement: { label: "The Movement", h1: "The Movement",      sub: "The people, photos and partners behind the trip." },
  fuel:     { label: "Fuel the truck", h1: "Fuel the truck",  sub: "Power the next leg." },
  contact:  { label: "Contact",   h1: "Get in touch",         sub: "Bring the truck to your city." },
  join:     { label: "Join",      h1: "Join the waitlist",    sub: "Be first when SOTR goes live in your city." },
  privacy:  { label: "Privacy",   h1: "Privacy Policy",       sub: "What we collect, why, and your choices." },
  terms:    { label: "Terms",     h1: "Terms and Conditions", sub: "The rules for using this site." },
};

function pageHero(id) {
  const h = PAGE_HERO[id];
  if (!h) return "";
  return `<section class="page-hero" data-screen-label="Header">
  <div class="page-hero__inner">
    <nav class="page-hero__crumb" aria-label="Breadcrumb"><a href="/">Sats On The Road</a> <span aria-hidden="true">/</span> <span>${h.label}</span></nav>
    <h1 class="page-hero__title">${h.h1}</h1>
    <p class="page-hero__sub">${h.sub}</p>
  </div>
</section>`;
}

function buildBody(p) {
  // Custom body file with <!--#section:NAME--> includes, else join sections[].
  if (p.body) {
    let b = read(path.join(SRC, "pages", p.body));
    b = b.replace(/<!--#section:([a-z0-9_-]+)-->/gi, (_, n) => section(n));
    return b.trim();
  }
  const secs = (p.sections || []).map(section).join("\n\n");
  const appended = (p.append || []).map(partial).join("\n\n");
  return [pageHero(p.id), secs, appended].filter(Boolean).join("\n\n");
}

function activeHeader(nav) {
  if (!nav) return HEADER;
  return HEADER.replace(
    new RegExp(`(<a[^>]*data-nav="${nav}"[^>]*)>`),
    `$1 aria-current="page" class="is-active">`
  ).replace(
    // if the anchor already had a class (the CTA), merge instead of duplicating
    /class="nav__cta" data-nav="fuel" aria-current="page" class="is-active"/,
    `class="nav__cta is-active" data-nav="fuel" aria-current="page"`
  );
}

function jsonld(p, url) {
  const graph = [
    {
      "@type": "Organization",
      "@id": ORIGIN + "/#org",
      name: "Sats On The Road",
      url: ORIGIN + "/",
      logo: ORIGIN + imageManifest["assets/sotr-logo.png"].src,
      image: ORIGIN + "/assets/gallery/p10.jpg",
      description: "A grassroots Bitcoin education and financial-inclusion road trip across Africa.",
      slogan: "Driving Bitcoin across the African continent.",
      foundingLocation: "Africa",
      email,
      sameAs: profiles.map(profile => profile.url),
    },
    {
      "@type": "WebSite",
      "@id": ORIGIN + "/#website",
      url: ORIGIN + "/",
      name: "Sats On The Road",
      publisher: { "@id": ORIGIN + "/#org" },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url: url,
      name: p.title.en,
      description: p.desc.en,
      isPartOf: { "@id": ORIGIN + "/#website" },
      inLanguage: "en",
      primaryImageOfPage: ORIGIN + "/assets/gallery/p10.jpg",
      ...(p.path !== "/" ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
    },
  ];
  if (p.path !== "/") {
    const label = (PAGE_HERO[p.id] && PAGE_HERO[p.id].label) || (p.id === "nigeria" ? "Nigeria" : p.id);
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN + "/" },
        { "@type": "ListItem", position: 2, name: label, item: url },
      ],
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

function esc(s) { return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;"); }

function applyLinkRewrites(html) {
  for (const [from, to] of Object.entries(cfg.linkRewrites || {})) {
    html = html.split(`href="${from}"`).join(`href="${to}"`);
  }
  return html;
}

function buildPage(p) {
  const url = ORIGIN + (p.path === "/" ? "/" : p.path);
  const meta = { title: { en: p.title.en, fr: p.title.fr }, desc: { en: p.desc.en, fr: p.desc.fr } };

  let body = buildBody(p);
  let header = activeHeader(p.nav);
  // link normalisation applies to everything we assemble
  const assembled = [header, body, FOOTER].map(applyLinkRewrites);

  let out = base
    .replace("<head>", p.id === "home"
      ? '<head>\n<meta name="google-site-verification" content="X_3hlpkbcKlyHCJHFA2ieXlEd4UqfKKbnG28svHZkBs" />'
      : "<head>")
    .replace("{{PAGE_STYLES}}", p.id === "nigeria" ? '\n<link rel="stylesheet" href="/nigeria.css" />' : "")
    .replace("{{TITLE}}", esc(p.title.en))
    .replace("{{ROBOTS}}", p.sitemap === false ? "noindex, follow" : "index, follow, max-image-preview:large")
    .replace("{{DESC}}", esc(p.desc.en))
    .replace(/\{\{OGTITLE\}\}/g, esc(p.ogtitle.en))
    .replace(/\{\{OGDESC\}\}/g, esc(p.desc.en))
    .replace(/\{\{CANONICAL\}\}/g, url)
    .replace("{{PAGE}}", p.id)
    .replace("{{JSONLD}}", jsonld(p, url))
    .replace("{{META_JSON}}", JSON.stringify(meta))
    .replace("{{TICKER}}", TICKER)
    .replace("{{HEADER}}", assembled[0])
    .replace("{{BODY}}", assembled[1])
    .replace("{{FOOTER}}", assembled[2])
    .replace("{{CONSENT}}", CONSENT)
    .replace("{{SCRIPTS}}", [SCRIPTS, ...(p.scripts || []).map((s) => `<script defer src="${s}"></script>`)].join("\n"));

  // Nested country pages must load the same root assets as top-level pages.
  if (p.path.split('/').filter(Boolean).length > 1) {
    out = out.replace(/(src|href)="([^"{}]+)"/gi, (match, attr, value) =>
      value.startsWith('/') || value.startsWith('#') || value.includes(':') ? match : `${attr}="/${value}"`);
  }
  out = optimizeResources(renderContact(out));
  if (p.id === "nigeria") out = out.replaceAll("mailto:" + email, "mailto:partnership@bitkwa.org").replaceAll(">" + email + "<", ">partnership@bitkwa.org<");
  fs.mkdirSync(path.dirname(path.join(ROOT, p.out)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, p.out), out, "utf8");
  console.log("built " + p.out + "  (" + p.path + ")  " + out.length + " bytes");
  return { path: p.path, out: p.out, sitemap: p.sitemap !== false };
}

async function main() {
assetMap = await require("./scripts/build-assets")(ROOT);
const built = cfg.pages.map(buildPage);
// The Wall keeps its standalone layout while sharing compressed resources.
const wall = read(path.join(SRC, "pages", "wall-standalone.html"))
  .replace(/<script src=/g, '<script defer src=');
fs.writeFileSync(path.join(ROOT, "wall.html"), optimizeResources(renderContact(wall.replace("</head>", '<script type="application/ld+json">' + jsonld({
  id:"wall", path:"/wall", title:{en:"Wall of Support | Sats On The Road"},
  desc:{en:"Messages from merchants, learners and supporters along the Sats On The Road journey."}
}, ORIGIN + "/wall") + '</script>\n</head>'))));

// sitemap.xml (all pages + /wall)
const urls = built.filter((b) => b.sitemap).map((b) => (b.path === "/" ? "/" : b.path)).concat(["/wall"]);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) =>
    `  <url>\n    <loc>${ORIGIN}${u === "/" ? "/" : u}</loc>\n  </url>`
  ).join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
console.log("built sitemap.xml (" + urls.length + " urls)");

console.log("\nDone.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
