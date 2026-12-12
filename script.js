<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
<!-- This site is hosted on Netlify. Anyone can build and deploy a site
     like this one for free: https://netlify.new/?utm_campaign=loops&utm_source=ai-legible&utm_medium=owned&utm_content=comment&utm_id=6f2e91bc-6678-4fc0-b499-85b84764c14f
     Netlify hosting facts for this site: static/SSR served via Netlify Edge. -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HAESAK — Portofolio Graphic Designer</title>
  <meta name="description" content="Saya Haesak, Graphic Designer yang berfokus menciptakan identitas visual, poster editorial, dan sistem kemasan yang kuat serta berkarakter." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
  <style>html.theme-pending body { opacity: 0; }</style>
  <script>
    document.documentElement.classList.add('theme-pending');
    setTimeout(function () { document.documentElement.classList.remove('theme-pending'); }, 600);
    window.__siteContentPromise = fetch(
      'https://kmrntoylduurgyxpjlhw.supabase.co/rest/v1/site_content?id=eq.main&select=data',
      {
        headers: {
          apikey: 'sb_publishable_vRcf7htQKQhgGwZkr8L6Fg_A_LNKYrF',
          Authorization: 'Bearer sb_publishable_vRcf7htQKQhgGwZkr8L6Fg_A_LNKYrF'
        }
      }
    )
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        var row = Array.isArray(rows) ? rows[0] : null;
        var data = row && row.data ? row.data : null;
        if (data && data.theme) {
          var t = data.theme;
          var root = document.documentElement;
          root.setAttribute('data-theme-mode', t.mode === 'light' ? 'light' : 'dark');
          if (t.bgPrimary) root.style.setProperty('--bg-primary', t.bgPrimary);
          if (t.textPrimary) root.style.setProperty('--text-primary', t.textPrimary);
          if (t.textSecondary) root.style.setProperty('--text-secondary', t.textSecondary);
          if (t.accent) root.style.setProperty('--accent', t.accent);
        }
        document.documentElement.classList.remove('theme-pending');
        return data;
      })
      .catch(function () {
        document.documentElement.classList.remove('theme-pending');
        return null;
      });
  </script>
</head>
<body>
  <!-- Sticky Editorial Header -->
  <header class="site-header">
    <div class="header-inner">
      <div class="nav-pill-wrap">
        <nav class="nav-pill" aria-label="Primary Navigation">
          <a href="#hero" class="nav-brand">
            <span class="nav-avatar">
              <img src="assets/nav-avatar.png" alt="Haesak avatar" />
            </span>
            <span class="nav-name">SAID DESIGN</span>
          </a>
          <button
            class="nav-toggle"
            id="navToggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="navDrawer"
          >
            <span class="hamburger-lines" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </nav>

        <!-- Dropdown Menu Drawer -->
        <div class="nav-drawer" id="navDrawer" aria-hidden="true">
          <a href="#hero" class="nav-drawer-link">Home</a>
          <a href="#showcase" class="nav-drawer-link">Showcase</a>
          <a href="#album" class="nav-drawer-link">Album</a>
          <a href="#contact" class="nav-drawer-link">Contact</a>
        </div>
      </div>

      <nav class="header-nav" aria-label="Header Navigation">
        <a href="#hero" class="header-link">Home</a>
        <a href="#showcase" class="header-link">Showcase</a>
        <a href="#album" class="header-link">Album</a>
        <a href="#contact" class="header-link">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="#contact" class="btn-pill btn-pill--orange btn-pill--header">
          <span class="btn-pill-circle" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span>Contact me</span>
        </a>
      </div>
    </div>
  </header>

  <main>
    <!-- 1. HERO SECTION -->
    <section class="hero" id="hero">
      <div class="hero-backdrop" aria-hidden="true">
        <div class="hero-glow"></div>
        <div class="hero-portrait-frame">
          <img src="assets/hero-portrait.png" alt="Haesak — Brand and UI/UX Designer" class="hero-portrait-img" />
          <div class="hero-portrait-vignette"></div>
        </div>
      </div>

      <div class="container hero-content">
        <div class="hero-top-grid">
          <div class="hero-left">
            <h1 class="hero-subtitle">
              Graphic Designer<br />
              &amp; Visual Identity<br />
              Specialist
            </h1>
            <div class="status-badge">
              <span>Ready for Collaboration</span>
            </div>
          </div>

          <div class="hero-right">
            <p class="hero-bio">
              Hi, I'm Haesak! A passionate<br />
              Graphic Designer dedicated<br />
              to crafting bold visual identities,<br />
              editorial posters, and tactile<br />
              packaging.
            </p>
            <a href="#album" class="btn-pill btn-pill--orange">
              <span class="btn-pill-circle" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <span>See my works</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Massive Hero Wordmark -->
      <div class="hero-wordmark-wrap" aria-hidden="true">
        <span class="hero-wordmark">DESIGNER</span>
      </div>
    </section>

    <!-- 2. DESIGN TOOLS LOGO MARQUEE STRIP -->
    <section class="logo-strip" aria-label="Design tools and software">
      <div class="logo-strip-inner reveal">
        <div class="logo-marquee">
          <div class="logo-group">
            <div class="brand-item">
              <img src="assets/logo-canva.png" alt="Canva logo" class="brand-logo-img brand-logo-img--rounded" />
              <span>Canva</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-figma.png" alt="Figma logo" class="brand-logo-img" />
              <span>Figma</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-pixellab.png" alt="Pixellab logo" class="brand-logo-img" />
              <span>Pixellab</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-ibispaint.png" alt="ibisPaint X logo" class="brand-logo-img brand-logo-img--rounded" />
              <span>ibisPaint X</span>
            </div>
            <div class="brand-item" aria-hidden="true">
              <img src="assets/logo-canva.png" alt="" class="brand-logo-img brand-logo-img--rounded" />
              <span>Canva</span>
            </div>
            <div class="brand-item" aria-hidden="true">
              <img src="assets/logo-figma.png" alt="" class="brand-logo-img" />
              <span>Figma</span>
            </div>
            <div class="brand-item" aria-hidden="true">
              <img src="assets/logo-pixellab.png" alt="" class="brand-logo-img" />
              <span>Pixellab</span>
            </div>
            <div class="brand-item" aria-hidden="true">
              <img src="assets/logo-ibispaint.png" alt="" class="brand-logo-img brand-logo-img--rounded" />
              <span>ibisPaint X</span>
            </div>
          </div>

          <div class="logo-group" aria-hidden="true">
            <div class="brand-item">
              <img src="assets/logo-canva.png" alt="" class="brand-logo-img brand-logo-img--rounded" />
              <span>Canva</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-figma.png" alt="" class="brand-logo-img" />
              <span>Figma</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-pixellab.png" alt="" class="brand-logo-img" />
              <span>Pixellab</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-ibispaint.png" alt="" class="brand-logo-img brand-logo-img--rounded" />
              <span>ibisPaint X</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-canva.png" alt="" class="brand-logo-img brand-logo-img--rounded" />
              <span>Canva</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-figma.png" alt="" class="brand-logo-img" />
              <span>Figma</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-pixellab.png" alt="" class="brand-logo-img" />
              <span>Pixellab</span>
            </div>
            <div class="brand-item">
              <img src="assets/logo-ibispaint.png" alt="" class="brand-logo-img brand-logo-img--rounded" />
              <span>ibisPaint X</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. RADIAL ARC SHOWCASE + EXCEPTIONAL CTA -->
    <section class="arc-showcase" id="showcase">
      <div class="arc-bg-lines" aria-hidden="true"></div>

      <div class="arc-stage">
        <div class="arc-cards" aria-label="Curated visual archive">
          <div class="arc-card arc-card--1"></div>
          <div class="arc-card arc-card--2"></div>
          <div class="arc-card arc-card--3"></div>
          <div class="arc-card arc-card--4"></div>
          <div class="arc-card arc-card--5"></div>
          <div class="arc-card arc-card--6"></div>
          <div class="arc-card arc-card--7"></div>
        </div>

        <div class="arc-center-cta reveal">
          <h2 class="section-heading section-heading--center">
            Mari Ciptakan Karya<br />yang Luar Biasa
          </h2>
          <p class="arc-subtext">
            Mari berkolaborasi membangun identitas visual yang kuat dan desain grafis yang berkesan.<br />
            Hubungi saya!
          </p>
          <a href="#contact" class="btn-pill btn-pill--orange">
            <span class="btn-pill-circle" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span>Hubungi Saya</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 5. GRAPHIC DESIGN WORKS ALBUM (3D COVERFLOW CAROUSEL) -->
    <section class="album" id="album">
      <div class="container">
        <div class="album-header-centered reveal">
          <span class="album-kicker">ALBUM PORTOFOLIO</span>
          <h2 class="section-heading section-heading--center">
            Karya Pilihan &amp; Album Desain
          </h2>
          <p class="section-copy section-copy--center">
            Kurasi arsip desain grafis meliputi identitas merek, tipografi poster editorial,<br />
            sistem kemasan, dan arahan visual untuk berbagai brand.
          </p>

          <div class="album-filters" role="tablist" aria-label="Filter karya desain grafis">
            <button type="button" class="album-filter-btn is-active" data-filter="branding" role="tab" aria-selected="true">Identitas Brand</button>
            <button type="button" class="album-filter-btn" data-filter="editorial" role="tab" aria-selected="false">Poster &amp; Editorial</button>
            <button type="button" class="album-filter-btn" data-filter="packaging" role="tab" aria-selected="false">Kemasan &amp; 3D</button>
            <a class='album-filter-btn album-filter-btn--outline' href='/album'>
              Lihat Detail &rarr;
            </a>
          </div>
        </div>

        <div class="album-carousel reveal" aria-roledescription="carousel" aria-label="Graphic design works album">
          <div class="album-stage" id="albumStage">
            <article
              class="album-card"
              tabindex="0"
              data-category-key="packaging"
              data-project="Monolith Audio Packaging"
              data-category="Packaging &amp; 3D · Visual Identity"
              data-year="2026"
              data-desc="Minimalist matte-black structural packaging and geometric grid system accented with bold crimson-orange edge lighting for an independent London audio hardware label."
            ></article>

            <article
              class="album-card"
              tabindex="0"
              data-category-key="branding"
              data-project="Solis Botanical Identity"
              data-category="Brand Identity · Art Direction"
              data-year="2026"
              data-desc="Warm terracotta visual universe, minimalist label typography, and botanical shadow art direction crafted for Solis skincare studio in London."
            ></article>

            <article
              class="album-card"
              tabindex="0"
              data-category-key="packaging"
              data-project="Obsidian Pulse 3D"
              data-category="Packaging &amp; 3D · Key Visual"
              data-year="2026"
              data-desc="Sculptural matte-black monolith key visual with glowing crimson-orange acrylic diffuser designed for an electronic exhibition launch."
            ></article>

            <article
              class="album-card"
              tabindex="0"
              data-category-key="packaging"
              data-project="Kuro Studio Hardware"
              data-category="Packaging &amp; 3D · Industrial Brand"
              data-year="2025"
              data-desc="High-contrast monochrome product direction, precision knurled dial graphics, and flagship launch key visuals for Kuro Studio Hardware."
            ></article>

            <article
              class="album-card"
              tabindex="0"
              data-category-key="editorial"
              data-project="Forma Spatial Pavilion"
              data-category="Poster &amp; Editorial · Exhibition"
              data-year="2025"
              data-desc="Architectural exhibition identity, sculptural spatial posters, and warm burnt-orange wayfinding typography for Forma Gallery."
            ></article>

            <article
              class="album-card"
              tabindex="0"
              data-category-key="branding"
              data-project="Aether Tactile Brandbook"
              data-category="Brand Identity · Digital System"
              data-year="2026"
              data-desc="Complete visual identity guidelines, warm coral color system, and editorial digital brandbook designed for Aether Creative Studio."
            ></article>

            <article
              class="album-card"
              tabindex="0"
              data-category-key="editorial"
              data-project="Kinetic Orange Capsule"
              data-category="Poster &amp; Editorial · Campaign"
              data-year="2025"
              data-desc="Editorial streetwear lookbook, oversized poster typography, and vibrant tangerine campaign direction for Kinetic London."
            ></article>
          </div>

          <div class="album-controls">
            <button type="button" class="album-nav-btn" id="albumPrevBtn" aria-label="Previous artwork">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <button type="button" class="album-nav-btn" id="albumNextBtn" aria-label="Next artwork">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div class="album-story-note reveal">
          <h3 class="album-story-title">Setiap Karya Punya Cerita</h3>
          <p class="album-story-copy">
            Di balik setiap desain, ada ide, proses, dan kreativitas yang membentuk sebuah cerita visual.
          </p>
        </div>
      </div>
    </section>
  </main>

  <!-- Contact & Social Media Footer -->
  <footer class="site-footer" id="contact">
    <div class="container container--narrow">
      <div class="footer-grid reveal">
        <div class="footer-col-brand">
          <a href="#hero" class="footer-logo">
            <span class="nav-avatar">
              <img src="assets/nav-avatar.png" alt="Haesak avatar" />
            </span>
            <span class="footer-logo-text">SAID DESIGN</span>
          </a>
          <p class="footer-tagline">
            Graphic Designer &amp; Spesialis Identitas Visual yang merancang branding berkarakter, poster editorial, dan sistem kemasan modern.
          </p>
          <div class="footer-status">
            <span class="footer-dot" aria-hidden="true"></span>
            <span>Terbuka untuk Kolaborasi</span>
          </div>
        </div>

        <div class="footer-col-contact">
          <h3 class="footer-heading">Kontak Langsung</h3>
          <ul class="footer-contact-list">
            <li>
              <span class="footer-meta-label">WhatsApp</span>
              <a href="https://wa.me/6285850227317" target="_blank" rel="noopener noreferrer" class="footer-contact-value footer-contact-value--accent">
                085850227317 &nearr;
              </a>
            </li>
            <li>
              <span class="footer-meta-label">Email</span>
              <a href="mailto:muhammadsaidromadhon77@gmail.com" class="footer-contact-value">
                muhammadsaidromadhon77@gmail.com
              </a>
            </li>
            <li>
              <span class="footer-meta-label">Lokasi</span>
              <span class="footer-contact-value">Indonesia &middot; Remote ke Seluruh Dunia</span>
            </li>
          </ul>
        </div>

        <div class="footer-col-social">
          <h3 class="footer-heading">Media Sosial</h3>
          <div class="footer-social-grid">
            <a href="https://www.instagram.com/said_dsg" target="_blank" rel="noopener noreferrer" class="social-link-row">
              <span class="social-link-left">
                <span class="social-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span class="social-link-text">
                  <strong>Instagram</strong>
                  <span>@said_dsg</span>
                </span>
              </span>
              <span class="social-arrow" aria-hidden="true">&nearr;</span>
            </a>

            <a href="https://pin.it/2GGBsMn9S" target="_blank" rel="noopener noreferrer" class="social-link-row">
              <span class="social-link-left">
                <span class="social-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.5 19.5l2-7.5" />
                    <path d="M10.5 14.5c2.5 1 5.5-.5 5.5-3.5a3.5 3.5 0 0 0-7-.5c0 1.5.7 2.5 1.5 3" />
                  </svg>
                </span>
                <span class="social-link-text">
                  <strong>Pinterest</strong>
                  <span>pin.it/2GGBsMn9S</span>
                </span>
              </span>
              <span class="social-arrow" aria-hidden="true">&nearr;</span>
            </a>

            <a href="https://vm.tiktok.com/ZS95KgWrveFJA-cKaFq/" target="_blank" rel="noopener noreferrer" class="social-link-row">
              <span class="social-link-left">
                <span class="social-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </span>
                <span class="social-link-text">
                  <strong>TikTok</strong>
                  <span>TikTok</span>
                </span>
              </span>
              <span class="social-arrow" aria-hidden="true">&nearr;</span>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-brand">
          <span>HAESAK &copy; 2026 &mdash; Portofolio Graphic Designer</span>
        </div>
        <div class="footer-links">
          <a href="#hero">Beranda</a>
          <a href="#showcase">Karya</a>
          <a href="#album">Album</a>
          <a href='/admin'>Admin</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Project Detail Lightbox Modal -->
  <div class="modal-backdrop" id="projectModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="projectModalTitle">
    <div class="modal-card modal-card--project">
      <button type="button" class="modal-close" data-close-modal aria-label="Close project preview">&times;</button>
      <div class="project-modal-image-wrap">
        <img id="projectModalImg" src="" alt="" />
      </div>
      <div class="project-modal-body">
        <div class="project-modal-meta">
          <span id="projectModalCategory"></span>
          <span id="projectModalYear"></span>
        </div>
        <h3 id="projectModalTitle"></h3>
        <p id="projectModalDesc"></p>
      </div>
    </div>
  </div>

  <!-- Contact Modal -->
  <div class="modal-backdrop" id="contactModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="contactModalTitle">
    <div class="modal-card">
      <button type="button" class="modal-close" data-close-modal aria-label="Close contact dialog">&times;</button>
      <span class="plan-label">GET IN TOUCH</span>
      <h3 id="contactModalTitle" class="modal-heading">Let's Start Your Project</h3>
      <p class="modal-sub">Tell me about your brand or digital product, and I'll reply within 24 hours.</p>

      <form id="contactForm" class="contact-form">
        <div class="form-group">
          <label for="contactPlan">Selected Package</label>
          <input type="text" id="contactPlan" name="plan" readonly value="General Inquiry" />
        </div>
        <div class="form-group">
          <label for="contactName">Your Name</label>
          <input type="text" id="contactName" name="name" placeholder="Alex Morgan" required />
        </div>
        <div class="form-group">
          <label for="contactEmail">Email Address</label>
          <input type="email" id="contactEmail" name="email" placeholder="alex@company.com" required />
        </div>
        <div class="form-group">
          <label for="contactMessage">Project Details</label>
          <textarea id="contactMessage" name="message" rows="3" placeholder="Tell me about your timeline, goals, and vision..." required></textarea>
        </div>
        <button type="submit" class="btn-pill btn-pill--orange btn-pill--full">
          <span class="btn-pill-circle" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span>Send inquiry</span>
        </button>
      </form>

      <div id="contactSuccess" class="contact-success" hidden>
        <div class="success-badge">✓</div>
        <h4>Message Sent!</h4>
        <p>Thanks for reaching out. Haesak will review your brief and respond shortly.</p>
      </div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <script src="supabase-config.js"></script>
  <script src="script.js"></script>
</body>
</html>
