(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    blog: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>`,
  };

  const escapeHtml = (str = "") =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  // ── 1. Theme Toggle ────────────────────────────────────────────────────
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const updateMetaTheme = () => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", root.getAttribute("data-theme") === "light" ? "#f6f4fb" : "#0b0716");
    }
  };
  updateMetaTheme();

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateMetaTheme();
  });

  // ── 2. Hydrate Profile & Hero ──────────────────────────────────────────
  const p = data.profile;
  document.title = `${p.name} — ${p.role}`;
  setText("brand-monogram", p.monogram);
  setText("brand-name", p.name);
  setText("profile-monogram", p.monogram);
  setText("profile-name", p.name);
  setText("profile-location", p.location);
  setText("hero-role", p.role);
  setText("hero-headline", p.headline);
  setText("hero-bio", p.bio);
  setText("availability-text", p.availability);
  setText("terminal-focus", p.currentFocus);
  setText("contact-email-text", p.email);
  setText("footer-copy", `© ${p.year} ${p.name}. All rights reserved.`);

  if (!p.availabilityActive) {
    document.getElementById("availability-dot")?.classList.add("inactive");
  }

  const mailtoLink = document.getElementById("mailto-link");
  if (mailtoLink) mailtoLink.href = `mailto:${p.email}`;

  const resumeLink = document.getElementById("resume-link");
  if (resumeLink && p.resumeUrl) {
    resumeLink.href = p.resumeUrl;
    if (p.resumeUrl.endsWith(".pdf")) {
      resumeLink.setAttribute("target", "_blank");
      resumeLink.setAttribute("rel", "noopener noreferrer");
    }
  }

  // Social links (both profile & contact)
  const renderSocials = (targetId, labels = true) => {
    const container = document.getElementById(targetId);
    if (!container) return;
    container.innerHTML = p.socials
      .map(
        (s) => `
        <a class="social-chip" href="${escapeHtml(s.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}" title="${escapeHtml(s.label)}">
          ${ICONS[s.icon] || ICONS.arrowUpRight}
          ${labels ? `<span>${escapeHtml(s.label)}</span>` : ""}
        </a>`
      )
      .join("");
  };
  renderSocials("social-links", true);
  renderSocials("contact-socials", false);

  // Live Clock in profile terminal
  const clockEl = document.getElementById("live-clock");
  const tickClock = () => {
    if (!clockEl) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: p.timezone || undefined,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      clockEl.textContent = `${fmt.format(now)} (${p.timezone?.split("/").pop()?.replaceAll("_", " ") || "Local"})`;
    } catch {
      clockEl.textContent = new Date().toLocaleTimeString();
    }
  };
  tickClock();
  setInterval(tickClock, 1000);

  // ── 3. Metrics Row ─────────────────────────────────────────────────────
  const metricsGrid = document.getElementById("metrics-grid");
  if (metricsGrid && Array.isArray(data.metrics)) {
    metricsGrid.innerHTML = data.metrics
      .map(
        (m) => `
        <article class="bento-card metric-card span-3 accent-${escapeHtml(m.accent || "sky")} reveal">
          <div class="metric-top">
            <span class="metric-value">${escapeHtml(m.value)}</span>
            <div class="spark-bars" aria-hidden="true">
              ${(m.bars || [])
                .map((h) => `<span class="spark-bar" style="height:${Math.max(14, Math.min(100, h))}%"></span>`)
                .join("")}
            </div>
          </div>
          <div>
            <div class="metric-label">${escapeHtml(m.label)}</div>
            <div class="metric-detail">${escapeHtml(m.detail)}</div>
          </div>
        </article>`
      )
      .join("");
  }

  // ── 4. Projects & Filters ──────────────────────────────────────────────
  const filtersEl = document.getElementById("project-filters");
  const projectsGrid = document.getElementById("projects-grid");
  let activeFilter = "All";

  const renderFilters = () => {
    if (!filtersEl) return;
    filtersEl.innerHTML = (data.projectFilters || ["All"])
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeFilter ? "active" : ""}"
          role="tab"
          aria-selected="${cat === activeFilter}"
          data-filter="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>`
      )
      .join("");

    filtersEl.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "All";
        renderFilters();
        renderProjects();
      });
    });
  };

  const getSpanClass = (proj, index, total) => {
    if (activeFilter === "All" && proj.featured && index === 0) return "span-8 is-featured";
    if (activeFilter === "All" && index === 1) return "span-4";
    if (activeFilter === "All" && total === 6 && index >= 2) return "span-6";
    if (total === 1) return "span-12";
    if (total === 2 || total === 4) return "span-6";
    if (total === 5) return index < 2 ? "span-6" : "span-4";
    return "span-4";
  };

  const renderProjects = () => {
    if (!projectsGrid) return;
    const list =
      activeFilter === "All"
        ? data.projects
        : data.projects.filter(
            (proj) => proj.category === activeFilter || (proj.tags || []).includes(activeFilter)
          );

    projectsGrid.innerHTML = list
      .map((proj, idx) => {
        const spanClass = getSpanClass(proj, idx, list.length);
        const showTopology = activeFilter === "All" && proj.featured && idx === 0 && Array.isArray(proj.topology);
        return `
        <article
          class="bento-card project-card ${spanClass} accent-${escapeHtml(proj.accent || "sky")} reveal visible"
          tabindex="0"
          role="button"
          aria-label="Open case study: ${escapeHtml(proj.title)}"
          data-project-id="${escapeHtml(proj.id)}"
        >
          <div>
            <div class="project-card-head">
              <span class="project-cat">${escapeHtml(proj.category)}</span>
              <span class="project-year">${escapeHtml(proj.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-tagline">${escapeHtml(proj.tagline)}</p>
          </div>

          ${
            showTopology
              ? `<div class="topology-strip" aria-label="Deployment topology flow">
                  ${proj.topology
                    .map(
                      (n) => `
                    <div class="topo-node">
                      <div class="topo-step">${escapeHtml(n.step)}</div>
                      <div class="topo-label">${escapeHtml(n.label)}</div>
                      <div class="topo-sub">${escapeHtml(n.sub)}</div>
                    </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }

          <div>
            <div class="project-metrics">
              ${(proj.metrics || [])
                .map(
                  (m) => `
                  <div class="pm-item">
                    <span class="pm-val">${escapeHtml(m.value)}</span>
                    <span class="pm-key">${escapeHtml(m.label)}</span>
                  </div>`
                )
                .join("")}
            </div>
            <div class="project-footer" style="margin-top:14px;">
              <div class="tag-list">
                ${(proj.stack || [])
                  .slice(0, showTopology ? 5 : 3)
                  .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
                  .join("")}
              </div>
              <span class="card-cta">Case study <span>→</span></span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    projectsGrid.querySelectorAll("[data-project-id]").forEach((card) => {
      const open = () => openProjectModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindSpotlight();
  };

  renderFilters();
  renderProjects();

  // ── 5. Project Case Study Modal ────────────────────────────────────────
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");
  let lastFocused = null;

  const openProjectModal = (id) => {
    const proj = data.projects.find((item) => item.id === id);
    if (!proj || !modal) return;
    lastFocused = document.activeElement;
    modalMeta.textContent = `${proj.category} · ${proj.year}`;
    modalTitle.textContent = proj.title;

    modalBody.innerHTML = `
      <div class="modal-kpis">
        ${(proj.metrics || [])
          .map(
            (m) => `
            <div class="modal-kpi">
              <div class="val">${escapeHtml(m.value)}</div>
              <div class="lbl">${escapeHtml(m.label)}</div>
            </div>`
          )
          .join("")}
      </div>

      ${
        Array.isArray(proj.topology)
          ? `<div class="topology-strip">
              ${proj.topology
                .map(
                  (n) => `
                  <div class="topo-node">
                    <div class="topo-step">${escapeHtml(n.step)}</div>
                    <div class="topo-label">${escapeHtml(n.label)}</div>
                    <div class="topo-sub">${escapeHtml(n.sub)}</div>
                  </div>`
                )
                .join("")}
            </div>`
          : ""
      }

      <div class="modal-section">
        <h3>Problem</h3>
        <p>${escapeHtml(proj.problem)}</p>
      </div>

      <div class="modal-section">
        <h3>Architecture &amp; Solution</h3>
        <p>${escapeHtml(proj.solution)}</p>
      </div>

      <div class="modal-section">
        <h3>Key Outcomes</h3>
        <ul class="modal-list">
          ${(proj.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h3>Stack</h3>
        <div class="tag-list">
          ${(proj.stack || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-actions">
        ${
          proj.repoUrl
            ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">View Repository ${ICONS.arrowUpRight}</a>`
            : ""
        }
        ${
          proj.demoUrl && proj.demoUrl !== proj.repoUrl
            ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer">Architecture Notes ${ICONS.arrowUpRight}</a>`
            : ""
        }
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close")?.focus();
  };

  const closeProjectModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.getElementById("modal-close")?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  // ── 6. Stack, Experience & Certifications ──────────────────────────────
  const stackEl = document.getElementById("stack-groups");
  if (stackEl && Array.isArray(data.stack)) {
    stackEl.innerHTML = data.stack
      .map(
        (g) => `
        <div>
          <h3 class="stack-group-title">${escapeHtml(g.group)}</h3>
          <div class="stack-pills">
            ${(g.items || []).map((item) => `<span class="stack-pill">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  const expEl = document.getElementById("experience-list");
  if (expEl && Array.isArray(data.experience)) {
    expEl.innerHTML = data.experience
      .map(
        (job) => `
        <li class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-head">
            <h3 class="timeline-role">${escapeHtml(job.role)}</h3>
            <span class="timeline-period">${escapeHtml(job.period)}</span>
          </div>
          <div class="timeline-company">${escapeHtml(job.company)} · ${escapeHtml(job.location)}</div>
          <p class="timeline-summary">${escapeHtml(job.summary)}</p>
          <p class="timeline-impact">↗ ${escapeHtml(job.impact)}</p>
        </li>`
      )
      .join("");
  }

  const certsEl = document.getElementById("certs-list");
  if (certsEl && Array.isArray(data.certifications)) {
    certsEl.innerHTML = data.certifications
      .map(
        (c) => `
        <div class="cert-item accent-${escapeHtml(c.accent || "sky")}">
          <div class="cert-badge">${escapeHtml(c.code)}</div>
          <div>
            <h3 class="cert-name">${escapeHtml(c.name)}</h3>
            <div class="cert-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.year)}</div>
          </div>
        </div>`
      )
      .join("");
  }

  // ── 7. Copy Email & Toast Feedback ─────────────────────────────────────
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(p.email);
      showToast(`Copied ${p.email}`);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = p.email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
      showToast(`Copied ${p.email}`);
    }
  };

  document.getElementById("copy-email-hero")?.addEventListener("click", copyEmail);
  document.getElementById("copy-email-contact")?.addEventListener("click", copyEmail);

  // ── 8. Subtle Cursor Spotlight on Bento Cards ──────────────────────────
  function bindSpotlight() {
    document.querySelectorAll(".bento-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }
  bindSpotlight();

  // ── 9. Scroll Reveal ───────────────────────────────────────────────────
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
})();
