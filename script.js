(function () {
  const DATA = window.MC_DATA;
  const $ = (id) => document.getElementById(id);

  const ICONS = {
    mic: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>',
    image: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 7L2 7"></path></svg>',
    zalo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
    facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z"></path></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  };

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Đã sao chép ${label}`);
    } catch {
      showToast('Không thể sao chép tự động.');
    }
  }

  // ==================== HEADER & HERO ====================
  document.title = DATA.profile.fullName;
  const monogram = DATA.profile.name.trim().slice(-1).toUpperCase() || 'M';
  $('nav-mark').textContent = monogram;
  $('nav-name').textContent = DATA.profile.name;
  $('hero-status').textContent = DATA.profile.availability;
  $('hero-name').textContent = DATA.profile.name;
  $('hero-tagline').textContent = DATA.profile.tagline;
  $('hero-intro').textContent = DATA.profile.intro;
  $('hero-location-short').textContent = DATA.profile.location.split('&')[0].trim();
  $('footer-name').textContent = DATA.profile.name;
  $('footer-year').textContent = ` · © ${new Date().getFullYear()} — Portfolio Người Dẫn Chương Trình`;

  // Hero 3 compact stats
  const heroStats = $('hero-stats');
  DATA.highlights.slice(0, 3).forEach((h) => {
    const div = el('div', 'hero-stat');
    div.innerHTML = `<strong>${h.value}</strong><span>${h.label}</span>`;
    heroStats.append(div);
  });

  // Hero portrait arch
  const portrait = $('hero-portrait');
  if (DATA.profile.portraitUrl) {
    const img = new Image();
    img.src = DATA.profile.portraitUrl;
    img.alt = DATA.profile.fullName;
    portrait.append(img);
  } else {
    portrait.innerHTML = `
      <div class="arch-icon">${ICONS.mic}</div>
      <div class="arch-caption">${DATA.profile.portraitCaption}</div>
      <p class="arch-hint">Điền link ảnh vào <strong style="color:#fff">portraitUrl</strong> trong file <code>data.js</code></p>
    `;
  }

  // ==================== TICKER STRIP ====================
  const tickerItems = ['Khai trương', 'Workshop & Tọa đàm', 'Sự kiện trường học', 'Tiệc & Giao lưu', 'Year End Party', 'Thu âm Voice'];
  const track = $('ticker-track');
  [...tickerItems, ...tickerItems].forEach((text) => {
    const s = el('span', '', `${text}<b class="ticker-dot">✦</b>`);
    track.append(s);
  });

  // ==================== BENTO ABOUT ====================
  const aboutBento = $('about-bento');

  const storyCard = el('article', 'bento-card bento-story reveal');
  storyCard.innerHTML = `
    <h3>${DATA.about.heading}</h3>
    ${DATA.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}
  `;

  const darkCard = el('aside', 'bento-card bento-dark reveal');
  darkCard.innerHTML = `
    <div>
      <div class="kicker">Phong cách dẫn</div>
      <h4>Linh hoạt theo đúng tinh thần chương trình</h4>
    </div>
    <div class="style-list">
      ${DATA.about.styles.map((s) => `<div class="style-item">${ICONS.check}<span>${s}</span></div>`).join('')}
    </div>
  `;

  aboutBento.append(storyCard, darkCard);

  DATA.about.strengths.forEach((st, idx) => {
    const card = el('article', 'bento-card bento-strength reveal');
    card.innerHTML = `
      <div class="strength-num">0${idx + 1}</div>
      <h4>${st.title}</h4>
      <p>${st.desc}</p>
    `;
    aboutBento.append(card);
  });

  // ==================== LIGHTBOX ====================
  const lightbox = $('lightbox');
  let lbPhotos = [];
  let lbTitle = '';
  let lbIndex = 0;

  function renderLightbox() {
    const current = lbPhotos[lbIndex];
    $('lb-title').textContent = `${lbTitle} (${lbIndex + 1}/${lbPhotos.length})`;
    const stage = $('lb-stage');
    if (current.src) {
      stage.innerHTML = '';
      const img = new Image();
      img.src = current.src;
      img.alt = `${lbTitle} — ${current.label}`;
      stage.append(img);
    } else {
      stage.innerHTML = `${ICONS.image}<strong>${current.label}</strong><span style="font-size:0.82rem">Thêm đường dẫn ảnh vào file <code>data.js</code></span>`;
    }

    $('lb-thumbs').replaceChildren(
      ...lbPhotos.map((p, i) => {
        const b = el('button', `lb-thumb ${i === lbIndex ? 'active' : ''}`);
        b.type = 'button';
        if (p.src) {
          const im = new Image();
          im.src = p.src;
          im.alt = '';
          b.append(im);
        } else {
          b.textContent = String(i + 1);
        }
        b.onclick = () => { lbIndex = i; renderLightbox(); };
        return b;
      })
    );
  }

  function openLightbox(title, photos, index) {
    lbTitle = title;
    lbPhotos = photos;
    lbIndex = index;
    renderLightbox();
    lightbox.showModal();
  }

  $('lb-close').onclick = () => lightbox.close();
  $('lb-prev').onclick = () => { lbIndex = (lbIndex - 1 + lbPhotos.length) % lbPhotos.length; renderLightbox(); };
  $('lb-next').onclick = () => { lbIndex = (lbIndex + 1) % lbPhotos.length; renderLightbox(); };
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.open) return;
    if (e.key === 'ArrowLeft') $('lb-prev').click();
    if (e.key === 'ArrowRight') $('lb-next').click();
  });

  // ==================== EVENTS (ALTERNATING CASE STUDIES) ====================
  const filters = $('event-filters');
  const caseList = $('case-list');

  function renderEvents(cat, animate = false) {
    const items = cat === 'Tất cả' ? DATA.events : DATA.events.filter((e) => e.category === cat);
    caseList.replaceChildren(
      ...items.map((ev, idx) => {
        const row = el('article', `case-row reveal visible ${idx % 2 === 1 ? 'reverse' : ''} ${animate ? 'filter-enter' : ''}`);
        if (animate) row.style.setProperty('--delay', `${idx * 70}ms`);

        const info = el('div', 'case-info');
        info.innerHTML = `
          <div class="case-top">
            <span class="case-index">0${idx + 1}</span>
            <span class="case-badge">${ev.category}</span>
          </div>
          <h3>${ev.title}</h3>
          <div class="case-meta">
            <span>${ev.date}</span>
            <span>·</span>
            <span>${ev.role}</span>
            <span>·</span>
            <span>${ev.organizer}</span>
          </div>
          <p class="case-desc">${ev.description}</p>
          <div class="case-tags">${ev.highlights.map((h) => `<span>${h}</span>`).join('')}</div>
        `;

        const gallery = el('div', 'case-gallery');
        ev.photos.slice(0, 3).forEach((p, pIdx) => {
          const btn = el('button', `collage-shot ${p.src ? 'has-img' : ''}`);
          btn.type = 'button';
          btn.setAttribute('aria-label', `Xem ${p.label}`);
          if (p.src) {
            btn.innerHTML = `<img src="${p.src}" alt="${ev.title} — ${p.label}" />`;
          } else {
            btn.innerHTML = `${ICONS.image}<span>${p.label}</span>`;
          }
          btn.onclick = () => openLightbox(ev.title, ev.photos, pIdx);
          gallery.append(btn);
        });

        row.append(info, gallery);
        return row;
      })
    );
  }

  DATA.eventCategories.forEach((cat, idx) => {
    const b = el('button', `filter-btn ${idx === 0 ? 'active' : ''}`, cat);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    b.onclick = () => {
      [...filters.children].forEach((c) => {
        c.classList.toggle('active', c === b);
        c.setAttribute('aria-selected', c === b ? 'true' : 'false');
      });
      renderEvents(cat, true);
    };
    filters.append(b);
  });
  renderEvents('Tất cả');

  // ==================== VIDEO STACK ====================
  const videoStack = $('video-stack');
  DATA.videos.forEach((v) => {
    const item = el('article', 'video-item reveal');
    const frame = v.youtubeId
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.youtubeId}" title="${v.title}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
      : `<div class="play-circle">${ICONS.play}</div><span style="font-size:0.74rem;opacity:0.8">Dán mã YouTube vào <code>youtubeId</code></span><span class="video-dur">${v.duration}</span>`;

    item.innerHTML = `
      <div class="video-frame">${frame}</div>
      <div class="video-info">
        <span class="video-tag">${v.eventType}</span>
        <h3>${v.title}</h3>
        <p>${v.description}</p>
      </div>
    `;
    videoStack.append(item);
  });

  // ==================== STUDIO VOICE LIST ====================
  const voiceList = $('voice-list');
  const audios = [];
  DATA.voices.forEach((v) => {
    const hasAudio = Boolean(v.src);
    const row = el('div', 'voice-row');
    const bars = Array.from({ length: 10 }).map(() => '<span></span>').join('');
    row.innerHTML = `
      <div class="voice-row-top">
        <span class="voice-row-title">${v.title}</span>
        <span class="voice-row-meta">${v.mood} · ${v.duration}</span>
      </div>
      <div class="voice-controls">
        <button type="button" class="voice-btn" ${hasAudio ? '' : 'disabled'} aria-label="Phát mẫu giọng">${ICONS.play}</button>
        <div class="eq-bars" aria-hidden="true">${bars}</div>
      </div>
      <div class="voice-note">${hasAudio ? 'Nhấn để nghe thử' : 'Đang cập nhật file thu âm (.mp3 / .wav)'}</div>
    `;

    if (hasAudio) {
      const audio = new Audio(v.src);
      audio.preload = 'none';
      audios.push(audio);
      const btn = row.querySelector('.voice-btn');
      const eq = row.querySelector('.eq-bars');
      btn.onclick = () => {
        if (!audio.paused) {
          audio.pause();
        } else {
          audios.forEach((a) => { if (a !== audio) a.pause(); });
          audio.play().catch(() => showToast('Không phát được file âm thanh.'));
        }
      };
      audio.onplay = () => { btn.innerHTML = ICONS.pause; eq.classList.add('playing'); };
      audio.onpause = () => { btn.innerHTML = ICONS.play; eq.classList.remove('playing'); };
      audio.onended = () => { btn.innerHTML = ICONS.play; eq.classList.remove('playing'); };
    }

    voiceList.append(row);
  });

  // ==================== SERVICES (NUMBERED EDITORIAL LIST) ====================
  const servicesList = $('services-list');
  DATA.services.forEach((srv, idx) => {
    const row = el('a', 'service-row reveal');
    row.href = '#contact';
    row.innerHTML = `
      <div class="service-num">0${idx + 1}</div>
      <h3>${srv.title}</h3>
      <p>${srv.desc}</p>
      <div class="service-arrow">${ICONS.arrow}</div>
    `;
    servicesList.append(row);
  });

  // ==================== CONTACT ====================
  const contactLinks = $('contact-links');
  const c = DATA.contact;
  [
    { icon: 'phone', label: 'Điện thoại', value: c.phone, href: c.phoneHref, copy: true, copyLabel: 'số điện thoại' },
    { icon: 'mail', label: 'Email', value: c.email, href: `mailto:${c.email}`, copy: true, copyLabel: 'email' },
    { icon: 'zalo', label: 'Zalo', value: c.zaloLabel, href: c.zaloUrl, ext: true },
    { icon: 'facebook', label: 'Facebook', value: c.facebookLabel, href: c.facebookUrl, ext: true },
  ].forEach((item) => {
    if (item.copy) {
      const div = el('div', 'contact-row');
      div.innerHTML = `
        <a href="${item.href}" class="contact-ico" aria-label="${item.label}">${ICONS[item.icon]}</a>
        <a href="${item.href}" class="contact-meta"><span>${item.label}</span><strong>${item.value}</strong></a>
        <button type="button" class="copy-pill">Chép</button>
      `;
      div.querySelector('.copy-pill').onclick = () => copyText(item.value, item.copyLabel);
      contactLinks.append(div);
    } else {
      const a = el('a', 'contact-row');
      a.href = item.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = `
        <div class="contact-ico">${ICONS[item.icon]}</div>
        <div class="contact-meta"><span>${item.label}</span><strong>${item.value}</strong></div>
      `;
      contactLinks.append(a);
    }
  });

  // ==================== NAVBAR, PROGRESS BAR & MOBILE MENU ====================
  const navbar = $('navbar');
  const progressBar = $('scroll-progress');
  const menuBtn = $('menu-btn');
  const mobileMenu = $('mobile-menu');
  let scrollRaf = 0;
  const updateScrollUI = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
    scrollRaf = 0;
  };
  updateScrollUI();
  window.addEventListener('scroll', () => {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollUI);
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  menuBtn.onclick = () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  mobileMenu.querySelectorAll('a').forEach((a) => {
    a.onclick = () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
  });

  // ==================== SCROLL REVEAL ====================
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    reveals.forEach((n) => io.observe(n));
  } else {
    reveals.forEach((n) => n.classList.add('visible'));
  }
})();
