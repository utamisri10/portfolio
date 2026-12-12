const $ = s => document.querySelector(s);
const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join("");

Promise.all(["data/profile.json", "data/experience.json"].map(u => fetch(u).then(r => r.json())))
  .then(([P, E]) => init(P, E))
  .catch(() => { $("#view").innerHTML = '<p class="muted">Could not load the data files. Check the data folder.</p>'; });

function init(P, E) {
  const views = {
    overview: ["CV Overview", "Professional summary and highlights", () => overview(P, E)],
    experience: ["Experience Timeline", "Detailed history of Quality Assurance and Business Analyst roles", () => experience(E)]
  };
  $("#side").innerHTML = side(P, views);
  const show = () => {
    const id = views[location.hash.slice(1)] ? location.hash.slice(1) : "overview";
    const v = views[id];
    $("#top").innerHTML = `<div><h1>${esc(v[0])}</h1><p>${esc(v[1])}</p></div><div class="status">${esc(P.status)}</div>`;
    $("#view").innerHTML = v[2]();
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
    window.scrollTo(0, 0);
  };
  window.addEventListener("hashchange", show);
  show();
  $("#view").addEventListener("click", e => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    document.querySelectorAll(".filters button").forEach(x => x.classList.toggle("on", x === b));
    document.querySelectorAll(".job").forEach(j => { j.hidden = b.dataset.f !== "all" && j.dataset.type !== b.dataset.f; });
  });
}

function side(P, views) {
  const ini = P.name.split(" ").map(w => w[0]).join("").slice(0, 2);
  return `<div class="avatar"><span>${esc(ini)}</span><img src="assets/photo.jpg" alt="" onerror="this.remove()"></div>
  <div class="name">${esc(P.name)}</div><div class="role">${esc(P.title)}</div><span class="badge">${esc(P.badge)}</span>
  <div class="label">Navigation</div><nav>${Object.keys(views).map(k => `<a href="#${k}">${esc(views[k][0])}</a>`).join("")}</nav>
  <div class="label">Key metrics</div>${P.metrics.map(m => `<div class="metric"><small>${esc(m.label)}</small><b>${esc(m.value)}</b><span>${esc(m.note)}</span></div>`).join("")}
  <div class="contact"><div>${esc(P.contact.location)}</div><div>${esc(P.contact.email)}</div></div>
  <div class="links">${P.contact.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join("")}</div>`;
}

function overview(P, E) {
  return `<section class="panel"><h2>Executive Summary</h2><p>${esc(P.summary)}</p></section>
  <section class="panel"><h2>Core Capabilities</h2><div class="grid">${P.capabilities.map((c, i) => `<div class="card"><div class="k">0${i + 1} / ${esc(c.area)}</div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}</div></section>
  <section class="panel"><h2>Career Highlights</h2>${E.slice(0, 2).map(j => `<div class="hl"><time>${esc(j.period)}</time><div><h3>${esc(j.title)}, ${esc(j.company)}</h3><p>${esc(j.highlight)}</p></div></div>`).join("")}<p><a href="#experience">View full timeline</a></p></section>`;
}

function experience(E) {
  return `<div class="filters"><button class="on" data-f="all">All Roles</button><button data-f="qa">Quality Assurance</button><button data-f="ba">Business Analyst</button></div>
  <div class="tl">${E.map(j => `<article class="job" data-type="${esc(j.type)}"><span class="when">${esc(j.period)}</span>
    <div class="jh">${j.logo ? `<img src="${esc(j.logo)}" alt="" onerror="this.remove()">` : ""}<h3>${esc(j.title)}</h3></div><p class="co">${esc(j.company)}</p>
    <ul>${li(j.bullets)}</ul>
    ${(j.projects || []).map(p => `<h4>${esc(p.title)}</h4><ul>${li(p.bullets)}</ul>`).join("")}
    <div class="tags">${(j.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div></article>`).join("")}</div>`;
}
