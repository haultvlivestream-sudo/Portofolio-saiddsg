document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Floating Pill Hamburger Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navDrawer = document.getElementById('navDrawer');

  const closeDrawer = () => {
    if (!navToggle || !navDrawer) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navDrawer.setAttribute('aria-hidden', 'true');
    navDrawer.classList.remove('is-open');
  };

  const toggleDrawer = () => {
    if (!navToggle || !navDrawer) return;
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navDrawer.setAttribute('aria-hidden', String(isOpen));
    navDrawer.classList.toggle('is-open', !isOpen);
  };

  if (navToggle && navDrawer) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDrawer();
    });

    navDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', closeDrawer);
    });

    document.addEventListener('click', (e) => {
      if (!navDrawer.contains(e.target) && !navToggle.contains(e.target)) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Modals (Project Lightbox & Contact Form)
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('projectModal');
  const contactModal = document.getElementById('contactModal');
  const contactPlanInput = document.getElementById('contactPlan');
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    [projectModal, contactModal].forEach((modal) => {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  };

  /* ------------------------------------------------------------------------
     2A. Admin CMS Sync (reads saved changes from Supabase)
     ------------------------------------------------------------------------ */
  const getSocialIconSvg = (platform = '') => {
    const key = platform.toLowerCase();
    if (key.includes('instagram')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>`;
    }
    if (key.includes('behance')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h5.5a2.5 2.5 0 0 1 0 5H3V7z" /><path d="M3 12h6a2.5 2.5 0 0 1 0 5H3v-5z" /><path d="M15 9h5" /><path d="M21 14a3.5 3.5 0 1 1-1-2.5H14.5" /></svg>`;
    }
    if (key.includes('tiktok')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>`;
    }
    if (key.includes('linkedin')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" /></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>`;
  };

  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const linesToHtml = (text = '') =>
    escapeHtml(text).replace(/\r?\n/g, '<br />');

  // === TAMBAHAN SAID_DSG: menimpa data lama dari database. Hapus blok ini agar /admin berlaku penuh. ===
  const applyOwnerOverrides = (data) => {
    const rename = (val) => {
      if (typeof val === 'string') {
        // link dan path gambar tidak diubah
        return /^(https?:|data:|mailto:|assets\/|\/)/i.test(val) ? val : val.replace(/haesak/gi, 'SAID_DSG');
      }
      if (val && typeof val === 'object') Object.keys(val).forEach((k) => { val[k] = rename(val[k]); });
      return val;
    };
    if (data.footer) {
      data.footer.email = 'muhammadsaidromadhon77@gmail.com';
      data.footer.copyright = 'SAID_DSG \u00a9 2026 \u2014 Portofolio Graphic Designer';
      if (Array.isArray(data.footer.socials)) {
        const others = data.footer.socials.filter(
          (s) => !/instagram|tiktok|behance|pinterest/i.test((s && s.platform) || '')
        );
        data.footer.socials = [
          { platform: 'Instagram', handle: '@said_dsg', url: 'https://www.instagram.com/said_dsg' },
          { platform: 'Pinterest', handle: 'pin.it/2GGBsMn9S', url: 'https://pin.it/2GGBsMn9S' },
          { platform: 'TikTok', handle: 'Lihat profil TikTok', url: 'https://vm.tiktok.com/ZS95KgWrveFJA-cKaFq/' },
          ...others
        ];
      }
    }
    if (data.hero) data.hero.brandName = 'SAID_DSG';
    if (data.theme) data.theme.accent = '#3b82f6';
    if (data.footer) {
      data.footer.whatsapp = '085850227317';
      data.footer.whatsappUrl = 'https://wa.me/6285850227317';
      data.footer.location = 'Bangil, Pasuruan - Jawa Timur - Indonesia';
    }
    if (data.hero) { delete data.hero.portraitSrc; delete data.hero.avatarSrc; }
    const saved = Array.isArray(data.tools) ? data.tools : [];
    data.tools = [
      { name: 'PixelLab', key: 'pixellab', iconSrc: 'assets/logo-pixellab.png', rounded: false },
      { name: 'CapCut', key: 'capcut', iconSrc: 'logo-capcut.webp' },
      { name: 'Ibis Paint X', key: 'ibis', iconSrc: 'assets/logo-ibispaint.png' }
    ].map((tool) => {
      const old = saved.find((t) => ((t && t.name) || '').toLowerCase().replace(/\s/g, '').includes(tool.key));
      return tool.key !== 'capcut' && old && old.iconSrc ? { ...tool, iconSrc: old.iconSrc, rounded: old.rounded } : tool;
    });
    rename(data);
  };

  const applyAdminCms = (data) => {
    if (!data || typeof data !== 'object' || Object.keys(data).length === 0) return;
    applyOwnerOverrides(data);

    // 1. Hero & Profile
    if (data.hero) {
      if (data.hero.brandName) {
        document.querySelectorAll('.nav-name, .footer-logo-text').forEach((el) => {
          el.textContent = data.hero.brandName;
        });
      }
      if (data.hero.avatarSrc) {
        document.querySelectorAll('.nav-avatar img').forEach((img) => {
          img.src = data.hero.avatarSrc;
        });
      }
      if (data.hero.portraitSrc) {
        const portrait = document.querySelector('.hero-portrait-img');
        if (portrait) portrait.src = data.hero.portraitSrc;
      }
      if (data.hero.statusText) {
        const badgeText = document.querySelector('.status-badge span:last-child') || document.querySelector('.status-badge');
        if (badgeText) {
          badgeText.textContent =
            data.hero.statusText === 'Available for Work'
              ? 'Ready for Collaboration'
              : data.hero.statusText;
        }
      }
      if (data.hero.subtitle) {
        const sub = document.querySelector('.hero-subtitle');
        if (sub) sub.innerHTML = linesToHtml(data.hero.subtitle);
      }
      if (data.hero.bio) {
        const bio = document.querySelector('.hero-bio');
        if (bio) bio.innerHTML = linesToHtml(data.hero.bio);
      }
      if (data.hero.ctaText) {
        const cta = document.querySelector('.hero-right .btn-pill span:last-child');
        if (cta) cta.textContent = data.hero.ctaText;
      }
      if (data.hero.wordmark) {
        const wm = document.querySelector('.hero-wordmark');
        if (wm) wm.textContent = data.hero.wordmark;
      }
    }

    // 1B. Design Tools Software Marquee
    if (Array.isArray(data.tools)) {
      const logoStrip = document.querySelector('.logo-strip');
      const marquee = document.querySelector('.logo-marquee');
      if (logoStrip && marquee) {
        if (!data.tools.length) {
          logoStrip.style.display = 'none';
        } else {
          logoStrip.style.display = '';
          marquee.innerHTML = '';
          const repeatCount = Math.max(1, Math.ceil(8 / data.tools.length));

          const buildGroup = (isDuplicateGroup) => {
            const group = document.createElement('div');
            group.className = 'logo-group';
            if (isDuplicateGroup) group.setAttribute('aria-hidden', 'true');

            for (let r = 0; r < repeatCount; r += 1) {
              data.tools.forEach((tool) => {
                const item = document.createElement('div');
                item.className = 'brand-item';
                if (isDuplicateGroup || r > 0) item.setAttribute('aria-hidden', 'true');

                if (tool.iconSrc) {
                  const img = document.createElement('img');
                  img.src = tool.iconSrc;
                  img.alt = !isDuplicateGroup && r === 0 ? `${tool.name || ''} logo` : '';
                  img.className = `brand-logo-img${tool.rounded !== false ? ' brand-logo-img--rounded' : ''}`;
                  item.appendChild(img);
                }

                const span = document.createElement('span');
                span.textContent = tool.name || '';
                item.appendChild(span);
                group.appendChild(item);
              });
            }
            return group;
          };

          marquee.appendChild(buildGroup(false));
          marquee.appendChild(buildGroup(true));
        }
      }
    }

    // 2. Showcase Section & Arc Cards
    if (data.showcase) {
      const showcaseHeading = document.querySelector('#showcase .section-heading');
      if (showcaseHeading && data.showcase.heading) {
        showcaseHeading.innerHTML = linesToHtml(data.showcase.heading);
      }
      const showcaseSub = document.querySelector('#showcase .arc-subtext');
      if (showcaseSub && data.showcase.subtext) {
        showcaseSub.innerHTML = linesToHtml(data.showcase.subtext);
      }
      const showcaseCta = document.querySelector('#showcase .btn-pill span:last-child');
      if (showcaseCta && data.showcase.ctaText) {
        showcaseCta.textContent = data.showcase.ctaText;
      }

      const arcWrap = document.querySelector('.arc-cards');
      if (arcWrap && Array.isArray(data.showcase.cards)) {
        const DEFAULT_ORANGE = 'linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)';
        arcWrap.innerHTML = '';
        data.showcase.cards.forEach((card, index) => {
          const el = document.createElement('div');
          el.className = `arc-card arc-card--${Math.min(index + 1, 7)}`;
          if (card.color && card.color !== DEFAULT_ORANGE) el.style.background = card.color;
          if (card.imageSrc) {
            const img = document.createElement('img');
            img.src = card.imageSrc;
            img.alt = card.title || '';
            img.loading = 'lazy';
            el.appendChild(img);
          }
          arcWrap.appendChild(el);
        });
      }
    }

    // 3. Album & Archive Works
    if (data.album) {
      const kicker = document.querySelector('#album .album-kicker');
      if (kicker && data.album.kicker) kicker.textContent = data.album.kicker;

      const heading = document.querySelector('#album .section-heading');
      if (heading && data.album.heading) heading.textContent = data.album.heading;

      const copy = document.querySelector('#album .section-copy');
      if (copy && data.album.subtext) copy.innerHTML = linesToHtml(data.album.subtext);

      const storyTitle = document.querySelector('.album-story-title');
      if (storyTitle && data.album.storyTitle) storyTitle.textContent = data.album.storyTitle;

      const storyCopy = document.querySelector('.album-story-copy');
      if (storyCopy && data.album.storyCopy) storyCopy.innerHTML = linesToHtml(data.album.storyCopy);

      if (Array.isArray(data.album.categories)) {
        document.querySelectorAll('.album-filters').forEach((filterWrap) => {
          const detailLink = filterWrap.querySelector('.album-filter-btn--outline');
          filterWrap.innerHTML = '';

          data.album.categories.forEach((cat, idx) => {
            const isFirst = idx === 0;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `album-filter-btn${isFirst ? ' is-active' : ''}`;
            btn.dataset.filter = cat.key;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', String(isFirst));
            btn.textContent = cat.label;
            filterWrap.appendChild(btn);
          });

          if (detailLink) filterWrap.appendChild(detailLink);
        });
      }

      if (Array.isArray(data.album.works)) {
        const stage = document.getElementById('albumStage');
        if (stage) {
          stage.innerHTML = '';
          data.album.works.forEach((work) => {
            const art = document.createElement('article');
            art.className = 'album-card';
            art.tabIndex = 0;
            art.dataset.categoryKey = work.categoryKey || 'branding';
            const ratio = work.ratio || '4 / 5';
            art.dataset.ratio = ratio;
            art.style.aspectRatio = ratio;
            if (ratio === '16 / 9') art.style.width = 'min(420px, 88vw)';
            if (work.imageSrc) {
              const img = document.createElement('img');
              img.src = work.imageSrc;
              img.alt = '';
              img.loading = 'lazy';
              art.appendChild(img);
            }
            stage.appendChild(art);
          });
        }

        const grid = document.getElementById('archiveGrid');
        if (grid) {
          grid.innerHTML = '';
          data.album.works.forEach((work) => {
            const art = document.createElement('article');
            art.className = 'archive-card reveal is-visible';
            art.tabIndex = 0;
            art.dataset.categoryKey = work.categoryKey || 'branding';
            art.style.aspectRatio = work.ratio || '4 / 5';
            if (work.imageSrc) {
              const img = document.createElement('img');
              img.src = work.imageSrc;
              img.alt = '';
              img.loading = 'lazy';
              art.appendChild(img);
            }
            grid.appendChild(art);
          });

          const countEl = document.getElementById('archiveCount');
          if (countEl) {
            countEl.textContent = `Menampilkan ${data.album.works.length} karya`;
          }
        }
      }
    }

    // 4. Footer & Contact
    if (data.footer) {
      const tagline = document.querySelector('.footer-tagline');
      if (tagline && data.footer.tagline) tagline.textContent = data.footer.tagline;

      const fStatus = document.querySelector('.footer-status span:last-child');
      if (fStatus && data.footer.statusText) fStatus.textContent = data.footer.statusText;

      const contactItems = document.querySelectorAll('.footer-contact-list li');
      if (contactItems[0] && data.footer.whatsapp) {
        const waLink = contactItems[0].querySelector('a');
        if (waLink) {
          waLink.textContent = `${data.footer.whatsapp} \u2197`;
          if (data.footer.whatsappUrl) waLink.href = data.footer.whatsappUrl;
        }
      }
      if (contactItems[1] && data.footer.email) {
        const mailLink = contactItems[1].querySelector('a');
        if (mailLink) {
          mailLink.textContent = data.footer.email;
          mailLink.href = `mailto:${data.footer.email}`;
        }
      }
      if (contactItems[2] && data.footer.location) {
        const locSpan = contactItems[2].querySelector('.footer-contact-value');
        if (locSpan) locSpan.textContent = data.footer.location;
      }

      const socialGrid = document.querySelector('.footer-social-grid');
      if (socialGrid && Array.isArray(data.footer.socials)) {
        socialGrid.innerHTML = '';
        data.footer.socials.forEach((soc) => {
          const a = document.createElement('a');
          a.href = soc.url || '#';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.className = 'social-link-row';
          a.innerHTML = `
            <span class="social-link-left">
              <span class="social-icon-box" aria-hidden="true">${getSocialIconSvg(soc.platform)}</span>
              <span class="social-link-text">
                <strong>${escapeHtml(soc.platform)}</strong>
                <span>${escapeHtml(soc.handle)}</span>
              </span>
            </span>
            <span class="social-arrow" aria-hidden="true">&nearr;</span>
          `;
          socialGrid.appendChild(a);
        });
      }

      const copyright = document.querySelector('.footer-brand span');
      if (copyright && data.footer.copyright) {
        copyright.textContent = data.footer.copyright;
      }
    }

    // 5. Theme & Colors
    if (data.theme) {
      const adjustHex = (hex, delta) => {
        const clean = (hex || '').replace('#', '');
        if (clean.length !== 6) return hex;
        const clamp = (n) => Math.max(0, Math.min(255, n));
        const r = clamp(parseInt(clean.slice(0, 2), 16) + delta);
        const g = clamp(parseInt(clean.slice(2, 4), 16) + delta);
        const b = clamp(parseInt(clean.slice(4, 6), 16) + delta);
        return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
      };

      const hexToRgb = (hex, fallback = '255, 107, 26') => {
        const clean = (hex || '').replace('#', '');
        if (clean.length !== 6) return fallback;
        return `${parseInt(clean.slice(0, 2), 16)}, ${parseInt(clean.slice(2, 4), 16)}, ${parseInt(clean.slice(4, 6), 16)}`;
      };

      const root = document.documentElement;
      const t = data.theme;
      const mode = t.mode === 'light' ? 'light' : 'dark';
      const isLight = mode === 'light';
      const bg = t.bgPrimary || (isLight ? '#f6f5f2' : '#141414');
      const accent = t.accent || '#ff6b1a';
      const accentRgb = hexToRgb(accent, '255, 107, 26');
      const bgTop = adjustHex(bg, isLight ? 6 : 4);
      const bgDeep = adjustHex(bg, isLight ? -7 : -4);
      const accentLight = adjustHex(accent, 26);
      const accentDeep = adjustHex(accent, -36);

      root.setAttribute('data-theme-mode', mode);
      root.style.setProperty('--bg-primary', bg);
      if (t.textPrimary) root.style.setProperty('--text-primary', t.textPrimary);
      if (t.textSecondary) root.style.setProperty('--text-secondary', t.textSecondary);
      root.style.setProperty('--accent', accent);
      root.style.setProperty('--accent-hover', adjustHex(accent, 22));
      root.style.setProperty('--accent-deep', accentDeep);

      const heroEl = document.querySelector('.hero');
      if (heroEl) {
        heroEl.style.backgroundColor = bg;
        heroEl.style.backgroundImage = `radial-gradient(ellipse 80% 55% at 50% 0%, rgba(${accentRgb}, ${isLight ? '0.14' : '0.12'}) 0%, transparent 65%), linear-gradient(180deg, ${bgTop} 0%, ${bg} 58%, ${bgDeep} 100%)`;
      }

      const heroGlow = document.querySelector('.hero-glow');
      if (heroGlow) {
        heroGlow.style.background = `radial-gradient(ellipse at 50% 36%, rgba(${accentRgb}, ${isLight ? '0.26' : '0.34'}) 0%, rgba(${accentRgb}, ${isLight ? '0.1' : '0.15'}) 34%, transparent 74%)`;
      }

      const arcShowcase = document.querySelector('.arc-showcase');
      if (arcShowcase) {
        arcShowcase.style.backgroundColor = bg;
        arcShowcase.style.backgroundImage = `radial-gradient(ellipse 70% 52% at 50% 34%, rgba(${accentRgb}, ${isLight ? '0.12' : '0.1'}) 0%, transparent 72%)`;
      }

      const albumEl = document.querySelector('.album');
      if (albumEl) {
        albumEl.style.backgroundImage = `radial-gradient(ellipse 68% 48% at 50% 58%, rgba(${accentRgb}, ${isLight ? '0.1' : '0.085'}) 0%, transparent 72%)`;
      }

      const footerEl = document.querySelector('.site-footer');
      if (footerEl) {
        footerEl.style.background = `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(${accentRgb}, 0.065) 0%, transparent 70%), linear-gradient(to bottom, ${bgTop} 0%, ${bgDeep} 100%)`;
      }

      const cardGrad = `radial-gradient(circle at 22% 16%, rgba(255, 255, 255, 0.24) 0%, transparent 52%), linear-gradient(155deg, ${accentLight} 0%, ${accent} 48%, ${accentDeep} 100%)`;
      document.querySelectorAll('.arc-card, .album-card, .archive-card').forEach((card) => {
        if (!card.querySelector('img')) {
          card.style.background = cardGrad;
        }
      });
    }
  };

  /* ------------------------------------------------------------------------
     2B. Graphic Design Works Album (3D Coverflow Carousel & Full Archive Page)
     ------------------------------------------------------------------------ */
  const albumStage = document.getElementById('albumStage');
  const archiveGrid = document.getElementById('archiveGrid');
  const archiveCount = document.getElementById('archiveCount');
  const albumPrevBtn = document.getElementById('albumPrevBtn');
  const albumNextBtn = document.getElementById('albumNextBtn');

  const getAllAlbumCards = () => Array.from(document.querySelectorAll('.album-card'));
  const getArchiveCards = () => Array.from(document.querySelectorAll('.archive-card'));
  const getFilterBtns = () => document.querySelectorAll('.album-filter-btn[data-filter]');
  const getFirstFilterKey = () => getFilterBtns()[0]?.dataset.filter || 'all';

  let activeFilter = getFirstFilterKey();
  let activeIndex = 0;

  const renderArchiveGridFilter = (filter) => {
    if (!archiveGrid) return;
    let visibleCount = 0;
    getArchiveCards().forEach((card) => {
      const matches = filter === 'all' || card.dataset.categoryKey === filter;
      card.classList.toggle('is-hidden', !matches);
      if (matches) {
        card.classList.add('is-visible');
        visibleCount += 1;
      }
    });
    if (archiveCount) {
      archiveCount.textContent = `Menampilkan ${visibleCount} karya`;
    }
  };

  const getFilteredCards = () =>
    getAllAlbumCards().filter(
      (card) => activeFilter === 'all' || card.dataset.categoryKey === activeFilter
    );

  const renderAlbumCarousel = () => {
    const allAlbumCards = getAllAlbumCards();
    const visible = getFilteredCards();
    const total = visible.length;
    if (!total) {
      allAlbumCards.forEach((card) => card.setAttribute('data-pos', 'hidden'));
      return;
    }

    activeIndex = ((activeIndex % total) + total) % total;

    allAlbumCards.forEach((card) => {
      const idx = visible.indexOf(card);
      if (idx === -1) {
        card.setAttribute('data-pos', 'hidden');
        return;
      }

      if (total === 1) {
        card.setAttribute('data-pos', '0');
        return;
      }

      if (total === 2) {
        card.setAttribute('data-pos', idx === activeIndex ? '0' : '1');
        return;
      }

      let offset = idx - activeIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      if (offset >= -2 && offset <= 2) {
        card.setAttribute('data-pos', String(offset));
      } else if (offset < -2) {
        card.setAttribute('data-pos', 'off-left');
      } else {
        card.setAttribute('data-pos', 'off-right');
      }
    });
  };

  const stepAlbum = (delta) => {
    const visible = getFilteredCards();
    if (visible.length <= 1) return;
    activeIndex = (activeIndex + delta + visible.length) % visible.length;
    renderAlbumCarousel();
  };

  if (albumStage) {
    if (albumPrevBtn) albumPrevBtn.addEventListener('click', () => stepAlbum(-1));
    if (albumNextBtn) albumNextBtn.addEventListener('click', () => stepAlbum(1));

    // Pointer / Touch Swipe Support on Album Stage
    let dragStartX = null;
    albumStage.addEventListener('pointerdown', (e) => {
      dragStartX = e.clientX;
    });
    albumStage.addEventListener('pointerup', (e) => {
      if (dragStartX === null) return;
      const diff = e.clientX - dragStartX;
      dragStartX = null;
      if (Math.abs(diff) > 42) {
        stepAlbum(diff < 0 ? 1 : -1);
      }
    });
    albumStage.addEventListener('pointercancel', () => {
      dragStartX = null;
    });

    renderAlbumCarousel();
  } else if (archiveGrid) {
    renderArchiveGridFilter(activeFilter);
  }

  document.querySelectorAll('.album-filters').forEach((filterWrap) => {
    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.album-filter-btn[data-filter]');
      if (!btn) return;
      const filter = btn.dataset.filter || getFirstFilterKey();
      activeFilter = filter;
      activeIndex = 0;

      getFilterBtns().forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (albumStage) {
        renderAlbumCarousel();
      } else if (archiveGrid) {
        renderArchiveGridFilter(filter);
      }
    });
  });

  const loadSiteContentFromSupabase = async () => {
    try {
      let contentData = window.__siteContentPromise ? await window.__siteContentPromise : null;

      if (!contentData) {
        const supabase = window.supabaseClient;
        if (supabase) {
          const table = window.SUPABASE_CONFIG?.table || 'site_content';
          const rowId = window.SUPABASE_CONFIG?.rowId || 'main';
          const { data, error } = await supabase
            .from(table)
            .select('data')
            .eq('id', rowId)
            .maybeSingle();
          if (!error && data?.data) contentData = data.data;
        }
      }

      if (contentData && Object.keys(contentData).length > 0) {
        applyAdminCms(contentData);
        activeFilter = getFirstFilterKey();
        activeIndex = 0;
        if (albumStage) {
          renderAlbumCarousel();
        } else if (archiveGrid) {
          renderArchiveGridFilter(activeFilter);
        }
      }
    } catch (_) {
      // Fallback to default HTML content on error
    } finally {
      document.documentElement.classList.remove('theme-pending');
    }
  };

  loadSiteContentFromSupabase();

  // Contact modal triggers (Hero, Arc CTA, Pricing cards, Footer)
  document.querySelectorAll('[data-open-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPlan = btn.getAttribute('data-open-contact') || 'General Inquiry';
      if (contactPlanInput) contactPlanInput.value = selectedPlan;
      if (contactForm) {
        contactForm.hidden = false;
        contactForm.reset();
        if (contactPlanInput) contactPlanInput.value = selectedPlan;
      }
      if (contactSuccess) contactSuccess.hidden = true;
      openModal(contactModal);
    });
  });

  // Close buttons & backdrop clicks
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [projectModal, contactModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeAllModals();
    }
  });

  // Contact form submission UX
  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.hidden = true;
      contactSuccess.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveal Observer (Logo Strip, CTA, Design Album, Pricing, Footer)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Driven Radial Arc Card Fan-Out, Hero Parallax & Header State
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const siteHeader = document.querySelector('.site-header');
  const heroSection = document.getElementById('hero');
  const arcCards = document.querySelector('.arc-cards');
  const headerLinks = Array.from(document.querySelectorAll('.header-link'));
  const trackedSections = headerLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? { link, el: document.querySelector(id) } : null;
    })
    .filter((item) => item && item.el);

  let currentArcP = 0;
  let targetArcP = 0;
  let currentHeroP = 0;
  let targetHeroP = 0;
  let rafId = null;

  const computeArcProgress = () => {
    if (!arcCards) return 1;
    const rect = arcCards.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const startTop = vh * 0.94;
    const endTop = vh * 0.3;
    const raw = (startTop - rect.top) / (startTop - endTop);
    const clamped = Math.max(0, Math.min(1, raw));
    return 1 - Math.pow(1 - clamped, 2.4);
  };

  const computeHeroParallax = () => {
    if (!heroSection) return 0;
    const h = heroSection.offsetHeight || 650;
    return Math.max(0, Math.min(1, window.scrollY / h));
  };

  const updateHeaderAndActiveNav = () => {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    if (trackedSections.length) {
      const anchorY = window.scrollY + (window.innerHeight || 800) * 0.34;
      let activeItem = trackedSections[0];
      trackedSections.forEach((item) => {
        if (item.el.offsetTop <= anchorY) {
          activeItem = item;
        }
      });
      trackedSections.forEach((item) => {
        item.link.classList.toggle('is-active', item === activeItem);
      });
    }
  };

  const tick = () => {
    let needsMore = false;

    if (arcCards && !prefersReducedMotion) {
      currentArcP += (targetArcP - currentArcP) * 0.14;
      if (Math.abs(targetArcP - currentArcP) < 0.001) {
        currentArcP = targetArcP;
      } else {
        needsMore = true;
      }
      arcCards.style.setProperty('--arc-p', currentArcP.toFixed(4));
    }

    if (heroSection && !prefersReducedMotion) {
      currentHeroP += (targetHeroP - currentHeroP) * 0.16;
      if (Math.abs(targetHeroP - currentHeroP) < 0.001) {
        currentHeroP = targetHeroP;
      } else {
        needsMore = true;
      }
      heroSection.style.setProperty('--hero-scroll', currentHeroP.toFixed(4));
    }

    if (needsMore) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  const handleScrollOrResize = () => {
    updateHeaderAndActiveNav();

    if (!prefersReducedMotion) {
      targetArcP = computeArcProgress();
      targetHeroP = computeHeroParallax();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }
  };

  // Initialize cleanly on page load
  updateHeaderAndActiveNav();
  if (arcCards) {
    currentArcP = prefersReducedMotion ? 1 : computeArcProgress();
    targetArcP = currentArcP;
    arcCards.style.setProperty('--arc-p', currentArcP.toFixed(4));
  }
  if (heroSection) {
    currentHeroP = prefersReducedMotion ? 0 : computeHeroParallax();
    targetHeroP = currentHeroP;
    heroSection.style.setProperty('--hero-scroll', currentHeroP.toFixed(4));
  }

  window.addEventListener('scroll', handleScrollOrResize, { passive: true });
  window.addEventListener('resize', handleScrollOrResize, { passive: true });
});
