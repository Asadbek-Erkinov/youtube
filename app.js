// Global variables
let allVideos = [];
let currentCategory = 'all';
let currentSearch = '';

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Toggle theme
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Fetch videos from JSON
async function fetchVideos() {
  try {
    const response = await fetch('videos.json');
    const data = await response.json();
    allVideos = data.videos;
    renderVideos(allVideos);
  } catch (error) {
    console.error('Error fetching videos:', error);
    document.getElementById('loading-skeleton').style.display = 'none';
    document.getElementById('no-results').style.display = 'block';
  }
}

// Render videos
function renderVideos(videos) {
  const grid = document.getElementById('videos-grid');
  const skeleton = document.getElementById('loading-skeleton');
  const noResults = document.getElementById('no-results');

  // Hide skeleton
  skeleton.style.display = 'none';

  if (videos.length === 0) {
    grid.style.display = 'none';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';
  grid.style.display = 'grid';

  grid.innerHTML = videos.map(video => `
    <a href="video.html?id=${video.id}" class="video-card">
      <div class="video-thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
        <span class="video-duration">10:24</span>
      </div>
      <div class="video-details">
        <h3 class="video-title">${video.title}</h3>
        <div class="video-meta">
          <span>${video.views} views</span>
          <span>•</span>
          <span>${video.date}</span>
          <span class="category-badge">${video.category}</span>
        </div>
      </div>
    </a>
  `).join('');
}

// Filter videos
function filterVideos() {
  let filtered = allVideos;

  // Filter by category
  if (currentCategory !== 'all') {
    filtered = filtered.filter(v => v.category === currentCategory);
  }

  // Filter by search
  if (currentSearch) {
    filtered = filtered.filter(v => 
      v.title.toLowerCase().includes(currentSearch.toLowerCase())
    );
  }

  renderVideos(filtered);
}

// Handle category change
function handleCategoryChange(category) {
  currentCategory = category;
  
  // Update active state for sidebar
  document.querySelectorAll('.sidebar-item').forEach(item => {
    if (item.dataset.category === category) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Update active state for chips
  document.querySelectorAll('.chip').forEach(chip => {
    if (chip.dataset.category === category) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });

  filterVideos();
}

// Handle search
function handleSearch(e) {
  e.preventDefault();
  currentSearch = document.getElementById('search-input').value;
  filterVideos();
}

// Toggle sidebar
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('main-content');
  
  sidebar.classList.toggle('hidden');
  sidebar.classList.toggle('show');
  mainContent.classList.toggle('expanded');
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme
  initTheme();

  // Fetch videos
  fetchVideos();

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', toggleSidebar);
  }

  // Search form
  const searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', handleSearch);
  }

  // Category buttons (sidebar)
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      handleCategoryChange(item.dataset.category);
    });
  });

  // Category chips
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      handleCategoryChange(chip.dataset.category);
    });
  });
});