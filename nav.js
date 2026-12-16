/* ─── Delight & Savor · Shared Nav ───────────────────────────
   Injects the six-door header, the phone bar and the footer,
   marks the active page, handles the menu. Dec 2026.
──────────────────────────────────────────────────────────── */
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  const file = page.replace(/\.html$/, '');
  // Which door is lit. philosophy.html is Our Approach; the course pages belong to Curriculum.
  const ACTIVE = (function () {
    if (file === 'philosophy' || file === 'our-approach') return 'approach';
    if (file === 'curriculum' || /^course-/.test(file)) return 'curriculum';
    if (file === 'free-samples') return 'samples';
    if (file === 'Shop' || file === 'shop') return 'shop';
    if (file === 'index' && location.hash === '#kim-heading') return 'about';
    if (file === 'index' || file === '') return 'home';
    return '';
  })();
  function ic(id) { return '<svg class="nav-ic" aria-hidden="true"><use href="/images/ds-icons.svg#i-' + id + '"/></svg>'; }
  // The six doors of delightandsavor.com, in Kim's order. Four of them make the phone bar.
  const DOORS = [
    { key: 'home',       href: 'index.html',             label: 'Home' },
    { key: 'approach',   href: 'philosophy.html',        label: 'Our Approach', barLabel: 'Approach', icon: 'approach',   bar: true },
    { key: 'curriculum', href: 'curriculum.html',        label: 'Curriculum',   icon: 'curriculum', bar: true },
    { key: 'about',      href: 'index.html#kim-heading', label: 'About' },
    { key: 'samples',    href: 'free-samples.html',      label: 'Free Samples', barLabel: 'Samples', icon: 'download',   bar: true },
    { key: 'shop',       href: 'Shop.html',              label: 'Shop',         icon: 'shop',       bar: true, cta: true }
  ];
  function current(d) { return d.key === ACTIVE ? ' class="active" aria-current="page"' : ''; }
  /* ── NAV HTML ── */
  const navHTML = `
<nav class="ds-main-nav" aria-label="Primary navigation">
  <a href="index.html" class="nav-logo-wrap">
    <img src="images/web-app-manifest-192x192.png?v=2" alt="Delight &amp; Savor" class="nav-logo-img" />
    <div class="nav-logo-text">
      Delight &amp; Savor
      <span>Beauty. Meaning. Connection.</span>
    </div>
  </a>
  <ul class="nav-links">
    ${DOORS.map(d => d.cta
      ? `<li><a href="${d.href}" class="nav-cta"${d.key === ACTIVE ? ' aria-current="page"' : ''}>${d.label}</a></li>`
      : `<li><a href="${d.href}"${current(d)}>${d.label}</a></li>`).join('\n    ')}
  </ul>
  <button class="hamburger" id="hamburger" onclick="toggleMenu()" aria-label="Open menu" aria-controls="mobile-nav" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="mobile-nav" id="mobile-nav">
  ${DOORS.filter(d => !d.cta).map(d => `<a href="${d.href}"${current(d)} onclick="toggleMenu()">${d.label}</a>${d.key === 'curriculum' ? '\n  <a href="/curriculum#reading-room" onclick="toggleMenu()">The Reading Room</a>\n  <a href="/shop#membership" onclick="toggleMenu()">Reading Room Membership</a>' : ''}`).join('\n  ')}
  <div class="mobile-divider"></div>
  <a href="teachers-notebook.html" onclick="toggleMenu()">Teacher&rsquo;s Notebook</a>
  <a href="faq.html" onclick="toggleMenu()">FAQ</a>
  <a href="journal.html" onclick="toggleMenu()">Journal</a>
  <a href="podcast.html" onclick="toggleMenu()">Podcast</a>
  <a href="https://margin.delightandsavor.com" target="_blank" rel="noopener" onclick="toggleMenu()">My Library (In the Margin)</a>
  <div class="mobile-divider"></div>
  <a href="Shop.html" class="mobile-cta" onclick="toggleMenu()">Shop &rarr;</a>
</div>
<nav class="tabbar" aria-label="Quick navigation">
  ${DOORS.filter(d => d.bar).map(d => `<a href="${d.href}" aria-label="${d.label}"${d.key === ACTIVE ? ' aria-current="page"' : ''}>${ic(d.icon)}<span>${d.barLabel || d.label}</span></a>`).join('\n  ')}
</nav>`;
 /* ── INJECT FAVICON + APPLE TOUCH ICON ── */
[
  { rel: 'icon', type: 'image/png', sizes: '96x96', href: 'images/favicon-96x96.png?v=2' },
  { rel: 'shortcut icon', href: 'images/favicon.ico?v=2' },
  { rel: 'apple-touch-icon', sizes: '180x180', href: 'images/apple-touch-icon.png?v=2' },
  { rel: 'manifest', href: 'images/site.webmanifest' }
].forEach(function (i) {
  const link = document.createElement('link');
  Object.keys(i).forEach(function (k) { link.setAttribute(k, i[k]); });
  document.head.appendChild(link);
});
   /* ── NAV CSS ── */
  const navCSS = `
    .ds-main-nav { box-sizing: border-box; background: var(--ds-paper); padding: 0 2rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; height: 68px; position: sticky; top: 0; z-index: 100; box-shadow: 0 1px 0 var(--ds-rule); }

    /* The site header is scoped so in-page navigation retains its natural height. */
    footer nav { background: none; padding: 0; display: block; height: auto;
      position: static; box-shadow: none; gap: 0; }
    .nav-logo-wrap { display: flex; align-items: center; gap: 0.65rem; text-decoration: none; flex: 0 0 auto; }
    .nav-logo-img { height: 40px; width: auto; opacity: 0.95; }
    .nav-logo-text { font-family: 'Playfair Display', serif; color: var(--ds-juniper); font-size: 1rem; letter-spacing: 0.04em; line-height: 1.2; }
    .nav-logo-text span { display: block; font-size: 0.698rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ds-ink-soft); font-family: 'Cormorant Garamond', serif; font-style: italic; }
    /* Six doors, sentence case, Jost 15px. The lit door is blue-green with a 2px gold line beneath. */
    .nav-links { list-style: none; display: flex; gap: clamp(0.25rem, 1vw, 0.75rem); align-items: center; flex-wrap: nowrap; margin: 0; padding: 0; }
    .nav-links a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 10px; color: var(--ds-ink-soft); font-family: 'Jost', system-ui, sans-serif; font-size: 15px; font-weight: 500; letter-spacing: 0.01em; text-decoration: none; white-space: nowrap; border-bottom: 2px solid transparent; transition: color 0.2s; }
    .nav-links a:hover { color: var(--ds-juniper); }
    .nav-links a.active { color: var(--ds-juniper); border-bottom-color: var(--ds-gold, #C49A4E); }
    .nav-cta { background: var(--ds-juniper); color: var(--ds-paper) !important; padding: 0 16px !important; min-height: 40px !important; border-radius: 6px; margin-left: 6px; }
    .nav-cta:hover { background: var(--ds-juniper-deep); }
    .hamburger { display: none; flex-direction: column; align-items: center; justify-content: center; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; min-width: 44px; min-height: 44px; flex: none; }
    .hamburger span { display: block; width: 24px; height: 2px; background: var(--ds-juniper); border-radius: 2px; transition: all .25s; }
    .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .hamburger.open span:nth-child(2) { opacity: 0; }
    .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
    .mobile-nav { display: none; position: fixed; top: 68px; left: 0; right: 0; background: var(--ds-paper); border-top: 1px solid var(--ds-rule); padding: 1rem 2rem 1.5rem; z-index: 99; flex-direction: column; box-shadow: 0 8px 24px rgba(0,0,0,0.12); box-sizing: border-box; bottom: var(--ds-phone-nav-space, 0px); overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
    .mobile-nav a { flex-shrink: 0; }
    body.menu-open { overflow: hidden; }
    body.menu-open .ds-nav-shell { position: sticky; top: 0; z-index: 100; }
    .mobile-nav.open { display: flex; }
    .mobile-nav a { color: var(--ds-ink-soft); font-family: 'Jost', system-ui, sans-serif; font-size: 15px; font-weight: 500; padding: 0.85rem 0; border-bottom: 1px solid var(--ds-rule); transition: color 0.2s; text-decoration: none; }
    .mobile-nav a:last-child { border-bottom: none; }
    .mobile-nav a:hover, .mobile-nav a.active { color: var(--ds-juniper); }
    .mobile-nav a.mobile-cta { color: var(--ds-juniper); font-weight: 600; }
    .mobile-nav .mobile-divider { height: 1px; background: var(--ds-rule); margin: 0.5rem 0; }
    /* Below this the six doors no longer fit beside the logo; use the menu and the phone bar. */
    @media (max-width: 900px) { .nav-links { display: none; } .hamburger { display: flex; } }
    /* Very narrow phones: tighten the logo lockup so it never wraps against the menu button. */
    @media (max-width: 400px) { .ds-main-nav { padding: 0 1rem; gap: .5rem; } .nav-logo-img { height: 32px; } .nav-logo-text { font-size: 0.9rem; } .nav-logo-text span { font-size: 0.632rem; letter-spacing: 0.07em; } }

    /* ── Phone bar: Our Approach · Curriculum · Free Samples · Shop ── */
    .tabbar { display: none; }
    .nav-ic { width: 24px; height: 24px; color: currentColor; --ic-accent: var(--ds-gold, #C49A4E); }
    @media (max-width: 820px) {
      :root { --ds-phone-nav-space: calc(66px + env(safe-area-inset-bottom, 0px)); scroll-padding-bottom: calc(var(--ds-phone-nav-space) + 12px); }
      body { padding-bottom: var(--ds-phone-nav-space); }
      .tabbar { box-sizing: border-box; display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); position: fixed; left: 0; right: 0; bottom: 0; height: var(--ds-phone-nav-space); padding: 0 max(4px,env(safe-area-inset-right,0px)) env(safe-area-inset-bottom,0px) max(4px,env(safe-area-inset-left,0px)); background: var(--ds-paper); box-shadow: 0 -1px 0 var(--ds-rule); z-index: 98; top: auto; gap: 0; }
      .tabbar a { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-width: 0; min-height: 44px; padding: 5px 2px; font-family: 'Jost', system-ui, sans-serif; font-size: clamp(11px,3.2vw,13px); font-weight: 500; line-height: 1.15; color: var(--ds-ink-soft); text-decoration: none; position: relative; text-align: center; }
      .tabbar .nav-ic { width: 23px; height: 23px; flex: none; }
      .tabbar a span { display: block; max-width: 100%; white-space: normal; overflow-wrap: anywhere; }
      .tabbar a:focus-visible { outline-offset: -4px; }
      .tabbar a[aria-current="page"] { color: var(--ds-juniper); }
      .tabbar a[aria-current="page"]::before { content: ""; position: absolute; top: 0; left: 30%; right: 30%; height: 2px; background: var(--ds-gold, #C49A4E); border-radius: 2px; }
    }
    @media print { nav, .tabbar, .mobile-nav, footer { display: none !important; } }

    /* ── FOOTER ── */
    footer { background: var(--ds-paper-deep); color: var(--ds-ink); border-top: 1px solid var(--ds-rule-strong); font-family: 'Lato', system-ui, sans-serif; padding: 56px 2rem 28px; margin-top: 60px; }
    .footer-inner { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 48px; align-items: start; }
    .footer-brand .footer-logo { height: 46px; width: auto; margin-bottom: 14px; opacity: .95; }
    .footer-brand p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.5; color: var(--ds-ink); margin: 0 0 18px; max-width: 38ch; }
    .footer-email p { font-size: 0.8rem; letter-spacing: 0.04em; color: var(--ds-ink-soft); margin: 0 0 8px; }
    .footer-email-row { display: flex; gap: 8px; max-width: 320px; }
    .footer-email-row input { flex: 1; min-width: 0; padding: 9px 12px; border: 1px solid var(--ds-rule-strong); border-radius: 4px; background: var(--ds-paper-warm); color: var(--ds-ink); font-size: 0.82rem; }
    .footer-email-row input::placeholder { color: var(--ds-ink-soft); }
    .footer-email-row button { padding: 9px 16px; border: none; border-radius: 4px; background: var(--ds-juniper); color: var(--ds-paper); font-weight: 700; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; transition: background .2s; }
    .footer-email-row button:hover { background: var(--ds-juniper-deep); }
    footer h4 { font-family: 'Jost', system-ui, sans-serif; font-size: 0.85rem; letter-spacing: 0.02em; color: var(--ds-juniper); margin: 0 0 14px; font-weight: 500; }
    .footer-nav ul, .footer-connect ul { list-style: none; margin: 0; padding: 0; }
    .footer-nav li, .footer-connect li { margin-bottom: 9px; }
    .footer-nav a, .footer-connect a { color: var(--ds-ink); text-decoration: none; font-size: 0.9rem; letter-spacing: 0.01em; transition: color .2s; }
    .footer-nav a:hover, .footer-connect a:hover { color: var(--ds-juniper); }
    /* ── Also from D&S (family apps) ── */
    .footer-apps { max-width: 1120px; margin: 40px auto 0; padding-top: 28px; border-top: 1px solid var(--ds-rule); text-align: center; }
    .footer-apps p { font-family: 'Cormorant Garamond', serif; font-variant: small-caps; letter-spacing: 0.13em; font-size: 0.8rem; color: var(--ds-ink-soft); margin: 0 0 16px; }
    .footer-apps-row { display: flex; gap: 2.75rem; justify-content: center; align-items: flex-start; flex-wrap: wrap; }
    .footer-apps-row a { display: inline-flex; flex-direction: column; align-items: center; gap: .55rem; text-decoration: none; color: var(--ds-ink-soft); font-family: 'Cormorant Garamond', serif; font-size: 0.95rem; letter-spacing: 0.02em; transition: color .2s; }
    .footer-apps-row a:hover { color: var(--ds-juniper); }
    .footer-apps-row img { display: block; width: 52px; height: 52px; border-radius: 11px; }
    .footer-bottom { max-width: 1120px; margin: 36px auto 0; padding-top: 20px; border-top: 1px solid var(--ds-rule); display: flex; flex-wrap: wrap; gap: 10px 20px; justify-content: space-between; font-size: 0.785rem; letter-spacing: 0.03em; color: var(--ds-ink-soft); }
    .footer-bottom a { color: var(--ds-ink-soft); text-decoration: none; }
    .footer-bottom a:hover { color: var(--ds-juniper); }
    @media (max-width: 900px) { .footer-inner { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 720px) { .footer-inner { grid-template-columns: minmax(0, 1fr); gap: 34px; } footer { padding: 44px 1.5rem 24px; } .footer-bottom { justify-content: flex-start; } }
    /* An <input>'s intrinsic width kept the subscribe row from shrinking, which pushed
       the whole footer wider than narrow phones. Stack it instead. */
    @media (max-width: 430px) { .footer-email-row { flex-wrap: wrap; } .footer-email-row input, .footer-email-row button { flex: 1 1 100%; } }`;
  /* ── FOOTER HTML ── */
  const footerHTML = `
<footer>
  <div class="footer-inner">
    <div class="footer-brand">
      <img src="images/web-app-manifest-192x192.png?v=2" alt="Delight &amp; Savor" class="footer-logo" />
      <p>Charlotte Mason upper-level literature and language arts for the student who is ready to read deeply.</p>
      <div class="footer-email">
        <p>From the Ranch &amp; the Desk &mdash; one monthly letter.</p>
        <div class="footer-email-row">
          <input type="email" placeholder="Email address" />
          <button type="button">Subscribe</button>
        </div>
      </div>
    </div>
    <nav class="footer-nav">
      <h4>Explore</h4>
      <ul>
        <li><a href="philosophy.html">Our Approach</a></li>
        <li><a href="curriculum.html">Curriculum</a></li>
        <li><a href="index.html#kim-heading">About Kim</a></li>
        <li><a href="free-samples.html">Free Samples</a></li>
        <li><a href="Shop.html">Shop</a></li>
      </ul>
    </nav>
    <nav class="footer-nav">
      <h4>More</h4>
      <ul>
        <li><a href="teachers-notebook.html">Teacher&rsquo;s Notebook</a></li>
        <li><a href="/curriculum#reading-room">Reading Room</a></li>
        <li><a href="faq.html">FAQ</a></li>
        <li><a href="journal.html">Journal</a></li>
        <li><a href="conversation-quilt.html">Conversation Quilt</a></li>
        <li><a href="lately.html">Lately</a></li>
        <li><a href="podcast.html">Podcast</a></li>
        <li><a href="https://margin.delightandsavor.com" target="_blank" rel="noopener">My Library (In the Margin)</a></li>
      </ul>
    </nav>
    <div class="footer-connect">
      <h4>Connect</h4>
      <ul>
        <li><a href="https://instagram.com/Kim.delightandsavor" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="https://www.pinterest.com/kprietodelightandsavor/" target="_blank" rel="noopener">Pinterest</a></li>
        <li><a href="https://delightandsavor.substack.com" target="_blank" rel="noopener">Substack</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-apps">
    <p>Also from Delight &amp; Savor</p>
    <div class="footer-apps-row">
      <a href="https://margin.delightandsavor.com" target="_blank" rel="noopener">
        <img src="images/margin_logo-rounded-512.png?v=2" alt="In the Margin app icon" />
        In the Margin
      </a>
      <a href="https://tend-ds.netlify.app" target="_blank" rel="noopener">
        <img src="images/tend_logo-rounded-512.png?v=2" alt="Tend app icon" />
        Tend
      </a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>&copy; ${new Date().getFullYear()} Delight &amp; Savor Press &middot; All rights reserved &middot; All digital sales final.</span>
    <span><a href="faq.html#returns">Returns Policy</a> &nbsp;&middot;&nbsp; <a href="faq.html#contact">Contact</a></span>
  </div>
</footer>`;
  /* ── INJECT NAV CSS ── */
  const style = document.createElement('style');
  style.textContent = navCSS;
  document.head.appendChild(style);
  /* ── INJECT NAV ── */
  const navWrap = document.createElement('div');
  navWrap.className = 'ds-nav-shell';
  navWrap.innerHTML = navHTML;
  document.body.insertBefore(navWrap, document.body.firstChild);
  /* ── INJECT FOOTER (unless the page draws its own, as the home page does) ── */
  if (!document.querySelector('footer')) {
    const footerWrap = document.createElement('div');
    footerWrap.innerHTML = footerHTML;
    document.body.appendChild(footerWrap);
  }
  /* ── MOBILE MENU ── */
  function setMenu(open) {
    const btn = document.getElementById('hamburger');
    const menu = document.getElementById('mobile-nav');
    if (!btn || !menu) return;
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  window.toggleMenu = function() {
    setMenu(!document.body.classList.contains('menu-open'));
  };
  document.addEventListener('click', function(e) {
    const btn = document.getElementById('hamburger');
    const menu = document.getElementById('mobile-nav');
    if (menu && menu.classList.contains('open') && !menu.contains(e.target) && btn && !btn.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMenu(false);
      document.getElementById('hamburger').focus();
    }
  });
  window.addEventListener('resize', function() {
    if (window.innerWidth > 900 && document.body.classList.contains('menu-open')) setMenu(false);
  });
})();
