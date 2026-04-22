$(document).ready(function () {

  // ===== LOAD PROFILE DATA =====
  $.getJSON("data/profile.json", function (data) {

    // Hero
    $("#hero-name").text(data.name);
    $("#hero-role").text(data.role);
    $("#about-text").text(data.about);

    // Skills
    let skillsHTML = "";
    data.skills.forEach(skill => {
      skillsHTML += `
        <div class="skill-bar-wrap fade-in-up">
          <div class="skill-header">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-pct">${skill.level}%</span>
          </div>
          <div class="skill-track">
            <div class="skill-fill" data-width="${skill.level}"></div>
          </div>
        </div>`;
    });
    $("#skills-container").html(skillsHTML);

    // Projects
    let projHTML = "";
    data.projects.forEach((p, i) => {
      const num = String(i + 1).padStart(2, "0");
      const isExternal = p.link && p.link !== "#";
      const tagsHTML = p.tech.map(t => `<span class="proj-tag">${t}</span>`).join("");
      const linkHTML = isExternal
        ? `<a href="${p.link}" class="project-link" target="_blank" rel="noopener">View on GitHub &rarr;</a>`
        : `<span class="project-link" style="opacity:0.4; cursor:default;">Coming Soon</span>`;

      projHTML += `
        <div class="col-md-6 col-lg-4 mb-4 fade-in-up">
          <div class="project-card">
            <div class="project-number">${num}</div>
            <div class="project-title">${p.title}</div>
            <p class="project-desc">${p.desc}</p>
            <div class="project-tags">${tagsHTML}</div>
            ${linkHTML}
          </div>
        </div>`;
    });
    $("#projects-container").html(projHTML);
    initScrollAnimations();
  });

  // ===== LOAD CERTIFICATES =====
  $.getJSON("data/certificates.json", function (data) {
    const byOrg = new Map();
    data.forEach((cert) => {
      const org = (cert.org || "Other").trim();
      if (!byOrg.has(org)) byOrg.set(org, []);
      byOrg.get(org).push(cert);
    });

    let certHTML = "";
    for (const [org, certs] of byOrg.entries()) {
      const itemsHTML = certs.map((cert) => `
        <div class="cert-card">
          <div class="cert-icon">${cert.icon}</div>
          <div>
            <div class="cert-name">${cert.name}</div>
          </div>
        </div>
      `).join("");

      certHTML += `
        <div class="cert-org-box fade-in-up">
          <div class="cert-org-header">${org}</div>
          <div class="cert-org-grid">
            ${itemsHTML}
          </div>
        </div>
      `;
    }

    $("#cert-grid").html(certHTML);
    initScrollAnimations();
  });

  // ===== SKILL BAR ANIMATION (IntersectionObserver) =====
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $(entry.target).find(".skill-fill").each(function () {
          const w = $(this).data("width");
          $(this).css("width", w + "%");
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const skillSection = document.getElementById("skills-section");
  if (skillSection) skillObserver.observe(skillSection);

  // ===== SCROLL ANIMATIONS =====
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".fade-in-up").forEach(el => observer.observe(el));
  }

  initScrollAnimations();

  // ===== NAVBAR SCROLL EFFECT =====
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 50) {
      $(".navbar").css("padding", "8px 0");
    } else {
      $(".navbar").css("padding", "14px 0");
    }
  });

  // ===== SMOOTH SCROLL =====
  $('a[href^="#"]').on("click", function (e) {
    const target = $(this.getAttribute("href"));
    if (target.length) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: target.offset().top - 70 }, 600, "swing");
    }
  });

   // ===== TYPED EFFECT FOR HERO =====
  const roles = [
    "CSE Student",
    "Building logic, shaping innovation."
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeRole() {
    const current = roles[roleIndex];
    const el = document.getElementById("typed-role");
    if (!el) return;

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => { isDeleting = true; typeRole(); }, 1800);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeRole, isDeleting ? 60 : 100);
  }

  setTimeout(typeRole, 1000);
});
