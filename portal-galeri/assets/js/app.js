/* =========================================================
   Galeri Kelas — app.js (Final Lengkap & Sesuai Figma)
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. DATA CONTOH -------------------------------- */
  const DB = {
    kategori: [
      { id: "kelas",     nama: "Kategori", jml: 12 },
      { id: "praktikum", nama: "Kategori", jml: 8 },
      { id: "lomba",     nama: "Kategori", jml: 6 },
      { id: "wisata",    nama: "Kategori", jml: 9 },
      { id: "upacara",   nama: "Kategori", jml: 5 },
      { id: "pentas",    nama: "Kategori", jml: 7 }
    ],

    kegiatan: [
      { id: "study-tour", nama: "Nama kegiatan",
        album: [
          { id: "a1", tanggal: "28 november", tahun: "2026", foto: 4 },
          { id: "a2", tanggal: "29 november", tahun: "2026", foto: 3 },
          { id: "a3", tanggal: "30 november", tahun: "2026", foto: 2 }
        ] },
      { id: "bakti", nama: "Nama kegiatan",
        album: [ { id: "b1", tanggal: "28 november", tahun: "2026", foto: 3 } ] },
      { id: "classmeeting", nama: "Nama kegiatan",
        album: [
          { id: "c1", tanggal: "28 november", tahun: "2026", foto: 4 },
          { id: "c2", tanggal: "30 november", tahun: "2026", foto: 2 }
        ] }
    ],

    postingan: [
      { id: "p1", lagu: "Always - Bon Jovi", deskripsi: "Isi deskripsi postingan", suka: 15900 },
      { id: "p2", lagu: "Birthday wish - nmiix", deskripsi: "1 day in my life", suka: 5000 },
      { id: "p3", lagu: "laskar pelangi - Nanda", deskripsi: "isi deskripsi", suka: 3200 },
      { id: "p4", lagu: "Always - Bon Jovi", deskripsi: "Isi deskripsi postingan", suka: 2100 }
    ],

    notifikasi: [
      { id: "n1", nama: "Nama siswa", aksi: "Telah Menyukai kategori", waktu: "sekarang" },
      { id: "n2", nama: "Nama siswa", aksi: "telah menyukai kegiatan", waktu: "4 hr" }
    ],

    akun: [
      { id: "u1", nama: "Taylor swifth", email: "telor@gmail.com", status: "Aktif", role: "user", daftar: "12 maret 1984", aktif: "20 menit lalu" },
      { id: "u2", nama: "han jisung", email: "quokka@gmail.com", status: "non aktif", role: "admin", daftar: "9 april 2007", aktif: "5 tahun lalu" }
    ]
  };

  /* ---------- 2. STATE -------------------------------------- */
  const state = {
    role: localStorage.getItem("gk-role") || "tamu",
    user: JSON.parse(localStorage.getItem("gk-user") || "null"),
    suka: new Set(JSON.parse(localStorage.getItem("gk-suka") || "[]"))
  };

  /* ---------- 3. HELPER ------------------------------------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = (n, c = "") => `<svg class="icon ${c}" aria-hidden="true"><use href="#i-${n}"></use></svg>`;
  const num = n => n >= 1000 ? (n / 1000).toFixed(1).replace(".", ",").replace(",0", "") + "k" : String(n);

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.classList.add("is-show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.classList.remove("is-show");
      setTimeout(() => (el.hidden = true), 220);
    }, 2300);
  }

  function simpan() {
    localStorage.setItem("gk-role", state.role);
    localStorage.setItem("gk-user", JSON.stringify(state.user));
    localStorage.setItem("gk-suka", JSON.stringify([...state.suka]));
  }

  const RAIL = {
    tamu: [
      { id: "home", label: "Beranda", icon: "home" },
      { id: "galery", label: "Galery", icon: "camera" },
      { id: "kegiatan", label: "Kegiatan", icon: "calendar" }
    ],
    user: [
      { id: "home", label: "Beranda", icon: "home" },
      { id: "galery", label: "Galery", icon: "camera" },
      { id: "kegiatan", label: "Kegiatan", icon: "calendar" },
      { id: "disukai", label: "Disukai", icon: "heart" }
    ],
    admin: [
      { id: "home", label: "Beranda", icon: "home" },
      { id: "galery", label: "Galery", icon: "camera" },
      { id: "kegiatan", label: "Kegiatan", icon: "calendar" },
      { id: "buat", label: "Buat postingan", icon: "plus" },
      { id: "notifikasi", label: "Notifikasi", icon: "bell" }
    ]
  };

  /* ---------- 4. KOMPONEN ----------------------------------- */
  function renderRail(active) {
    const items = RAIL[state.role] || RAIL.tamu;
    const btn = it => `
      <a class="rail-btn${active === it.id || (it.id === "galery" && active === "kat") ? " is-active" : ""}"
         href="#/${it.id}" aria-label="${it.label}" title="${it.label}"
         ${active === it.id ? 'aria-current="page"' : ""}>${ic(it.icon)}</a>`;

    const railEl = $("#rail");
    if (railEl) {
      railEl.innerHTML = `
        <div class="nav">${items.map(btn).join("")}</div>
        <div class="nav rail__bottom">
          <a class="rail-btn${active === "setting" ? " is-active" : ""}" href="#/setting"
             aria-label="setting" title="setting" ${active === "setting" ? 'aria-current="page"' : ""}>${ic("gear")}</a>
        </div>`;
    }
  }

  function topbar(title, opts = {}) {
    return `
      <header class="topbar">
        <h1 class="page-title">${title}</h1>
        <label class="search">
          ${ic("search")}
          <span class="sr-only">Cari</span>
          <input type="search" placeholder="Cari" data-cari autocomplete="off">
        </label>
        ${opts.kebab ? `<div class="topbar__right">
          <button class="kebab" type="button" data-kebab aria-label="Menu">${ic("dots")}</button>
          <div class="menu-wrap" hidden data-kebab-menu>
            <div class="dropdown">
              <a href="#/galery/pilih" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;padding:8px 12px">
                ${ic("edit")} Edit kategori
              </a>
              <button type="button" data-toast="Hapus kategori">${ic("trash")} Hapus</button>
            </div>
          </div>
        </div>` : ""}
      </header>`;
  }

  const kosong = txt => `<p class="empty" hidden data-empty>${txt}</p>`;

  function catCard(k, opts = {}) {
    return `
      <article class="cat-card${opts.pilih === k.id ? " is-pilih" : ""}" data-item="${k.nama}">
        <a class="cat-thumb" href="${opts.href || "#/kat/" + k.id}" aria-label="${k.nama}"></a>
        <a class="cat-label" href="${opts.href || "#/kat/" + k.id}">${k.nama}</a>
        ${opts.tools ? `<div class="cat-card__tools">
          <button class="mini-btn" type="button" data-toast="Edit ${k.nama}">${ic("edit")}</button>
          <button class="mini-btn" type="button" data-toast="Hapus ${k.nama}">${ic("trash")}</button>
        </div>` : ""}
      </article>`;
  }

  function kegCard(g) {
    return `
      <a class="keg-card" href="#/album/${g.id}" data-item="${g.nama}" aria-label="${g.nama}">
        <span class="keg-card__badge">${g.nama}</span>
      </a>`;
  }

  function dateCard(g, a) {
    return `
      <a class="date-card" href="#/kegfoto/${g.id}/${a.id}" data-item="${a.tanggal}" aria-label="${a.tanggal} ${a.tahun}">
        <span class="date-badge">${a.tanggal}<br>${a.tahun}</span>
      </a>`;
  }

  function actionMenu(items, pos = "") {
    return `
      <div class="menu-wrap" style="${pos}" hidden data-menu>
        <div class="action-menu">
          ${items.map(i => i.href 
            ? `<a href="${i.href}" aria-label="${i.label}" style="display:grid;place-items:center;width:38px;height:38px;border-radius:9px;color:#fff">${ic(i.icon)}</a>`
            : `<button type="button" data-toast="${i.label}" aria-label="${i.label}">${ic(i.icon)}</button>`
          ).join("")}
        </div>
      </div>`;
  }

  function photoItem(pid, opts = {}) {
    const liked = state.suka.has(pid);
    return `
      <figure class="photo-item" data-item="${opts.tag || ""}">
        <a class="photo-box ${opts.outline ? "photo-box--outline" : ""} ${opts.dim ? "is-dim" : ""}"
           href="${opts.href || "#/foto/" + pid}" aria-label="Buka foto"></a>
        ${opts.bar === false ? "" : `
        <div class="photo-acts">
          <button class="act${liked ? " is-liked" : ""}" type="button" data-like="${pid}"
                  aria-pressed="${liked}" aria-label="Sukai foto">${ic("heart")}</button>
          <div class="photo-acts__right">
            <button class="act" type="button" data-open-menu aria-label="Menu foto">${ic("dots")}</button>
            ${actionMenu(opts.menu || [], "right:0;top:44px;")}
          </div>
        </div>`}
      </figure>`;
  }

  function detailMediaView(opts) {
    const { headerTitle, kebab = false, backHref, item, prevHref, nextHref, menu = [], outline = false } = opts;
    return `
      ${topbar(headerTitle, { kebab })}
      <div class="subhead">
        <a class="back" href="${backHref}" aria-label="Kembali">${ic("back")}</a>
      </div>
      <div class="detail-sheet">
        <div class="detail-meta">
          <p class="music">${ic("music")} <span>${item.lagu}</span></p>
        </div>
        <div class="media-wrap">
          <a class="media-nav" href="${prevHref}" aria-label="Foto sebelumnya">${ic("back")}</a>
          <div class="media-stage">
            <div class="media-box ${outline ? "media-box--outline" : ""}">
              ${item.foto ? `<img src="${item.foto}" alt="${item.lagu}" loading="lazy">` : ""}
            </div>
            ${menu.length ? `
              <button class="act media-stage__dots" type="button" data-open-menu aria-label="Menu foto">${ic("dots")}</button>
              ${actionMenu(menu, "right:12px;top:52px;")}
            ` : ""}
          </div>
          <a class="media-nav" href="${nextHref}" aria-label="Foto berikutnya">${ic("chev")}</a>
        </div>
        <div class="detail-desc-box">
          <p class="caption">${item.deskripsi}</p>
        </div>
      </div>`;
  }

  /* ---------- 5. HALAMAN ------------------------------------ */
  function viewHome() {
    const login = state.role !== "tamu";
    const top = DB.postingan.slice(0, 2);
    const admin = state.role === "admin";
    return `
      ${topbar("HOME")}
      <div class="row-photo" style="grid-template-columns:repeat(${admin ? 4 : 5},minmax(0,1fr));margin-bottom:clamp(20px,3vw,34px)" data-ol>
        ${Array.from({ length: admin ? 3 : 5 }).map((_, i) => `
          <a class="photo-box photo-box--outline" href="#/home/story/${i}" aria-label="Postingan ${i + 1}"
             style="aspect-ratio:3/4;border-radius:16px"></a>`).join("")}
        ${admin ? `
          <a class="photo-box photo-box--outline" href="#/home/sorotan" aria-label="Buat Sorotan"
             style="aspect-ratio:3/4;border-radius:16px;display:grid;place-items:center">
             ${ic("plus", "icon")}</a>` : ""}
      </div>

      <div class="home-grid" style="display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(18px,3vw,38px)">
        <div>
          <h2 class="section-title">Galery</h2>
          <div style="border:12px solid var(--slate);border-radius:14px;padding:10px">
            <div class="row-photo" style="gap:10px">
              ${DB.kategori.slice(0, 3).map(k => `<a class="photo-box" href="#/kat/${k.id}" aria-label="${k.nama}" style="aspect-ratio:1/.9;border-radius:4px"></a>`).join("")}
            </div>
          </div>

          <h2 class="section-title" style="margin-top:clamp(16px,2.4vw,26px)">Kegiatan</h2>
          <div style="border:12px solid var(--slate-deep);border-radius:14px;padding:10px">
            <div class="row-photo" style="gap:10px">
              ${DB.kegiatan.map(g => `<a class="photo-box" href="#/album/${g.id}" aria-label="${g.nama}" style="aspect-ratio:1/.9;border-radius:4px"></a>`).join("")}
            </div>
          </div>
        </div>

        <div>
          <h2 class="section-title">Postingan teratas</h2>
          <div style="border:6px solid var(--slate);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:12px">
            ${top.map(p => `
              <div>
                <a class="photo-box" href="#/foto/${p.id}" aria-label="${p.lagu}"
                   style="aspect-ratio:4/3;border-radius:4px"></a>
                ${login ? `<p style="display:flex;align-items:center;gap:5px;font-size:12.5px;margin-top:4px">
                  <svg class="icon icon--xs" style="stroke:var(--heart);fill:var(--heart)" aria-hidden="true"><use href="#i-heart"></use></svg>
                  ${num(p.suka)}</p>` : ""}
              </div>`).join("")}
          </div>
        </div>
      </div>`;
  }

  /* HOME > BUAT SOROTAN (Langkah 1) */
  function viewHomeSorotan() {
    return `
      <div class="subhead" style="border-bottom:1.5px solid var(--line);padding-bottom:12px;margin-bottom:18px">
        <a class="back" href="#/home" aria-label="Kembali">${ic("back")}</a>
        <h2 class="subhead__title" style="font-family:var(--sans);font-weight:600">Buat Sorotan</h2>
      </div>
      <div style="max-width:920px;display:flex;flex-direction:column;gap:24px">
        <div>
          <h3 style="font-family:var(--serif);font-size:16px;margin-bottom:12px">Kategori</h3>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px">
            ${[0, 1, 2, 3].map(i => `
              <a class="photo-box photo-box--outline ${i === 3 ? 'photo-box--selected' : ''}" href="#/home/sorotan/pilih" aria-label="Pilih Kategori"
                 style="aspect-ratio:1/1;border-radius:14px;border-color:${i === 3 ? 'var(--tile-active)' : 'var(--ink)'};background:${i === 3 ? 'var(--tile-soft)' : '#fff'}"></a>
            `).join("")}
          </div>
        </div>
        <div>
          <h3 style="font-family:var(--serif);font-size:16px;margin-bottom:12px">Kegiatan</h3>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px">
            ${[0, 1, 2, 3].map(i => `
              <a class="photo-box photo-box--outline" href="#/home/sorotan/pilih" aria-label="Pilih Kegiatan"
                 style="aspect-ratio:1/1;border-radius:14px;border-color:var(--ink);background:#fff"></a>
            `).join("")}
          </div>
        </div>
      </div>`;
  }

/* HOME > BUAT SOROTAN (Langkah 1) */
  function viewHomeSorotan() {
    return `
      ${topbar("HOME")}
      <div class="subhead" style="border-bottom:1.5px solid var(--line);padding-bottom:12px;margin-bottom:18px;display:flex;align-items:center;gap:12px">
        <a class="back" href="#/home" aria-label="Kembali" style="display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:var(--slate,#e2edfb);text-decoration:none;color:inherit;">${ic("back")}</a>
        <h2 class="subhead__title" style="font-family:var(--sans);font-weight:600;font-size:18px;margin:0">Buat Sorotan</h2>
      </div>
      <div style="max-width:920px;display:flex;flex-direction:column;gap:24px">
        <div>
          <h3 style="font-family:var(--serif);font-size:16px;margin-bottom:12px">Kategori</h3>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px">
            ${[0, 1, 2, 3].map(i => `
              <a class="photo-box photo-box--outline ${i === 3 ? 'photo-box--selected' : ''}" href="#/home/sorotan/pilih" aria-label="Pilih Kategori"
                 style="aspect-ratio:1/1;border-radius:14px;border-color:${i === 3 ? 'var(--tile-active)' : 'var(--ink)'};background:${i === 3 ? 'var(--tile-soft)' : '#fff'}"></a>
            `).join("")}
          </div>
        </div>
        <div>
          <h3 style="font-family:var(--serif);font-size:16px;margin-bottom:12px">Kegiatan</h3>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px">
            ${[0, 1, 2, 3].map(i => `
              <a class="photo-box photo-box--outline" href="#/home/sorotan/pilih" aria-label="Pilih Kegiatan"
                 style="aspect-ratio:1/1;border-radius:14px;border-color:var(--ink);background:#fff"></a>
            `).join("")}
          </div>
        </div>
      </div>`;
  }
  
function viewHomeStory(id = "1") {
    const idx = Number(id) || 0;
    const storyId = String(id);
    const total = 5;
    const prevIdx = (idx - 1 + total) % total;
    const nextIdx = (idx + 1) % total;
    
    state.likedStories = state.likedStories || new Set();
    const isLiked = state.likedStories.has(storyId);

    // Mengubah label/ikon menu informasi agar sesuai dengan desain
    const menu = [
      { icon: "download", label: "Unduh" }, 
      { icon: "share", label: "Bagikan" }, 
      { icon: "info", label: "Informasi" } // Menggunakan ikon info
    ];
    
    return `
      ${topbar("HOME")}
      <div class="story-container" style="max-width:940px;margin:0 auto;display:flex;flex-direction:column;gap:12px">
        <div class="story-bars" style="display:grid;grid-template-columns:repeat(${total}, 1fr);gap:6px;padding:0 4px">
          ${Array.from({ length: total }).map((_, i) => `<div style="height:4px;border-radius:2px;background:${i === idx ? 'var(--tile-pilih)' : 'var(--line)'}"></div>`).join("")}
        </div>
        <div class="media-wrap" style="position:relative">
          <a class="media-nav" href="#/home/story/${prevIdx}" aria-label="Sebelumnya">${ic("back")}</a>
          <div class="media-stage" style="position:relative;width:100%">
            <div class="media-box media-box--outline" style="aspect-ratio:4/3;position:relative;background:#fff"></div>
            
            <!-- Tombol Titik Tiga Kanan Atas -->
            <button class="act media-stage__dots" type="button" data-open-menu aria-label="Menu" style="position:absolute;top:12px;right:12px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.15)">${ic("dots")}</button>
            ${actionMenu(menu, "right:12px;top:56px;")}

            <!-- Tombol Like di Kiri Bawah Sorotan -->
            <div style="position:absolute;left:20px;bottom:20px;z-index:5">
              <button type="button" onclick="toggleLikeStory('${storyId}')" aria-label="Sukai" style="background:#fff;border:1px solid var(--line);border-radius:50%;width:40px;height:40px;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.1)">
                <span id="like-icon-${storyId}" class="act ${isLiked ? "is-liked" : ""}" style="display:inline-flex">
                  ${ic("heart")}
                </span>
              </button>
            </div>

          </div>
          <a class="media-nav" href="#/home/story/${nextIdx}" aria-label="Berikutnya">${ic("chev")}</a>
        </div>
      </div>`;
  }
  
   function viewGalery() {
    const admin = state.role === "admin";
    return `
      ${topbar("GALERY", { kebab: admin })}
      <div class="grid-cat">
        ${DB.kategori.map(k => catCard(k, { tools: admin })).join("")}
      </div>`;
  }

  function viewGaleryPilih() {
    return `
      ${topbar("GALERY", { kebab: true })}
      <div class="subhead">
        ${ic("edit", "icon--sm")}
        <h2 class="subhead__title">Pilih kategori</h2>
        <a class="back" href="#/galery" aria-label="Kembali">${ic("back")}</a>
      </div>
      <div class="grid-cat">
        ${DB.kategori.map((k, i) => catCard(k, { href: "#/galery/edit/" + k.id, pilih: i === 0 ? k.id : null })).join("")}
      </div>`;
  }

  function viewGaleryEdit(id) {
    const k = DB.kategori.find(x => x.id === id) || DB.kategori[0];
    return `
      ${topbar("GALERY", { kebab: true })}
      <div class="subhead">
        ${ic("edit", "icon--sm")}
        <h2 class="subhead__title">Edit nama</h2>
        <a class="back" href="#/galery/pilih" aria-label="Kembali">${ic("back")}</a>
      </div>
      <div class="two-col">
        <div class="cover" style="aspect-ratio:1/1">${ic("camera")}</div>
        <form class="two-col__form" data-ubah>
          <div class="card-form">
            <label class="field">
              <span class="field__label">Nama kategori</span>
              <span class="field__box"><input name="nama" value="${k.nama}" autocomplete="off"></span>
            </label>
          </div>
          <div style="display:flex;justify-content:center">
            <button class="btn" type="submit">Ubah</button>
          </div>
        </form>
      </div>`;
  }

/* ---------- HALAMAN BUAT POSTINGAN --- */
  function viewBuat() {
    return `
      ${topbar("Buat postingan")}
      <div style="max-width:920px;display:flex;flex-direction:column;gap:28px">
        <div>
          <h3 style="font-family:var(--serif);font-size:15px;font-weight:600;margin-bottom:12px">Tambah kategori</h3>
          <div style="display:flex;gap:24px;align-items:flex-start">
            <a class="photo-box photo-box--outline" href="#/buat/kategori" aria-label="Tambah Kategori"
               style="width:140px;aspect-ratio:1/1;border-radius:14px;display:grid;place-items:center">${ic("plus", "icon")}</a>
            
            <div style="flex:1;background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px">
              <p style="font-size:14px;margin-bottom:12px;color:var(--ink-soft)">masukan file atau folder</p>
              <a class="photo-box photo-box--outline" href="#/buat/letak/galeri/1" aria-label="Masukkan file"
                 style="width:120px;aspect-ratio:1/1;border-radius:12px;display:grid;place-items:center">${ic("plus", "icon")}</a>
            </div>
          </div>
        </div>

        <div>
          <h3 style="font-family:var(--serif);font-size:15px;font-weight:600;margin-bottom:12px">Tambah Kegiatan</h3>
          <a class="photo-box photo-box--outline" href="#/buat/kegiatan" aria-label="Tambah Kegiatan"
             style="width:140px;aspect-ratio:1/1;border-radius:14px;display:grid;place-items:center">${ic("plus", "icon")}</a>
        </div>
      </div>`;
  }

  /* BUAT > LETAK POSTINGAN (Pilih Galeri atau Kegiatan & Item) */
  function viewBuatLetak(type = "galeri", step = "1") {
    const isStep2 = step === "2";
    const isKegiatan = type === "kegiatan";

    return `
      ${topbar("Buat postingan")}
      <div style="max-width:920px;display:flex;flex-direction:column;gap:24px">
        <div>
          <a href="#/buat/letak/galeri/2" style="font-family:var(--serif);font-size:15px;text-decoration:none;color:inherit;font-weight:600;display:inline-flex;align-items:center;gap:6px;margin-bottom:12px">
            Galery ${ic("chev", "icon--xs")}
          </a>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px">
            ${[0, 1, 2, 3].map(i => `
              <a class="photo-box photo-box--outline ${!isKegiatan && isStep2 && i === 0 ? 'photo-box--selected' : ''}" href="#/buat/letak/galeri/2" aria-label="Galeri"
                 style="aspect-ratio:1/1;border-radius:14px;border-color:${!isKegiatan && isStep2 && i === 0 ? 'var(--tile-active)' : 'var(--ink)'};background:${!isKegiatan && isStep2 && i === 0 ? 'var(--tile-soft)' : '#fff'};display:grid;place-items:center">
                 ${!isKegiatan && isStep2 && i === 0 ? '<span style="font-size:11px;padding:4px;text-align:center;font-weight:500">Kategori dipilih</span>' : ''}
              </a>
            `).join("")}
          </div>
        </div>

        <div>
          <a href="#/buat/letak/kegiatan/2" style="font-family:var(--serif);font-size:15px;text-decoration:none;color:inherit;font-weight:600;display:inline-flex;align-items:center;gap:6px;margin-bottom:12px">
            Kegiatan ${ic("chev", "icon--xs")}
          </a>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px">
            ${[0, 1, 2, 3].map(i => `
              <a class="photo-box photo-box--outline ${isKegiatan && isStep2 && i === 0 ? 'photo-box--selected' : ''}" href="#/buat/letak/kegiatan/2" aria-label="Kegiatan"
                 style="aspect-ratio:1/1;border-radius:14px;border-color:${isKegiatan && isStep2 && i === 0 ? 'var(--tile-active)' : 'var(--ink)'};background:${isKegiatan && isStep2 && i === 0 ? 'var(--tile-soft)' : '#fff'};display:grid;place-items:center">
                 ${isKegiatan && isStep2 && i === 0 ? '<span style="font-size:11px;padding:4px;text-align:center;font-weight:500">Kegiatan dipilih</span>' : ''}
              </a>
            `).join("")}
          </div>
        </div>

        <div style="display:flex;justify-content:center;gap:16px;margin-top:20px">
          <a class="btn btn--soft" href="#/buat" style="min-width:120px">Batal</a>
          <a class="btn ${isStep2 ? "btn--primary" : "btn--soft"}" href="${isStep2 ? '#/buat/posting' : '#/buat/letak'}" style="min-width:120px">Pilih</a>
        </div>
      </div>`;
  }

  /* BUAT > TAMBAH KATEGORI */
  function viewBuatKategori() {
    return `
      ${topbar("Buat postingan")}
      <div class="subhead" style="border-bottom:1.5px solid var(--line);padding-bottom:12px;margin-bottom:18px">
        <a class="back" href="#/buat" aria-label="Kembali">${ic("back")}</a>
        <h2 class="subhead__title" style="font-family:var(--sans);font-weight:600">+ Kategori</h2>
      </div>
      <div style="display:grid;grid-template-columns:260px 1fr;gap:32px;max-width:800px;align-items:start">
        <button class="photo-box photo-box--outline" type="button" data-toast="Pilih sampul" aria-label="Pilih sampul"
                style="aspect-ratio:3/4;border-radius:16px;background:#e2edfb;border-color:var(--ink);display:grid;place-items:center;font-weight:500">
          Pilih sampul
        </button>
        <form class="form" data-buat-kategori style="display:flex;flex-direction:column;gap:20px">
          <div style="border:1px solid var(--line);border-radius:14px;padding:20px;background:#fff">
            <label class="field">
              <span class="field__label" style="font-size:13px;color:var(--ink-soft);margin-bottom:6px;display:block">Nama kategori</span>
              <span class="field__box"><input name="nama" value="Kategori" autocomplete="off" style="width:100%;border:0;font:inherit;outline:none"></span>
            </label>
          </div>
          <div style="display:flex;justify-content:center">
            <button class="btn" type="submit" style="min-width:140px">Buat</button>
          </div>
        </form>
      </div>`;
  }

  /* BUAT > TAMBAH KEGIATAN */
  function viewBuatKegiatan() {
    return `
      ${topbar("Buat postingan")}
      <div class="subhead" style="border-bottom:1.5px solid var(--line);padding-bottom:12px;margin-bottom:18px">
        <a class="back" href="#/buat" aria-label="Kembali">${ic("back")}</a>
        <h2 class="subhead__title" style="font-family:var(--sans);font-weight:600">+ kegiatan</h2>
      </div>
      <div style="display:grid;grid-template-columns:260px 1fr;gap:32px;max-width:800px;align-items:start">
        <button class="photo-box photo-box--outline" type="button" data-toast="Pilih sampul" aria-label="Pilih sampul"
                style="aspect-ratio:3/4;border-radius:16px;background:#e2edfb;border-color:var(--ink);display:grid;place-items:center;font-weight:500">
          Pilih sampul
        </button>
        <form class="form" data-buat-kategori style="display:flex;flex-direction:column;gap:20px">
          <div style="border:1px solid var(--line);border-radius:14px;padding:20px;background:#fff">
            <label class="field">
              <span class="field__label" style="font-size:13px;color:var(--ink-soft);margin-bottom:6px;display:block">Nama kategori</span>
              <span class="field__box"><input name="nama" value="kegiatan" autocomplete="off" style="width:100%;border:0;font:inherit;outline:none"></span>
            </label>
          </div>
          <div style="display:flex;justify-content:center">
            <button class="btn" type="submit" style="min-width:140px">Buat</button>
          </div>
        </form>
      </div>`;
  }
/* BUAT > POSTINGAN (Otomatis Deteksi Kategori & Kegiatan) */
function viewBuatPosting(type = "") {
    // Deteksi apakah tipenya adalah kegiatan
    const isKegiatan = type === "kegiatan" || location.hash.includes("kegiatan");

    return `
      ${topbar("Buat postingan")}
      <div class="subhead" style="border-bottom:1.5px solid var(--line);padding-bottom:12px;margin-bottom:18px;display:flex;align-items:center;gap:12px">
        <a class="back" href="#/buat/letak/${isKegiatan ? 'kegiatan' : 'galeri'}/2" aria-label="Kembali" style="display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:var(--slate,#e2edfb);text-decoration:none;color:inherit;">${ic("back")}</a>
        <h2 class="subhead__title" style="font-family:var(--sans);font-weight:600;font-size:18px;margin:0">+ postingan ${isKegiatan ? "kegiatan" : "kategori"}</h2>
      </div>
      <div style="display:grid;grid-template-columns:260px 1fr;gap:32px;max-width:860px;align-items:start">
        <div class="photo-box photo-box--outline" style="aspect-ratio:3/4;border-radius:16px;background:#e2edfb;border-color:var(--ink)"></div>
        <form class="form" data-posting style="display:flex;flex-direction:column;gap:20px">
          <div style="border:1px solid var(--line);border-radius:14px;padding:20px;background:#fff;display:flex;flex-direction:column;gap:16px">
            <label class="field">
              <span class="field__label" style="font-size:12px;color:var(--ink-soft);display:block;margin-bottom:4px">lagu postingan</span>
              <span class="field__box"><input name="lagu" value="Birthday wish - nmiix" autocomplete="off" style="width:100%;border:0;font:inherit;outline:none;background:transparent"></span>
            </label>
            <hr style="border:0;border-top:1px solid var(--line);margin:0">
            <label class="field">
              <span class="field__label" style="font-size:12px;color:var(--ink-soft);display:block;margin-bottom:4px">${isKegiatan ? "Tanggal kegiatan" : "Isi deskripsi"}</span>
              <span class="field__box"><input name="${isKegiatan ? "tanggal" : "deskripsi"}" value="${isKegiatan ? "9 april 2026" : "1 day in my life"}" autocomplete="off" style="width:100%;border:0;font:inherit;outline:none;background:transparent"></span>
            </label>
          </div>
          <div style="display:flex;justify-content:center">
            <button class="btn btn--primary" type="submit" style="min-width:140px;cursor:pointer">Posting</button>
          </div>
        </form>
      </div>`;
  }

  function viewKat(id) {
    const admin = state.role === "admin";
    const loggedIn = state.role !== "tamu";
    const menu = admin ? [{ icon: "download", label: "Unduh" }, { icon: "print", label: "Cetak" }, { icon: "trash", label: "Hapus" }] : [{ icon: "print", label: "Cetak" }, { icon: "download", label: "Unduh" }, { icon: "share", label: "Bagikan" }];
    return `
      ${topbar("GALERY", { kebab: admin })}
      <div class="subhead">
        <a class="back" href="#/galery" aria-label="Kembali">${ic("back")}</a>
        <h2 class="subhead__title">Kategori</h2>
      </div>
      <div class="media-wrap" style="align-items:flex-start">
        <button class="media-nav" type="button" data-toast="Foto sebelumnya">${ic("back")}</button>
        <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:var(--gap);max-width:900px">
          ${photoItem("k1", { bar: loggedIn, menu })}
          ${photoItem("k2", { bar: loggedIn, dim: true, menu })}
        </div>
        <button class="media-nav" type="button" data-toast="Foto berikutnya">${ic("chev")}</button>
      </div>`;
  }

  function viewFoto(pid) {
    const idx = Math.max(0, DB.postingan.findIndex(x => x.id === pid));
    const p = DB.postingan[idx] || DB.postingan[0];
    const prev = DB.postingan[(idx - 1 + DB.postingan.length) % DB.postingan.length];
    const next = DB.postingan[(idx + 1) % DB.postingan.length];
    const admin = state.role === "admin";
    const menu = admin ? [{ icon: "download", label: "Unduh" }, { icon: "print", label: "Cetak" }, { icon: "trash", label: "Hapus" }, { icon: "edit", label: "Edit foto", href: `#/edit/${p.id}` }] : [{ icon: "print", label: "Cetak" }, { icon: "download", label: "Unduh" }, { icon: "share", label: "Bagikan" }];
    return detailMediaView({ headerTitle: "GALERY", kebab: admin, backHref: "#/galery", item: p, prevHref: `#/foto/${prev.id}`, nextHref: `#/foto/${next.id}`, menu });
  }

  function viewFotoEdit(pid) {
    const p = DB.postingan.find(x => x.id === pid) || DB.postingan[0];
    return `
      ${topbar("GALERY", { kebab: true })}
      <div class="subhead"><a class="back" href="#/foto/${p.id}" aria-label="Kembali">${ic("back")}</a></div>
      <div class="media-wrap">
        <div class="media-box media-box--outline" style="display:block;width:100%;max-width:1000px;aspect-ratio:16/9;overflow:hidden">
          ${p.foto ? `<img src="${p.foto}" alt="${p.lagu}" style="width:100%;height:100%;object-fit:cover" loading="lazy">` : ""}
        </div>
      </div>
      <div class="edit-toolbar">
        <button type="button" data-toast="Putar ke kiri" aria-label="Putar ke kiri">${ic("rotl")}</button>
        <button type="button" data-toast="Potong gambar" aria-label="Potong">${ic("crop")}</button>
        <button type="button" data-toast="Putar ke kanan" aria-label="Putar ke kanan">${ic("rotr")}</button>
      </div>`;
  }

  function viewKegiatan() { return `${topbar("Kegiatan")}<div class="grid-keg">${DB.kegiatan.map(kegCard).join("")}</div>`; }
  function viewAlbum(gid) {
    const g = DB.kegiatan.find(x => x.id === gid) || DB.kegiatan[0];
    return `${topbar("Kegiatan")}<div class="subhead"><a class="back" href="#/kegiatan" aria-label="Kembali">${ic("back")}</a><h2 class="subhead__title">${g.nama}</h2></div><div class="grid-date">${g.album.map(a => dateCard(g, a)).join("")}</div>`;
  }
  function viewKegFoto() {
    const admin = state.role === "admin";
    const loggedIn = state.role !== "tamu";
    const menu = admin ? [{ icon: "download", label: "Unduh" }, { icon: "print", label: "Cetak" }, { icon: "trash", label: "Hapus" }, { icon: "edit", label: "Edit" }] : [{ icon: "print", label: "Cetak" }, { icon: "download", label: "Unduh" }, { icon: "share", label: "Bagikan" }];
    return `${topbar("Kegiatan")}<div class="subhead"><a class="back" href="#/album/study-tour" aria-label="Kembali">${ic("back")}</a></div><div class="row-photo">${photoItem("g1", { href: "#/kegdetail/g1", bar: loggedIn, menu })}${photoItem("g2", { href: "#/kegdetail/g2", bar: loggedIn, menu })}${photoItem("g3", { href: "#/kegdetail/g3", bar: loggedIn, dim: true, menu })}</div>`;
  }
  function viewKegDetail(kid) {
    const idx = Math.max(0, DB.postingan.findIndex(x => x.id === kid));
    const p = DB.postingan[idx] || DB.postingan[0];
    const prev = DB.postingan[(idx - 1 + DB.postingan.length) % DB.postingan.length];
    const next = DB.postingan[(idx + 1) % DB.postingan.length];
    const admin = state.role === "admin";
    const menu = admin ? [{ icon: "download", label: "Unduh" }, { icon: "print", label: "Cetak" }, { icon: "trash", label: "Hapus" }, { icon: "edit", label: "Edit" }] : [{ icon: "print", label: "Cetak" }, { icon: "download", label: "Unduh" }, { icon: "share", label: "Bagikan" }];
    return detailMediaView({ headerTitle: "Kegiatan", kebab: false, backHref: "#/kegfoto/study-tour/a1", item: p, prevHref: `#/kegdetail/${prev.id}`, nextHref: `#/kegdetail/${next.id}`, menu });
  }

  function viewDisukai() {
    const menu = [{ icon: "print", label: "Cetak" }, { icon: "download", label: "Unduh" }, { icon: "share", label: "Bagikan" }];
    return `${topbar("Disukai")}<div class="grid-like">${DB.postingan.map(p => `<figure class="photo-item" data-item="${p.lagu}"><a class="photo-box" href="#/disukai/${p.id}" aria-label="${p.lagu}" style="display:block"></a><div class="photo-acts"><button class="act is-liked" type="button" data-like="${p.id}" aria-pressed="true" aria-label="Sukai foto">${ic("heart")}</button><div class="photo-acts__right"><button class="act" type="button" data-open-menu aria-label="Menu foto">${ic("dots")}</button>${actionMenu(menu, "right:0;top:44px;")}</div></div></figure>`).join("")}</div>${kosong("Belum ada foto yang disukai.")}`;
  }
  function viewDisukaiDetail(pid) {
    const p = DB.postingan.find(x => x.id === pid) || DB.postingan[2];
    return `${topbar("Disukai")}<div class="subhead"><a class="back" href="#/disukai" aria-label="Kembali">${ic("back")}</a></div><p class="music">${ic("music")} ${p.lagu}</p><div class="media-wrap"><button class="media-nav" type="button" data-toast="Foto sebelumnya">${ic("back")}</button><span class="media-box media-box--outline" style="display:block;flex:1"></span><button class="media-nav" type="button" data-toast="Foto berikutnya">${ic("chev")}</button></div><p class="caption">${p.deskripsi}</p>`;
  }

  function viewNotifikasi() {
    return `${topbar("Notifikasi")}<h2 class="notif-title">Notifikasi</h2><div class="notif">${DB.notifikasi.map(n => `<div class="notif__item" data-item="${n.nama}"><span class="notif__avatar">${ic("user")}</span><p class="notif__text"><b>${n.nama}</b><br>${n.aksi}</p><span class="notif__meta">${n.waktu}<button class="act" type="button" data-open-menu aria-label="Menu notifikasi">${ic("dots")}</button>${actionMenu([{ icon: "chev", label: "Lihat postingan" }], "right:0;top:40px;")}</span></div>`).join("")}</div><div class="notif__foot"><button class="btn btn--sm" type="button" data-toast="Membuka postingan">Lihat postingan</button></div>`;
  }

  function viewSetting() {
    const role = state.role;
    const admin = role === "admin";
    const auth = role === "tamu";
    const body = auth
      ? `<div class="profil"><p class="profil__title">profil</p><p style="font-size:13.5px;color:var(--ink-soft)">Masuk untuk menyukai dan menyimpan foto.</p><div class="btn-pair" style="margin-top:10px"><a class="btn" href="#/login">Login</a><a class="btn" href="#/daftar">Daftar</a></div></div>`
      : `<div class="profil"><p class="profil__title">profil</p><div class="profil__who"><span class="avatar">${ic("user")}</span><div style="text-align:left"><p class="profil__name">${admin ? "ADMIN" : (state.user && state.user.nama) || "Nama siswa"}</p>${admin ? "" : `<span class="pill">${(state.user && state.user.email) || "namasiswa@gmail.com"}</span>`}</div></div><p class="ask">Apa anda yakin ingin keluar dari akun?</p><button class="btn" type="button" data-keluar style="margin-top:6px">Keluar</button></div>`;
    return `${topbar("setting")}<div class="setting"><div class="setting__body"><nav class="subnav" aria-label="Pengaturan"><span class="subnav__tab" aria-current="page">profil</span>${admin ? `<a href="#/setting/akun">Managemen akun</a>` : ""}</nav><div>${body}</div></div></div>`;
  }

  function parseTanggalIndo(str) {
    if (!str) return null;
    const bulan = { januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5, juli: 6, agustus: 7, september: 8, oktober: 9, november: 10, desember: 11 };
    const parts = String(str).trim().toLowerCase().split(/\s+/);
    if (parts.length === 3 && bulan[parts[1]] !== undefined) {
      const tgl = Number(parts[0]), thn = Number(parts[2]);
      if (!Number.isNaN(tgl) && !Number.isNaN(thn)) return new Date(thn, bulan[parts[1]], tgl);
    }
    const d = new Date(str);
    return Number.isNaN(d.getTime()) ? null : d;
  }

  function getFilteredAkun() {
    const f = state.filterAkun || { cari: "", role: "", status: "", date: "" };
    const q = (f.cari || "").trim().toLowerCase();
    return DB.akun.filter(u => {
      const matchCari = !q || `${u.nama} ${u.email} ${u.role} ${u.status} ${u.daftar}`.toLowerCase().includes(q);
      const matchRole = !f.role || String(u.role).toLowerCase() === f.role.toLowerCase();
      const matchStatus = !f.status || String(u.status).toLowerCase() === f.status.toLowerCase();
      let matchDate = true;
      if (f.date) {
        const dt = parseTanggalIndo(u.daftar);
        const iso = dt ? `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}` : "";
        matchDate = iso === f.date;
      }
      return matchCari && matchRole && matchStatus && matchDate;
    });
  }

function viewAkun() {
    state.filterAkun = state.filterAkun || { cari: "", role: "", status: "", date: "" };
    const f = state.filterAkun;
    const rows = getFilteredAkun();
    return `
      <div class="akun-top" style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 24px; background: #fff; padding: 16px 20px; border: 1px solid var(--line); border-radius: 14px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <a class="back" href="#/setting" aria-label="Kembali" style="display: grid; place-items: center; width: 36px; height: 36px; border-radius: 8px; background: var(--slate, #e2edfb); text-decoration: none; color: inherit;">${ic("back")}</a>
          <h1 class="akun-top__title" style="font-size: 18px; font-weight: 600; font-family: var(--sans); margin: 0;">Managemen akun</h1>
        </div>
        <div style="position: relative;">
          <button class="act" type="button" data-kebab aria-label="Notifikasi" style="position: relative; background: var(--slate, #e2edfb); border: 0; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; cursor: pointer;">
            ${ic("bell")}
            <span style="position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; background: var(--heart, #ef4444); border-radius: 50%;"></span>
          </button>
          
          <div class="menu-wrap" data-kebab-menu style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.4); display: none; align-items: center; justify-content: center; z-index: 9999;" onclick="this.style.display='none';">
            <div style="width: 90%; max-width: 440px; max-height: 80vh; overflow-y: auto; background: #fff; border-radius: 16px; box-shadow: 0 12px 40px rgba(0,0,0,0.25); padding: 24px;" onclick="event.stopPropagation()">
              <div style="display: flex; flex-direction: column; gap: 16px;">
                <div style="display: flex; align-items: center; gap: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--line);">
                  <span class="avatar" style="width: 40px; height: 40px; background: var(--slate, #e2edfb); border-radius: 50%; display: grid; place-items: center;">${ic("user")}</span>
                  <div style="font-size: 14.5px;"><b style="display: block; font-size: 15px; margin-bottom: 2px;">nama siswa</b>telah daftar</div>
                </div>
                <div style="display: flex; align-items: center; gap: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--line);">
                  <span class="avatar" style="width: 40px; height: 40px; background: var(--slate, #e2edfb); border-radius: 50%; display: grid; place-items: center;">${ic("user")}</span>
                  <div style="font-size: 14.5px;"><b style="display: block; font-size: 15px; margin-bottom: 2px;">nama siswa</b>telah daftar</div>
                </div>
                <div style="display: flex; align-items: center; gap: 16px;">
                  <span class="avatar" style="width: 40px; height: 40px; background: var(--slate, #e2edfb); border-radius: 50%; display: grid; place-items: center;">${ic("user")}</span>
                  <div style="font-size: 14.5px;"><b style="display: block; font-size: 15px; margin-bottom: 2px;">Nama siswa</b>telah dihapus</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div class="filters" style="display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap;align-items:center">
        <input class="filter-search" type="search" placeholder="Cari" value="${f.cari}" data-akun-cari aria-label="Cari akun" style="padding:6px 12px;border:1px solid var(--line);border-radius:8px">
        <label class="filter" style="display:flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--line);border-radius:8px;background:#fff">${ic("user", "icon--xs")}<select data-akun-filter="role" style="border:0;background:none;font:inherit;color:inherit;cursor:pointer"><option value="" ${f.role === "" ? "selected" : ""}>role</option><option value="admin" ${f.role === "admin" ? "selected" : ""}>admin</option><option value="user" ${f.role === "user" ? "selected" : ""}>user</option></select></label>
        <label class="filter" style="display:flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--line);border-radius:8px;background:#fff">${ic("bell", "icon--xs")}<select data-akun-filter="status" style="border:0;background:none;font:inherit;color:inherit;cursor:pointer"><option value="" ${f.status === "" ? "selected" : ""}>Status</option><option value="Aktif" ${f.status === "Aktif" ? "selected" : ""}>Aktif</option><option value="non aktif" ${f.status === "non aktif" ? "selected" : ""}>non aktif</option></select></label>
        <label class="filter" style="display:flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--line);border-radius:8px;background:#fff">${ic("calendar", "icon--xs")}<input type="date" value="${f.date}" data-akun-filter="date" style="border:0;background:none;font:inherit;color:inherit;cursor:pointer"></label>
        ${(f.cari || f.role || f.status || f.date) ? `<button class="filter" type="button" data-akun-reset style="padding:6px 12px;border:1px solid var(--line);border-radius:8px;background:#fff;cursor:pointer">Reset</button>` : ""}
      </div>

      <div class="table-wrap" style="background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden">
        <table class="table" style="width:100%;border-collapse:collapse;text-align:left;font-size:13.5px">
          <thead>
            <tr style="border-bottom:1px solid var(--line);color:var(--ink-soft)">
              <th style="padding:12px 16px"><span style="display:flex;align-items:center;gap:6px">${ic("user", "icon--xs")} Nama pengguna</span></th>
              <th style="padding:12px 16px">Email</th>
              <th style="padding:12px 16px">Status</th>
              <th style="padding:12px 16px">Role</th>
              <th style="padding:12px 16px">tanggal daftar</th>
              <th style="padding:12px 16px">terakhir aktif</th>
              <th style="padding:12px 16px"></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(u => `
              <tr data-item="${u.nama} ${u.email}" style="border-bottom:1px solid var(--line)">
                <td style="padding:12px 16px"><span class="who" style="display:flex;align-items:center;gap:10px"><span class="avatar" style="width:28px;height:28px;background:var(--slate);border-radius:50%;display:grid;place-items:center">${ic("user", "icon--xs")}</span>${u.nama}</span></td>
                <td style="padding:12px 16px">${u.email}</td>
                <td style="padding:12px 16px"><span class="badge" style="padding:3px 10px;border-radius:6px;font-size:12px;background:${u.status === "Aktif" ? "#22c55e" : "#ef4444"};color:#fff">${u.status}</span></td>
                <td style="padding:12px 16px">${u.role}</td>
                <td style="padding:12px 16px">${u.daftar}</td>
                <td style="padding:12px 16px">${u.aktif}</td>
                <td style="padding:12px 16px"><span class="table__act" style="display:flex;gap:8px"><button type="button" data-toast="Hapus ${u.nama}" aria-label="Hapus" style="background:none;border:0;cursor:pointer">${ic("trash")}</button><button type="button" data-toast="Edit ${u.nama}" aria-label="Edit" style="background:none;border:0;cursor:pointer">${ic("edit")}</button></span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="empty"${rows.length ? " hidden" : ""} data-empty style="text-align:center;padding:20px;color:var(--ink-soft)">Tidak ada akun yang cocok.</p>`;
  }

function viewHomeStory(id = "1") {
    const idx = Number(id) || 0;
    const storyId = String(id);
    const total = 5;
    const prevIdx = (idx - 1 + total) % total;
    const nextIdx = (idx + 1) % total;
    
    // Cek status like
    state.likedStories = state.likedStories || new Set();
    const isLiked = state.likedStories.has(storyId);

    const menu = [{ icon: "download", label: "Unduh" }, { icon: "share", label: "Bagikan" }, { icon: "bell", label: "Informasi" }];
    
    return `
      ${topbar("HOME")}
      <div class="story-container" style="max-width:940px;margin:0 auto;display:flex;flex-direction:column;gap:12px">
        <div class="story-bars" style="display:grid;grid-template-columns:repeat(${total}, 1fr);gap:6px;padding:0 4px">
          ${Array.from({ length: total }).map((_, i) => `<div style="height:4px;border-radius:2px;background:${i === idx ? 'var(--tile-pilih)' : 'var(--line)'}"></div>`).join("")}
        </div>
        <div class="media-wrap" style="position:relative">
          <a class="media-nav" href="#/home/story/${prevIdx}" aria-label="Sebelumnya">${ic("back")}</a>
          <div class="media-stage" style="position:relative;width:100%">
            <div class="media-box media-box--outline" style="aspect-ratio:4/3;position:relative;background:#fff"></div>
            
            <!-- Tombol Titik Tiga Kanan Atas -->
            <button class="act media-stage__dots" type="button" data-open-menu aria-label="Menu" style="position:absolute;top:12px;right:12px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.15)">${ic("dots")}</button>
            ${actionMenu(menu, "right:12px;top:56px;")}

            <!-- Tombol Like di Kiri Bawah Sorotan (Menggunakan kelas .act dan .is-liked) -->
            <div style="position:absolute;left:20px;bottom:20px;z-index:5">
              <button type="button" onclick="toggleLikeStory('${storyId}')" aria-label="Sukai" style="background:#fff;border:1px solid var(--line);border-radius:50%;width:40px;height:40px;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.1)">
                <span id="like-icon-${storyId}" class="act ${isLiked ? "is-liked" : ""}" style="display:inline-flex">
                  ${ic("heart")}
                </span>
              </button>
            </div>

          </div>
          <a class="media-nav" href="#/home/story/${nextIdx}" aria-label="Berikutnya">${ic("chev")}</a>
        </div>
      </div>`;
  }

  function viewLogin() {
    return `
      ${topbar("setting")}
      <div class="auth">
        <div class="auth__head">
          <a class="back" href="#/setting" style="align-self:flex-start" aria-label="Kembali">${ic("back")}</a>
          <span class="avatar">${ic("user")}</span>
          <h2 class="auth__title">Login</h2>
          <p class="auth__sub">Enter your username and password to log in</p>
        </div>
        <form class="form" data-login novalidate>
          <label class="field"><span class="field__label">Masukan username</span><span class="field__box"><input name="username" type="text" placeholder="Masukan username" autocomplete="username" required></span></label>
          <label class="field"><span class="field__label">Masukan Password</span><span class="field__box"><input name="password" type="password" placeholder="Masukan Password" autocomplete="current-password" required><button class="field__eye" type="button" data-eye aria-label="Tampilkan password">${ic("eyeoff")}</button></span></label>
          <button class="btn btn--primary auth__submit" type="submit">Login</button>
        </form>
        <p class="auth__switch">Belum punya akun? <a href="#/daftar">Daftar</a></p>
        <p class="auth__hint">Demo: <b>admin</b> / <b>admin</b> untuk masuk sebagai admin.</p>
      </div>`;
  }

  function viewDaftar() {
    return `
      ${topbar("setting")}
      <div class="auth">
        <div class="auth__head">
          <a class="back" href="#/setting" style="align-self:flex-start" aria-label="Kembali">${ic("back")}</a>
          <span class="avatar">${ic("user")}</span>
          <h2 class="auth__title">Daftar</h2>
          <p class="auth__sub">Masukan email lalu buat password</p>
        </div>
        <form class="form" data-daftar novalidate>
          <label class="field"><span class="field__label">Nama Anda</span><span class="field__box"><input name="nama" type="text" placeholder="Nama Anda" autocomplete="name" required></span></label>
          <label class="field"><span class="field__label">Email Anda</span><span class="field__box"><input name="email" type="email" placeholder="Email Anda" autocomplete="email" required></span></label>
          <label class="field"><span class="field__label">Buat Password</span><span class="field__box"><input name="password" type="password" placeholder="Buat Password" autocomplete="new-password" required><button class="field__eye" type="button" data-eye aria-label="Tampilkan password">${ic("eyeoff")}</button></span></label>
          <label class="field"><span class="field__label">Konfirmasi password</span><span class="field__box"><input name="konfirmasi" type="password" placeholder="Konfirmasi password" autocomplete="new-password" required><button class="field__eye" type="button" data-eye aria-label="Tampilkan password">${ic("eyeoff")}</button></span></label>
          <button class="btn btn--primary auth__submit" type="submit">Daftar</button>
        </form>
        <p class="auth__switch">Sudah punya akun? <a href="#/login">Login</a></p>
      </div>`;
  }

  /* ---------- 6. ROUTER ------------------------------------- */
  const ADMIN_ONLY = new Set(["galery/pilih", "galery/edit", "notifikasi", "buat", "setting/akun", "edit", "home/sorotan", "home/sorotan/pilih", "buat/kegiatan", "buat/kategori", "buat/letak", "buat/posting"]);
  const LOGIN_ONLY = new Set(["disukai"]);

  const ROUTES = {
    home: viewHome,
    galery: viewGalery,
    kegiatan: viewKegiatan,
    disukai: viewDisukai,
    notifikasi: viewNotifikasi,
    buat: viewBuat,
    setting: viewSetting,
    login: viewLogin,
    daftar: viewDaftar
  };

/* ---------- 6. ROUTER & PARSER ---------------------------- */
  function parse() {
    return (location.hash.replace(/^#\/?/, "") || "home").split("/").filter(Boolean);
  }

  function route() {
    const [seg, a, b, c] = parse();
    const key = [seg, a].filter(Boolean).join("/");

    if (ADMIN_ONLY.has(key) || ADMIN_ONLY.has([seg, a, b].filter(Boolean).join("/")) || (seg === "galery" && a === "edit")) {
      if (state.role !== "admin") {
        toast("Halaman ini hanya untuk admin.");
        location.hash = "#/login";
        return;
      }
    }
    if (LOGIN_ONLY.has(seg) && state.role === "tamu") {
      toast("Masuk dulu untuk melihat foto yang disukai.");
      location.hash = "#/login";
      return;
    }

    let html;
let active = seg;

    if (seg === "galery" && a === "pilih")       { html = viewGaleryPilih(); active = "galery"; }
    else if (seg === "galery" && a === "edit")   { html = viewGaleryEdit(b); active = "galery"; }
    else if (seg === "home" && a === "story")    { html = viewHomeStory(b); active = "home"; }
    else if (seg === "home" && a === "sorotan" && b === "pilih") { html = viewHomeSorotanPilih(); active = "home"; }
    else if (seg === "home" && a === "sorotan")  { html = viewHomeSorotan(); active = "home"; }
    else if (seg === "kat")                      { html = viewKat(a); active = "galery"; }
    else if (seg === "foto")                     { html = viewFoto(a); active = "galery"; }
    else if (seg === "edit")                     { html = viewFotoEdit(a); active = "galery"; }
    else if (seg === "album")                    { html = viewAlbum(a); active = "kegiatan"; }
    else if (seg === "kegfoto")                  { html = viewKegFoto(); active = "kegiatan"; }
    else if (seg === "kegdetail")                { html = viewKegDetail(a); active = "kegiatan"; }
    else if (seg === "disukai" && a)             { html = viewDisukaiDetail(a); active = "disukai"; }
    else if (seg === "buat" && a === "letak")    { html = viewBuatLetak(b, c); active = "buat"; }
    else if (seg === "buat" && a === "kegiatan") { html = viewBuatKegiatan(); active = "buat"; }
    else if (seg === "buat" && a === "kategori") { html = viewBuatKategori(); active = "buat"; }
    else if (seg === "buat" && a === "posting")  { html = viewBuatPosting(b); active = "buat"; }
    else if (seg === "setting" && a === "akun")  { html = viewAkun(); active = "setting"; }
    else if (ROUTES[seg])                        { html = ROUTES[seg](); }
    else                                         { html = ROUTES.home(); active = "home"; }

    const viewEl = $("#view");
    if (viewEl) viewEl.innerHTML = html;
    renderRail(active);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* ---------- 7. EVENT -------------------------------------- */
  document.addEventListener("click", e => {
    const openBtn = e.target.closest("[data-open-menu]");
    if (openBtn) {
      const menu = openBtn.parentElement.querySelector("[data-menu]");
      const isOpen = menu && !menu.hidden;
      $$("[data-menu]").forEach(m => (m.hidden = true));
      if (menu) menu.hidden = isOpen;
      e.stopPropagation();
      return;
    }
    
    /* Event untuk mendeteksi tombol Enter pada Search Bar */
  document.addEventListener("keydown", e => {
    const searchInput = e.target.closest("[data-cari], .filter-search");
    if (searchInput && e.key === "Enter") {
      e.preventDefault(); // Mencegah form melakukan reload halaman bawaan
      
      const q = searchInput.value.trim().toLowerCase();
      toast(`Mencari: "${q}"`);
      
      // Jika berada di halaman tertentu, lakukan filter atau arahkan sesuai kebutuhan
      const scope = searchInput.closest(".view") || document;
      $$("[data-item]", scope).forEach(el => {
        el.hidden = q && !(el.dataset.item || "").toLowerCase().includes(q);
      });
    }
  });
  
    /* Event untuk Filter Manajemen Akun */
  document.addEventListener("input", e => {
    const akunCari = e.target.closest("[data-akun-cari]");
    if (akunCari) {
      state.filterAkun = state.filterAkun || {};
      state.filterAkun.cari = akunCari.value;
      const viewEl = $("#view");
      if (viewEl) viewEl.innerHTML = viewAkun();
      // Mengembalikan fokus ke input pencarian agar kursor tidak hilang
      const input = $("#view").querySelector("[data-akun-cari]");
      if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    }
  });

  document.addEventListener("change", e => {
    const akunFilter = e.target.closest("[data-akun-filter]");
    if (akunFilter) {
      const type = akunFilter.dataset.akunFilter;
      state.filterAkun = state.filterAkun || {};
      state.filterAkun[type] = akunFilter.value;
      const viewEl = $("#view");
      if (viewEl) viewEl.innerHTML = viewAkun();
    }
  });

  document.addEventListener("click", e => {
    const resetBtn = e.target.closest("[data-akun-reset]");
    if (resetBtn) {
      state.filterAkun = { cari: "", role: "", status: "", date: "" };
      const viewEl = $("#view");
      if (viewEl) viewEl.innerHTML = viewAkun();
    }
  });

 const kebab = e.target.closest("[data-kebab]");
    if (kebab) {
      const menu = kebab.parentElement.querySelector("[data-kebab-menu]");
      const isOpen = menu && menu.style.display === "flex";
      
      // Sembunyikan semua menu kebab lain
      $$("[data-kebab-menu]").forEach(m => (m.style.display = "none"));
      
      // Toggle buka/tutup menu saat ini
      if (menu) menu.style.display = isOpen ? "none" : "flex";
      e.stopPropagation();
      return;
    }

    if (!e.target.closest("[data-menu],[data-kebab-menu]")) {
      $$("[data-menu],[data-kebab-menu]").forEach(m => (m.style.display = "none"));
    }

    if (!e.target.closest("[data-menu],[data-kebab-menu]")) {
      $$("[data-menu],[data-kebab-menu]").forEach(m => (m.hidden = true));
    }

    const like = e.target.closest("[data-like]");
    if (like) {
      const id = like.dataset.like;
      const on = !state.suka.has(id);
      on ? state.suka.add(id) : state.suka.delete(id);
      like.classList.toggle("is-liked", on);
      like.setAttribute("aria-pressed", String(on));
      simpan();
      toast(on ? "Ditambahkan ke Disukai" : "Dihapus dari Disukai");
      return;
    }

    if (e.target.closest("[data-keluar]")) {
      state.role = "tamu";
      state.user = null;
      simpan();
      toast("Anda telah keluar.");
      location.hash = "#/setting";
      renderRail("setting");
      return;
    }

    const eye = e.target.closest("[data-eye]");
    if (eye) {
      const input = eye.parentElement.querySelector("input");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      eye.innerHTML = ic(show ? "eye" : "eyeoff");
      return;
    }

    const t = e.target.closest("[data-toast]");
    if (t) {
      toast(t.dataset.toast);
      if (t.dataset.redirect) {
        setTimeout(() => {
          location.hash = t.dataset.redirect;
        }, 500);
      }
    }
  });

  document.addEventListener("input", e => {
    const input = e.target.closest("[data-cari]");
    if (input) {
      const q = input.value.trim().toLowerCase();
      const scope = input.closest(".view") || document;
      $$("[data-item]", scope).forEach(el => {
        el.hidden = q && !(el.dataset.item || "").toLowerCase().includes(q);
      });
    }
  });

  document.addEventListener("submit", e => {
    const login = e.target.closest("[data-login]");
    if (login) {
      e.preventDefault();
      const fd = new FormData(login);
      const user = String(fd.get("username") || "").trim();
      state.role = user.toLowerCase() === "admin" ? "admin" : "user";
      state.user = { nama: user, email: `${user.toLowerCase()}@gmail.com` };
      simpan();
      toast(`Selamat datang, ${user}`);
      location.hash = "#/home";
      return;
    }
    const daftar = e.target.closest("[data-daftar]");
    if (daftar) {
      e.preventDefault();
      state.role = "user";
      simpan();
      toast("Akun dibuat.");
      location.hash = "#/home";
      return;
    }
    const ubah = e.target.closest("[data-ubah]");
    if (ubah) {
      e.preventDefault();
      toast("Nama kategori disimpan.");
      location.hash = "#/galery";
      return;
    }
    const buatKat = e.target.closest("[data-buat-kategori]");
    if (buatKat) {
      e.preventDefault();
      toast("Berhasil dibuat.");
      location.hash = "#/buat";
      return;
    }
    const posting = e.target.closest("[data-posting]");
    if (posting) {
      e.preventDefault();
      toast("Postingan diunggah.");
      location.hash = "#/home";
      return;
    }
  });

  window.addEventListener("hashchange", route);
  if (!location.hash) location.hash = "#/home";
  route();

window.toggleLikeStory = function(id) {
    state.likedStories = state.likedStories || new Set();
    const isLiked = state.likedStories.has(id);
    
    if (isLiked) {
      state.likedStories.delete(id);
      toast("Batal menyukai sorotan");
    } else {
      state.likedStories.add(id);
      toast("Menyukai sorotan!");
    }

    // Mengaktifkan/menonaktifkan kelas .is-liked secara instan
    const iconSpan = document.getElementById(`like-icon-${id}`);
    if (iconSpan) {
      const nowLiked = state.likedStories.has(id);
      iconSpan.classList.toggle("is-liked", nowLiked);
    }
  };

})();