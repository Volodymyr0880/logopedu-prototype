// Mobile drawer
const burger = document.querySelector('.burger');
const drawer = document.querySelector('.drawer');
if (burger && drawer) {
  burger.addEventListener('click', () => {
    drawer.classList.toggle('is-open');
  });
  drawer.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') drawer.classList.remove('is-open');
  });
}

// Search toggle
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
    head.addEventListener('click', () => {
      head.parentElement.classList.toggle('is-open');
    });
  });
});

// Reviews pager (3 per page, 3 pages, last page = CTA)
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

// Filter chips (reviews page)
document.querySelectorAll('[data-filter-group]').forEach(group => {
  const chips = group.querySelectorAll('.filter-chip');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.remove('is-active'));
    c.classList.add('is-active');
    const filter = c.dataset.filter;
    const items = document.querySelectorAll('[data-filter-item]');
    items.forEach(item => {
      item.style.display = (filter === 'all' || item.dataset.course === filter) ? '' : 'none';
    });
  }));
});
