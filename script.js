const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const searchForm = document.querySelector('#searchForm');
const destinationSearch = document.querySelector('#destinationSearch');
const categoryFilter = document.querySelector('#categoryFilter');
const destinationGrid = document.querySelector('#destinationGrid');
const noResults = document.querySelector('#noResults');

if (searchForm && destinationSearch && categoryFilter && destinationGrid) {
  const filterDestinations = () => {
    const query = destinationSearch.value.trim().toLowerCase();
    const category = categoryFilter.value;
    let visibleCount = 0;

    destinationGrid.querySelectorAll('.destination-card').forEach((card) => {
      const name = (card.dataset.name || '').toLowerCase();
      const categories = (card.dataset.category || '').split(' ');
      const matchesQuery = !query || name.includes(query);
      const matchesCategory = category === 'all' || categories.includes(category);
      const visible = matchesQuery && matchesCategory;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (noResults) noResults.hidden = visibleCount !== 0;
  };

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    filterDestinations();
  });

  destinationSearch.addEventListener('input', filterDestinations);
  categoryFilter.addEventListener('change', filterDestinations);
}
