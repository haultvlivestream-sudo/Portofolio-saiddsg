document.addEventListener('DOMContentLoaded', () => {
  const supabase = window.supabaseClient;
  const BUCKET_NAME = window.SUPABASE_CONFIG?.bucket || 'portfolio';
  const TABLE_NAME = window.SUPABASE_CONFIG?.table || 'site_content';
  const ROW_ID = window.SUPABASE_CONFIG?.rowId || 'main';
  const DEFAULT_ORANGE = 'linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)';

  const RATIO_OPTIONS = [
    {
      value: '4 / 5',
      label: 'Feed Instagram Portrait (4:5)'
    },
    {
      value: '1 / 1',
      label: 'Post Instagram Square (1:1)'
    },
    {
      value: '9 / 16',
      label: 'Story / Reels Instagram (9:16)'
    },
    {
      value: '16 / 9',
      label: 'Banner / Landscape (16:9)'
    },
    {
      value: '3 / 4',
      label: 'Poster Portrait (3:4)'
    },
    {
      value: '2 / 3',
      label: 'Poster Vertikal (2:3)'
    }
  ];

  const getDefaultData = () => ({
    "hero": {
      "brandName": "SAID DESIGN",
      "avatarSrc": "logo-said.png",
      "statusText": "Ready for Collaboration",
      "subtitle": "Graphic Designer\n& Visual Identity\nSpecialist",
      "bio": "Hi, I'm SAID DESIGN! A passionate\nGraphic Designer dedicated\nto crafting bold visual identities,\neditorial posters, and tactile\npackaging.",
      "ctaText": "See my works",
      "wordmark": "DESIGNER",
      "portraitSrc": ""
    },
    "showcase": {
      "heading": "Mari Ciptakan Karya\nyang Luar Biasa",
      "subtext": "Mari berkolaborasi membangun identitas visual yang kuat dan desain grafis yang berkesan.\nHubungi saya!",
      "ctaText": "Hubungi Saya",
      "cards": [
        {
          "title": "Showcase Card 1",
          "color": "linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)",
          "imageSrc": ""
        },
        {
          "title": "Showcase Card 2",
          "color": "linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)",
          "imageSrc": ""
        },
        {
          "title": "Showcase Card 3",
          "color": "linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)",
          "imageSrc": ""
        },
        {
          "title": "Showcase Card 4",
          "color": "linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)",
          "imageSrc": ""
        },
        {
          "title": "Showcase Card 5",
          "color": "linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)",
          "imageSrc": ""
        },
        {
          "title": "Showcase Card 6",
          "color": "linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)",
          "imageSrc": ""
        },
        {
          "title": "Showcase Card 7",
          "color": "linear-gradient(160deg, #ff7d38 0%, #ff6b1a 52%, #dc4d08 100%)",
          "imageSrc": ""
        }
      ]
    },
    "album": {
      "kicker": "ALBUM PORTOFOLIO",
      "heading": "Karya Pilihan & Album Desain",
      "subtext": "Kurasi arsip desain grafis meliputi identitas merek, tipografi poster editorial,\nsistem kemasan, dan arahan visual untuk berbagai brand.",
      "storyTitle": "Setiap Karya Punya Cerita",
      "storyCopy": "Di balik setiap desain, ada ide, proses, dan kreativitas yang membentuk sebuah cerita visual.",
      "categories": [
        {
          "key": "branding",
          "label": "Identitas Brand"
        },
        {
          "key": "editorial",
          "label": "Poster & Editorial"
        },
        {
          "key": "packaging",
          "label": "Kemasan & 3D"
        }
      ],
      "works": [
        {
          "categoryKey": "packaging",
          "ratio": "4 / 5",
          "imageSrc": ""
        },
        {
          "categoryKey": "branding",
          "ratio": "4 / 5",
          "imageSrc": ""
        },
        {
          "categoryKey": "packaging",
          "ratio": "4 / 5",
          "imageSrc": ""
        },
        {
          "categoryKey": "packaging",
          "ratio": "4 / 5",
          "imageSrc": ""
        },
        {
          "categoryKey": "editorial",
          "ratio": "4 / 5",
          "imageSrc": ""
        },
        {
          "categoryKey": "branding",
          "ratio": "4 / 5",
          "imageSrc": ""
        },
        {
          "categoryKey": "editorial",
          "ratio": "4 / 5",
          "imageSrc": ""
        }
      ]
    },
    "footer": {
      "tagline": "Graphic Designer & Spesialis Identitas Visual yang merancang branding berkarakter, poster editorial, dan sistem kemasan modern.",
      "statusText": "Terbuka untuk Kolaborasi",
      "whatsapp": "085850227317",
      "whatsappUrl": "https://wa.me/6285850227317",
      "email": "muhammadsaidromadhon77@gmail.com",
      "location": "Bangil, Pasuruan - Jawa Timur - Indonesia",
      "copyright": "SAID DESIGN © 2026 — Portofolio Graphic Designer",
      "socials": [
        {
          "platform": "Instagram",
          "handle": "@said_dsg",
          "url": "https://www.instagram.com/said_dsg"
        },
        {
          "platform": "Pinterest",
          "handle": "pin.it/2GGBsMn9S",
          "url": "https://pin.it/2GGBsMn9S"
        },
        {
          "platform": "TikTok",
          "handle": "Lihat profil TikTok",
          "url": "https://vm.tiktok.com/ZS95KgWrveFJA-cKaFq/"
        }
      ]
    },
    "theme": {
      "mode": "dark",
      "bgPrimary": "#141414",
      "accent": "#3b82f6",
      "textPrimary": "#f5f5f5",
      "textSecondary": "#8e8e8e"
    },
    "payments": {
    "whatsapp": "085850227317",
    "intro": "Pilih metode pembayaran yang paling nyaman untukmu. Setelah transfer, kirim bukti lewat WhatsApp.",
    "methods": [
      {
        "name": "BCA",
        "number": "2250998433",
        "holder": "MOCH IMAM UDIN",
        "color": "#0b3a9b",
        "logo": "logo-bca.png"
      },
      {
        "name": "SeaBank",
        "number": "901561468357",
        "holder": "MOCH. IMAM UDIN",
        "color": "#e8600a",
        "logo": "logo-seabank.png"
      },
      {
        "name": "DANA",
        "number": "085850227317",
        "holder": "MOCH. IMAM UDIN",
        "color": "#2f9bf0",
        "logo": "logo-dana.png"
      }
    ],
    "qris": {
      "enabled": true,
      "title": "QRIS",
      "image": "qris.jpg",
      "logo": "logo-qris.png",
      "color": "#e11d2e"
    }
  },
  "tools": [
      {
        "name": "PixelLab",
        "key": "pixellab",
        "iconSrc": "logo-pixellab.png",
        "rounded": false
      },
      {
        "name": "CapCut",
        "key": "capcut",
        "iconSrc": "logo-capcut.webp"
      },
      {
        "name": "Ibis Paint X",
        "key": "ibis",
        "iconSrc": "logo-ibispaint.png"
      }
    ]
  });

  const mergeWithDefaults = (parsed) => {
    const fallback = getDefaultData();
    if (!parsed || typeof parsed !== 'object' || Object.keys(parsed).length === 0) {
      return fallback;
    }
    return {
      hero: {
        ...fallback.hero,
        ...(parsed.hero || {})
      },
      showcase: {
        ...fallback.showcase,
        ...(parsed.showcase || {}),
        cards: Array.isArray(parsed.showcase?.cards) ? parsed.showcase.cards : fallback.showcase.cards
      },
      album: {
        ...fallback.album,
        ...(parsed.album || {}),
        categories: Array.isArray(parsed.album?.categories) && parsed.album.categories.length
          ? parsed.album.categories
          : fallback.album.categories,
        works: Array.isArray(parsed.album?.works) ? parsed.album.works : fallback.album.works
      },
      footer: {
        ...fallback.footer,
        ...(parsed.footer || {}),
        socials: Array.isArray(parsed.footer?.socials) ? parsed.footer.socials : fallback.footer.socials
      },
      theme: {
        ...fallback.theme,
        ...(parsed.theme || {})
      },
      payments: {
        ...fallback.payments,
        ...(parsed.payments || {}),
        methods: Array.isArray(parsed.payments?.methods) ? parsed.payments.methods : fallback.payments.methods,
        qris: { ...fallback.payments.qris, ...(parsed.payments?.qris || {}) }
      },
      tools: Array.isArray(parsed.tools) ? parsed.tools : fallback.tools
    };
  };

  let state = getDefaultData();
  let hasLoadedFromSupabase = false;
  let currentSessionUser = null;
  let activeAdminCategoryFilter = 'all';
  const toastEl = document.getElementById('adminToast');
  let toastTimer = null;
  let saveDebounceTimer = null;
  let isSaving = false;
  let pendingSave = false;

  const showToast = (msg = 'Perubahan tersimpan', persistent = false) => {
    if (!toastEl)
      return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    if (!persistent) {
      toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
    }
  };

  const loadDataFromSupabase = async () => {
    const {
      data,
      error
    } = await supabase
      .from(TABLE_NAME)
      .select('data')
      .eq('id', ROW_ID)
      .maybeSingle();
    if (error)
      throw error;
    state = mergeWithDefaults(data?.data);
    hasLoadedFromSupabase = true;
  };

  const persistToSupabase = async () => {
    if (!hasLoadedFromSupabase || !currentSessionUser)
      return;
    if (isSaving) {
      pendingSave = true;
      return;
    }
    isSaving = true;
    showToast('Menyimpan...', true);
    try {
      const {
        error
      } = await supabase
        .from(TABLE_NAME)
        .upsert(
          {
            id: ROW_ID,
            data: state,
            updated_at: new Date().toISOString()
          },
          {
            onConflict: 'id'
          }
        );
      if (error)
        throw error;
      try { localStorage.setItem('site_content_v1', JSON.stringify(state)); } catch (_) {}
      showToast('Perubahan tersimpan');
    } catch (err) {
      const reason = (err?.message || 'Terjadi kesalahan').slice(0, 60);
      showToast(`Gagal menyimpan: ${reason}`);
    } finally {
      isSaving = false;
      if (pendingSave) {
        pendingSave = false;
        persistToSupabase();
      }
    }
  };

  const saveData = () => {
    if (!hasLoadedFromSupabase || !currentSessionUser)
      return;
    showToast('Menyimpan...', true);
    clearTimeout(saveDebounceTimer);
    saveDebounceTimer = setTimeout(() => {
      persistToSupabase();
    }, 800);
  };

  const compressImageToBlob = (file, maxSide = 1600, quality = 0.8, grayscale = false) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const longest = Math.max(img.width, img.height);
          const scale = longest > maxSide ? maxSide / longest : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          if (grayscale) {
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const d = imageData.data;
            const w = canvas.width;
            const h = canvas.height;
            const corners = [
              0,
              (w - 1) * 4,
              (h - 1) * w * 4,
              ((h - 1) * w + (w - 1)) * 4
            ];
            const isWhiteBg = corners.every(
              (idx) => d[idx + 3] > 200 && d[idx] > 225 && d[idx + 1] > 225 && d[idx + 2] > 225
            );

            for (let i = 0; i < d.length; i += 4) {
              let lum = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
              if (isWhiteBg) {
                lum = 255 - lum;
                d[i + 3] = Math.round((lum / 255) * d[i + 3]);
                d[i] = 210;
                d[i + 1] = 210;
                d[i + 2] = 210;
              } else {
                d[i] = lum;
                d[i + 1] = lum;
                d[i + 2] = lum;
              }
            }
            ctx.putImageData(imageData, 0, 0);
          }

          canvas.toBlob(
            (webpBlob) => {
              if (webpBlob && webpBlob.type === 'image/webp') {
                resolve(webpBlob);
                return;
              }
              canvas.toBlob(
                (fallbackBlob) => {
                  if (fallbackBlob)
                    resolve(fallbackBlob);
                  else
                    reject(new Error('Gagal mengompres gambar.'));
                },
                grayscale ? 'image/png' : 'image/jpeg',
                quality
              );
            },
            'image/webp',
            quality
          );
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const uploadImageToBucket = async (file, prefix = 'img', options = {}) => {
    const grayscale = Boolean(options.grayscale);
    const maxSide = grayscale ? 512 : 1600;
    const blob = await compressImageToBlob(file, maxSide, 0.8, grayscale);
    const ext = blob.type === 'image/webp' ? 'webp' : blob.type === 'image/png' ? 'png' : 'jpg';
    const fileName = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const {
      error
    } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, blob, {
        contentType: blob.type,
        upsert: false
      });
    if (error)
      throw error;
    const {
      data
    } = supabase.storage.from(BUCKET_NAME).getPublicUrl(fileName);
    return data.publicUrl;
  };

  const extractBucketPath = (url) => {
    if (!url || typeof url !== 'string')
      return null;
    const marker = `/storage/v1/object/public/${BUCKET_NAME}/`;
    const idx = url.indexOf(marker);
    if (idx === -1)
      return null;
    const path = url.slice(idx + marker.length).split('?')[0];
    return path ? decodeURIComponent(path) : null;
  };

  const deleteBucketImages = async (urls) => {
    const paths = (Array.isArray(urls) ? urls : [urls])
      .map(extractBucketPath)
      .filter(Boolean);
    if (!paths.length)
      return;
    try {
      await supabase.storage.from(BUCKET_NAME).remove(paths);
    } catch (err) {
      console.warn('Gagal menghapus file lama di bucket:', err);
    }
  };

  // Tab switching
  const tabBtns = document.querySelectorAll('[data-admin-tab]');
  const panels = document.querySelectorAll('[data-admin-panel]');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.adminTab;
      tabBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      panels.forEach((p) => p.classList.toggle('is-active', p.dataset.adminPanel === target));
    });
  });

  const getThemeCardGradient = () => {
    const accent = state?.theme?.accent || '#3b82f6';
    const light = adjustHexColor(accent, 26);
    const deep = adjustHexColor(accent, -36);
    return `radial-gradient(circle at 22% 16%, rgba(255, 255, 255, 0.24) 0%, transparent 52%), linear-gradient(155deg, ${light} 0%, ${accent} 48%, ${deep} 100%)`;
  };

  // Render Helpers
  const renderThumb = (el, imageSrc, color) => {
    if (!el)
      return;
    el.innerHTML = '';
    el.style.background = color || getThemeCardGradient();
    if (imageSrc) {
      const img = document.createElement('img');
      img.src = imageSrc;
      img.alt = '';
      el.appendChild(img);
    } else {
      el.textContent = 'Polos';
    }
  };

  const renderToolsTab = () => {
    const list = document.getElementById('toolList');
    if (!list)
      return;
    list.innerHTML = '';

    const tools = Array.isArray(state.tools) ? state.tools : [];
    if (!tools.length) {
      const empty = document.createElement('p');
      empty.style.cssText = 'grid-column: 1 / -1; color: var(--text-secondary); font-size: 13.5px; padding: 8px 0;';
      empty.textContent = 'Belum ada aplikasi software. Klik "Tambah Aplikasi" untuk menambahkan.';
      list.appendChild(empty);
      return;
    }

    const esc = (s = '') =>
      String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    tools.forEach((tool, idx) => {
      const box = document.createElement('div');
      box.className = 'admin-item-box';
      box.innerHTML = `
        <div class="admin-item-top">
          <span class="admin-item-badge">Aplikasi #${idx + 1}</span>
          <button type="button" class="admin-btn-sm admin-btn-danger" data-remove-tool="${idx}">Hapus</button>
        </div>
        <div class="admin-media-row">
          <div class="admin-thumb" data-tool-thumb="${idx}" style="width:52px; height:52px; aspect-ratio:1/1; border-radius:12px;"></div>
          <div style="display:flex; flex-direction:column; gap:8px; flex:1;">
            <label class="admin-btn-sm admin-file-label">
              Upload Ikon
              <input type="file" accept="image/*" data-upload-tool-icon="${idx}" />
            </label>
            <button type="button" class="admin-btn-sm" data-clear-tool-icon="${idx}">Hapus Ikon</button>
          </div>
        </div>
        <div class="admin-field" style="margin-bottom:0;">
          <label>Nama Aplikasi</label>
          <input type="text" value="${esc(tool.name || '')}" data-tool-name="${idx}" />
        </div>
      `;
      list.appendChild(box);
      const thumbEl = box.querySelector(`[data-tool-thumb="${idx}"]`);
      renderThumb(thumbEl, tool.iconSrc, '#1c1c1c');
      if (thumbEl) {
        const thumbImg = thumbEl.querySelector('img');
        if (thumbImg)
          thumbImg.style.filter = 'grayscale(100%) contrast(1.15)';
        if (!tool.iconSrc)
          thumbEl.textContent = 'Polos';
      }
    });
  };

  const renderHeroTab = () => {
    document.getElementById('heroBrandName').value = state.hero.brandName;
    document.getElementById('heroStatusText').value = state.hero.statusText;
    document.getElementById('heroWordmark').value = state.hero.wordmark;
    document.getElementById('heroCtaText').value = state.hero.ctaText;
    document.getElementById('heroSubtitle').value = state.hero.subtitle;
    document.getElementById('heroBio').value = state.hero.bio;
    document.getElementById('adminHeaderAvatar').src = state.hero.avatarSrc;
    renderThumb(document.getElementById('previewAvatar'), state.hero.avatarSrc, '#1c1c1c');
    renderThumb(document.getElementById('previewPortrait'), state.hero.portraitSrc, '#1c1c1c');
    renderToolsTab();
  };

  const renderShowcaseTab = () => {
    document.getElementById('showcaseHeading').value = state.showcase.heading;
    document.getElementById('showcaseSubtext').value = state.showcase.subtext;
    document.getElementById('showcaseCtaText').value = state.showcase.ctaText;

    const list = document.getElementById('showcaseCardList');
    list.innerHTML = '';

    state.showcase.cards.forEach((card, idx) => {
      const box = document.createElement('div');
      box.className = 'admin-item-box';
      box.innerHTML = `
        <div class="admin-item-top">
          <span class="admin-item-badge">Kartu #${idx + 1}</span>
          <button type="button" class="admin-btn-sm admin-btn-danger" data-remove-showcase="${idx}">Hapus</button>
        </div>
        <div class="admin-media-row">
          <div class="admin-thumb" data-showcase-thumb="${idx}"></div>
          <div style="display:flex; flex-direction:column; gap:8px; flex:1;">
            <label class="admin-btn-sm admin-file-label">
              Upload Gambar
              <input type="file" accept="image/*" data-upload-showcase="${idx}" />
            </label>
            <button type="button" class="admin-btn-sm" data-clear-showcase-img="${idx}">Jadikan Polos</button>
          </div>
        </div>
        <div class="admin-field" style="margin-bottom:0;">
          <label>Warna / Gradien Kartu (CSS)</label>
          <input type="text" value="${card.color || DEFAULT_ORANGE}" data-showcase-color="${idx}" />
        </div>
      `;
      list.appendChild(box);
      renderThumb(box.querySelector(`[data-showcase-thumb="${idx}"]`), card.imageSrc, card.color);
    });
  };

  const renderAlbumTab = () => {
    document.getElementById('albumKicker').value = state.album.kicker;
    document.getElementById('albumHeading').value = state.album.heading;
    document.getElementById('albumSubtext').value = state.album.subtext;
    document.getElementById('albumStoryTitle').value = state.album.storyTitle;
    document.getElementById('albumStoryCopy').value = state.album.storyCopy;

    if (
      activeAdminCategoryFilter !== 'all' &&
      !state.album.categories.some((c) => c.key === activeAdminCategoryFilter)
    ) {
      activeAdminCategoryFilter = 'all';
    }

    const countByCategory = (key) =>
      key === 'all'
      ? state.album.works.length
      : state.album.works.filter((w) => w.categoryKey === key).length;

    const catList = document.getElementById('categoryList');
    catList.innerHTML = '';
    state.album.categories.forEach((cat, idx) => {
      const isSelected = activeAdminCategoryFilter === cat.key;
      const chip = document.createElement('div');
      chip.dataset.selectCat = cat.key;
      chip.className = `admin-cat-chip ${isSelected ? 'is-selected' : ''}`;
      chip.innerHTML = `
        <span>${cat.label} <strong class="admin-cat-count">(${countByCategory(cat.key)})</strong></span>
        <button type="button" class="admin-btn-sm admin-btn-danger" style="height:24px; padding:0 8px; font-size:11px; width:auto;" data-remove-cat="${idx}" aria-label="Hapus kategori ${cat.label}">&times;</button>
      `;
      catList.appendChild(chip);
    });

    const filterBar = document.getElementById('adminCategoryFilterBar');
    if (filterBar) {
      filterBar.innerHTML = '';
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = `album-filter-btn ${activeAdminCategoryFilter === 'all' ? 'is-active' : ''}`;
      allBtn.dataset.filterCat = 'all';
      allBtn.textContent = `Semua (${countByCategory('all')})`;
      filterBar.appendChild(allBtn);

      state.album.categories.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `album-filter-btn ${activeAdminCategoryFilter === cat.key ? 'is-active' : ''}`;
        btn.dataset.filterCat = cat.key;
        btn.textContent = `${cat.label} (${countByCategory(cat.key)})`;
        filterBar.appendChild(btn);
      });
    }

    const list = document.getElementById('albumWorkList');
    list.innerHTML = '';

    const indexedWorks = state.album.works
      .map((work, idx) => ({
        work,
        idx
      }))
      .filter(({
        work
      }) => activeAdminCategoryFilter === 'all' || work.categoryKey === activeAdminCategoryFilter);

    if (!indexedWorks.length) {
      const empty = document.createElement('p');
      empty.style.cssText = 'grid-column: 1 / -1; color: var(--text-secondary); font-size: 13.5px; padding: 12px 0;';
      empty.textContent = 'Belum ada kartu di kategori ini. Klik "Tambah Karya Baru" untuk menambahkan.';
      list.appendChild(empty);
      return;
    }

    indexedWorks.forEach(({
      work,
      idx
    }) => {
      const ratio = work.ratio || '4 / 5';
      const catOptionsHtml = state.album.categories
        .map((c) => `<option value="${c.key}" ${work.categoryKey === c.key ? 'selected' : ''}>${c.label}</option>`)
        .join('');
      const ratioOptionsHtml = RATIO_OPTIONS
        .map((r) => `<option value="${r.value}" ${ratio === r.value ? 'selected' : ''}>${r.label}</option>`)
        .join('');

      const box = document.createElement('div');
      box.className = 'admin-item-box';
      box.innerHTML = `
        <div class="admin-item-top">
          <span class="admin-item-badge">Kartu #${idx + 1}</span>
          <button type="button" class="admin-btn-sm admin-btn-danger" data-remove-work="${idx}">Hapus</button>
        </div>
        <div class="admin-media-row">
          <div class="admin-thumb" data-work-thumb="${idx}"></div>
          <div style="display:flex; flex-direction:column; gap:8px; flex:1;">
            <label class="admin-btn-sm admin-file-label">
              Upload Gambar
              <input type="file" accept="image/*" data-upload-work="${idx}" />
            </label>
            <button type="button" class="admin-btn-sm" data-clear-work-img="${idx}">Jadikan Polos</button>
          </div>
        </div>
        <div class="admin-grid-2">
          <div class="admin-field" style="margin-bottom:0;">
            <label>Kategori</label>
            <select data-work-cat="${idx}">${catOptionsHtml}</select>
          </div>
          <div class="admin-field" style="margin-bottom:0;">
            <label>Ukuran Kartu</label>
            <select data-work-ratio="${idx}">${ratioOptionsHtml}</select>
          </div>
        </div>
      `;
      list.appendChild(box);
      const thumbEl = box.querySelector(`[data-work-thumb="${idx}"]`);
      if (thumbEl) {
        thumbEl.style.aspectRatio = ratio;
        if (ratio === '9 / 16')
          thumbEl.style.width = '64px';
        else if (ratio === '16 / 9')
          thumbEl.style.width = '128px';
        else if (ratio === '1 / 1')
          thumbEl.style.width = '88px';
        else if (ratio === '2 / 3')
          thumbEl.style.width = '76px';
      }
      renderThumb(thumbEl, work.imageSrc, null);
    });
  };

  const renderFooterTab = () => {
    document.getElementById('footerTagline').value = state.footer.tagline;
    document.getElementById('footerStatusText').value = state.footer.statusText;
    document.getElementById('footerCopyright').value = state.footer.copyright;
    document.getElementById('footerWhatsapp').value = state.footer.whatsapp;
    document.getElementById('footerWhatsappUrl').value = state.footer.whatsappUrl;
    document.getElementById('footerEmail').value = state.footer.email;
    document.getElementById('footerLocation').value = state.footer.location;

    const list = document.getElementById('socialList');
    list.innerHTML = '';

    state.footer.socials.forEach((soc, idx) => {
      const box = document.createElement('div');
      box.className = 'admin-item-box';
      box.innerHTML = `
        <div class="admin-item-top">
          <span class="admin-item-badge">Sosmed #${idx + 1}</span>
          <button type="button" class="admin-btn-sm admin-btn-danger" data-remove-social="${idx}">Hapus</button>
        </div>
        <div class="admin-grid-2">
          <div class="admin-field" style="margin-bottom:0;">
            <label>Platform</label>
            <input type="text" value="${soc.platform || ''}" data-soc-platform="${idx}" />
          </div>
          <div class="admin-field" style="margin-bottom:0;">
            <label>Username / Handle</label>
            <input type="text" value="${soc.handle || ''}" data-soc-handle="${idx}" />
          </div>
        </div>
        <div class="admin-field" style="margin-bottom:0;">
          <label>URL Profil</label>
          <input type="url" value="${soc.url || ''}" data-soc-url="${idx}" />
        </div>
      `;
      list.appendChild(box);
    });
  };

  const THEME_PRESETS = [
    {
      name: 'Studio Orange (Default)',
      accent: '#ff6b1a'
    },
    {
      name: 'Crimson Editorial',
      accent: '#e63946'
    },
    {
      name: 'Electric Cobalt',
      accent: '#3b82f6'
    },
    {
      name: 'Emerald Studio',
      accent: '#10b981'
    },
    {
      name: 'Royal Gold',
      accent: '#eab308'
    },
    {
      name: 'Violet Neon',
      accent: '#8b5cf6'
    }
  ];

  const MODE_DEFAULTS = {
    dark: {
      bgPrimary: '#141414',
      textPrimary: '#f5f5f5',
      textSecondary: '#8e8e8e'
    },
    light: {
      bgPrimary: '#f6f5f2',
      textPrimary: '#141414',
      textSecondary: '#5a5a5a'
    }
  };

  const adjustHexColor = (hex, delta) => {
    const clean = (hex || '').replace('#', '');
    if (clean.length !== 6)
      return hex;
    const clamp = (n) => Math.max(0, Math.min(255, n));
    const r = clamp(parseInt(clean.slice(0, 2), 16) + delta);
    const g = clamp(parseInt(clean.slice(2, 4), 16) + delta);
    const b = clamp(parseInt(clean.slice(4, 6), 16) + delta);
    return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  };

  const applyThemePreview = () => {
    const t = state.theme;
    const mode = t.mode === 'light' ? 'light' : 'dark';
    const root = document.documentElement;
    const clean = (t.accent || '').replace('#', '');
    const accentRgb =
      clean.length === 6
      ? `${parseInt(clean.slice(0, 2), 16)}, ${parseInt(clean.slice(2, 4), 16)}, ${parseInt(clean.slice(4, 6), 16)}`
      : '59, 130, 246';

    root.setAttribute('data-theme-mode', mode);
    root.style.setProperty('--bg-primary', t.bgPrimary);
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent-hover', adjustHexColor(t.accent, 22));
    root.style.setProperty('--accent-deep', adjustHexColor(t.accent, -34));
    root.style.setProperty('--text-primary', t.textPrimary);
    root.style.setProperty('--text-secondary', t.textSecondary);
    document.body.style.backgroundImage = `radial-gradient(ellipse 75% 45% at 50% 0%, rgba(${accentRgb}, ${mode === 'light' ? '0.08' : '0.09'}) 0%, transparent 65%)`;
  };

  const renderThemeTab = () => {
    const t = state.theme;
    const mode = t.mode === 'light' ? 'light' : 'dark';
    document.getElementById('modeDarkBtn').classList.toggle('is-active', mode === 'dark');
    document.getElementById('modeLightBtn').classList.toggle('is-active', mode === 'light');

    document.getElementById('themeAccent').value = t.accent;
    document.getElementById('themeAccentHex').value = t.accent;
    document.getElementById('themeBgPrimary').value = t.bgPrimary;
    document.getElementById('themeBgPrimaryHex').value = t.bgPrimary;
    document.getElementById('themeTextPrimary').value = t.textPrimary;
    document.getElementById('themeTextPrimaryHex').value = t.textPrimary;
    document.getElementById('themeTextSecondary').value = t.textSecondary;
    document.getElementById('themeTextSecondaryHex').value = t.textSecondary;

    const presetList = document.getElementById('themePresetList');
    presetList.innerHTML = '';
    THEME_PRESETS.forEach((p, idx) => {
      const isMatch = p.accent.toLowerCase() === t.accent.toLowerCase();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `album-filter-btn ${isMatch ? 'is-active' : ''}`;
      btn.dataset.themePreset = String(idx);
      btn.innerHTML = `<span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${p.accent}; margin-right:8px; border:1px solid rgba(255,255,255,0.4);"></span>${p.name}`;
      presetList.appendChild(btn);
    });
    applyThemePreview();
    renderShowcaseTab();
    renderAlbumTab();
  };

  // ===== TAB PEMBAYARAN =====
  const renderPaymentTab = () => {
    const root = document.getElementById('payRoot');
    if (!root) return;
    const p = state.payments;
    const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const field = (label, attr, val, type = 'text') => `<div class="admin-field"><label>${label}</label><input type="${type}" ${attr} value="${esc(val || '')}" /></div>`;
    const media = (key, src, label) => `<div class="admin-media-row"><div class="admin-thumb" data-pay-thumb="${key}" style="width:64px;height:64px;border-radius:12px;"></div><label class="admin-btn-sm admin-file-label">${label}<input type="file" accept="image/*" data-pay-upload="${key}" /></label></div>`;
    root.innerHTML = `
      <div class="admin-card"><h3>Umum</h3>
        ${field('Nomor WhatsApp (untuk tombol Kirim bukti transfer)', 'data-pay-top="whatsapp"', p.whatsapp)}
        ${field('Kalimat pembuka halaman', 'data-pay-top="intro"', p.intro)}
      </div>
      <div id="payMethods"></div>
      <div style="margin:14px 0;"><button type="button" class="btn-pill btn-pill--orange" id="payAdd"><span>+ Tambah Metode</span></button></div>
      <div class="admin-card"><h3>QRIS</h3>
        <label style="display:flex;gap:8px;align-items:center;margin-bottom:10px;"><input type="checkbox" data-pay-qris-on ${p.qris.enabled !== false ? 'checked' : ''} /> Tampilkan kartu QRIS</label>
        ${media('qris-image', p.qris.image, 'Upload Gambar QRIS')}
        ${media('qris-logo', p.qris.logo, 'Upload Logo QRIS')}
      </div>`;
    const list = root.querySelector('#payMethods');
    p.methods.forEach((m, i) => {
      const box = document.createElement('div');
      box.className = 'admin-item-box';
      box.innerHTML = `<div class="admin-item-top"><span class="admin-item-badge">Metode #${i + 1}</span><button type="button" class="admin-btn-sm admin-btn-danger" data-pay-del="${i}">Hapus</button></div>
        ${media('m' + i, m.logo, 'Upload Logo')}
        ${field('Nama (BCA, DANA, dll)', `data-pay-m="${i}" data-k="name"`, m.name)}
        ${field('Nomor rekening / akun', `data-pay-m="${i}" data-k="number"`, m.number)}
        ${field('Atas nama', `data-pay-m="${i}" data-k="holder"`, m.holder)}
        ${field('Warna kartu', `data-pay-m="${i}" data-k="color"`, m.color || '#3b82f6', 'color')}`;
      list.appendChild(box);
    });
    root.querySelectorAll('[data-pay-thumb]').forEach((t) => {
      const k = t.dataset.payThumb;
      renderThumb(t, k === 'qris-image' ? p.qris.image : k === 'qris-logo' ? p.qris.logo : p.methods[+k.slice(1)]?.logo, '#ffffff');
    });
  };
  const bindPaymentTab = () => {
    const root = document.getElementById('payRoot');
    if (!root) return;
    root.addEventListener('input', (e) => {
      const t = e.target, p = state.payments;
      if (t.dataset.payTop) p[t.dataset.payTop] = t.value;
      else if (t.dataset.payM !== undefined) p.methods[+t.dataset.payM][t.dataset.k] = t.value;
      else if (t.hasAttribute('data-pay-qris-on')) p.qris.enabled = t.checked;
      else return;
      saveData();
    });
    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-pay-del],#payAdd');
      if (!t) return;
      const p = state.payments;
      if (t.id === 'payAdd') p.methods.push({ name: 'Metode baru', number: '', holder: '', color: '#3b82f6', logo: '' });
      else if (confirm('Hapus metode ini?')) p.methods.splice(+t.dataset.payDel, 1);
      else return;
      renderPaymentTab();
      saveData();
    });
    root.addEventListener('change', async (e) => {
      const t = e.target, k = t.dataset.payUpload;
      if (!k || !t.files[0]) return;
      try {
        showToast('Mengunggah...', true);
        const url = await uploadImageToBucket(t.files[0], 'pay');
        const p = state.payments;
        if (k === 'qris-image') p.qris.image = url;
        else if (k === 'qris-logo') p.qris.logo = url;
        else p.methods[+k.slice(1)].logo = url;
        renderPaymentTab();
        saveData();
      } catch (err) {
        console.error(err);
        showToast('Gagal mengunggah gambar', true);
      }
    });
  };

  const renderAll = () => {
    renderHeroTab();
    renderShowcaseTab();
    renderAlbumTab();
    renderFooterTab();
    renderThemeTab();
    renderPaymentTab();
  };

  // Bind Hero Inputs
  const bindText = (id, section, key) => {
    const el = document.getElementById(id);
    if (!el)
      return;
    el.addEventListener('input', () => {
      state[section][key] = el.value;
      saveData();
    });
  };

  bindText('heroBrandName', 'hero', 'brandName');
  bindText('heroStatusText', 'hero', 'statusText');
  bindText('heroWordmark', 'hero', 'wordmark');
  bindText('heroCtaText', 'hero', 'ctaText');
  bindText('heroSubtitle', 'hero', 'subtitle');
  bindText('heroBio', 'hero', 'bio');

  bindText('showcaseHeading', 'showcase', 'heading');
  bindText('showcaseSubtext', 'showcase', 'subtext');
  bindText('showcaseCtaText', 'showcase', 'ctaText');

  bindText('albumKicker', 'album', 'kicker');
  bindText('albumHeading', 'album', 'heading');
  bindText('albumSubtext', 'album', 'subtext');
  bindText('albumStoryTitle', 'album', 'storyTitle');
  bindText('albumStoryCopy', 'album', 'storyCopy');

  bindText('footerTagline', 'footer', 'tagline');
  bindText('footerStatusText', 'footer', 'statusText');
  bindText('footerCopyright', 'footer', 'copyright');
  bindText('footerWhatsapp', 'footer', 'whatsapp');
  bindText('footerWhatsappUrl', 'footer', 'whatsappUrl');
  bindText('footerEmail', 'footer', 'email');
  bindText('footerLocation', 'footer', 'location');

  // Software Tools delegation
  const toolList = document.getElementById('toolList');
  if (toolList) {
    toolList.addEventListener('input', (e) => {
      const idx = e.target.dataset.toolName;
      if (idx !== undefined && state.tools[idx]) {
        state.tools[idx].name = e.target.value;
        saveData();
      }
    });

    toolList.addEventListener('change', async (e) => {
      const idx = e.target.dataset.uploadToolIcon;
      if (idx !== undefined && e.target.files?.[0] && hasLoadedFromSupabase) {
        try {
          showToast('Menyimpan...', true);
          const newUrl = await uploadImageToBucket(e.target.files[0], 'tool', {
            grayscale: true
          });
          const oldUrl = state.tools[idx].iconSrc;
          state.tools[idx].iconSrc = newUrl;
          renderToolsTab();
          await deleteBucketImages(oldUrl);
          clearTimeout(saveDebounceTimer);
          await persistToSupabase();
        } catch (err) {
          showToast(`Gagal menyimpan: ${(err?.message || 'Upload gagal').slice(0, 50)}`);
        } finally {
          e.target.value = '';
        }
      }
    });

    toolList.addEventListener('click', async (e) => {
      const rm = e.target.dataset.removeTool;
      if (rm !== undefined) {
        const removed = state.tools.splice(Number(rm), 1)[0];
        renderToolsTab();
        await deleteBucketImages(removed?.iconSrc);
        saveData();
        return;
      }
      const clr = e.target.dataset.clearToolIcon;
      if (clr !== undefined) {
        const oldUrl = state.tools[clr].iconSrc;
        state.tools[clr].iconSrc = '';
        renderToolsTab();
        await deleteBucketImages(oldUrl);
        saveData();
      }
    });
  }

  const addToolBtn = document.getElementById('addToolBtn');
  if (addToolBtn) {
    addToolBtn.addEventListener('click', () => {
      if (!Array.isArray(state.tools))
        state.tools = [];
      state.tools.push({
        name: 'Aplikasi Baru',
        iconSrc: '',
        rounded: true
      });
      renderToolsTab();
      saveData();
    });
  }

  // Avatar & Portrait uploads
  document.getElementById('uploadAvatarInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file || !hasLoadedFromSupabase)
      return;
    try {
      showToast('Menyimpan...', true);
      const newUrl = await uploadImageToBucket(file, 'avatar');
      const oldUrl = state.hero.avatarSrc;
      state.hero.avatarSrc = newUrl;
      renderHeroTab();
      await deleteBucketImages(oldUrl);
      clearTimeout(saveDebounceTimer);
      await persistToSupabase();
    } catch (err) {
      showToast(`Gagal menyimpan: ${(err?.message || 'Upload gagal').slice(0, 50)}`);
    } finally {
      e.target.value = '';
    }
  });

  document.getElementById('resetAvatarBtn').addEventListener('click', async () => {
    if (!hasLoadedFromSupabase)
      return;
    const oldUrl = state.hero.avatarSrc;
    state.hero.avatarSrc = 'logo-said.png';
    renderHeroTab();
    await deleteBucketImages(oldUrl);
    saveData();
  });

  document.getElementById('uploadPortraitInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file || !hasLoadedFromSupabase)
      return;
    try {
      showToast('Menyimpan...', true);
      const newUrl = await uploadImageToBucket(file, 'portrait');
      const oldUrl = state.hero.portraitSrc;
      state.hero.portraitSrc = newUrl;
      renderHeroTab();
      await deleteBucketImages(oldUrl);
      clearTimeout(saveDebounceTimer);
      await persistToSupabase();
    } catch (err) {
      showToast(`Gagal menyimpan: ${(err?.message || 'Upload gagal').slice(0, 50)}`);
    } finally {
      e.target.value = '';
    }
  });

  document.getElementById('resetPortraitBtn').addEventListener('click', async () => {
    if (!hasLoadedFromSupabase)
      return;
    const oldUrl = state.hero.portraitSrc;
    state.hero.portraitSrc = 'assets/hero-portrait.png';
    renderHeroTab();
    await deleteBucketImages(oldUrl);
    saveData();
  });

  // Showcase delegation
  const showcaseList = document.getElementById('showcaseCardList');
  showcaseList.addEventListener('input', (e) => {
    const idx = e.target.dataset.showcaseColor;
    if (idx !== undefined) {
      state.showcase.cards[idx].color = e.target.value;
      renderThumb(showcaseList.querySelector(`[data-showcase-thumb="${idx}"]`), state.showcase.cards[idx].imageSrc, e.target.value);
      saveData();
    }
  });
  showcaseList.addEventListener('change', async (e) => {
    const idx = e.target.dataset.uploadShowcase;
    if (idx !== undefined && e.target.files?.[0] && hasLoadedFromSupabase) {
      try {
        showToast('Menyimpan...', true);
        const newUrl = await uploadImageToBucket(e.target.files[0], 'showcase');
        const oldUrl = state.showcase.cards[idx].imageSrc;
        state.showcase.cards[idx].imageSrc = newUrl;
        renderShowcaseTab();
        await deleteBucketImages(oldUrl);
        clearTimeout(saveDebounceTimer);
        await persistToSupabase();
      } catch (err) {
        showToast(`Gagal menyimpan: ${(err?.message || 'Upload gagal').slice(0, 50)}`);
      } finally {
        e.target.value = '';
      }
    }
  });
  showcaseList.addEventListener('click', async (e) => {
    const rm = e.target.dataset.removeShowcase;
    if (rm !== undefined) {
      const removed = state.showcase.cards.splice(Number(rm), 1)[0];
      renderShowcaseTab();
      await deleteBucketImages(removed?.imageSrc);
      saveData();
      return;
    }
    const clr = e.target.dataset.clearShowcaseImg;
    if (clr !== undefined) {
      const oldUrl = state.showcase.cards[clr].imageSrc;
      state.showcase.cards[clr].imageSrc = '';
      renderShowcaseTab();
      await deleteBucketImages(oldUrl);
      saveData();
    }
  });

  document.getElementById('addShowcaseCardBtn').addEventListener('click', () => {
    state.showcase.cards.push({
      title: `Showcase Card ${state.showcase.cards.length + 1}`,
      color: DEFAULT_ORANGE,
      imageSrc: ''
    });
    renderShowcaseTab();
    saveData('Kartu Showcase ditambahkan');
  });

  // Category management
  const slugify = (str) =>
    str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `kat-${Date.now()}`;

  document.getElementById('addCategoryBtn').addEventListener('click', () => {
    const input = document.getElementById('newCategoryName');
    const label = (input.value || '').trim();
    if (!label)
      return;
    let key = slugify(label);
    if (state.album.categories.some((c) => c.key === key)) {
      key = `${key}-${Date.now().toString().slice(-3)}`;
    }
    state.album.categories.push({
      key,
      label
    });
    input.value = '';
    renderAlbumTab();
    saveData(`Kategori "${label}" ditambahkan`);
  });

  document.getElementById('categoryList').addEventListener('click', (e) => {
    const idx = e.target.dataset.removeCat;
    if (idx !== undefined) {
      if (state.album.categories.length <= 1) {
        alert('Minimal harus ada 1 kategori.');
        return;
      }
      const removed = state.album.categories.splice(Number(idx), 1)[0];
      const fallbackKey = state.album.categories[0].key;
      state.album.works.forEach((w) => {
        if (w.categoryKey === removed.key)
          w.categoryKey = fallbackKey;
      });
      if (activeAdminCategoryFilter === removed.key)
        activeAdminCategoryFilter = 'all';
      renderAlbumTab();
      saveData(`Kategori "${removed.label}" dihapus`);
      return;
    }

    const chip = e.target.closest('[data-select-cat]');
    if (chip) {
      const key = chip.dataset.selectCat;
      activeAdminCategoryFilter = activeAdminCategoryFilter === key ? 'all' : key;
      renderAlbumTab();
    }
  });

  document.getElementById('adminCategoryFilterBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter-cat]');
    if (!btn)
      return;
    activeAdminCategoryFilter = btn.dataset.filterCat || 'all';
    renderAlbumTab();
  });

  // Album delegation
  const albumList = document.getElementById('albumWorkList');
  albumList.addEventListener('change', async (e) => {
    const d = e.target.dataset;
    if (d.workCat !== undefined) {
      state.album.works[d.workCat].categoryKey = e.target.value;
      renderAlbumTab();
      saveData();
    }
    if (d.workRatio !== undefined) {
      state.album.works[d.workRatio].ratio = e.target.value;
      renderAlbumTab();
      saveData();
    }
    if (d.uploadWork !== undefined && e.target.files?.[0] && hasLoadedFromSupabase) {
      try {
        showToast('Menyimpan...', true);
        const newUrl = await uploadImageToBucket(e.target.files[0], 'album');
        const oldUrl = state.album.works[d.uploadWork].imageSrc;
        state.album.works[d.uploadWork].imageSrc = newUrl;
        renderAlbumTab();
        await deleteBucketImages(oldUrl);
        clearTimeout(saveDebounceTimer);
        await persistToSupabase();
      } catch (err) {
        showToast(`Gagal menyimpan: ${(err?.message || 'Upload gagal').slice(0, 50)}`);
      } finally {
        e.target.value = '';
      }
    }
  });
  albumList.addEventListener('click', async (e) => {
    const rm = e.target.dataset.removeWork;
    if (rm !== undefined) {
      const removed = state.album.works.splice(Number(rm), 1)[0];
      renderAlbumTab();
      await deleteBucketImages(removed?.imageSrc);
      saveData();
      return;
    }
    const clr = e.target.dataset.clearWorkImg;
    if (clr !== undefined) {
      const oldUrl = state.album.works[clr].imageSrc;
      state.album.works[clr].imageSrc = '';
      renderAlbumTab();
      await deleteBucketImages(oldUrl);
      saveData();
    }
  });

  document.getElementById('addWorkBtn').addEventListener('click', () => {
    const defaultCat =
      activeAdminCategoryFilter !== 'all'
      ? activeAdminCategoryFilter
      : state.album.categories[0]?.key || 'branding';
    state.album.works.unshift({
      categoryKey: defaultCat,
      ratio: '4 / 5',
      imageSrc: ''
    });
    renderAlbumTab();
    saveData('Kartu baru ditambahkan ke album');
  });

  // Social Media delegation
  const socialList = document.getElementById('socialList');
  socialList.addEventListener('input', (e) => {
    const d = e.target.dataset;
    if (d.socPlatform !== undefined) {
      state.footer.socials[d.socPlatform].platform = e.target.value;
      saveData();
    }
    if (d.socHandle !== undefined) {
      state.footer.socials[d.socHandle].handle = e.target.value;
      saveData();
    }
    if (d.socUrl !== undefined) {
      state.footer.socials[d.socUrl].url = e.target.value;
      saveData();
    }
  });
  socialList.addEventListener('click', (e) => {
    const rm = e.target.dataset.removeSocial;
    if (rm !== undefined) {
      state.footer.socials.splice(Number(rm), 1);
      renderFooterTab();
      saveData('Media sosial dihapus');
    }
  });
  document.getElementById('addSocialBtn').addEventListener('click', () => {
    state.footer.socials.push({
      platform: 'Dribbble',
      handle: '@said_dsg',
      url: 'https://dribbble.com/'
    });
    renderFooterTab();
    saveData('Media sosial ditambahkan');
  });

  // Theme & Color bindings
  const bindColorPair = (colorId, hexId, key) => {
    const colorEl = document.getElementById(colorId);
    const hexEl = document.getElementById(hexId);
    if (!colorEl || !hexEl)
      return;
    colorEl.addEventListener('input', () => {
      state.theme[key] = colorEl.value;
      hexEl.value = colorEl.value;
      renderThemeTab();
      saveData('Warna tema diperbarui');
    });
    hexEl.addEventListener('input', () => {
      const val = hexEl.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        state.theme[key] = val;
        colorEl.value = val;
        renderThemeTab();
        saveData('Warna tema diperbarui');
      }
    });
  };

  bindColorPair('themeAccent', 'themeAccentHex', 'accent');
  bindColorPair('themeBgPrimary', 'themeBgPrimaryHex', 'bgPrimary');
  bindColorPair('themeTextPrimary', 'themeTextPrimaryHex', 'textPrimary');
  bindColorPair('themeTextSecondary', 'themeTextSecondaryHex', 'textSecondary');

  document.querySelectorAll('[data-theme-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.themeMode === 'light' ? 'light' : 'dark';
      const base = MODE_DEFAULTS[mode];
      state.theme = {
        ...state.theme,
        mode,
        bgPrimary: base.bgPrimary,
        textPrimary: base.textPrimary,
        textSecondary: base.textSecondary
      };
      renderThemeTab();
      saveData(`Tema ${mode === 'light' ? 'Terang' : 'Gelap'} diaktifkan`);
    });
  });

  document.getElementById('themePresetList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-preset]');
    if (!btn)
      return;
    const p = THEME_PRESETS[Number(btn.dataset.themePreset)];
    if (!p)
      return;
    state.theme.accent = p.accent;
    renderThemeTab();
    saveData(`Warna aksen "${p.name}" diterapkan`);
  });

  document.getElementById('resetThemeBtn').addEventListener('click', () => {
    state.theme = getDefaultData().theme;
    renderThemeTab();
    saveData('Warna tema dikembalikan ke default');
  });

  // Pengaturan Akun & Reset
  const accountModal = document.getElementById('accountModal');
  const adminLockModal = document.getElementById('adminLockModal');

  const showLoginModal = () => {
    adminLockModal.classList.add('is-open');
    adminLockModal.setAttribute('aria-hidden', 'false');
  };

  const hideLoginModal = () => {
    adminLockModal.classList.remove('is-open');
    adminLockModal.setAttribute('aria-hidden', 'true');
  };

  const openAccountModal = () => {
    if (!currentSessionUser)
      return;
    document.getElementById('accAdminName').value =
      currentSessionUser.user_metadata?.admin_name || 'SAID DESIGN';
    document.getElementById('accEmail').value = currentSessionUser.email || '';
    document.getElementById('accPassword').value = '';
    accountModal.classList.add('is-open');
    accountModal.setAttribute('aria-hidden', 'false');
  };

  const closeAccountModal = () => {
    accountModal.classList.remove('is-open');
    accountModal.setAttribute('aria-hidden', 'true');
  };

  document.getElementById('accountSettingsBtn').addEventListener('click', openAccountModal);
  document.getElementById('closeAccountModalBtn').addEventListener('click', closeAccountModal);
  accountModal.addEventListener('click', (e) => {
    if (e.target === accountModal)
      closeAccountModal();
  });

  document.getElementById('accountForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentSessionUser)
      return;

    const nextAdminName = document.getElementById('accAdminName').value.trim() || 'SAID DESIGN';
    const nextEmail = document.getElementById('accEmail').value.trim();
    const nextPass = document.getElementById('accPassword').value;

    if (nextPass && nextPass.length < 12) {
      alert('Password baru minimal 12 karakter.');
      return;
    }

    const emailChanged = Boolean(nextEmail && nextEmail !== (currentSessionUser.email || ''));
    const updatePayload = {
      data: {
        admin_name: nextAdminName
      }
    };
    if (emailChanged)
      updatePayload.email = nextEmail;
    if (nextPass)
      updatePayload.password = nextPass;

    const {
      data,
      error
    } = await supabase.auth.updateUser(updatePayload);
    if (error) {
      alert(`Gagal memperbarui akun: ${error.message}`);
      return;
    }

    if (data?.user)
      currentSessionUser = data.user;
    closeAccountModal();

    if (emailChanged) {
      alert('Link konfirmasi telah dikirim ke email baru Anda. Email lama masih berlaku sampai email baru dikonfirmasi.');
      showToast('Link konfirmasi dikirim ke email baru');
    } else {
      showToast('Pengaturan akun berhasil disimpan');
    }
  });

  document.getElementById('lockAdminNowBtn').addEventListener('click', async () => {
    await supabase.auth.signOut();
    currentSessionUser = null;
    hasLoadedFromSupabase = false;
    closeAccountModal();
    showLoginModal();
  });

  document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errEl = document.getElementById('loginErrorMsg');
    errEl.style.display = 'none';

    const {
      data,
      error
    } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error || !data?.user) {
      errEl.textContent = 'Email atau password salah.';
      errEl.style.display = 'block';
      return;
    }

    currentSessionUser = data.user;
    document.getElementById('loginPassword').value = '';
    hideLoginModal();

    try {
      await loadDataFromSupabase();
      renderAll();
      const adminName = currentSessionUser.user_metadata?.admin_name || 'Admin';
      showToast(`Selamat datang, ${adminName}`);
    } catch (err) {
      showToast(`Gagal memuat: ${(err?.message || 'Error').slice(0, 50)}`);
    }
  });

  document.getElementById('resetDefaultBtn').addEventListener('click', async () => {
    if (!hasLoadedFromSupabase || !currentSessionUser)
      return;
    if (!confirm('Ini akan mengembalikan semua konten ke default untuk semua pengunjung. Lanjutkan?'))
      return;

    const oldUrls = [
      state.hero?.avatarSrc,
      state.hero?.portraitSrc,
      ...(state.tools || []).map((t) => t.iconSrc),
      ...(state.showcase?.cards || []).map((c) => c.imageSrc),
      ...(state.album?.works || []).map((w) => w.imageSrc)
    ];

    state = getDefaultData();
    clearTimeout(saveDebounceTimer);
    await persistToSupabase();
    await deleteBucketImages(oldUrls);
    renderAll();
  });

  bindPaymentTab();

  const initAdminSession = async () => {
    if (!supabase) {
      showLoginModal();
      document.documentElement.classList.remove('theme-pending');
      return;
    }
    const {
      data,
      error
    } = await supabase.auth.getSession();
    if (error || !data?.session?.user) {
      currentSessionUser = null;
      hasLoadedFromSupabase = false;
      showLoginModal();
      document.documentElement.classList.remove('theme-pending');
      return;
    }
    currentSessionUser = data.session.user;
    hideLoginModal();
    try {
      await loadDataFromSupabase();
      renderAll();
    } catch (err) {
      showToast(`Gagal memuat: ${(err?.message || 'Error').slice(0, 50)}`);
    } finally {
      document.documentElement.classList.remove('theme-pending');
    }
  };

  initAdminSession();
});
