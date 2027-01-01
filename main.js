/* Builds the project lists and project pages from projects.js. */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const media = (m, lazy = true) => /\.(mp4|webm)$/i.test(m.src)
  ? `<video src="${esc(m.src)}" aria-label="${esc(m.alt)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} muted loop playsinline ${lazy ? "" : "controls"} preload="${m.poster ? "none" : "metadata"}"></video>`
  : `<img src="${esc(m.src)}" alt="${esc(m.alt)}" class="${m.fit || ""}" ${lazy ? 'loading="lazy"' : ""}>`;
const plate = p => p.plate ? `<dl class="plate">${p.plate.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "";
const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const url = p => `project.html#${p.id}`;
const $ = id => document.getElementById(id);

if ($("featured")) {
  $("featured").innerHTML = PROJECTS.filter(p => p.featured).map(p => `
    <article class="feature">
      ${p.cover || p.media[0] ? `<a class="shot" href="${url(p)}" tabindex="-1" aria-hidden="true">${media(p.cover || p.media[0])}</a>` : ""}
      <div>
        ${p.award ? `<p class="award">${esc(p.award)}</p>` : ""}
        <h3><a href="${url(p)}">${esc(p.title)}</a></h3>
        <p class="where">${esc(p.where)}, ${esc(p.when)}</p>
        <p>${esc(p.summary)}</p>
        ${plate(p)}
        <p class="tags">${p.tags.map(esc).join(", ")}</p>
        <a href="${url(p)}" aria-label="Project details: ${esc(p.title)}">Project details</a>
      </div>
    </article>`).join("");
  $("more").innerHTML = PROJECTS.filter(p => !p.featured).map(p => `
    <li><div><h3><a href="${url(p)}">${esc(p.title)}</a></h3><p class="where">${esc(p.where)}, ${esc(p.when)}</p></div>
    <div><p>${esc(p.summary)}</p><p class="where">${p.tags.map(esc).join(", ")}</p></div></li>`).join("");
  if (SITE.cv) { $("cv").href = SITE.cv; $("cv").hidden = false; }
  if (SITE.portrait) $("about-body").insertAdjacentHTML("beforeend", `<img src="${esc(SITE.portrait)}" alt="Portrait of Iishan Kute">`);
}

/* Clips play only while they are on screen. One button pauses them all.
   Visitors who ask for reduced motion get still images until they press play. */
let paused = still;
const seen = new IntersectionObserver(es => es.forEach(e => {
  e.target.onScreen = e.isIntersecting;
  e.isIntersecting && !paused ? e.target.play().catch(() => {}) : e.target.pause();
}), { threshold: 0.2 });
const toggle = document.createElement("button");
toggle.className = "toggle";
toggle.onclick = () => {
  paused = !paused;
  document.querySelectorAll("video").forEach(v => !paused && v.onScreen ? v.play().catch(() => {}) : v.pause());
  label();
};
const label = () => { toggle.textContent = paused ? "Play videos" : "Pause videos"; };
const watch = () => {
  seen.disconnect();
  const all = document.querySelectorAll("video");
  all.forEach(v => { v.muted = true; seen.observe(v); });
  toggle.hidden = !all.length;
  label();
  document.body.append(toggle);
};

if ($("top") && SITE.showreel) {
  $("top").classList.add("reel");
  $("top").insertAdjacentHTML("afterbegin", `<video class="bg" src="${esc(SITE.showreel)}" poster="${esc(SITE.showreelPoster)}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`);
}
if ($("top")) watch();

if ($("project")) {
  const show = () => {
    const i = Math.max(0, PROJECTS.findIndex(p => p.id === location.hash.slice(1)));
    const p = PROJECTS[i], n = PROJECTS[(i + 1) % PROJECTS.length];
    const part = (h, body) => body ? `<h2>${h}</h2>${body}` : "";
    document.title = `${p.title} – Iishan Kute`;
    $("head").innerHTML = `<h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>
      <p style="margin:14px 0 0">${esc(p.where)}, ${esc(p.when)}</p>${p.award ? `<p class="award">${esc(p.award)}</p>` : ""}`;
    $("project").innerHTML = `
      ${p.media.length ? `<div class="wrap media">${p.media.slice(0, p.top || 1).map(m => `<figure class="${m.wide ? "wide" : ""}"><div ${m.wide ? 'class="scroll" tabindex="0" role="region" aria-label="Diagram"' : ""}>${media(m, false)}</div><figcaption>${esc(m.caption)}</figcaption></figure>`).join("")}</div>` : ""}
      <div class="wrap detail"><div>
        ${part("The problem", `<p>${esc(p.problem)}</p>`)}
        ${part("What I did", list(p.role))}
        ${part("How it works", `<p>${esc(p.how)}</p>`)}
        ${part("Hardware and software", p.stack ? `<p>${esc(p.stack)}</p>` : "")}
        ${part("Results", p.results.length ? list(p.results) : "")}
      </div><aside>${plate(p)}<p class="tags">${p.tags.map(esc).join(", ")}</p>
        ${p.links.length ? `<ul class="plinks">${p.links.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join("")}</ul>` : ""}</aside></div>
      ${p.media.length > (p.top || 1) ? `<div class="wrap media more-media ${p.media.some(m => m.size) ? "full" : ""}">${p.media.slice(p.top || 1).map(m => `<figure class="${m.wide ? "wide" : ""}" ${m.size ? `style="--r:${m.size[0] / m.size[1]}"` : ""}><div ${m.wide ? 'class="scroll" tabindex="0" role="region" aria-label="Diagram"' : ""}>${media(m)}</div><figcaption>${esc(m.caption)}</figcaption></figure>`).join("")}</div>` : ""}
      <div class="wrap next"><a href="index.html#projects">All projects</a><a href="${url(n)}">Next project: ${esc(n.title)}</a></div>`;
    watch();
    scrollTo(0, 0);
  };
  addEventListener("hashchange", show);
  show();
}
