(() => {
  const sb = window.supabaseClient;
  const $ = (id) => document.getElementById(id);
  const MAX_BYTES = 100 * 1024 * 1024;
  const TABLE = 'vault_items';
  let items = [];
  let editingId = null; // null = unggah baru
  let thumbImg = null;  // HTMLImageElement terpilih
  let thumbRatio = '';
  let busy = false;

  const toast = (msg) => {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('is-on'), 2600);
  };

  const fmtSize = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
  const fmtDate = (s) => new Date(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  const token = async () => (await sb.auth.getSession()).data.session?.access_token;

  const api = async (payload) => {
    const t = await token();
    if (!t) throw new Error('Sesi habis, silakan login ulang.');
    const r = await fetch('/api/vault', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
      body: JSON.stringify(payload)
    });
    let j = {};
    try { j = await r.json(); } catch (_) {}
    if (!r.ok) throw new Error(j.error || 'Server error (' + r.status + ')');
    return j;
  };

  /* ---------- tampilan login / app ---------- */
  const show = (loggedIn) => {
    $('loginView').hidden = loggedIn;
    $('appView').hidden = !loggedIn;
  };

  /* ---------- daftar ---------- */
  const tilt = (c) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    c.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
      c.style.setProperty('--rx', ((0.5 - y) * 9).toFixed(2) + 'deg');
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  };

  const render = () => {
    const q = $('searchInput').value.trim().toLowerCase();
    const list = items.filter((i) => !q || (i.title + ' ' + (i.note || '')).toLowerCase().includes(q));
    const grid = $('grid');
    grid.textContent = '';
    $('empty').hidden = items.length > 0;
    const total = items.reduce((s, i) => s + (Number(i.file_size) || 0), 0);
    $('summary').textContent = items.length
      ? `${items.length} project · ${fmtSize(total)} tersimpan`
      : 'Belum ada project.';

    list.forEach((it, idx) => {
      const card = document.createElement('article');
      card.className = 'v-card';
      card.style.setProperty('--i', String(Math.min(idx, 12)));
      tilt(card);

      const th = document.createElement('div');
      th.className = 'v-thumb';
      if (it.thumb) { const im = document.createElement('img'); im.src = it.thumb; im.alt = ''; th.appendChild(im); }
      if (it.ratio) { const b = document.createElement('span'); b.className = 'v-badge'; b.textContent = it.ratio; th.appendChild(b); }
      card.appendChild(th);

      const body = document.createElement('div');
      body.className = 'v-body';
      const nm = document.createElement('div'); nm.className = 'v-name'; nm.textContent = it.title; body.appendChild(nm);
      const meta = document.createElement('div'); meta.className = 'v-meta';
      meta.textContent = `${fmtDate(it.created_at)} · ${fmtSize(Number(it.file_size) || 0)}`; body.appendChild(meta);
      if (it.note) { const n = document.createElement('div'); n.className = 'v-note'; n.textContent = it.note; body.appendChild(n); }

      const row = document.createElement('div'); row.className = 'v-row';
      const dl = document.createElement('button'); dl.type = 'button'; dl.className = 'v-btn v-btn--accent'; dl.textContent = 'Download';
      dl.onclick = () => download(it, dl);
      const ed = document.createElement('button'); ed.type = 'button'; ed.className = 'v-btn v-btn--icon'; ed.textContent = 'Edit'; ed.onclick = () => openModal(it);
      const del = document.createElement('button'); del.type = 'button'; del.className = 'v-btn v-btn--icon v-btn--danger'; del.textContent = 'Hapus'; del.onclick = () => remove(it, del);
      row.append(dl, ed, del);
      body.appendChild(row);
      card.appendChild(body);
      grid.appendChild(card);
    });
  };

  const load = async () => {
    $('summary').textContent = 'Memuat…';
    const { data, error } = await sb.from(TABLE).select('*').order('created_at', { ascending: false });
    if (error) {
      $('summary').textContent = 'Gagal memuat: ' + error.message + ' (cek SQL & akun admin)';
      return;
    }
    items = data || [];
    render();
  };

  const download = async (it, btn) => {
    const old = btn.textContent;
    btn.disabled = true; btn.textContent = 'Menyiapkan…';
    try {
      const { url } = await api({ action: 'download-url', key: it.file_key, filename: it.file_name });
      const a = document.createElement('a');
      a.href = url; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) { toast(e.message); }
    btn.disabled = false; btn.textContent = old;
  };

  const remove = async (it, btn) => {
    if (!confirm(`Hapus "${it.title}" beserta filenya? Tidak bisa dikembalikan.`)) return;
    btn.disabled = true;
    try {
      await api({ action: 'delete', key: it.file_key });
      const { error } = await sb.from(TABLE).delete().eq('id', it.id);
      if (error) throw error;
      items = items.filter((x) => x.id !== it.id);
      render();
      toast('Project dihapus');
    } catch (e) { toast(e.message || 'Gagal menghapus'); btn.disabled = false; }
  };

  /* ---------- thumbnail 16:9 ---------- */
  const RATIOS = [['9:16', 9 / 16], ['4:5', 4 / 5], ['3:4', 3 / 4], ['1:1', 1], ['4:3', 4 / 3], ['3:2', 3 / 2], ['16:9', 16 / 9]];
  const detectRatio = (w, h) => {
    const r = w / h;
    let best = null;
    RATIOS.forEach(([n, v]) => { const d = Math.abs(v - r) / v; if (!best || d < best.d) best = { n, d }; });
    return best && best.d < 0.06 ? best.n : `${w}×${h}`;
  };

  const drawCover = (ctx, img, W, H) => {
    const s = Math.max(W / img.width, H / img.height);
    const w = img.width * s, h = img.height * s;
    ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
  };

  const drawThumb = (canvas) => {
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0c0c0c';
    ctx.fillRect(0, 0, W, H);
    if (!thumbImg) return;
    const fit = $('fitMode').value;
    const bg = $('bgMode').value;
    if (fit === 'cover') { drawCover(ctx, thumbImg, W, H); return; }
    if (bg === 'white') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); }
    else if (bg === 'black') { ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, W, H); }
    else {
      // blur lintas browser: kecilkan lalu besarkan
      const sm = document.createElement('canvas'); sm.width = 32; sm.height = 18;
      drawCover(sm.getContext('2d'), thumbImg, 32, 18);
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sm, 0, 0, W, H);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, 0, W, H);
    }
    const s = Math.min(W / thumbImg.width, H / thumbImg.height);
    const w = thumbImg.width * s, h = thumbImg.height * s;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(thumbImg, (W - w) / 2, (H - h) / 2, w, h);
  };

  const canvasToDataUrl = (canvas) => {
    let u = canvas.toDataURL('image/webp', 0.8);
    if (!u.startsWith('data:image/webp')) u = canvas.toDataURL('image/jpeg', 0.82);
    return u;
  };

  const loadImage = (file) => new Promise((res, rej) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Gambar tidak bisa dibaca.')); };
    img.src = url;
  });

  /* ---------- modal ---------- */
  const setErr = (m) => { $('upErr').textContent = m || ''; };
  const setProgress = (pct, text) => {
    $('progress').style.display = pct == null ? 'none' : 'block';
    $('progress').firstElementChild.style.width = (pct || 0) + '%';
    $('progressText').textContent = text || '';
  };

  const openModal = (it) => {
    editingId = it ? it.id : null;
    thumbImg = null; thumbRatio = it ? it.ratio || '' : '';
    $('upTitle').textContent = it ? 'Edit project' : 'Unggah project';
    $('saveBtn').textContent = it ? 'Simpan perubahan' : 'Unggah';
    $('titleInput').value = it ? it.title : '';
    $('noteInput').value = it ? it.note || '' : '';
    $('thumbFile').value = ''; $('projectFile').value = '';
    $('fileField').hidden = Boolean(it);
    $('fitMode').value = 'contain'; $('bgMode').value = 'blur';
    $('fileInfo').textContent = '';
    setErr(''); setProgress(null, '');
    const c = $('preview');
    c.getContext('2d').clearRect(0, 0, c.width, c.height);
    if (it && it.thumb) {
      const im = new Image();
      im.onload = () => { c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); };
      im.src = it.thumb;
      $('thumbField').querySelector('label').textContent = 'Ganti foto thumbnail (opsional)';
    } else {
      $('thumbField').querySelector('label').textContent = 'Foto thumbnail (hasil desain)';
      drawThumb(c);
    }
    $('uploadModal').classList.add('is-open');
  };
  const closeModal = () => { if (!busy) $('uploadModal').classList.remove('is-open'); };

  $('openUpload').onclick = () => openModal(null);
  document.querySelectorAll('[data-close]').forEach((b) => (b.onclick = closeModal));
  $('uploadModal').addEventListener('click', (e) => { if (e.target === $('uploadModal')) closeModal(); });
  $('searchInput').addEventListener('input', render);
  ['fitMode', 'bgMode'].forEach((id) => $(id).addEventListener('change', () => drawThumb($('preview'))));

  $('thumbFile').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      thumbImg = await loadImage(f);
      thumbRatio = detectRatio(thumbImg.width, thumbImg.height);
      drawThumb($('preview'));
      setErr('');
      if (!$('titleInput').value) $('titleInput').value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').toUpperCase();
    } catch (err) { setErr(err.message); }
  });

  $('projectFile').addEventListener('change', (e) => {
    const f = e.target.files[0];
    $('fileInfo').textContent = f ? `${f.name} · ${fmtSize(f.size)}` + (f.size > MAX_BYTES ? ' — terlalu besar (maks. 100 MB)' : '') : '';
  });

  const putFile = (url, file, onProgress) => new Promise((res, rej) => {
    const x = new XMLHttpRequest();
    x.open('PUT', url);
    x.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(e.loaded / e.total); };
    x.onload = () => (x.status >= 200 && x.status < 300 ? res() : rej(new Error('Upload ditolak storage (' + x.status + ').')));
    x.onerror = () => rej(new Error('Upload gagal. Kemungkinan CORS bucket B2 belum diatur atau koneksi terputus (lihat SETUP.md langkah CORS).'));
    x.send(file);
  });

  $('saveBtn').onclick = async () => {
    if (busy) return;
    setErr('');
    const title = $('titleInput').value.trim();
    if (!title) return setErr('Judul wajib diisi.');
    const note = $('noteInput').value.trim();
    busy = true; $('saveBtn').disabled = true;
    try {
      const newThumb = thumbImg ? canvasToDataUrl($('preview')) : null;

      if (editingId) {
        const patch = { title, note };
        if (newThumb) { patch.thumb = newThumb; patch.ratio = thumbRatio; }
        const { data, error } = await sb.from(TABLE).update(patch).eq('id', editingId).select().single();
        if (error) throw error;
        items = items.map((x) => (x.id === editingId ? data : x));
        render(); busy = false; closeModal(); toast('Perubahan tersimpan');
        return;
      }

      const file = $('projectFile').files[0];
      if (!thumbImg) throw new Error('Pilih foto thumbnail dulu.');
      if (!file) throw new Error('Pilih file project yang akan diunggah.');
      if (file.size > MAX_BYTES) throw new Error('File lebih dari 100 MB.');

      setProgress(0, 'Menyiapkan…');
      const up = await api({ action: 'upload-url', filename: file.name, size: file.size });
      await putFile(up.url, file, (p) => setProgress(Math.round(p * 100), `Mengunggah… ${Math.round(p * 100)}%`));
      setProgress(100, 'Menyimpan data…');

      const { data, error } = await sb.from(TABLE).insert({
        title, note, ratio: thumbRatio, thumb: newThumb,
        file_key: up.key, file_name: up.fileName || file.name, file_size: file.size
      }).select().single();
      if (error) {
        try { await api({ action: 'delete', key: up.key }); } catch (_) {}
        throw error;
      }
      items.unshift(data);
      render(); busy = false; closeModal(); toast('Project tersimpan di arsip');
    } catch (err) {
      setErr(err.message || 'Terjadi kesalahan.');
      setProgress(null, '');
    } finally {
      busy = false; $('saveBtn').disabled = false;
    }
  };

  /* ---------- auth ---------- */
  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('lgErr').textContent = ''; $('lgBtn').disabled = true;
    const { error } = await sb.auth.signInWithPassword({ email: $('lgEmail').value.trim(), password: $('lgPass').value });
    $('lgBtn').disabled = false;
    if (error) { $('lgErr').textContent = 'Email atau password salah.'; return; }
    show(true); load();
  });
  $('logoutBtn').onclick = async () => { await sb.auth.signOut(); items = []; show(false); };

  (async () => {
    if (!sb) { document.body.textContent = 'Supabase belum dimuat.'; return; }
    const { data } = await sb.auth.getSession();
    if (data.session) { show(true); load(); } else { show(false); }
  })();
})();
