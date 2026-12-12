(() => {
  const data = window.YARISSAH_DATA;
  if (!data) return;

  const $ = (sel) => document.querySelector(sel);

  // Hydrate Artist & Hero
  $("#heroVocalProfile").textContent = data.artist.vocalProfile;
  $("#heroHeadline").textContent = data.artist.heroHeadline;
  $("#heroSubcopy").textContent = data.artist.heroSubcopy;
  $("#currentYear").textContent = new Date().getFullYear();

  const directEmailLink = $("#directEmailLink");
  directEmailLink.href = `mailto:${data.artist.contactEmail}`;
  directEmailLink.textContent = `Or email ${data.artist.contactEmail}`;

  // Hero streaming links
  const heroStreaming = $("#heroStreaming");
  heroStreaming.innerHTML =
    `<span class="hero-streaming-label">Stream on</span>` +
    data.artist.streamingLinks
      .map(
        (item) =>
          `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
      )
      .join("");

  // Footer / sidebar streaming & social links
  $("#footerPlatforms").innerHTML = data.artist.streamingLinks
    .map(
      (item) => `
      <li>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">
          <strong>${item.label}</strong>
          <span>${item.handle} &rarr;</span>
        </a>
      </li>`
    )
    .join("");

  const footerSocials = $("#footerSocials");
  if (footerSocials && data.artist.socialLinks) {
    footerSocials.innerHTML = data.artist.socialLinks
      .map(
        (item) => `
        <li>
          <a href="${item.url}" target="_blank" rel="noopener noreferrer">
            <strong>${item.label}</strong>
            <span>${item.handle} &rarr;</span>
          </a>
        </li>`
      )
      .join("");
  }

  // About & Press Bio
  $("#aboutHeading").textContent = data.about.heading;
  $("#aboutParagraphs").innerHTML = data.about.paragraphs
    .map((p) => `<p>${p}</p>`)
    .join("");

  $("#pressFacts").innerHTML = data.about.pressFacts
    .map((fact) => `<div><dt>${fact.label}</dt><dd>${fact.value}</dd></div>`)
    .join("");

  // Copy Short Bio button
  const copyBioBtn = $("#copyBioBtn");
  copyBioBtn.addEventListener("click", async () => {
    const bioText = `${data.artist.name} — ${data.artist.vocalProfile}\n\n${data.about.paragraphs.join("\n\n")}\n\nAI Disclosure: ${data.disclosure.lead}`;
    try {
      await navigator.clipboard.writeText(bioText);
      copyBioBtn.textContent = "Bio Copied";
      setTimeout(() => {
        copyBioBtn.textContent = "Copy Short Bio";
      }, 2200);
    } catch {
      copyBioBtn.textContent = "Select & Copy Above";
    }
  });

  // AI Disclosure Pillars
  $("#disclosureHeading").textContent = data.disclosure.heading;
  $("#disclosureLead").textContent = data.disclosure.lead;
  $("#disclosurePillars").innerHTML = data.disclosure.pillars
    .map(
      (pillar) => `
      <article class="pillar-card">
        <span class="pillar-badge">${pillar.badge}</span>
        <h3>${pillar.title}</h3>
        <p>${pillar.text}</p>
      </article>`
    )
    .join("");

  // Render Tracks
  const trackListEl = $("#trackList");
  let activeFilter = "all";

  function renderPlatformLinks(links) {
    const map = [
      ["spotify", "Spotify"],
      ["youtube", "YouTube"],
      ["apple", "Apple Music"]
    ];
    return map
      .filter(([key]) => links && links[key])
      .map(
        ([key, label]) =>
          `<a class="platform-chip" href="${links[key]}" target="_blank" rel="noopener noreferrer">${label}</a>`
      )
      .join("");
  }

  function renderTracks() {
    const filtered = data.tracks.filter((t) =>
      activeFilter === "all" ? true : t.vocalType === activeFilter
    );

    trackListEl.innerHTML = filtered
      .map((track, idx) => {
        const badgeClass =
          track.vocalType === "yarissah" ? "badge-yarissah" : "badge-early-ai";
        const embedHtml = track.embedUrl
          ? `<div class="track-embed">
               <iframe
                 src="${track.embedUrl}"
                 height="152"
                 loading="lazy"
                 allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                 title="Embedded player for ${track.title}"
               ></iframe>
             </div>`
          : data.showEmbedPlaceholders
            ? `<div class="track-embed-placeholder" aria-label="Embedded player slot for ${track.title}">
                 <span class="track-embed-placeholder-left">
                   <span class="embed-play-dot" aria-hidden="true">&#9654;</span>
                   <span><strong>${track.embedProvider || "Streaming"} Embed Slot</strong> — paste an <code>embedUrl</code> in <code>data.js</code> to show the live player here</span>
                 </span>
               </div>`
            : "";

        return `
        <article class="track-card" data-track-id="${track.id}">
          <div class="track-top">
            <div>
              <div class="track-heading">
                <span class="track-index">${String(idx + 1).padStart(2, "0")}</span>
                <h3 class="track-title">${track.title}</h3>
                <span class="track-meta">${track.year} · ${track.key} · ${track.duration}</span>
              </div>
              <p class="track-story">${track.story}</p>
              <p class="track-production">${track.productionNote}</p>
            </div>
            <span class="badge ${badgeClass}">${track.vocalLabel}</span>
          </div>

          ${embedHtml}

          <div class="track-footer">
            <div class="track-platforms">
              ${renderPlatformLinks(track.links)}
            </div>
            <button type="button" class="btn-lyrics" data-open-lyrics="${track.id}">
              Read Lyrics
            </button>
          </div>
        </article>`;
      })
      .join("");
  }

  renderTracks();

  // Filter Pills
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeFilter = pill.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderTracks();
    });
  });

  // Lyrics Drawer
  const drawer = $("#lyricsDrawer");
  const backdrop = $("#lyricsBackdrop");
  const drawerClose = $("#drawerClose");
  let lastFocused = null;

  function openLyrics(trackId) {
    const track = data.tracks.find((t) => t.id === trackId);
    if (!track) return;

    lastFocused = document.activeElement;
    const badgeClass =
      track.vocalType === "yarissah" ? "badge-yarissah" : "badge-early-ai";

    $("#drawerBadges").innerHTML = `
      <span class="badge ${badgeClass}">${track.vocalLabel}</span>
      <span class="badge badge-early-ai">100% Human Lyrics</span>
    `;
    $("#drawerTitle").textContent = track.title;
    $("#drawerMeta").textContent = `${track.year} · Key of ${track.key} · ${track.duration}`;
    $("#drawerStory").textContent = track.story;
    $("#drawerProductionNote").textContent = track.productionNote;
    $("#drawerLyrics").textContent = track.lyrics;
    $("#drawerLinks").innerHTML = renderPlatformLinks(track.links);

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    drawerClose.focus();
  }

  function closeLyrics() {
    backdrop.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  trackListEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-lyrics]");
    if (btn) openLyrics(btn.dataset.openLyrics);
  });

  drawerClose.addEventListener("click", closeLyrics);
  backdrop.addEventListener("click", closeLyrics);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) closeLyrics();
  });

  // Mobile Nav Toggle
  const navToggle = $("#navToggle");
  const siteNav = $("#siteNav");

  function closeMobileNav() {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("click", (e) => {
    if (
      siteNav.classList.contains("is-open") &&
      !siteNav.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeMobileNav();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeMobileNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820 && siteNav.classList.contains("is-open")) {
      closeMobileNav();
    }
  });

  // Contact Form
  const contactForm = $("#contactForm");
  const contactStatus = $("#contactStatus");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !email.includes("@") || !message) {
      contactStatus.textContent = "Please fill in your name, a valid email, and a message.";
      contactStatus.classList.add("is-error");
      return;
    }

    contactStatus.classList.remove("is-error");
    contactStatus.textContent = `Thanks, ${name} — your inquiry is ready. Connect a form endpoint (like Formspree or Netlify Forms) to receive messages directly.`;
    contactForm.reset();
  });

  // Newsletter Form
  const newsletterForm = $("#newsletterForm");
  const newsletterStatus = $("#newsletterStatus");
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = String(new FormData(newsletterForm).get("email") || "").trim();
    if (!email || !email.includes("@")) {
      newsletterStatus.textContent = "Please enter a valid email address.";
      newsletterStatus.classList.add("is-error");
      return;
    }

    newsletterStatus.classList.remove("is-error");
    newsletterStatus.textContent = `You're on the list (${email})! Hook up Buttondown, Mailchimp, or ConvertKit when you deploy.`;
    newsletterForm.reset();
  });
})();
