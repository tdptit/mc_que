(function () {
  const DATA = window.MC_DATA;
  const $ = (id) => document.getElementById(id);

  const ICONS = {
    mic: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>',
    image: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    expand: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>',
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

  // Only allow one <video> to play at a time
  document.addEventListener(
    'play',
    (e) => {
      if (e.target && e.target.tagName === 'VIDEO') {
        document.querySelectorAll('video').forEach((v) => {
          if (v !== e.target && !v.paused) v.pause();
        });
      }
    },
    true
  );

  // ==================== HEADER & HERO ====================
  document.title = DATA.profile.fullName;
  const monogram = DATA.profile.brandShort || DATA.profile.name.trim().slice(-1).toUpperCase() || 'M';
  $('nav-mark').textContent = monogram;
  $('nav-name').textContent = DATA.profile.name;
  $('hero-status').textContent = DATA.profile.availability;
  $('hero-name').textContent = DATA.profile.name;
  $('hero-tagline').textContent = DATA.profile.tagline;
  $('hero-intro').textContent = DATA.profile.intro;
  $('hero-location-short').textContent = DATA.profile.location.split('&')[0].trim();
  $('footer-name').textContent = DATA.profile.name;
  $('footer-year').textContent = ` · © ${new Date().getFullYear()} — Portfolio Người Dẫn Chương Trình`;

  const heroStats = $('hero-stats');
  DATA.highlights.slice(0, 3).forEach((h) => {
    const div = el('div', 'hero-stat');
    div.innerHTML = `<strong>${h.value}</strong><span>${h.label}</span>`;
    heroStats.append(div);
  });

  const portrait = $('hero-portrait');
  if (DATA.profile.portraitUrl) {
    const img = new Image();
    img.src = DATA.profile.portraitUrl;
    img.alt = DATA.profile.fullName;
    img.fetchPriority = 'high';
    img.decoding = 'async';
    if (DATA.profile.portraitFocus) {
      img.style.objectPosition = DATA.profile.portraitFocus;
    }
    portrait.append(img);
    portrait.style.cursor = 'pointer';
    portrait.onclick = () => {
      openLightbox(
        DATA.profile.name,
        DATA.gallery || [{ src: DATA.profile.portraitUrl, fullSrc: DATA.profile.portraitFullUrl, label: DATA.profile.portraitCaption }],
        0
      );
    };
  } else {
    portrait.innerHTML = `
      <div class="arch-icon">${ICONS.mic}</div>
      <div class="arch-caption">${DATA.profile.portraitCaption}</div>
    `;
  }

  // ==================== TICKER STRIP ====================
  const tickerItems = [
    'Year End Party & Gala',
    'Tọa đàm & Workshop',
    'Lễ Bế giảng & Hội nghị',
    'Hoạt náo Lucky Draw',
    'Sự kiện Trường học & CLB',
    'Khai trương & Ra mắt',
  ];
  const track = $('ticker-track');
  [...tickerItems, ...tickerItems].forEach((text) => {
    const s = el('span', '', `${text}<b class="ticker-dot">✦</b>`);
    track.append(s);
  });

  // ==================== LIGHTBOX ====================
  const lightbox = $('lightbox');
  let lbPhotos = [];
  let lbTitle = '';
  let lbIndex = 0;

  function renderLightbox() {
    const current = lbPhotos[lbIndex];
    $('lb-title').textContent = `${lbTitle} (${lbIndex + 1}/${lbPhotos.length})`;
    $('lb-caption').textContent = current.label || '';
    const stage = $('lb-stage');
    if (current.src) {
      stage.innerHTML = '';
      const img = new Image();
      img.src = current.fullSrc || current.src;
      img.alt = `${lbTitle} — ${current.label || ''}`;
      img.decoding = 'async';
      stage.append(img);
    } else {
      stage.innerHTML = `${ICONS.image}<strong>${current.label || ''}</strong>`;
    }

    const thumbsWrap = $('lb-thumbs');
    thumbsWrap.hidden = lbPhotos.length <= 1;
    thumbsWrap.replaceChildren(
      ...lbPhotos.map((p, i) => {
        const b = el('button', `lb-thumb ${i === lbIndex ? 'active' : ''}`);
        b.type = 'button';
        if (p.src) {
          const im = new Image();
          im.src = p.src;
          im.alt = '';
          if (p.focus) im.style.objectPosition = p.focus;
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
    const valid = photos.filter((p) => p && p.src);
    if (!valid.length) return;
    lbTitle = title;
    lbPhotos = valid;
    lbIndex = Math.min(Math.max(index, 0), valid.length - 1);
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

  // ==================== BENTO ABOUT ====================
  const aboutBento = $('about-bento');
  const hasAboutPortrait = Boolean(DATA.about.portrait && DATA.about.portrait.src);

  const storyCard = el('article', `bento-card bento-story ${hasAboutPortrait ? 'has-portrait' : ''} reveal`);
  storyCard.innerHTML = `
    <h3>${DATA.about.heading}</h3>
    ${DATA.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}
  `;
  aboutBento.append(storyCard);

  if (hasAboutPortrait) {
    const photoCard = el('figure', 'bento-card bento-photo reveal');
    const focusStyle = DATA.about.portrait.focus ? `style="object-position:${DATA.about.portrait.focus}"` : '';
    photoCard.innerHTML = `
      <img src="${DATA.about.portrait.src}" alt="${DATA.about.portrait.caption || DATA.profile.name}" loading="lazy" decoding="async" ${focusStyle} />
      <figcaption>${DATA.about.portrait.caption || ''}</figcaption>
    `;
    photoCard.onclick = () => openLightbox('Tác phong sân khấu', [DATA.about.portrait], 0);
    aboutBento.append(photoCard);
  }

  const darkCard = el('aside', 'bento-card bento-dark reveal');
  darkCard.innerHTML = `
    <div>
      <div class="kicker">Phong cách dẫn</div>
      <h4>Biến hóa linh hoạt theo từng không gian sự kiện</h4>
    </div>
    <div class="style-list">
      ${DATA.about.styles.map((s) => `<div class="style-item">${ICONS.check}<span>${s}</span></div>`).join('')}
    </div>
  `;
  aboutBento.append(darkCard);

  DATA.about.strengths.forEach((st, idx) => {
    const card = el('article', 'bento-card bento-strength reveal');
    card.innerHTML = `
      <div class="strength-num">0${idx + 1}</div>
      <h4>${st.title}</h4>
      <p>${st.desc}</p>
    `;
    aboutBento.append(card);
  });

  // ==================== UNIFIED EVENTS (INFO + VIDEO + PHOTOS) ====================
  const filters = $('event-filters');
  const caseList = $('case-list');

  const hydrateVideo = (vid) => {
    if (!vid.dataset.src) return;
    vid.preload = 'metadata';
    vid.src = vid.dataset.src;
    vid.removeAttribute('data-src');
  };

  const videoObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            hydrateVideo(entry.target);
            videoObserver.unobserve(entry.target);
          });
        },
        { rootMargin: '240px 0px' }
      )
    : null;

  function mountPlayer(stageEl, clip, autoPlay) {
    stageEl.innerHTML = '';
    if (clip.youtubeId) {
      const iframe = el('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${clip.youtubeId}${autoPlay ? '?autoplay=1' : ''}`;
      iframe.title = clip.title || 'Video dẫn chương trình';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      stageEl.append(iframe);
    } else if (clip.src) {
      const vid = document.createElement('video');
      vid.controls = true;
      vid.playsInline = true;
      if (clip.poster) vid.poster = clip.poster;
      const targetSrc = clip.poster ? clip.src : `${clip.src}#t=0.5`;
      if (autoPlay || !videoObserver) {
        vid.preload = 'metadata';
        vid.src = targetSrc;
        stageEl.append(vid);
        if (autoPlay) vid.play().catch(() => {});
      } else {
        vid.preload = 'none';
        vid.dataset.src = targetSrc;
        stageEl.append(vid);
        videoObserver.observe(vid);
      }
    }
  }

  function createPhotoBtn(title, photos, pIdx) {
    const p = photos[pIdx];
    const btn = el('button', 'collage-shot has-img');
    btn.type = 'button';
    btn.setAttribute('aria-label', `Phóng to: ${p.label || title}`);
    const focusAttr = p.focus ? `style="object-position:${p.focus}"` : '';
    btn.innerHTML = `
      <img src="${p.src}" alt="${title} — ${p.label || ''}" loading="lazy" decoding="async" ${focusAttr} />
      <span class="shot-zoom" aria-hidden="true">${ICONS.expand}</span>
    `;
    btn.onclick = () => openLightbox(title, photos, pIdx);
    return btn;
  }

  function renderEvents(cat, animate = false) {
    const items = cat === 'Tất cả' ? DATA.events : DATA.events.filter((e) => e.category === cat);
    caseList.replaceChildren(
      ...items.map((ev, idx) => {
        const photos = (ev.photos || []).filter((p) => p && p.src);
        const videos = (ev.videos || []).filter((v) => v && (v.src || v.youtubeId));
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

        let mediaEl;

        // Case A: Portrait 9:16 video alongside photo(s)
        if (videos.length === 1 && videos[0].aspect === '9:16' && photos.length >= 1) {
          mediaEl = el('div', 'case-media case-media-split');

          const vWrap = el('div', 'case-vertical-wrap');
          const label = el('div', 'case-clip-label', `${ICONS.play}<span>${videos[0].title} · ${videos[0].duration}</span>`);
          const vStage = el('div', 'case-video-vertical');
          mountPlayer(vStage, videos[0], false);
          vWrap.append(label, vStage);

          const pCol = el('div', 'case-split-photos');
          photos.forEach((_, pIdx) => pCol.append(createPhotoBtn(ev.title, photos, pIdx)));

          mediaEl.append(vWrap, pCol);
        }
        // Case B: Landscape 16:9 video(s) stacked over photo strip
        else if (videos.length >= 1) {
          mediaEl = el('div', 'case-media case-media-stack');

          const bar = el('div', 'case-clips-bar');
          const vStage = el('div', 'case-video-wide');

          if (videos.length > 1) {
            videos.forEach((v, vIdx) => {
              const tab = el(
                'button',
                `clip-tab ${vIdx === 0 ? 'active' : ''}`,
                `${ICONS.play}<span>${v.title}</span><small>${v.duration}</small>`
              );
              tab.type = 'button';
              tab.setAttribute('aria-pressed', vIdx === 0 ? 'true' : 'false');
              tab.onclick = () => {
                [...bar.children].forEach((b) => {
                  const isActive = b === tab;
                  b.classList.toggle('active', isActive);
                  b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
                });
                mountPlayer(vStage, v, true);
              };
              bar.append(tab);
            });
          } else {
            bar.append(
              el('div', 'case-clip-label', `${ICONS.play}<span>${videos[0].title} · ${videos[0].duration}</span>`)
            );
          }

          mountPlayer(vStage, videos[0], false);
          mediaEl.append(bar, vStage);

          if (photos.length > 0) {
            const strip = el('div', 'case-photo-strip');
            strip.dataset.count = String(Math.min(photos.length, 3));
            photos.slice(0, 3).forEach((_, pIdx) => strip.append(createPhotoBtn(ev.title, photos, pIdx)));
            mediaEl.append(strip);
          }
        }
        // Case C: Photos only
        else {
          mediaEl = el('div', 'case-gallery');
          mediaEl.dataset.count = String(Math.min(photos.length, 3));
          photos.slice(0, 3).forEach((_, pIdx) => mediaEl.append(createPhotoBtn(ev.title, photos, pIdx)));
        }

        row.append(info, mediaEl);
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

  // ==================== SERVICES ====================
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
    { icon: 'zalo', label: 'Zalo', value: c.zaloLabel, href: c.zaloUrl },
    { icon: 'facebook', label: 'Facebook', value: c.facebookLabel, href: c.facebookUrl },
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
