(function () {
  // Portfolio filtering
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectItems = Array.from(document.querySelectorAll('.project-item'));

  function applyFilter(filter) {
    projectItems.forEach((item) => {
      const category = item.getAttribute('data-category');
      const shouldShow = filter === 'all' || category === filter;
      item.classList.toggle('hidden', !shouldShow);
    });
  }

  function setActiveButton(targetButton) {
    filterButtons.forEach((btn) => {
      const isActive = btn === targetButton;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      setActiveButton(btn);
      applyFilter(filter);
    });
  });

  // Initialize default state (All)
  setActiveButton(filterButtons[0]);
  applyFilter('all');

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
