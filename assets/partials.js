// Header + Footer + Mobile drawer — injected on every page.
// Mark body with data-page="<slug>" to highlight active nav item.

(function () {
  const page = document.body.dataset.page || '';
  const isActive = (slug) => slug === page ? ' class="active"' : '';

  const svgInstagram = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.42.37 1.06.42 2.23.07 1.25.07 1.65.07 4.85s0 3.6-.07 4.85c-.05 1.17-.25 1.8-.42 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.17-1.06.37-2.23.42-1.25.07-1.65.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.42-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.17-.42-.37-1.06-.42-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.42-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.17 1.06-.37 2.23-.42C8.4 2.2 8.8 2.2 12 2.2zM12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.4-11.84a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z"/></svg>';
  const svgFacebook = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.68 0H1.32A1.32 1.32 0 0 0 0 1.32v21.36A1.32 1.32 0 0 0 1.32 24h11.5v-9.3h-3.13V11.1h3.13V8.4c0-3.1 1.9-4.8 4.66-4.8 1.33 0 2.47.1 2.8.14v3.24h-1.92c-1.5 0-1.8.72-1.8 1.76V11.1h3.6l-.47 3.6h-3.13V24h6.13A1.32 1.32 0 0 0 24 22.68V1.32A1.32 1.32 0 0 0 22.68 0z"/></svg>';
  const svgViber = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.4.1c-.6 0-2.7.1-3.8.2C4.4.6 2.5 1.7 1.4 4c-.6 1.2-.8 2.5-.9 3.9-.1 1.6-.1 3.1 0 4.7.1.9.2 1.9.4 2.8.6 2.1 2 3.4 4 4 .5.1.5.3.5.7v2c0 .7.3.8.9.4 1.3-1 2.6-2 3.9-3 .1-.1.3-.1.5-.2 2.3-.1 4.7.1 6.8-1.1 1.9-1 2.9-2.7 3.4-4.8.3-1.7.3-3.4.3-5.1 0-1.3-.2-2.6-.6-3.8C19.7 2 18.1.8 16 .4c-1-.2-2-.3-3-.3-.5 0-1.1 0-1.6 0z"/></svg>';
  const svgSearch = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
  const svgBurger = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';

  const header = `
<header class="site-header">
  <div class="site-header__inner">
    <a href="index.html" class="logo">
      <div class="logo__mark">Р</div>
      <div class="logo__wrap">
        <span class="logo__name">Рівновага</span>
        <div class="logo__awards">
          <span class="award-chip">★ 2024</span>
          <span class="award-chip">★ 2023</span>
        </div>
      </div>
    </a>
    <nav class="nav">
      <a href="courses.html"${isActive('courses')}>Всі курси</a>
      <a href="course.html"${isActive('course')}>Логошкола від А до Я</a>
      <a href="reviews.html"${isActive('reviews')}>Відгуки</a>
      <a href="about.html"${isActive('about')}>Про нас</a>
    </nav>
    <div class="header-right">
      <div class="socials">
        <a href="https://instagram.com/rivnovagalogo" aria-label="Instagram">${svgInstagram}</a>
        <a href="https://facebook.com/rivnovagalogo" aria-label="Facebook">${svgFacebook}</a>
        <a href="#" aria-label="Viber">${svgViber}</a>
      </div>
      <div class="search">
        <button class="search__toggle" aria-label="Пошук">${svgSearch}</button>
        <input class="search__input" placeholder="Шукати курс...">
      </div>
    </div>
    <button class="burger" aria-label="Меню">${svgBurger}</button>
  </div>
</header>
<aside class="drawer">
  <nav class="nav-mobile">
    <a href="courses.html">Всі курси</a>
    <a href="course.html">Логошкола від А до Я</a>
    <a href="reviews.html">Відгуки</a>
    <a href="about.html">Про нас</a>
  </nav>
  <div class="socials-mobile socials">
    <a href="https://instagram.com/rivnovagalogo" aria-label="Instagram">${svgInstagram}</a>
    <a href="https://facebook.com/rivnovagalogo" aria-label="Facebook">${svgFacebook}</a>
    <a href="#" aria-label="Viber">${svgViber}</a>
  </div>
</aside>`;

  const footer = `
<footer class="site-footer">
  <div class="container">
    <div class="site-footer__cols">
      <div>
        <div class="site-footer__brand-name">Асоціація сучасних логопедів «Рівновага»</div>
        <div class="site-footer__role">Президент — Оксана Смолярчук</div>
        <a href="tel:+380989301204" class="site-footer__phone">+380 98 930 12 04</a>
        <div class="site-footer__socials">
          <a href="https://instagram.com/rivnovagalogo" aria-label="Instagram">${svgInstagram}</a>
          <a href="https://facebook.com/rivnovagalogo" aria-label="Facebook">${svgFacebook}</a>
          <a href="#" aria-label="Viber">${svgViber}</a>
        </div>
      </div>
      <nav class="site-footer__nav">
        <a href="about.html">Про нас</a>
        <a href="courses.html">Всі курси</a>
        <a href="reviews.html">Відгуки</a>
        <a href="payment.html">Оплата</a>
        <a href="refund.html">Умови повернення</a>
        <a href="terms.html">Умови надання послуг</a>
        <a href="privacy.html">Політика конфіденційності</a>
      </nav>
      <div class="site-footer__awards">
        <div class="site-footer__award"><span class="site-footer__award-mark">★</span> Знак Якості 2024</div>
        <div class="site-footer__award"><span class="site-footer__award-mark">★</span> Вибір Країни 2023</div>
      </div>
    </div>
    <div class="site-footer__bottom">
      <div>© 2026 Асоціація «Рівновага». Усі права захищені.</div>
    </div>
  </div>
</footer>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  // ------ wire up interactivity (after injection) ------
  const burger = document.querySelector('.burger');
  const drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => drawer.classList.toggle('is-open'));
    drawer.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') drawer.classList.remove('is-open');
    });
  }

  document.querySelectorAll('.search').forEach(search => {
    const toggle = search.querySelector('.search__toggle');
    const input = search.querySelector('.search__input');
    if (!toggle || !input) return;
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      search.classList.toggle('is-open');
      if (search.classList.contains('is-open')) setTimeout(() => input.focus(), 50);
    });
    document.addEventListener('click', (e) => {
      if (!search.contains(e.target)) search.classList.remove('is-open');
    });
  });

  // Accordion
  document.querySelectorAll('.accordion').forEach(acc => {
    acc.querySelectorAll('.accordion__head').forEach(head => {
      head.addEventListener('click', () => head.parentElement.classList.toggle('is-open'));
    });
  });

  // Reviews pager
  document.querySelectorAll('[data-reviews-pager]').forEach(container => {
    const pages = container.querySelectorAll('[data-reviews-page]');
    const buttons = container.querySelectorAll('[data-reviews-btn]');
    const show = (idx) => {
      pages.forEach((p, i) => p.style.display = i === idx ? '' : 'none');
      buttons.forEach((b, i) => b.classList.toggle('active', i === idx));
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
    show(0);
  });

  // Filter chips
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const chips = group.querySelectorAll('.filter-chip');
    chips.forEach(c => c.addEventListener('click', () => {
      chips.forEach(x => x.classList.remove('is-active'));
      c.classList.add('is-active');
      const filter = c.dataset.filter;
      document.querySelectorAll('[data-filter-item]').forEach(item => {
        item.style.display = (filter === 'all' || item.dataset.course === filter) ? '' : 'none';
      });
    }));
  });
})();
