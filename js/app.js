const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join("");
const tags = (a, n) => { a = a || []; const m = n && a.length > n ? a.length - n : 0;
  return `<div class="tags">${a.map((t, i) => `<span${m && i >= n ? ' class="x" hidden' : ""}>${esc(t)}</span>`).join("")}${m ? `<button class="more" data-m="${m}" aria-expanded="false">+${m} more</button>` : ""}</div>`; };
const IC = {
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  layers: '<path d="M12.8 2.2a2 2 0 0 0-1.6 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0l8.6-3.9a1 1 0 0 0 0-1.8Z"/><path d="m22 17.7-9.2 4.1a2 2 0 0 1-1.6 0L2 17.7"/><path d="m22 12.7-9.2 4.1a2 2 0 0 1-1.6 0L2 12.7"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.5 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  bar: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16h8"/><path d="M7 11h12"/><path d="M7 6h3"/>',
  card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ""}</svg>`;
const lnk = (l, c) => `<a class="btn ${c || ""}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ${ic("ext")}</a>`;

window.__DATA__ ? boot(window.__DATA__) :
  Promise.all(["profile", "experience", "projects"].map(n => fetch(`data/${n}.json`).then(r => r.json())))
    .then(([profile, experience, projects]) => boot({profile, experience, projects}))
    .catch(() => { $("#view").innerHTML = '<p class="muted">Could not load the data files. Check the data folder.</p>'; });

function boot(D) {
  const P = D.profile, E = D.experience, J = D.projects.filter(x => x.visible !== false);
  const nav = [
    ["overview", "CV Overview", "grid", "Professional Summary and Highlights", () => overview(P, E)],
    ["experience", "Experience Timeline", "activity", "Detailed History of Quality Assurance and Business Analyst Roles", () => experience(E)],
    ["projects", "Project Showcase", "layers", "Selected Projects and Automation Work", () => projects(J, cat)]
  ];
  $("#side").innerHTML = side(P, nav);
  let cat = "All", prev = "", saved = null;
  const plist = () => { const el = $("#pj"); if (el) el.innerHTML = J.filter(p => cat === "All" || p.category === cat).map(p => pcard(p, J.indexOf(p) + 1)).join(""); };
  const show = init => {
    const h = location.hash.slice(1), pj = h.startsWith("project-") ? J.find(p => "project-" + p.id === h) : null;
    const n = nav.find(x => x[0] === h) || (pj ? nav[2] : nav[0]);
    const key = pj ? h : n[0], back = init !== true && saved && prev.startsWith("project-") && key === "projects";
    if (key.startsWith("project-") && prev === "projects") saved = { y: window.scrollY, cat };
    cat = back ? saved.cat : "All";
    $("#top").innerHTML = `<div><h1>${esc(pj ? pj.title : n[1])}</h1><p>${esc(pj ? "Project Showcase" : n[3])}</p></div><div class="status">${esc(P.status)}</div>`;
    $("#view").innerHTML = pj ? detail(pj) : n[4]();
    $$("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + n[0]));
    plist();
    if (back) window.scrollTo(0, saved.y);
    else if (init === true || innerWidth > 900) window.scrollTo(0, 0); else $(".main").scrollIntoView();
    prev = key;
    requestAnimationFrame(drawSwim);
  };
  window.addEventListener("hashchange", () => show(false));
  window.addEventListener("resize", drawSwim);
  if (document.fonts) document.fonts.ready.then(drawSwim);
  $("#view").addEventListener("click", e => {
    const mb = e.target.closest(".more");
    if (mb) { const open = mb.getAttribute("aria-expanded") !== "true"; mb.parentElement.querySelectorAll(".x").forEach(x => { x.hidden = !open; }); mb.setAttribute("aria-expanded", open); mb.textContent = open ? "Show less" : "+" + mb.dataset.m + " more"; e.preventDefault(); return; }
    const b = e.target.closest("[data-f],[data-c]"); if (!b) return;
    $$("#view .filters button").forEach(x => x.classList.toggle("on", x === b));
    if (b.dataset.c) { cat = b.dataset.c; plist(); }
    else $$(".job").forEach(j => { j.hidden = b.dataset.f !== "all" && j.dataset.type !== b.dataset.f; });
  });
  show(true);
}

function side(P, nav) {
  const ini = P.name.split(" ").map(w => w[0]).join("").slice(0, 2);
  return `<div class="avatar"><span>${esc(ini)}</span><img src="assets/photo.jpg" alt="" onerror="this.remove()"></div>
  <div class="name">${esc(P.name)}</div><div class="role">${esc(P.title)}</div><span class="badge">${ic("check")}${esc(P.badge)}</span>
  <div class="label">Navigation</div><nav>${nav.map(n => `<a href="#${n[0]}">${ic(n[2])}${esc(n[1])}</a>`).join("")}</nav>
  <div class="label">Key metrics</div>${P.metrics.map(m => `<div class="metric"><div class="mh"><small>${ic(m.icon)}${esc(m.label)}</small><em class="tg">${esc(m.tag)}</em></div><b>${esc(m.value)}</b><span>${esc(m.note)}</span></div>`).join("")}
  <div class="contact"><div>${ic("pin")}${esc(P.contact.location)}</div><div>${ic("mail")}${esc(P.contact.email)}</div></div>
  <div class="links">${P.contact.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join("")}</div>
  ${P.contact.cv ? `<a class="cv" href="${esc(P.contact.cv.url)}" download="${esc(P.contact.cv.filename || "")}" target="_blank" rel="noopener noreferrer">${ic("download")}<span>${esc(P.contact.cv.label)}${P.contact.cv.note ? `<small>${esc(P.contact.cv.note)}</small>` : ""}</span></a>` : ""}`;
}

function overview(P, E) {
  return `<section class="panel"><h2>${ic("user")}Executive Summary</h2><p class="just">${esc(P.summary)}</p></section>
  <section class="panel"><h2>${ic("shield")}Core Capabilities</h2><div class="grid">${P.capabilities.map((c, i) => `<div class="card"><div class="k"><span>0${i + 1} / ${esc(c.area)}</span>${ic(c.icon)}</div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}</div></section>
  <section class="panel"><h2>${ic("star")}Career Highlights</h2>${E.slice(0, 2).map(j => `<div class="hl"><time>${esc(j.period)}</time><div><h3>${esc(j.title)}, ${esc(j.company)}</h3><p>${esc(j.highlight)}</p></div></div>`).join("")}<p><a href="#experience">View full timeline</a></p></section>`;
}

function experience(E) {
  return `<div class="filters"><button class="on" data-f="all">All Roles</button><button data-f="qa">Quality Assurance</button><button data-f="ba">Business Analyst</button></div>
  <div class="tl">${E.map(j => `<article class="job" data-type="${esc(j.type)}"><span class="when">${esc(j.period)}</span>
    <div class="jh">${j.logo ? `<img src="${esc(j.logo)}" alt="" onerror="this.remove()">` : ""}<h3>${esc(j.title)}</h3></div><p class="co">${esc(j.company)}</p>
    <ul>${li(j.bullets)}</ul>${(j.projects || []).map(p => `<h4>${esc(p.title)}</h4><ul>${li(p.bullets)}</ul>`).join("")}${tags(j.tags, 3)}</article>`).join("")}</div>`;
}

function projects(J, cur) {
  const cats = ["All", ...new Set(J.map(p => p.category).filter(Boolean))];
  return `<div class="filters">${cats.map(c => `<button data-c="${esc(c)}"${c === (cur || "All") ? ' class="on"' : ""}>${esc(c)}</button>`).join("")}</div><div class="cards" id="pj"></div>`;
}

function pcard(p, n) {
  const L = p.links || [], body = `<div class="pt"><span class="pn">0${n}</span><span class="cat">${esc(p.type)}</span></div><h3>${esc(p.title)}</h3>${p.company ? `<div class="by">${esc(p.company)}</div>` : ""}${p.spot ? `<p class="ps"><b>${esc(p.spot.value)}</b> ${esc(p.spot.label)}</p>` : ""}${tags(p.tags, 3)}`;
  if (!p.writing) return `<a class="pc" href="#project-${esc(p.id)}">${body}<div class="pf"><span class="pv">${p.incident ? "View analysis" : p.flow ? "View chart" : "View details"} ${ic("arrow")}</span></div></a>`;
  if (L.length === 1) return `<a class="pc" href="${esc(L[0].url)}" target="_blank" rel="noopener noreferrer">${body}<div class="pf"><span class="pv">${esc(L[0].label)} ${ic("ext")}</span></div></a>`;
  return `<div class="pc">${body}${L.length ? `<div class="acts">${L.map(l => lnk(l, "g")).join("")}</div>` : ""}</div>`;
}

function flow(f, p) {
  const body = f.layout === "sheet" ? sheet(f) : f.layout === "pipeline" ? pipe(f) : lanes(f), L = p.links || [];
  return `<section class="panel"><h2>${ic(f.layout === "sheet" ? "bar" : "activity")}${esc(f.title || "How It Worked")}</h2>${body}${L.length ? `<div class="acts">${L.map(l => lnk(l)).join("")}</div>` : ""}</section>`;
}

function lanes(f) {
  return `<div class="flow">${f.columns.map(c => `<div class="fcol ${esc(c.tone)}"><div class="fh">${esc(c.label)}</div>${c.items.map(i => `<div class="fi"><span class="fic">${ic(i.icon)}</span><div><b>${esc(i.title)}</b><p>${esc(i.text)}</p></div></div>`).join("")}</div>`).join("")}</div>`;
}

function sheet(f) {
  const m = f.sample; let n = 0;
  const mini = `<div class="sxs"><div class="sxl">Data-driven check</div><table class="sxt"><thead><tr><th></th>${["A", "B", "C", "D"].map(x => `<th>${x}</th>`).join("")}</tr><tr class="hd"><th>1</th>${m.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${m.rows.map((r, i) => `<tr><th>${i + 2}</th><td>${esc(r)}</td><td><i class="sk"></i></td><td><i class="sk"></i></td><td><span class="ok">${ic("check")}match</span></td></tr>`).join("")}</tbody></table></div>`;
  const rows = f.columns.map(c => `<tr class="g ${esc(c.tone)}"><th></th><td colspan="2">${esc(c.label)}</td></tr>` + c.items.map(i => `<tr><th>${++n}</th><td>${esc(i.text)}</td><td><span class="chip ${esc(c.tone)}">${esc(c.chip)}</span></td></tr>`).join("")).join("");
  return `<div class="sxw">${mini}<div class="sxs"><table class="sxt st"><tbody>${rows}</tbody></table></div></div>`;
}

function pipe(f) {
  const [s, a, r] = f.columns;
  return `<div class="pl"><div class="plc"><span class="plh">${esc(s.label)}</span>${s.items.map(i => `<span class="pill">${ic(i.icon)}${esc(i.text)}</span>`).join("")}</div>
  <div class="pls">${a.items.map((i, k) => `<div class="pst"><span class="pk">${k + 1}</span><code>${esc(i.code)}</code><p>${esc(i.text)}</p></div>`).join("")}</div>
  <div><span class="plh g">${esc(r.label)}</span><div class="plg">${r.items.map(i => `<div class="rc">${ic(i.icon)}<span>${esc(i.text)}</span></div>`).join("")}</div>
  ${f.compare ? `<div class="cmp">${f.compare.map(c => `<div class="cr"><span>${esc(c.label)}</span><div class="cb"><i class="${esc(c.tone)}" style="width:${Number(c.pct)}%"></i></div><b>${esc(c.value)}</b></div>`).join("")}</div>` : ""}</div></div>`;
}

function incident(p) {
  const x = p.incident, w = x.swim;
  return `<section class="panel iss"><h2>${ic("alert")}${esc(x.issue.title)}</h2><p>${esc(x.issue.text)}</p><div class="sym"><span>${esc(x.issue.label)}</span>${x.issue.ticks.map(t => `<em>${esc(t)}</em>`).join("<i>&rarr;</i>")}</div></section>
  <section class="panel"><h2>${ic("activity")}${esc(w.title)}</h2><p class="leg hint">Swipe sideways to see the full flowchart.</p><div class="swx"><div class="sw" style="--n:${w.lanes.length}" data-edges="${esc(JSON.stringify(w.edges))}">${w.lanes.map((l, i) => `<div class="sh" style="grid-column:${i + 1};grid-row:1">${esc(l)}</div>`).join("")}${w.nodes.map(n => `<div class="sn${n.bad ? " bad" : ""}" data-id="${esc(n.id)}" style="grid-column:${n.lane + 1};grid-row:${n.row + 2}">${n.bad ? '<span class="sb">Issue</span>' : ""}${esc(n.text)}</div>`).join("")}</div></div><p class="leg">${esc(w.legend)}</p></section>
  <section class="panel"><h2>${ic("check")}Action Items</h2><div class="g2">${x.actions.map((c, i) => `<div class="card"><div class="k"><span>Action 0${i + 1}</span>${ic("cog")}</div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}</div></section>
  <section class="panel res"><h2>${ic("shield")}${esc(x.result.title)}</h2><p>${esc(x.result.text)}</p></section>`;
}

function drawSwim() {
  const w = $(".sw"); if (!w) return;
  const R = w.getBoundingClientRect(), E = JSON.parse(w.dataset.edges || "[]"), H = [...w.querySelectorAll(".sh")];
  const g = id => { const r = w.querySelector(`[data-id="${id}"]`).getBoundingClientRect(); return {l: r.left - R.left, r: r.right - R.left, t: r.top - R.top, b: r.bottom - R.top, x: (r.left + r.right) / 2 - R.left, y: (r.top + r.bottom) / 2 - R.top}; };
  const top = H[0].getBoundingClientRect().bottom - R.top;
  let s = H.slice(1).map((h, i) => { const x = (H[i].getBoundingClientRect().right + h.getBoundingClientRect().left) / 2 - R.left; return `<line x1="${x}" y1="${top}" x2="${x}" y2="${R.height}" stroke="#2b3a63" stroke-dasharray="2 5"/>`; }).join("");
  E.forEach(e => {
    const A = g(e.from), B = g(e.to); let q;
    if (Math.abs(A.y - B.y) < 6) q = A.x < B.x ? [[A.r, A.y], [B.l, B.y]] : [[A.l, A.y], [B.r, B.y]];
    else if (Math.abs(A.x - B.x) < 6) q = [[A.x, A.b], [B.x, B.t]];
    else if (B.y < A.y) q = [[A.x < B.x ? A.r : A.l, A.y], [B.x, A.y], [B.x, B.b]];
    else q = [[A.x, A.b], [A.x, B.y], [A.x < B.x ? B.l : B.r, B.y]];
    s += `<polyline points="${q.map(z => z.join(",")).join(" ")}" fill="none" stroke="${e.bad ? "#ef4444" : "#6b7a99"}" stroke-width="1.6"${e.bad ? ' stroke-dasharray="6 4"' : ""} marker-end="url(#${e.bad ? "ar" : "ag"})"/>`;
  });
  let svg = w.querySelector("svg.swg");
  if (!svg) { svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "swg"); w.prepend(svg); }
  svg.setAttribute("width", R.width); svg.setAttribute("height", R.height);
  svg.innerHTML = '<defs><marker id="ag" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#6b7a99"/></marker><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#ef4444"/></marker></defs>' + s;
}

function detail(p) {
  const back = '<a class="back" href="#projects">&larr; Back to Project Showcase</a>';
  if (p.incident) return back + incident(p);
  if (p.flow) return back + flow(p.flow, p);
  const L = p.links || [];
  return `${back}<section class="panel"><h2>${ic("layers")}${esc(p.title)}</h2><p class="muted">${esc([p.type, p.period, p.role, p.company].filter(Boolean).join(" · "))}</p><p style="margin-top:12px">${esc(p.summary)}</p></section>
  ${p.highlights ? `<section class="panel"><h2>${ic("check")}Highlights</h2><ul>${li(p.highlights)}</ul></section>` : ""}
  ${L.length || p.image ? `<section class="panel"><div class="acts">${L.map(l => lnk(l)).join("")}</div>${p.image ? `<img class="shot" src="${esc(p.image)}" alt="${esc(p.title)}" onerror="this.remove()">` : ""}</section>` : ""}`;
}
