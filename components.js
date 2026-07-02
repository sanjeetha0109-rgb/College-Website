/**
 * Shared Navigation and Footer HTML injector
 * Injects nav and footer into every page
 */

(function() {
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const navLinks = [
    { href: 'index.html',       label: 'Home' },
    { href: 'about.html',       label: 'About' },
    { href: 'departments.html', label: 'Departments', hasMega: true },
    { href: 'admissions.html',  label: 'Admissions' },
    { href: 'placements.html',  label: 'Placements' },
    { href: 'campus-life.html', label: 'Campus Life' },
    { href: 'contact.html',     label: 'Contact' },
  ];

  const depts = [
    { icon: '💻', name: 'Computer Science Eng.',       abbr: 'CSE', desc: 'AI, ML & Software' },
    { icon: '🌐', name: 'Information Technology',      abbr: 'IT',  desc: 'Web & Cloud Tech' },
    { icon: '🤖', name: 'AI & Data Science',           abbr: 'AIDS',desc: 'Data & Intelligence' },
    { icon: '📡', name: 'Electronics & Communication', abbr: 'ECE', desc: 'Signals & Systems' },
    { icon: '⚡', name: 'Electrical & Electronics',    abbr: 'EEE', desc: 'Power & Control' },
    { icon: '⚙️', name: 'Mechanical Engineering',      abbr: 'MECH',desc: 'Design & Manufacturing' },
    { icon: '🏗️', name: 'Civil Engineering',            abbr: 'CIVIL',desc:'Structures & Infra' },
  ];

  function buildNav() {
    const megaItems = depts.map(d => `
      <a href="departments.html#dept-${d.abbr.toLowerCase()}" class="mega-menu-item">
        <span class="mega-menu-icon">${d.icon}</span>
        <span class="mega-menu-text"><strong>${d.name}</strong><span>${d.desc}</span></span>
      </a>`).join('');

    const links = navLinks.map(l => {
      const isActive = l.href === currentPage;
      const hasMega  = l.hasMega;
      const chevron  = hasMega ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>` : '';
      return `
        <li class="nav-item">
          <a href="${l.href}" class="nav-link${isActive ? ' active' : ''}">${l.label}${chevron}</a>
          ${hasMega ? `<div class="mega-menu"><div class="mega-menu-grid">${megaItems}</div></div>` : ''}
        </li>`;
    }).join('');

    const drawerLinks = navLinks.map(l => {
      if (l.hasMega) {
        const subLinks = depts.map(d =>
          `<li><a href="departments.html#dept-${d.abbr.toLowerCase()}">${d.icon} ${d.name}</a></li>`
        ).join('');
        return `
          <li>
            <button class="drawer-toggle-btn">
              ${l.label}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <ul class="drawer-sub"><li><a href="departments.html">All Departments</a></li>${subLinks}</ul>
          </li>`;
      }
      return `<li><a href="${l.href}">${l.label}</a></li>`;
    }).join('');

    const moonSVG = `<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    const sunSVG  = `<svg class="icon-sun" style="display:none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    const searchSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
    const closeSVG  = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

    return `
    <div id="scroll-progress"></div>

    <!-- Loading Screen -->
    <div id="loading-screen">
      <div class="loader-logo">Prince Dr. K. Vasudevan<br><span>College of Engineering</span></div>
      <div class="loader-bar"><div class="loader-bar-fill"></div></div>
      <p class="loader-text">NAAC Accredited · AICTE Approved</p>
    </div>

    <!-- Navigation -->
    <nav class="nav nav-transparent" id="main-nav" role="navigation" aria-label="Main navigation">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo" aria-label="Prince Dr. K. Vasudevan College of Engineering - Home">
          <div class="nav-logo-icon">PV</div>
          <div class="nav-logo-text">
            <span class="nav-logo-name">Prince Dr. K. Vasudevan</span>
            <span class="nav-logo-tagline">College of Engineering</span>
          </div>
        </a>

        <ul class="nav-menu" role="menubar">${links}</ul>

        <div class="nav-actions">
          <button class="nav-search-btn" aria-label="Open search">${searchSVG}</button>
          <button class="nav-theme-toggle" aria-label="Toggle dark mode">${moonSVG}${sunSVG}</button>
          <a href="admissions.html" class="btn btn-primary btn-sm hide-mobile">Apply Now</a>
          <button class="nav-hamburger hide-desktop" aria-label="Open menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Drawer -->
    <div id="nav-drawer" class="nav-drawer" role="dialog" aria-label="Navigation menu">
      <div class="drawer-header">
        <div class="nav-logo-text" style="color:white">
          <span class="nav-logo-name">PV College</span>
          <small style="color:rgba(255,255,255,0.5);font-size:0.7rem">of Engineering</small>
        </div>
        <button id="drawer-close" class="drawer-close" aria-label="Close menu">${closeSVG}</button>
      </div>
      <ul class="drawer-menu">${drawerLinks}</ul>
      <div class="drawer-footer">
        <button id="theme-toggle-drawer" class="btn btn-secondary" style="width:100%;justify-content:center">
          ${moonSVG}${sunSVG} Toggle Dark Mode
        </button>
      </div>
    </div>
    <div id="nav-overlay" class="nav-overlay"></div>

    <!-- Search Modal -->
    <div id="search-modal" class="search-modal" role="dialog" aria-label="Search">
      <button id="search-close" class="search-close" aria-label="Close search">${closeSVG}</button>
      <div class="search-modal-inner">
        <h3>What are you looking for?</h3>
        <div class="search-modal-input-wrapper">
          <span class="search-modal-icon">${searchSVG}</span>
          <input type="search" placeholder="Search departments, programs, events..." aria-label="Search">
        </div>
      </div>
    </div>

    <!-- Back to Top -->
    <button id="back-to-top" aria-label="Back to top">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
    </button>
    <div class="toast-container"></div>`;
  }

  function buildFooter() {
    return `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="footer-logo">
              <div class="footer-logo-icon">PV</div>
              <div class="footer-logo-text">
                Prince Dr. K. Vasudevan<br>
                <small>College of Engineering</small>
              </div>
            </a>
            <p class="footer-desc">Shaping future engineers with world-class education, cutting-edge research, and industry-ready skills since 2003. NAAC Accredited · AICTE Approved.</p>
            <div class="footer-social">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Twitter/X">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>
              </a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="departments.html">Departments</a></li>
              <li><a href="admissions.html">Admissions</a></li>
              <li><a href="placements.html">Placements</a></li>
              <li><a href="campus-life.html">Campus Life</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Departments</h4>
            <ul class="footer-links">
              <li><a href="departments.html">Computer Science</a></li>
              <li><a href="departments.html">Information Technology</a></li>
              <li><a href="departments.html">AI & Data Science</a></li>
              <li><a href="departments.html">Electronics & Comm.</a></li>
              <li><a href="departments.html">Electrical & Electronics</a></li>
              <li><a href="departments.html">Mechanical Engg.</a></li>
              <li><a href="departments.html">Civil Engineering</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact Info</h4>
            <div class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Chennai - Tindivanam Highway,<br>Mambakkam, Chennai - 600048,<br>Tamil Nadu, India</span>
            </div>
            <div class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>+91 44 2741 2345</span>
            </div>
            <div class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span>info@pvce.ac.in</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} Prince Dr. K. Vasudevan College of Engineering. All rights reserved.</p>
          <ul class="footer-bottom-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Use</a></li>
            <li><a href="#">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>`;
  }

  // Inject nav
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) navPlaceholder.outerHTML = buildNav();

  // Inject footer
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.outerHTML = buildFooter();

})();
