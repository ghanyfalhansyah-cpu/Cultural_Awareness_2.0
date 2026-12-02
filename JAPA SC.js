/* =====================================================
<<<<<<< HEAD
   JAPA SC.js  =  what the website DOES
   (menu clicks, changing pages, modal profile, filters, quiz, music, photo upload)
   Hero records live in heroes-data.js (HEROES_DATA).
   ===================================================== */

const H = typeof HEROES_DATA !== "undefined" ? HEROES_DATA : [];
const REGIONS = ["All", "Sumatra", "Java", "Bali & Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku", "Papua"];
const PAGE_SIZE = 36;

/* ===================================================
   TIMELINE (The battle page - Surabaya 1945)
   =================================================== */
const TL = [
  ["19 Sep 1945", "Flag incident at Hotel Yamato", "Residents tear the blue stripe off the Dutch flag, leaving the red and white. Photographer Abdul Wahab Saleh records the scene."],
  ["22 Oct 1945", "Resolution of Jihad", "K.H. Hasyim Asy’ari and NU scholars declare that defending the republic is a religious duty."],
  ["30 Oct 1945", "Brigadier Mallaby is killed", "The British commander dies in the fighting near the International Building, sharply raising tensions."],
  ["9 Nov 1945", "The ultimatum", "Britain orders Indonesians to surrender their weapons. Governor Ario Soerjo rejects it."],
  ["10 Nov 1945", "The battle begins", "Fighters and civilians, rallied by Bung Tomo’s broadcasts, resist for weeks. Indonesia now marks this day as Heroes’ Day."]
];

/* ===================================================
   SOURCES (links)
   =================================================== */
const SRC = [
  ["Liputan6: 7 tokoh penting dalam Pertempuran Surabaya 10 November", "https://www.liputan6.com/regional/read/5777909/7-tokoh-penting-dalam-pertempuran-surabaya-10-november"],
  ["Metro TV News: 7 Tokoh Penting Pertempuran Surabaya 10 November 1945", "https://www.metrotvnews.com/play/NA0CEmAa-7-tokoh-penting-pertempuran-surabaya-10-november-1945"],
  ["detikJatim: 17 Pahlawan Indonesia Asal Jawa Timur", "https://www.detik.com/jatim/budaya/d-7015777/17-pahlawan-indonesia-asal-jawa-timur"],
  ["detikJatim: 4 Pahlawan Nasional yang Makamnya di Surabaya", "https://www.detik.com/jatim/berita/d-7030353/4-pahlawan-nasional-yang-makamnya-di-surabaya"],
  ["Wikipedia: Moestopo", "https://en.wikipedia.org/wiki/Moestopo"],
  ["UPN Veteran Jawa Timur repository: study on Colonel Sungkono", "https://repository.upnjatim.ac.id/47559/2/BAB%201.pdf"],
  ["Wikipedia: National Hero of Indonesia (Complete Official Roster)", "https://en.wikipedia.org/wiki/National_Hero_of_Indonesia"],
  ["Radar Surabaya: Mengenal Abdul Wahab Saleh, Wartawan dan Fotografer Peristiwa Perobekan Bendera Belanda di Hotel Yamato Surabaya", "https://radarsurabaya.jawapos.com/surabayapedia/2504080024/mengenal-abdul-wahab-saleh-wartawan-dan-fotografer-peristiwa-perobekan-bendera-belanda-di-hotel-yamato-surabaya"],
  ["Ensiklopedia Sejarah Indonesia (Kemenbud): Sungkono", "https://esi.kemenbud.go.id/wiki/Sungkono"],
  ["JPNN: Pimpinan Pertempuran 10 November Raih Gelar Pahlawan Nasional", "https://m.jpnn.com/news/pimpinan-pertempuran-10-november-raih-gelar-pahlawan-nasional"],
  ["Wikipedia Indonesia: Pahlawan nasional Indonesia", "https://id.wikipedia.org/wiki/Pahlawan_nasional_Indonesia"]
];

const $ = id => document.getElementById(id);
const esc = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ===================================================
   FILTER & MODAL STATE
   =================================================== */
let fRegion = "All";
let fProv = "All";
let fQuery = "";
let fLimit = PAGE_SIZE;
let basePage = "home";
let activeHero = -1;

function initials(name) {
  const parts = String(name || "").replace(/^(K\.H\.|R\.M\.T\.|H\.R\.|Mayjen|Dr\.|Sultan|Raja|Ratu|Pangeran|Teuku|Cut Nyak|Teungku|Ki|Nyi)\s+/i, "").trim().split(/\s+/);
  return parts.slice(0, 2).map(w => w[0] || "").join("").toUpperCase() || "ID";
}

function fallbackSvg(i) {
  const h = H[i];
  const hu = (i * 37 + 12) % 360;
  const ini = esc(initials(h.n));
  return `<svg class="m" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(h.n)} portrait"><rect width="100" height="125" fill="hsl(${hu} 35% 86%)"/><circle cx="50" cy="46" r="19" fill="hsl(${hu} 28% 66%)"/><path d="M10 125c0-32 18-48 40-48s40 16 40 48z" fill="hsl(${hu} 28% 66%)"/><text x="50" y="52" text-anchor="middle" font-family="Anton,sans-serif" font-size="14" fill="hsl(${hu} 30% 28%)">${ini}</text></svg>`;
}

function media(i) {
  const s = H[i].photo;
  if (s) {
    return `<img class="m" src="${esc(s)}" alt="${esc(H[i].n)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fb="${i}">`;
  }
  return fallbackSvg(i);
}

/* ===================================================
   METADATA HELPERS FOR MODAL PROFILE
   =================================================== */
function classifyTags(h) {
  const text = `${h.role} ${h.bio.join(" ")}`.toLowerCase();
  const tags = [];
  if (/\b(ulama|islamic|cleric|pesantren|muhammadiyah|nahdlatul|kiai|syaikh|tuan guru|santri)\b/.test(text)) tags.push("Cleric & Religious Figure");
  if (/\b(general|commander|army|military|colonel|admiral|air force|navy|soldier|guerrilla|militia|bkr|peta|tni)\b/.test(text)) tags.push("Military & Defense");
  if (/\b(sultan|king|queen|monarch|ruler|prince|raja|raden)\b/.test(text)) tags.push("Monarch & Regional Leader");
  if (/\b(president|vice president|governor|minister|diplomat|statesman|politician|parliament|bpupki|ppki|mayor|proclamator)\b/.test(text)) tags.push("Movement & Statesmanship");
  if (/\b(educat|teacher|school|university|rector|professor|taman siswa|scholar)\b/.test(text)) tags.push("Education & Scholarship");
  if (/\b(journalist|writer|poet|author|composer|photographer|press|newspaper|film|cinema)\b/.test(text)) tags.push("Press, Arts & Culture");
  if (/\b(doctor|physician|medical|nurse|surgeon|health)\b/.test(text)) tags.push("Medicine & Public Health");
  if (/\b(women|female|lady|girl|emancipation)\b/.test(text)) tags.push("Women's Leadership");
  if (!tags.length) tags.push("National Independence Figure");
  return tags.slice(0, 3);
}

function elevEra(h) {
  if (!h.elev) return "Surabaya 1945 (Local Witness)";
  const y = parseInt(h.elev, 10);
  if (y <= 1966) return `${y} \u2022 Early Republic (1959\u20131966)`;
  if (y <= 1998) return `${y} \u2022 New Order Era (1967\u20131998)`;
  if (y <= 2024) return `${y} \u2022 Reform Era (1999\u20132024)`;
  return `${y} \u2022 Recent (2025\u20132026)`;
}

function heroSources(h) {
  const list = [];
  if (h.hs) {
    for (const k of h.hs) {
      const parts = SRC[k][0].split(": ");
      list.push({ title: parts[1] || SRC[k][0], pub: parts[0], url: SRC[k][1] });
    }
  }
  if (h.url) {
    const isId = h.url.includes("id.wikipedia.org");
    list.push({
      title: `${isId ? "Wikipedia Bahasa Indonesia" : "Wikipedia"}: ${h.full || h.n}`,
      pub: "Wikipedia",
      url: h.url
    });
  }
  if (h.elev) {
    list.push({
      title: `National Hero of Indonesia Roster (${h.elev} Designation)`,
      pub: "Wikipedia / Kemensos RI Reference",
      url: "https://en.wikipedia.org/wiki/National_Hero_of_Indonesia"
    });
  }
  if (!list.length) {
    list.push({
      title: "National Hero of Indonesia — Reference Archive",
      pub: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/National_Hero_of_Indonesia"
    });
  }
  return list;
}

/* ===================================================
   PAGES: home, heroes, battle, sources
   =================================================== */
const areas = ["a", "b", "c", "d", "e", "f", "g"];

function regionCounts() {
  const m = { All: H.length };
  for (const r of REGIONS.slice(1)) m[r] = 0;
  for (const h of H) m[h.region] = (m[h.region] || 0) + 1;
  return m;
}

function home() {
  const counts = regionCounts();
  const regCards = REGIONS.slice(1).map(r => `
    <button class="rc" data-reg="${esc(r)}">
      <span class="rc-n disp">${counts[r] || 0}</span>
      <strong>${esc(r)}</strong>
      <small>Explore heroes &rarr;</small>
    </button>
  `).join("");

  return `
    <section class="hero">
      <div class="hero-in">
        <p class="d">Surabaya, 10 November 1945 &bull; Across the Archipelago</p>
        <h1 class="disp">Heroes of Indonesia</h1>
        <p class="s">Starting with the seven voices of the Battle of Surabaya, explore ${H.length} national heroes and independence figures from every region of Indonesia—from Aceh to Papua.</p>
        <div class="hero-acts">
          <button class="cta" data-go="heroes">Explore all ${H.length} heroes</button>
          <button class="up" data-go="battle">Surabaya 1945 timeline</button>
        </div>
      </div>
    </section>

    <div class="wrap">
      <h2 class="disp">Seven voices of Surabaya</h2>
      <p class="lead">Every 10 November, Indonesia remembers the Battle of Surabaya. These seven figures—a leader, a cleric, commanders, an orator, and a photographer—carried the city through its hardest days.</p>
    </div>

    <div class="mos">${H.slice(0, 7).map((h, i) => `
      <button class="t" style="grid-area:${areas[i]}" data-go="h${i + 1}" aria-label="${esc(h.n)}">
        ${media(i)}
        <span class="nm">${esc(h.n.replace(/^(Mayjen|R\.M\.T\.|K\.H\.|H\.R\.) /, ""))}</span>
      </button>
    `).join("")}</div>

    <div class="wrap">
      <h2 class="disp">Across the archipelago</h2>
      <p class="lead">Independence and nationhood were forged across every island. Choose a region below to browse Indonesia’s officially recognized National Heroes by province and era.</p>
      <div class="rgrid">${regCards}</div>
    </div>
  `;
}

function getFilteredHeroes() {
  const q = fQuery.trim().toLowerCase();
  const out = [];
  for (let i = 0; i < H.length; i++) {
    const h = H[i];
    if (fRegion !== "All" && h.region !== fRegion) continue;
    if (fProv !== "All" && h.prov !== fProv) continue;
    if (q) {
      const hay = `${h.n} ${h.full} ${h.prov} ${h.region} ${h.role} ${h.elev || ""}`.toLowerCase();
      if (!hay.includes(q)) continue;
    }
    out.push({ h, i });
  }
  return out;
}

function renderHeroCards(items) {
  const slice = items.slice(0, fLimit);
  if (!slice.length) {
    return `<p class="empty">No heroes matched your search. Try another keyword or reset the region filter.</p>`;
  }
  return `<div class="gr">${slice.map(({ h, i }) => `
    <button class="c" data-go="h${i + 1}">
      <div class="ph">${media(i)}</div>
      <span class="badge">${esc(h.prov)}</span>
      <h3>${esc(h.n)}</h3>
      <p>${esc(h.role)}</p>
    </button>
  `).join("")}</div>`;
}

function heroes() {
  const counts = regionCounts();
  const provSet = new Set();
  for (const h of H) {
    if (fRegion === "All" || h.region === fRegion) provSet.add(h.prov);
  }
  const provs = ["All", ...Array.from(provSet).sort()];
  if (!provs.includes(fProv)) fProv = "All";

  const filtered = getFilteredHeroes();
  const rem = filtered.length - Math.min(filtered.length, fLimit);

  return `
    <div class="wrap">
      <h2 class="disp">Heroes of Indonesia</h2>
      <p class="lead">Browse ${H.length} heroes from every region of Indonesia. Click any figure to view their full biography, timeline details, quiz, and references.</p>

      <div class="flt">
        <div class="flt-top">
          <input class="sb" id="hsb" type="search" value="${esc(fQuery)}" placeholder="Search name, province, role, or year…" aria-label="Search heroes">
          <select class="psel" id="hps" aria-label="Filter by province">
            ${provs.map(p => `<option value="${esc(p)}"${p === fProv ? " selected" : ""}>${p === "All" ? "All provinces" : esc(p)}</option>`).join("")}
          </select>
        </div>
        <div class="tabs" role="tablist" aria-label="Filter by region">
          ${REGIONS.map(r => `
            <button class="tab${r === fRegion ? " on" : ""}" data-tab="${esc(r)}" role="tab" aria-selected="${r === fRegion}">
              ${esc(r)} <small>(${counts[r] || 0})</small>
            </button>
          `).join("")}
        </div>
        <p class="fmeta" id="fmeta">Showing ${Math.min(filtered.length, fLimit)} of ${filtered.length} heroes${fRegion !== "All" ? ` in ${esc(fRegion)}` : ""}${fProv !== "All" ? ` &bull; ${esc(fProv)}` : ""}</p>
      </div>

      <div id="hgrid">${renderHeroCards(filtered)}</div>
      <div id="hmore" class="more">
        ${rem > 0 ? `<button class="up" id="btn-more">Show ${Math.min(PAGE_SIZE, rem)} more (${rem} remaining)</button> <button class="up" id="btn-all">Show all ${filtered.length}</button>` : ""}
      </div>
    </div>
  `;
}

function updateHeroesGridOnly() {
  const filtered = getFilteredHeroes();
  const rem = filtered.length - Math.min(filtered.length, fLimit);
  const grid = $("hgrid");
  const meta = $("fmeta");
  const more = $("hmore");
  if (grid) grid.innerHTML = renderHeroCards(filtered);
  if (meta) meta.innerHTML = `Showing ${Math.min(filtered.length, fLimit)} of ${filtered.length} heroes${fRegion !== "All" ? ` in ${esc(fRegion)}` : ""}${fProv !== "All" ? ` &bull; ${esc(fProv)}` : ""}`;
  if (more) more.innerHTML = rem > 0 ? `<button class="up" id="btn-more">Show ${Math.min(PAGE_SIZE, rem)} more (${rem} remaining)</button> <button class="up" id="btn-all">Show all ${filtered.length}</button>` : "";
}

function battle() {
  return `
    <div class="wrap">
      <h2 class="disp">The battle</h2>
      <p class="lead">Five moments that led to 10 November 1945 in Surabaya—the battle commemorated every year as Indonesia’s National Heroes’ Day.</p>
      <ol class="tl">${TL.map(t => `<li><b>${t[0]}</b><strong>${t[1]}</strong><br>${t[2]}</li>`).join("")}</ol>
    </div>
  `;
}

function sources() {
  const origCredits = H.slice(0, 7).map(h => h.pc ? `<li>${esc(h.n)}<small>${esc(h.pc[0])}</small><a href="${esc(h.pc[1])}" target="_blank" rel="noopener noreferrer">${esc(h.pc[1])}</a></li>` : "").join("");
  return `
    <div class="wrap">
      <h2 class="disp">Sources</h2>
      <p class="lead">Profiles, the Surabaya timeline, and the ${H.length}-hero national directory draw on Indonesian press archives, official National Hero designations (Kementerian Sosial RI), and Wikipedia / Wikimedia Commons.</p>
      <ul class="sl">${SRC.map(x => `<li>${esc(x[0].split(": ")[1] || x[0])}<small>${esc(x[0].split(": ")[0])}</small><a href="${x[1]}" target="_blank" rel="noopener noreferrer">${x[1]}</a></li>`).join("")}</ul>
      <h4>Featured Surabaya photo credits</h4>
      <ul class="sl">${origCredits}</ul>
      <p class="lead">Portraits and summaries for additional National Heroes across Indonesia link directly to their respective Wikipedia / Wikimedia Commons pages on each hero profile modal.</p>
    </div>
  `;
}

/* ===================================================
   MODAL HERO DETAIL OVERLAY
   =================================================== */
function renderModal(i) {
  const h = H[i];
  const prevIdx = (i + H.length - 1) % H.length;
  const nextIdx = (i + 1) % H.length;
  const tags = classifyTags(h);
  const srcList = heroSources(h);
  const photoSrcUrl = h.pc ? h.pc[1] : h.url;
  const fullPhotoUrl = h.photo || null;
  const photoLabel = h.pc ? h.pc[0].split(";")[0].split("(")[0].trim() : "Wikimedia Commons / Wikipedia";
  const showLic = h.pc && h.pc[0] !== photoLabel;

  return `
    <div class="md-box" role="document">
      <div class="md-top">
        <div class="md-nav">
          <button class="md-btn" data-mnav="${prevIdx}">&larr; Previous</button>
          <button class="md-btn" data-mnav="${nextIdx}">Next &rarr;</button>
        </div>
        <button class="md-x" data-close aria-label="Close profile">&times;</button>
      </div>

      <div class="md-scr">
        <div class="md-hero">
          <div class="md-left">
            <div class="md-ph">${media(i)}</div>
            <div class="md-pcard">
              ${photoSrcUrl ? `<p>Photo Source: <a href="${esc(photoSrcUrl)}" target="_blank" rel="noopener noreferrer">${esc(photoLabel)} &nearr;</a></p>` : `<p>Portrait not archived yet</p>`}
              ${showLic ? `<p class="md-lic">${esc(h.pc[0])}</p>` : ""}
              ${fullPhotoUrl ? `<p><a href="${esc(fullPhotoUrl)}" target="_blank" rel="noopener noreferrer">Open full resolution &nearr;</a></p>` : ""}
            </div>
          </div>

          <div class="md-right">
            <h2 class="md-name" id="md-t">${esc(h.n)}</h2>
            <p class="md-role">${esc(h.role)}</p>

            <div class="md-pills">
              ${tags.map(t => `<span class="md-pill">${esc(t)}</span>`).join("")}
            </div>

            <div class="md-meta">
              <div class="md-cell">
                <span>Province &amp; Region</span>
                <strong>${esc(h.prov)} (${esc(h.region)})</strong>
              </div>
              <div class="md-cell">
                <span>Full Name</span>
                <strong>${esc(h.full)}</strong>
              </div>
              <div class="md-cell">
                <span>Born</span>
                <strong>${esc(h.born)}</strong>
              </div>
              <div class="md-cell">
                <span>Died</span>
                <strong>${esc(h.died)}</strong>
              </div>
              <div class="md-cell">
                <span>Designation &amp; Era</span>
                <strong>${esc(elevEra(h))}</strong>
              </div>
              <div class="md-cell">
                <span>Primary Field</span>
                <strong>${esc(tags[0])}</strong>
              </div>
            </div>

            <div class="md-acts">
              <button class="md-act-pri" data-prov-go="${esc(h.prov)}" data-reg-go="${esc(h.region)}">All ${esc(h.prov)} Heroes</button>
              <button class="md-act-sec" data-copy="${i}">Copy Summary</button>
            </div>
          </div>
        </div>

        <hr class="md-hr">

        <section class="md-sec">
          <h3>Biography &amp; Contributions</h3>
          <div class="bio">${h.bio.map(t => `<p>${esc(t)}</p>`).join("")}</div>
          <ul class="kp md-kp">${h.key.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
          <div class="leg">${esc(h.legacy)}</div>
        </section>

        <hr class="md-hr">

        <section class="md-sec">
          <div class="quiz md-qz" id="qz"></div>
        </section>

        <hr class="md-hr">

        <section class="md-sec">
          <h3>Sources &amp; References</h3>
          <div class="md-srcs">
            ${srcList.map(s => `
              <div class="md-src">
                <div>
                  <strong>${esc(s.title)}</strong>
                  <small>Publisher / Media: ${esc(s.pub)}</small>
                </div>
                <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Open Source &nearr;</a>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    </div>
  `;
}

function showModal(idx) {
  if (idx < 0 || idx >= H.length) return;
  activeHero = idx;
  const md = $("md");
  md.innerHTML = renderModal(idx);
  md.hidden = false;
  md.setAttribute("aria-hidden", "false");
  document.body.classList.add("noscroll");
  initQuiz(idx);
  const scr = md.querySelector(".md-scr");
  if (scr) scr.scrollTop = 0;
}

function hideModal(updateHash = true) {
  const md = $("md");
  if (!md || md.hidden) return;
  activeHero = -1;
  md.hidden = true;
  md.setAttribute("aria-hidden", "true");
  md.innerHTML = "";
  document.body.classList.remove("noscroll");
  if (updateHash && /^#h\d+$/.test(location.hash)) {
    location.hash = basePage || "heroes";
  }
}

/* ===================================================
   QUIZ + CONFETTI
   =================================================== */
function initQuiz(i) {
  const d = H[i]?.q, box = $("qz");
  if (!box || !d) return;
  const opts = d.a.map((t, j) => ({ t, ok: j === 0 })).sort(() => Math.random() - .5);
  box.innerHTML = `<h4>Quick quiz</h4><p class="qq">${esc(d.q)}</p><div class="qo">${opts.map(o => `<button class="qb" data-ok="${o.ok ? 1 : 0}">${esc(o.t)}</button>`).join("")}</div><p class="qf" id="qf" aria-live="polite"></p>`;
  box.querySelectorAll(".qb").forEach(b => b.onclick = () => {
    if (box.dataset.done) return;
    if (b.dataset.ok === "1") {
      box.dataset.done = "1";
      b.classList.add("ok");
      box.querySelectorAll(".qb").forEach(x => x.disabled = true);
      $("qf").textContent = "Correct! " + d.why;
      confetti();
    } else {
      b.classList.add("no");
      b.disabled = true;
      $("qf").textContent = "Not quite. Try another answer.";
    }
  });
}

function confetti() {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const c = document.createElement("canvas");
  c.className = "cf";
  c.width = innerWidth;
  c.height = innerHeight;
  document.body.appendChild(c);
  const x = c.getContext("2d"), cols = ["#c9574d", "#cfa75e", "#fff3b0", "#e8a598", "#7aa874", "#5b8fb9"];
  const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, vx: -2 + Math.random() * 4, vy: 2 + Math.random() * 4, r: Math.random() * 6, vr: -.2 + Math.random() * .4, c: cols[Math.random() * cols.length | 0] }));
  let t = 0;
  (function f() {
    x.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    if (++t < 200) requestAnimationFrame(f); else c.remove();
  })();
}

/* ===================================================
   PAGE SWITCHING AND INTERACTIONS
   =================================================== */
function renderBasePage(page) {
  basePage = (page === "heroes" || page === "battle" || page === "sources") ? page : "home";
  $("v").innerHTML = basePage === "heroes" ? heroes() : basePage === "battle" ? battle() : basePage === "sources" ? sources() : home();
  document.querySelectorAll(".menu button").forEach(b => b.classList.toggle("on", b.dataset.go === basePage));
  $("mn").classList.remove("open");
  $("bg").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
  $("v").style.animation = "none";
  void $("v").offsetWidth;
  $("v").style.animation = "";
}

function route() {
  const r = (location.hash || "#home").slice(1);
  const m = /^h(\d+)$/.exec(r);
  const idx = m ? +m[1] - 1 : -1;
  const validHero = idx >= 0 && idx < H.length;

  if (validHero) {
    // Ensure a background page is rendered if user opened #hX directly
    if (!$("v").innerHTML.trim()) {
      renderBasePage("heroes");
    }
    showModal(idx);
    return;
  }

  hideModal(false);
  renderBasePage(r);
}

// Graceful fallback when any external portrait fails to load
document.addEventListener("error", e => {
  const img = e.target;
  if (img && img.tagName === "IMG" && img.dataset.fb !== undefined) {
    const i = +img.dataset.fb;
    if (!Number.isNaN(i) && H[i]) {
      const wrap = document.createElement("div");
      wrap.innerHTML = fallbackSvg(i);
      img.replaceWith(wrap.firstElementChild);
    }
  }
}, true);

document.addEventListener("click", e => {
  // Close modal when clicking backdrop outside .md-box
  if (e.target.id === "md") {
    hideModal(true);
    return;
  }

  if (e.target.closest("[data-close]")) {
    hideModal(true);
    return;
  }

  const mnav = e.target.closest("[data-mnav]");
  if (mnav) {
    const idx = +mnav.dataset.mnav;
    location.hash = "h" + (idx + 1);
    return;
  }

  const provBtn = e.target.closest("[data-prov-go]");
  if (provBtn) {
    fRegion = provBtn.dataset.regGo || "All";
    fProv = provBtn.dataset.provGo || "All";
    fQuery = "";
    fLimit = PAGE_SIZE;
    basePage = "heroes";
    hideModal(false);
    location.hash = "heroes";
    return;
  }

  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    const h = H[+copyBtn.dataset.copy];
    if (h) {
      const txt = `${h.n} (${h.full})\n${h.role}\nProvince: ${h.prov} (${h.region})\nBorn: ${h.born} | Died: ${h.died}${h.elev ? `\nNational Hero Designation: ${h.elev}` : ""}\n\n${h.bio[0]}`;
      const done = () => {
        copyBtn.textContent = "Copied!";
        setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = "Copy Summary"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done).catch(done);
      } else {
        done();
      }
    }
    return;
  }

  const g = e.target.closest("[data-go]");
  if (g) {
    if (!/^h\d+$/.test(g.dataset.go)) hideModal(false);
    location.hash = g.dataset.go;
    return;
  }

  const rc = e.target.closest("[data-reg]");
  if (rc) {
    fRegion = rc.dataset.reg;
    fProv = "All";
    fQuery = "";
    fLimit = PAGE_SIZE;
    location.hash = "heroes";
    return;
  }

  const tab = e.target.closest("[data-tab]");
  if (tab) {
    fRegion = tab.dataset.tab;
    fProv = "All";
    fLimit = PAGE_SIZE;
    renderBasePage("heroes");
    return;
  }

  if (e.target.id === "btn-more") {
    fLimit += PAGE_SIZE;
    updateHeroesGridOnly();
    return;
  }
  if (e.target.id === "btn-all") {
    fLimit = H.length;
    updateHeroesGridOnly();
    return;
  }
});

document.addEventListener("keydown", e => {
  if (activeHero < 0) return;
  if (e.key === "Escape") { hideModal(true); return; }
  if (e.key === "ArrowLeft") {
    const prevIdx = (activeHero + H.length - 1) % H.length;
    location.hash = "h" + (prevIdx + 1);
  } else if (e.key === "ArrowRight") {
    const nextIdx = (activeHero + 1) % H.length;
    location.hash = "h" + (nextIdx + 1);
  }
});

document.addEventListener("input", e => {
  if (e.target.id === "hsb") {
    fQuery = e.target.value;
    fLimit = PAGE_SIZE;
    updateHeroesGridOnly();
  }
});

document.addEventListener("change", e => {
  if (e.target.id === "hps") {
    fProv = e.target.value;
    fLimit = PAGE_SIZE;
    updateHeroesGridOnly();
  }
});

$("bg").onclick = () => {
  const o = $("mn").classList.toggle("open");
  $("bg").setAttribute("aria-expanded", o);
};

/* ===================================================
   BACKGROUND MUSIC
   =================================================== */
const MUSIC_FILE = "Lagu Wajib Nasional Gugur Bunga Karya Ismail Marzuki (dengan Lirik).mp3";
let au = null, ctx = null, timer = null, on = false, step = 0;
const NOTES = [261.63, 293.66, 329.63, 392, 440, 523.25, 440, 392, 329.63, 293.66];

function updateMusicBtn() {
  const mu = $("mu");
  if (!mu) return;
  mu.setAttribute("aria-pressed", on);
  mu.textContent = on ? "❚❚ Gugur Bunga" : "♪ Gugur Bunga";
}

function tone(f, t, d, v) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = "sine";
  o.frequency.value = f;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + .4);
  g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(t);
  o.stop(t + d + .05);
}

function tick() {
  const t = ctx.currentTime + .05;
  tone(NOTES[step % NOTES.length], t, 2.6, .06);
  if (step % 4 === 0) tone(130.81, t, 4, .05);
  step++;
}

function startFallback() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!ctx) ctx = new AC();
  ctx.resume();
  if (!timer) {
    tick();
    timer = setInterval(tick, 1800);
  }
}

function startMusic() {
  if (MUSIC_FILE && typeof Audio !== "undefined") {
    if (!au) {
      au = new Audio(encodeURI(MUSIC_FILE));
      au.loop = true;
      au.volume = .6;
      au.onerror = () => { if (on) startFallback(); };
    }
    const p = au.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => { if (on) startFallback(); });
    }
    return;
  }
  startFallback();
}

function stopMusic() {
  if (au) au.pause();
  clearInterval(timer);
  timer = null;
  if (ctx) ctx.suspend();
}

if ($("mu")) {
  $("mu").onclick = () => {
    on = !on;
    if (on) startMusic(); else stopMusic();
    updateMusicBtn();
  };
}

window.addEventListener("hashchange", route);
route();
=======
   SCRIPT.JS  =  what the website DOES
   (menu clicks, changing pages, music, photo upload)
   The hero texts are in PART 1. Be careful: keep the quotes " " and commas.
   ===================================================== */

/* ===================================================
   PART 1: HERO DATA
   Names, birth/death and background texts. Edit the words inside the quotes only.
   =================================================== */
const H=[
{n:"Bung Tomo",full:"Sutomo",born:"3 Oct 1920, Surabaya",died:"7 Oct 1981, Arafah (during the Hajj)",role:"Radio orator and revolutionary leader",
 bio:["Sutomo, known as Bung Tomo, was born in Surabaya and worked as a journalist before the Japanese occupation ended. After Indonesia declared independence in 1945, he founded the Barisan Pemberontakan Rakyat Indonesia (BPRI), a people’s uprising group.","Through Radio Pemberontakan, he broadcast fiery speeches that urged ordinary people to resist the returning Allied and Dutch forces. His cries of “Merdeka atau mati” (freedom or death) became the emotional voice of the Battle of Surabaya.","He passed away in 1981 while performing the Hajj and is buried in Ngagel, Surabaya. He is officially recognized as a National Hero of Indonesia."]},
{n:"R.M.T. Ario Soerjo",full:"Raden Mas Tumenggung Ario Soerjo",born:"9 Jul 1898, Magetan",died:"10 Sep 1948, Ngawi area",role:"First Governor of East Java",
 bio:["Ario Soerjo came from a Javanese aristocratic family and had served in the colonial civil service, including as a regent, before independence. He became the first Governor of East Java in 1945.","On the eve of the battle, he rejected the British ultimatum that ordered Indonesians in Surabaya to surrender their weapons. That refusal helped set the course for the fighting of 10 November.","He was killed in September 1948 during the turmoil of the Madiun Affair. He was named a National Hero in 1964."]},
{n:"K.H. Hasyim Asy’ari",full:"Kiai Haji Muhammad Hasyim Asy’ari",born:"10 Feb 1871, Jombang",died:"25 Jul 1947",role:"Islamic scholar, founder of Nahdlatul Ulama",
 bio:["Hasyim Asy’ari was one of Indonesia’s most respected Islamic scholars. He founded the Tebuireng pesantren (Islamic boarding school) in Jombang in 1899 and co-founded Nahdlatul Ulama (NU) in 1926, which grew into one of the world’s largest Muslim organizations.","In October 1945 he issued the Resolution of Jihad, which declared that defending the newly independent republic was a religious duty. It energized thousands of santri and villagers and added moral force to the resistance in Surabaya.","He is recognized as a National Hero of Indonesia."]},
{n:"Mayjen Sungkono",full:"Major General Sungkono",born:"1911",died:"1977, Surabaya",role:"Commander of the Surabaya defense forces (BKR)",
 bio:["Sungkono was a military officer who became commander of the Badan Keamanan Rakyat (BKR), the people’s security force in Surabaya, after independence.","During the battle he coordinated the city’s defense against better-armed Allied troops. Bung Tomo later wrote that Sungkono calmly stayed at his headquarters until the last moments of the defense.","He later rose to the rank of major general and is remembered as a steady, disciplined commander."]},
{n:"Mayjen Moestopo",full:"Major General Prof. Dr. Moestopo",born:"13 Jun 1913, Kediri",died:"29 Sep 1986, Jakarta",role:"Dentist, military commander and educator",
 bio:["Moestopo trained as a dentist and served in the Japanese-sponsored PETA army. In Surabaya in 1945 he was among the commanders who confronted the arriving British forces, and he was known for a defiant, hardline stance toward them.","After the war he turned to education, founding a university in Jakarta that carries his name today.","He was named a National Hero in 2007, remembered both as a soldier and as an academic."]},
{n:"H.R. Mohammad Mangoendiprodjo",full:"Haji Raden Mohammad Mangoendiprodjo",born:"Not widely documented",died:"13 Dec 1988, Bandar Lampung",role:"Surabaya resistance leader and negotiator",
 bio:["Mangoendiprodjo was a leading Indonesian figure in Surabaya during the revolution. Accounts connect him to the tense talks with British forces in late October 1945.","He is described as being held hostage at the International Building during the incident in which British Brigadier Mallaby was killed, an event that triggered the major battle weeks later.","He survived the war and passed away in Bandar Lampung in 1988. Sources on his early life are limited, so details differ between accounts."]},
{n:"Abdul Wahab Saleh",full:"Abdul Wahab Saleh",born:"Not widely documented",died:"Not widely documented",role:"Photographer at Antara News Agency",
 bio:["Abdul Wahab Saleh was a photographer for the Antara news agency. He did not fight with weapons, but his camera preserved the visual record of the revolution in Surabaya.","He captured the flag-tearing incident at Hotel Yamato in September 1945, widely seen as a spark for the conflict, and photographed many scenes of the people’s resistance during the battle.","His images remain some of the most important historical evidence of how ordinary Surabaya residents stood up in 1945."]}
];

/* ===================================================
   PART 2: PHOTOS AND HIGHLIGHTS
   =================================================== */
/* PHOTOS: put image files in the same folder as this page and write each file name below, e.g. photo:"bungtomo.jpg". */
const P=[
{photo:"BungTomo",key:["Founded the people’s uprising group BPRI","Rallied Surabaya through radio broadcasts","Became the voice of the 10 November battle"],legacy:"The fiery voice of Heroes’ Day."},
{photo:"Tumenggung ario suryo",key:["Served as the first Governor of East Java","Rejected the British ultimatum before the battle","Gave political backing to the resistance"],legacy:"Governor Suryo, a steadfast civilian leader."},
{photo:"Hasyim_Asy'ari.jpg",key:["Founded Tebuireng pesantren in 1899","Co-founded Nahdlatul Ulama in 1926","Issued the Resolution of Jihad in 1945"],legacy:"A scholar who united faith and nationhood."},
{photo:"mayjen sungkono",key:["Commanded the BKR forces in Surabaya","Coordinated the city’s defense","Stayed calm at headquarters to the end"],legacy:"A disciplined and steady commander."},
{photo:"LaksamanaMudaMoestopo",key:["Confronted British forces in Surabaya","Served as a PETA-trained officer and dentist","Founded a university in Jakarta"],legacy:"Both a soldier and an educator."},
{photo:"hrmuhammad",key:["Took part in talks with British forces","Was held hostage in the Mallaby incident, per accounts","Survived the revolution"],legacy:"A resistance leader in Surabaya."},
{photo:"pahlawan",key:["Worked as an Antara news photographer","Captured the Hotel Yamato flag incident","Documented the people’s resistance on camera"],legacy:"The eyes that preserved the story."}
];

/* ===================================================
   PART 3: TIMELINE (The battle page)
   =================================================== */
const TL=[["19 Sep 1945","Flag incident at Hotel Yamato","Residents tear the blue stripe off the Dutch flag, leaving the red and white. Photographer Abdul Wahab Saleh records the scene."],["22 Oct 1945","Resolution of Jihad","K.H. Hasyim Asy’ari and NU scholars declare that defending the republic is a religious duty."],["30 Oct 1945","Brigadier Mallaby is killed","The British commander dies in the fighting near the International Building, sharply raising tensions."],["9 Nov 1945","The ultimatum","Britain orders Indonesians to surrender their weapons. Governor Ario Soerjo rejects it."],["10 Nov 1945","The battle begins","Fighters and civilians, rallied by Bung Tomo’s broadcasts, resist for weeks. Indonesia now marks this day as Heroes’ Day."]];

/* ===================================================
   PART 4: SOURCES (links)
   =================================================== */
const SRC=[["Liputan6: 7 tokoh penting dalam Pertempuran Surabaya 10 November","https://www.liputan6.com/regional/read/5777909/7-tokoh-penting-dalam-pertempuran-surabaya-10-november"],["Metro TV News: 7 Tokoh Penting Pertempuran Surabaya 10 November 1945","https://www.metrotvnews.com/play/NA0CEmAa-7-tokoh-penting-pertempuran-surabaya-10-november-1945"],["detikJatim: 17 Pahlawan Indonesia Asal Jawa Timur","https://www.detik.com/jatim/budaya/d-7015777/17-pahlawan-indonesia-asal-jawa-timur"],["detikJatim: 4 Pahlawan Nasional yang Makamnya di Surabaya","https://www.detik.com/jatim/berita/d-7030353/4-pahlawan-nasional-yang-makamnya-di-surabaya"],["Wikipedia: Moestopo","https://en.wikipedia.org/wiki/Moestopo"],["UPN Veteran Jawa Timur repository: study on Colonel Sungkono","https://repository.upnjatim.ac.id/47559/2/BAB%201.pdf"],["Wikipedia: National Hero of Indonesia","https://en.wikipedia.org/wiki/National_hero_of_Indonesia"],
["Radar Surabaya: Mengenal Abdul Wahab Saleh, Wartawan dan Fotografer Peristiwa Perobekan Bendera Belanda di Hotel Yamato Surabaya","https://radarsurabaya.jawapos.com/surabayapedia/2504080024/mengenal-abdul-wahab-saleh-wartawan-dan-fotografer-peristiwa-perobekan-bendera-belanda-di-hotel-yamato-surabaya"],
["Ensiklopedia Sejarah Indonesia (Kemenbud): Sungkono","https://esi.kemenbud.go.id/wiki/Sungkono"],
["JPNN: Pimpinan Pertempuran 10 November Raih Gelar Pahlawan Nasional","https://m.jpnn.com/news/pimpinan-pertempuran-10-november-raih-gelar-pahlawan-nasional"]];
/* Photo credits: index order = hero order. Use null when there is no credit yet. */
const PC=[
["Alex Mendur (also Alex Mendoer); uploaded by fr:Utilisateur:Inconnu. Public domain, via Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Bung_Tomo.jpg"],
["Wikimedia Commons file Ario_Soerjo.jpg (see the file page for author and license)","https://commons.wikimedia.org/wiki/File:Ario_Soerjo.jpg"],
["National Information and Communication Agency, Republic of Indonesia. Public domain, via Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Hasyim_Asy%27ari.jpg"],
null,
["Komandan Komando Pembinaan Doktrin, Pendidikan dan Latihan Angkatan Laut. Public domain, via Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Laksamana_Muda_Moestopo.jpg"],
null,
null
];;
const HS=[[0,3],[0,2],[0,1,6],[0,5,8,9],[0,4],[0,1],[0,1,7]];
const $=id=>document.getElementById(id);
const mem={};for(let i=0;i<7;i++){try{const u=localStorage.getItem("ph"+i);if(u)mem[i]=u}catch(e){}}

/* ===================================================
   PART 5: PAGES
   Each function below builds one page: home, heroes, battle, detail, sources.
   =================================================== */
function media(i){const s=P[i].photo;if(s)return `<img class="m" src="${s}" alt="${H[i].n}">`;
const hu=i*47+5;return `<svg class="m" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${H[i].n}, photo not added yet"><rect width="100" height="125" fill="hsl(${hu} 40% 84%)"/><circle cx="50" cy="48" r="19" fill="hsl(${hu} 30% 64%)"/><path d="M8 125c0-34 19-50 42-50s42 16 42 50z" fill="hsl(${hu} 30% 64%)"/></svg>`}
const areas=["a","b","c","d","e","f","g"];
function home(){return `<section class="hero"><p>Surabaya, 10 November 1945</p><h1 class="disp">Seven voices of the battle</h1><p class="s">A leader, a cleric, commanders, an orator and a photographer. Together, they carried a city through its hardest days.</p><button class="cta" data-go="heroes">Meet the heroes</button></section>
<div class="mos">${H.map((h,i)=>`<button class="t" style="grid-area:${areas[i]}" data-go="h${i+1}" aria-label="${h.n}">${media(i)}<span class="nm">${h.n.replace(/^(Mayjen|R\.M\.T\.|K\.H\.|H\.R\.) /,"")}</span></button>`).join("")}</div>
<div class="wrap"><h2 class="disp">Why Heroes’ Day</h2><p class="lead">Every 10 November, Indonesia remembers the Battle of Surabaya. The seven people here came from very different walks of life, yet each added something the city needed: leadership, faith, command, a voice, or a witness.</p><button class="up" data-go="battle">See how the battle unfolded</button></div>`}
function heroes(){return `<div class="wrap"><h2 class="disp">The heroes</h2><div class="gr">${H.map((h,i)=>`<button class="c" data-go="h${i+1}"><div class="ph">${media(i)}</div><h3>${h.n}</h3><p>${h.role}</p></button>`).join("")}</div></div>`}
function battle(){return `<div class="wrap"><h2 class="disp">The battle</h2><p class="lead">Five moments that led to 10 November 1945.</p><ol class="tl">${TL.map(t=>`<li><b>${t[0]}</b><strong>${t[1]}</strong><br>${t[2]}</li>`).join("")}</ol></div>`}
function detail(i){const h=H[i],p=P[i];return `<div class="wrap"><div class="d"><div><div class="ph">${media(i)}</div>${P[i].photo&&PC[i]?`<p class="cap">Photo: <a href="${PC[i][1]}" target="_blank" rel="noopener noreferrer">${PC[i][0]}</a></p>`:""}</div>
<div><h2 class="disp">${h.n}</h2><p class="full">${h.full}</p><span class="role">${h.role}</span>
<div class="vit"><div><span>Born</span>${h.born}</div><div><span>Died</span>${h.died}</div></div>
<h4>What defined them</h4><ul class="kp">${p.key.map(k=>`<li>${k}</li>`).join("")}</ul>
<h4>Background</h4><div class="bio">${h.bio.map(t=>`<p>${t}</p>`).join("")}</div><div class="leg">${p.legacy}</div>
<h4>Sources</h4><div class="srcs">${HS[i].map(k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener noreferrer">${SRC[k][0].split(":")[0]}</a>`).join("")}</div>
<div class="quiz" id="qz"></div><div class="pn"><button data-go="h${(i+6)%7+1}">Previous</button><button data-go="h${(i+1)%7+1}">Next</button></div></div></div></div>`}
function sources(){return `<div class="wrap"><h2 class="disp">Sources</h2><p class="lead">Profiles and the timeline draw on these Indonesian press reports and references.</p><ul class="sl">${SRC.map(x=>`<li>${x[0].split(": ")[1]||x[0]}<small>${x[0].split(": ")[0]}</small><a href="${x[1]}" target="_blank" rel="noopener noreferrer">${x[1]}</a></li>`).join("")}</ul><h4>Photo credits</h4><ul class="sl">${PC.map((c,i)=>c?`<li>${H[i].n}<small>${c[0]}</small><a href="${c[1]}" target="_blank" rel="noopener noreferrer">${c[1]}</a></li>`:"").join("")}</ul><p class="lead">Some dates, such as those for K.H. Hasyim Asy’ari, and some background details come from general historical references rather than the pages above. Please check official biographies before using them for schoolwork or publication.</p></div>`}

/* ===================================================
   PART 8: QUIZ + CONFETTI
   One question per hero. In "a", the FIRST answer is the correct one
   (the page shuffles them). "why" is the explanation shown after a correct answer.
   =================================================== */
const Q=[
{q:"How did Bung Tomo rally the people of Surabaya?",a:["Through radio broadcasts","Through postal letters","Through theatre plays","Through mountain drums"],why:"Through Radio Pemberontakan, his fiery speeches urged ordinary people to resist."},
{q:"Which office did Ario Soerjo hold in 1945?",a:["First Governor of East Java","Mayor of Surabaya","Commander of the BKR","Minister of Defense"],why:"He became the first Governor of East Java and rejected the British ultimatum."},
{q:"What did K.H. Hasyim Asy’ari issue in October 1945?",a:["The Resolution of Jihad","The Youth Pledge","The Jakarta Charter","The Proclamation of Independence"],why:"The Resolution of Jihad declared that defending the republic was a religious duty."},
{q:"Which force did Sungkono command in Surabaya?",a:["The BKR, the people’s security force","The Dutch KNIL army","The Japanese Kempeitai","The British Allied army"],why:"Sungkono commanded the BKR and coordinated the city’s defense."},
{q:"What was Moestopo trained as?",a:["A dentist","An architect","A radio engineer","A ship captain"],why:"He trained as a dentist, served in PETA, and later founded a university in Jakarta."},
{q:"In which incident is Mangoendiprodjo said to have been held hostage?",a:["The incident in which Brigadier Mallaby was killed","The Madiun Affair","The Bandung Sea of Fire","The reading of the Proclamation"],why:"Accounts say he was held at the International Building during that incident."},
{q:"What did Abdul Wahab Saleh photograph in September 1945?",a:["The flag-tearing at Hotel Yamato","The signing of a peace treaty","The arrival of British warships","The opening of a university"],why:"His camera recorded the flag-tearing at Hotel Yamato on 19 September 1945."}
];
function initQuiz(i){const d=Q[i],box=$("qz");if(!box)return;
const opts=d.a.map((t,j)=>({t,ok:j===0})).sort(()=>Math.random()-.5);
box.innerHTML=`<h4>Quick quiz</h4><p class="qq">${d.q}</p><div class="qo">${opts.map(o=>`<button class="qb" data-ok="${o.ok?1:0}">${o.t}</button>`).join("")}</div><p class="qf" id="qf" aria-live="polite"></p>`;
box.querySelectorAll(".qb").forEach(b=>b.onclick=()=>{
if(box.dataset.done)return;
if(b.dataset.ok==="1"){box.dataset.done="1";b.classList.add("ok");box.querySelectorAll(".qb").forEach(x=>x.disabled=true);$("qf").textContent="Correct! "+d.why;confetti()}
else{b.classList.add("no");b.disabled=true;$("qf").textContent="Not quite. Try another answer."}})}
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const c=document.createElement("canvas");c.className="cf";c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
const x=c.getContext("2d"),cols=["#c9574d","#cfa75e","#fff3b0","#e8a598","#7aa874","#5b8fb9"];
const ps=Array.from({length:140},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.4,w:6+Math.random()*6,h:8+Math.random()*8,vx:-2+Math.random()*4,vy:2+Math.random()*4,r:Math.random()*6,vr:-.2+Math.random()*.4,c:cols[Math.random()*cols.length|0]}));
let t=0;(function f(){x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});if(++t<200)requestAnimationFrame(f);else c.remove()})()}

/* ===================================================
   PART 6: PAGE SWITCHING AND BUTTONS
   =================================================== */
function route(){const r=(location.hash||"#home").slice(1);const m=/^h([1-7])$/.exec(r);
$("v").innerHTML=m?detail(+m[1]-1):r==="heroes"?heroes():r==="battle"?battle():r==="sources"?sources():home();
if(m)initQuiz(+m[1]-1);const k=m?"heroes":r;document.querySelectorAll(".menu button").forEach(b=>b.classList.toggle("on",b.dataset.go===k));
$("mn").classList.remove("open");$("bg").setAttribute("aria-expanded","false");window.scrollTo(0,0);
$("v").style.animation="none";void $("v").offsetWidth;$("v").style.animation=""}
let tgt=0;
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){location.hash=g.dataset.go;return}
const u=e.target.closest("[data-up]");if(u){tgt=+u.dataset.up;$("fi").click();return}
const x=e.target.closest("[data-rm]");if(x){const i=+x.dataset.rm;delete mem[i];try{localStorage.removeItem("ph"+i)}catch(er){}route()}});
$("bg").onclick=()=>{const o=$("mn").classList.toggle("open");$("bg").setAttribute("aria-expanded",o)};
$("fi").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,700/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);const u=c.toDataURL("image/jpeg",.82);mem[tgt]=u;try{localStorage.setItem("ph"+tgt,u)}catch(er){}route()};im.src=r.result};r.readAsDataURL(f);e.target.value=""};

/* ===================================================
   PART 7: BACKGROUND MUSIC
   =================================================== */
/* MUSIC: leave MUSIC_FILE empty to play the built-in soft melody. To use your own song, put the file in the same folder and write its name, e.g. const MUSIC_FILE="musik.mp3"; */
const MUSIC_FILE="";
let au=null,ctx=null,timer=null,on=false,step=0;
const NOTES=[261.63,293.66,329.63,392,440,523.25,440,392,329.63,293.66];
function tone(f,t,d,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d+.05)}
function tick(){const t=ctx.currentTime+.05;tone(NOTES[step%NOTES.length],t,2.6,.06);if(step%4===0)tone(130.81,t,4,.05);step++}
function startMusic(){if(MUSIC_FILE){if(!au){au=new Audio(MUSIC_FILE);au.loop=true;au.volume=.5}au.play().catch(()=>{});return}const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!ctx)ctx=new AC();ctx.resume();tick();timer=setInterval(tick,1800)}
function stopMusic(){if(au)au.pause();clearInterval(timer);timer=null;if(ctx)ctx.suspend()}
$("mu").onclick=()=>{on=!on;if(on)startMusic();else stopMusic();$("mu").setAttribute("aria-pressed",on);$("mu").textContent=on?"❚❚ Music":"♪ Music"};
window.addEventListener("hashchange",route);route();


>>>>>>> 52c3990df8f97637772691215e089673da2088b7
