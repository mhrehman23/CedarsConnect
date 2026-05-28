// CedarsConnect — App JS

// Navbar scroll behavior
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Smooth active link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    if (
      scrollY >= section.offsetTop &&
      scrollY < section.offsetTop + section.offsetHeight
    ) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const match = document.querySelector(`.nav-links a[href="#${section.id}"]`);
      if (match) match.classList.add('active');
    }
  });
}, { passive: true });

// Fade-up animation on scroll
const fadeElements = document.querySelectorAll(
  '.org-card, .drive-card, .event-card, .option-card, .about-text, .organize-cta, .involved-form'
);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

fadeElements.forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Staggered children animations
document.querySelectorAll('.org-grid, .drives-grid, .involved-options').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 80}ms`;
  });
});

// NGO Directory — filter + search + show more
const orgGrid = document.getElementById('orgGrid');
const orgCards = Array.from(document.querySelectorAll('.org-card'));
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('orgSearch');
const orgCountLabel = document.getElementById('orgCountLabel');
const showMoreBtn = document.getElementById('showMoreBtn');
const showMoreWrap = document.getElementById('showMoreWrap');

const noResults = document.createElement('p');
noResults.className = 'no-results';
noResults.textContent = 'No organizations match your search.';
orgGrid.appendChild(noResults);

const PAGE_SIZE = 6;
let activeCategory = 'all';
let visibleCount = PAGE_SIZE;

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  // Determine which cards match the current filter+search
  const matched = orgCards.filter(card => {
    const catMatch = activeCategory === 'all' || card.dataset.cat === activeCategory;
    const searchMatch = !query ||
      (card.dataset.name || '').includes(query) ||
      (card.querySelector('.org-body')?.textContent.toLowerCase() || '').includes(query);
    return catMatch && searchMatch;
  });

  // Show/hide each card based on match AND whether it's within the visible page
  let shownSoFar = 0;
  orgCards.forEach(card => {
    const isMatch = matched.includes(card);
    if (isMatch && shownSoFar < visibleCount) {
      card.classList.remove('hidden');
      card.classList.add('visible');
      shownSoFar++;
    } else {
      card.classList.add('hidden');
    }
  });

  const total = matched.length;
  const showing = Math.min(visibleCount, total);

  orgCountLabel.textContent = total === 0
    ? ''
    : showing < total
      ? `Showing ${showing} of ${total} organizations`
      : `Showing all ${total} organization${total !== 1 ? 's' : ''}`;

  noResults.classList.toggle('show', total === 0);

  // Show/hide the Show More button
  if (showing < total) {
    showMoreWrap.style.display = 'block';
    showMoreBtn.textContent = 'Show More';
  } else {
    showMoreWrap.style.display = 'none';
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    visibleCount = PAGE_SIZE; // reset pagination on filter change
    applyFilters();
  });
});

searchInput.addEventListener('input', () => {
  visibleCount = PAGE_SIZE; // reset pagination on search change
  applyFilters();
});

showMoreBtn.addEventListener('click', () => {
  visibleCount += PAGE_SIZE;
  applyFilters();
});

// Run on load to cap initial display at 6
applyFilters();

// Form submission
const form = document.getElementById('signupForm');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.querySelector('input[type="text"]').value.trim();
  form.reset();
  showToast(`Welcome, ${name || 'friend'}! You're now part of CedarsConnect. 🌿`);
});

// Smooth scroll for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
