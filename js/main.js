(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) {
    return;
  }

  var state = {
    activeFilter: "All",
    activeGalleryIndex: 0,
    lastFocusedElement: null,
    toastTimer: null
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */

  function isValidValue(val) {
    return typeof val === "string" && val.trim().length > 0;
  }

  function isSafeHttpUrl(url) {
    if (!isValidValue(url)) return false;
    return /^https?:\/\//i.test(url.trim());
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function showToast(message) {
    var toast = document.getElementById("status-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  function createSvgIcon(pathD, viewBox) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", viewBox || "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", pathD);
    svg.appendChild(path);
    return svg;
  }

  function createExternalSocialLink(label, url, className) {
    var link = el("a", className || "social-pill");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.appendChild(el("span", "", label));
    link.appendChild(createSvgIcon("M7 17L17 7M9 7h8v8"));
    return link;
  }

  /* --------------------------------------------------------------------------
     Theme Toggle
     -------------------------------------------------------------------------- */

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      var isLight = theme === "light";
      toggle.setAttribute("aria-pressed", String(isLight));
      toggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f6f7f9" : "#0b0d10");
    }
    try {
      localStorage.setItem(data.meta.themeStorageKey, theme);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function initThemeToggle() {
    var current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current);
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var now = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(now);
    });
  }

  /* --------------------------------------------------------------------------
     Hero & Profile Rendering
     -------------------------------------------------------------------------- */

  function renderProfileAndHero() {
    document.title = data.meta.siteTitle;
    var nameNodes = document.querySelectorAll('[data-bind="name"]');
    nameNodes.forEach(function (node) {
      node.textContent = data.profile.name;
    });

    document.getElementById("hero-identity").textContent = data.profile.identity;
    document.getElementById("hero-title").textContent = data.profile.name;
    document.getElementById("hero-tagline").textContent = data.profile.tagline;
    document.getElementById("hero-intro").textContent = data.profile.intro;
    document.getElementById("hero-degree").textContent = data.profile.education.degree;
    document.getElementById("hero-institution").textContent = data.profile.education.institution;
    document.getElementById("profile-monogram").textContent = data.profile.monogram || "TSM";
    document.getElementById("footer-year").textContent = String(new Date().getFullYear());

    // Profile image with graceful fallback
    var photo = document.getElementById("profile-photo");
    var placeholder = document.getElementById("profile-placeholder");
    if (isValidValue(data.profile.profileImage.src)) {
      photo.src = data.profile.profileImage.src;
      photo.alt = data.profile.profileImage.alt || data.profile.name;
      photo.addEventListener("load", function () {
        photo.hidden = false;
        placeholder.hidden = true;
      });
      photo.addEventListener("error", function () {
        photo.hidden = true;
        placeholder.hidden = false;
      });
    }

    // Resume button
    var resumeBtn = document.getElementById("hero-resume-btn");
    resumeBtn.addEventListener("click", function () {
      handleResumeAction("view");
    });

    // Social links (hidden if unconfigured)
    var socialRow = document.getElementById("hero-social-row");
    socialRow.innerHTML = "";
    if (isSafeHttpUrl(data.contact.github)) {
      socialRow.appendChild(createExternalSocialLink("GitHub", data.contact.github));
    }
    if (isSafeHttpUrl(data.contact.linkedin)) {
      socialRow.appendChild(createExternalSocialLink("LinkedIn", data.contact.linkedin));
    }
  }

  function handleResumeAction(mode) {
    var resumePath = data.profile.resume && data.profile.resume.path;
    if (!isValidValue(resumePath)) {
      showToast("Resume PDF is not added yet. Place your PDF in assets/resume/ and set profile.resume.path in js/data.js.");
      return;
    }

    var anchor = document.createElement("a");
    anchor.href = resumePath;
    if (mode === "download") {
      anchor.download = data.profile.resume.downloadFileName || "Resume.pdf";
    } else {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  /* --------------------------------------------------------------------------
     About Section
     -------------------------------------------------------------------------- */

  function renderAbout() {
    document.getElementById("about-headline").textContent = data.about.headline;

    var paragraphsWrap = document.getElementById("about-paragraphs");
    paragraphsWrap.innerHTML = "";
    data.about.paragraphs.forEach(function (text) {
      paragraphsWrap.appendChild(el("p", "", text));
    });

    document.getElementById("about-degree").textContent = data.profile.education.degree;
    document.getElementById("about-institution").textContent = data.profile.education.institution;
    document.getElementById("about-status").textContent = data.profile.education.status;

    var highlightsWrap = document.getElementById("about-highlights");
    highlightsWrap.innerHTML = "";
    data.about.highlights.forEach(function (item) {
      var row = el("div", "highlight-item");
      row.appendChild(el("span", "highlight-key", item.label));
      row.appendChild(el("span", "highlight-val", item.value + " · " + item.detail));
      highlightsWrap.appendChild(row);
    });

    var focusWrap = document.getElementById("about-focus-areas");
    focusWrap.innerHTML = "";
    data.about.focusAreas.forEach(function (area) {
      focusWrap.appendChild(el("li", "tag-chip", area));
    });
  }

  /* --------------------------------------------------------------------------
     Projects Section, Filtering & Accessible Modal
     -------------------------------------------------------------------------- */

  function renderProjectFilters() {
    var filterBar = document.getElementById("project-filters");
    filterBar.innerHTML = "";

    var categories = ["All"];
    data.projects.forEach(function (project) {
      if (categories.indexOf(project.category) === -1) {
        categories.push(project.category);
      }
    });

    categories.forEach(function (category) {
      var btn = el("button", "filter-btn", category);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(category === state.activeFilter));
      if (category === state.activeFilter) {
        btn.classList.add("active");
      }
      btn.addEventListener("click", function () {
        state.activeFilter = category;
        renderProjectFilters();
        renderProjectsGrid();
      });
      filterBar.appendChild(btn);
    });
  }

  function createProjectPreviewMedia(project, isModal) {
    var wrapper = el("div", isModal ? "modal-media" : "project-preview");

    var placeholder = el("div", "project-placeholder");
    var top = el("div", "placeholder-top");
    top.appendChild(el("span", "placeholder-code", project.category));
    top.appendChild(el("span", "status-badge", project.status));
    placeholder.appendChild(top);
    placeholder.appendChild(
      el(
        "span",
        "placeholder-caption",
        (project.screenshot && project.screenshot.caption) || "Screenshot placeholder"
      )
    );

    if (project.screenshot && isValidValue(project.screenshot.src)) {
      var img = document.createElement("img");
      img.src = project.screenshot.src;
      img.alt = project.screenshot.alt || project.name;
      img.loading = "lazy";
      img.addEventListener("error", function () {
        img.remove();
        placeholder.hidden = false;
      });
      placeholder.hidden = true;
      wrapper.appendChild(img);
    }

    wrapper.appendChild(placeholder);
    return wrapper;
  }

  function renderProjectsGrid() {
    var grid = document.getElementById("projects-grid");
    grid.innerHTML = "";

    var filtered = data.projects.filter(function (project) {
      return state.activeFilter === "All" || project.category === state.activeFilter;
    });

    filtered.forEach(function (project) {
      var card = el("article", "project-card");
      card.appendChild(createProjectPreviewMedia(project, false));

      var body = el("div", "project-body");
      var metaTop = el("div", "project-meta-top");
      metaTop.appendChild(el("span", "project-category", project.category));
      metaTop.appendChild(el("span", "status-badge", project.status));
      body.appendChild(metaTop);

      body.appendChild(el("h3", "project-title", project.name));
      if (isValidValue(project.subtitle)) {
        body.appendChild(el("p", "project-subtitle", project.subtitle));
      }
      body.appendChild(el("p", "project-desc", project.shortDescription));

      var techList = el("ul", "tech-list");
      project.technologies.slice(0, 5).forEach(function (tech) {
        techList.appendChild(el("li", "tech-pill", tech));
      });
      if (project.technologies.length > 5) {
        techList.appendChild(el("li", "tech-pill", "+" + (project.technologies.length - 5) + " more"));
      }
      body.appendChild(techList);

      var footer = el("div", "project-footer");
      var inspectBtn = el("button", "btn btn-secondary btn-sm", "Inspect Details");
      inspectBtn.type = "button";
      inspectBtn.addEventListener("click", function (event) {
        openProjectModal(project, event.currentTarget);
      });
      footer.appendChild(inspectBtn);

      var linksWrap = el("div", "project-links");
      if (isSafeHttpUrl(project.githubUrl)) {
        var repoLink = el("a", "text-link", "GitHub");
        repoLink.href = project.githubUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        linksWrap.appendChild(repoLink);
      }
      if (isSafeHttpUrl(project.liveUrl)) {
        var liveLink = el("a", "text-link", "Live Demo");
        liveLink.href = project.liveUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        linksWrap.appendChild(liveLink);
      }
      footer.appendChild(linksWrap);

      body.appendChild(footer);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function openProjectModal(project, triggerEl) {
    state.lastFocusedElement = triggerEl || document.activeElement;

    document.getElementById("modal-project-category").textContent =
      project.category + " · " + project.status;
    document.getElementById("modal-project-title").textContent = project.name;
    document.getElementById("modal-project-subtitle").textContent =
      project.subtitle || project.shortDescription;

    var body = document.getElementById("project-modal-body");
    body.innerHTML = "";

    body.appendChild(createProjectPreviewMedia(project, true));

    if (isValidValue(project.implementationNote)) {
      body.appendChild(el("div", "modal-note", project.implementationNote));
    }

    var problemBlock = el("div");
    problemBlock.appendChild(el("h3", "modal-section-heading", "Problem Statement"));
    problemBlock.appendChild(el("p", "modal-text", project.problemStatement));
    body.appendChild(problemBlock);

    var solutionBlock = el("div");
    solutionBlock.appendChild(el("h3", "modal-section-heading", "Proposed Solution"));
    solutionBlock.appendChild(el("p", "modal-text", project.proposedSolution));
    body.appendChild(solutionBlock);

    // Features (supports unified list OR implemented vs proposed separation)
    if (Array.isArray(project.implementedFeatures) && project.implementedFeatures.length > 0) {
      var implBlock = el("div");
      implBlock.appendChild(el("h3", "modal-section-heading", "Implemented Core Functionality"));
      var implList = el("ul", "modal-list");
      project.implementedFeatures.forEach(function (feat) {
        implList.appendChild(el("li", "", feat));
      });
      implBlock.appendChild(implList);
      body.appendChild(implBlock);
    }

    if (Array.isArray(project.proposedFeatures) && project.proposedFeatures.length > 0) {
      var propBlock = el("div");
      propBlock.appendChild(el("h3", "modal-section-heading", "Proposed / Architectural Security Controls"));
      var propList = el("ul", "modal-list");
      project.proposedFeatures.forEach(function (feat) {
        propList.appendChild(el("li", "", feat));
      });
      propBlock.appendChild(propList);
      body.appendChild(propBlock);
    }

    if (Array.isArray(project.features) && project.features.length > 0) {
      var featBlock = el("div");
      featBlock.appendChild(el("h3", "modal-section-heading", "Key Features"));
      var featList = el("ul", "modal-list");
      project.features.forEach(function (feat) {
        featList.appendChild(el("li", "", feat));
      });
      featBlock.appendChild(featList);
      body.appendChild(featBlock);
    }

    var techBlock = el("div");
    techBlock.appendChild(el("h3", "modal-section-heading", "Technology Stack"));
    var techList = el("ul", "tech-list");
    project.technologies.forEach(function (tech) {
      techList.appendChild(el("li", "tech-pill", tech));
    });
    techBlock.appendChild(techList);
    body.appendChild(techBlock);

    var linksRow = el("div", "modal-links-row");
    var hasLinks = false;
    if (isSafeHttpUrl(project.githubUrl)) {
      linksRow.appendChild(createExternalSocialLink("GitHub Repository", project.githubUrl, "btn btn-secondary btn-sm"));
      hasLinks = true;
    }
    if (isSafeHttpUrl(project.liveUrl)) {
      linksRow.appendChild(createExternalSocialLink("Live Demonstration", project.liveUrl, "btn btn-primary btn-sm"));
      hasLinks = true;
    }
    if (!hasLinks) {
      linksRow.appendChild(
        el(
          "span",
          "modal-text",
          "Repository and live demonstration links are not published yet; configure githubUrl / liveUrl in js/data.js when available."
        )
      );
    }
    body.appendChild(linksRow);

    showModal(document.getElementById("project-modal"), document.getElementById("project-modal-close"));
  }

  /* --------------------------------------------------------------------------
     Skills, Research, Beyond Code, Gallery & Achievements
     -------------------------------------------------------------------------- */

  function renderSkills() {
    var grid = document.getElementById("skills-grid");
    grid.innerHTML = "";
    data.skills.forEach(function (group) {
      var card = el("article", "skill-card reveal");
      card.appendChild(el("h3", "skill-card-title", group.category));
      var list = el("ul", "skill-items");
      group.items.forEach(function (item) {
        list.appendChild(el("li", "skill-chip", item));
      });
      card.appendChild(list);
      grid.appendChild(card);
    });
  }

  function renderResearch() {
    var grid = document.getElementById("research-grid");
    grid.innerHTML = "";
    data.research.forEach(function (topic) {
      var card = el("article", "research-card reveal");
      card.appendChild(el("span", "research-area", topic.area));
      card.appendChild(el("h3", "research-title", topic.title));
      card.appendChild(el("p", "research-summary", topic.summary));
      grid.appendChild(card);
    });
  }

  function renderBeyondCode() {
    document.getElementById("beyond-intro").textContent = data.beyondCode.intro;

    var interestsGrid = document.getElementById("beyond-interests-grid");
    interestsGrid.innerHTML = "";
    data.beyondCode.interests.forEach(function (interest) {
      var card = el("article", "interest-card reveal");
      card.appendChild(el("h3", "interest-title", interest.title));
      card.appendChild(el("p", "interest-desc", interest.description));
      interestsGrid.appendChild(card);
    });

    var galleryGrid = document.getElementById("photography-grid");
    galleryGrid.innerHTML = "";
    data.beyondCode.gallery.forEach(function (item, idx) {
      var card = el("button", "photo-card");
      card.type = "button";
      card.setAttribute("aria-label", "Preview " + item.title);

      var placeholder = el("div", "photo-placeholder");
      placeholder.appendChild(createSvgIcon("M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"));
      placeholder.appendChild(el("span", "placeholder-caption", item.caption || "Gallery slot ready"));

      if (isValidValue(item.src)) {
        var img = document.createElement("img");
        img.className = "photo-thumb";
        img.src = item.src;
        img.alt = item.title;
        img.loading = "lazy";
        img.addEventListener("error", function () {
          img.remove();
          placeholder.hidden = false;
        });
        placeholder.hidden = true;
        card.appendChild(img);
      }

      card.appendChild(placeholder);

      var meta = el("div", "photo-meta");
      meta.appendChild(el("span", "photo-title", item.title));
      meta.appendChild(el("span", "photo-category", item.category));
      card.appendChild(meta);

      card.addEventListener("click", function (event) {
        openGalleryModal(idx, event.currentTarget);
      });

      galleryGrid.appendChild(card);
    });
  }

  function openGalleryModal(index, triggerEl) {
    var items = data.beyondCode.gallery;
    if (!items || items.length === 0) return;

    if (triggerEl) {
      state.lastFocusedElement = triggerEl;
    }

    state.activeGalleryIndex = (index + items.length) % items.length;
    var item = items[state.activeGalleryIndex];

    document.getElementById("gallery-modal-category").textContent = item.category;
    document.getElementById("gallery-modal-title").textContent = item.title;
    document.getElementById("gallery-counter").textContent =
      state.activeGalleryIndex + 1 + " / " + items.length;

    var body = document.getElementById("gallery-modal-body");
    body.innerHTML = "";

    var placeholder = el("div", "photo-placeholder");
    placeholder.appendChild(createSvgIcon("M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"));
    placeholder.appendChild(
      el(
        "span",
        "placeholder-caption",
        "Add real photography to assets/images/photography/ and set its path in js/data.js."
      )
    );

    if (isValidValue(item.src)) {
      var img = document.createElement("img");
      img.className = "gallery-full-img";
      img.src = item.src;
      img.alt = item.title;
      img.addEventListener("error", function () {
        img.remove();
        placeholder.hidden = false;
      });
      placeholder.hidden = true;
      body.appendChild(img);
    }

    body.appendChild(placeholder);
    if (isValidValue(item.caption)) {
      body.appendChild(el("p", "gallery-modal-caption", item.caption));
    }

    var modal = document.getElementById("gallery-modal");
    if (modal.hidden) {
      showModal(modal, document.getElementById("gallery-modal-close"));
    }
  }

  function renderAchievements() {
    var section = document.getElementById("achievements");
    var navItem = document.getElementById("nav-achievements-item");
    var mobileNavItem = document.getElementById("mobile-nav-achievements-item");
    var contactEyebrow = document.getElementById("contact-eyebrow");

    var items = Array.isArray(data.achievements) ? data.achievements : [];
    if (items.length === 0) {
      section.hidden = true;
      navItem.hidden = true;
      mobileNavItem.hidden = true;
      contactEyebrow.textContent = "06 / Connect";
      return;
    }

    section.hidden = false;
    navItem.hidden = false;
    mobileNavItem.hidden = false;
    contactEyebrow.textContent = "07 / Connect";

    var grid = document.getElementById("achievements-grid");
    grid.innerHTML = "";
    items.forEach(function (entry) {
      var card = el("article", "achievement-card reveal");
      if (isValidValue(entry.date)) {
        card.appendChild(el("span", "achievement-date", entry.date));
      }
      card.appendChild(el("h3", "achievement-title", entry.title));
      if (isValidValue(entry.issuer)) {
        card.appendChild(el("p", "achievement-issuer", entry.issuer));
      }
      if (isValidValue(entry.description)) {
        card.appendChild(el("p", "achievement-desc", entry.description));
      }
      if (isSafeHttpUrl(entry.credentialUrl)) {
        card.appendChild(createExternalSocialLink("Verify Credential", entry.credentialUrl, "social-pill"));
      }
      grid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Contact Section
     -------------------------------------------------------------------------- */

  function renderContact() {
    var panel = document.getElementById("contact-panel");
    panel.innerHTML = "";

    var actions = el("div", "contact-actions");
    var configuredCount = 0;

    if (isValidValue(data.contact.email)) {
      configuredCount += 1;
      var emailBtn = el("a", "btn btn-primary", data.contact.email);
      emailBtn.href = "mailto:" + data.contact.email;
      actions.appendChild(emailBtn);

      var copyBtn = el("button", "btn btn-secondary", "Copy Email");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", function () {
        copyText(data.contact.email);
      });
      actions.appendChild(copyBtn);
    }
    if (isValidValue(data.contact.phone)) {
    configuredCount += 1;

    var phoneBtn = el(
        "a",
        "btn btn-secondary",
        data.contact.phone
    );

    phoneBtn.href = "tel:" +
        data.contact.phone.replace(/[\s()-]/g, "");

    phoneBtn.prepend(
        createSvgIcon("M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.7 3.5a2 2 0 0 1-.57 2.11L8 10.59a16 16 0 0 0 6 6l1.26-1.24a2 2 0 0 1 2.11-.57l3.5.7A2 2 0 0 1 22 16.92z")
    );

    actions.appendChild(phoneBtn);
    }

    if (isSafeHttpUrl(data.contact.github)) {
      configuredCount += 1;
      actions.appendChild(createExternalSocialLink("GitHub", data.contact.github, "btn btn-secondary"));
    }

    if (isSafeHttpUrl(data.contact.linkedin)) {
      configuredCount += 1;
      actions.appendChild(createExternalSocialLink("LinkedIn", data.contact.linkedin, "btn btn-secondary"));
    }

    if (data.profile.resume && isValidValue(data.profile.resume.path)) {
      configuredCount += 1;
      var downloadBtn = el("button", "btn btn-secondary", "Download Resume");
      downloadBtn.type = "button";
      downloadBtn.addEventListener("click", function () {
        handleResumeAction("download");
      });
      actions.appendChild(downloadBtn);
    }

    if (configuredCount > 0) {
      panel.appendChild(actions);
    } else {
      var note = el("p", "contact-empty-note");
      note.appendChild(document.createTextNode("Direct contact links (email, GitHub, LinkedIn, and resume PDF) are hidden until configured in "));
      note.appendChild(el("code", "", "js/data.js"));
      note.appendChild(document.createTextNode("."));
      panel.appendChild(note);
    }
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(
        function () {
          showToast("Email copied to clipboard: " + value);
        },
        function () {
          fallbackCopy(value);
        }
      );
    } else {
      fallbackCopy(value);
    }
  }

  function fallbackCopy(value) {
    var temp = document.createElement("textarea");
    temp.value = value;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast("Email copied to clipboard: " + value);
    } catch (e) {
      showToast("Unable to copy automatically. Email: " + value);
    }
    temp.remove();
  }

  /* --------------------------------------------------------------------------
     Modal Lifecycle & Keyboard Navigation
     -------------------------------------------------------------------------- */

  function getFocusableElements(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function showModal(modalEl, focusTarget) {
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    if (focusTarget) {
      focusTarget.focus();
    }
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
      state.lastFocusedElement = null;
    }
  }

  function initModals() {
    var projectModal = document.getElementById("project-modal");
    var projectClose = document.getElementById("project-modal-close");
    var galleryModal = document.getElementById("gallery-modal");
    var galleryClose = document.getElementById("gallery-modal-close");

    projectClose.addEventListener("click", function () {
      closeModal(projectModal);
    });
    galleryClose.addEventListener("click", function () {
      closeModal(galleryModal);
    });

    projectModal.addEventListener("click", function (event) {
      if (event.target === projectModal) closeModal(projectModal);
    });
    galleryModal.addEventListener("click", function (event) {
      if (event.target === galleryModal) closeModal(galleryModal);
    });

    document.getElementById("gallery-prev-btn").addEventListener("click", function () {
      openGalleryModal(state.activeGalleryIndex - 1);
    });
    document.getElementById("gallery-next-btn").addEventListener("click", function () {
      openGalleryModal(state.activeGalleryIndex + 1);
    });

    document.addEventListener("keydown", function (event) {
      var activeModal = !projectModal.hidden
        ? projectModal
        : !galleryModal.hidden
        ? galleryModal
        : null;

      if (!activeModal) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal(activeModal);
        return;
      }

      if (activeModal === galleryModal) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          openGalleryModal(state.activeGalleryIndex - 1);
          return;
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          openGalleryModal(state.activeGalleryIndex + 1);
          return;
        }
      }

      if (event.key === "Tab") {
        var focusables = getFocusableElements(activeModal);
        if (focusables.length === 0) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     Navigation, Active Section Indicator, Scroll Reveal & Back-to-Top
     -------------------------------------------------------------------------- */

  function initMobileMenu() {
    var btn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-nav-drawer");
    if (!btn || !drawer) return;

    function setOpen(isOpen) {
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      drawer.hidden = !isOpen;
    }

    btn.addEventListener("click", function () {
      var currentlyOpen = btn.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function initActiveNavObserver() {
    var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
    var desktopLinks = Array.prototype.slice.call(document.querySelectorAll(".primary-nav .nav-link"));
    var mobileLinks = Array.prototype.slice.call(document.querySelectorAll(".mobile-nav-link"));

    function setActive(id) {
      desktopLinks.concat(mobileLinks).forEach(function (link) {
        var matches = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", matches);
        if (matches) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0
        }
      );

      sections.forEach(function (section) {
        if (!section.hidden) {
          observer.observe(section);
        }
      });
    }
  }

  function initScrollReveal() {
    var revealNodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    var reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealNodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  function initBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) return;

    function updateVisibility() {
      btn.hidden = window.scrollY < 420;
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    renderProfileAndHero();
    renderAbout();
    renderProjectFilters();
    renderProjectsGrid();
    renderSkills();
    renderResearch();
    renderBeyondCode();
    renderAchievements();
    renderContact();
    initModals();
    initMobileMenu();
    initActiveNavObserver();
    initScrollReveal();
    initBackToTop();
  });
})();
