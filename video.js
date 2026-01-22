// Global variables
let allVideos = [];
let currentVideo = null;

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

// Get video ID from URL
function getVideoId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'));
}

// Fetch videos
async function fetchVideos() {
  try {
    const response = await fetch('videos.json');
    const data = await response.json();
    allVideos = data.videos;
    loadVideo();
  } catch (error) {
    console.error('Error fetching videos:', error);
  }
}

// Load video
function loadVideo() {
  const videoId = getVideoId();
  currentVideo = allVideos.find(v => v.id === videoId);

  if (!currentVideo) {
    window.location.href = 'index.html';
    return;
  }

  // Update video player
  document.getElementById('video-iframe').src = currentVideo.videoUrl;
  document.getElementById('video-title').textContent = currentVideo.title;
  document.getElementById('video-views').textContent = currentVideo.views + ' views';
  document.getElementById('video-date').textContent = currentVideo.date;
  document.getElementById('video-category').textContent = currentVideo.category;

  // Load related videos
  loadRelatedVideos();
}

// Load related videos
function loadRelatedVideos() {
  const relatedVideos = allVideos
    .filter(v => v.id !== currentVideo.id && v.category === currentVideo.category)
    .slice(0, 6);

  const container = document.getElementById('related-videos');
  container.innerHTML = relatedVideos.map(video => `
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
        </div>
      </div>
    </a>
  `).join('');
}

// Toggle sidebar
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('main-content');
  
  sidebar.classList.toggle('hidden');
  sidebar.classList.toggle('show');
  mainContent.classList.toggle('expanded');
}

// Handle search
function handleSearch(e) {
  e.preventDefault();
  const searchQuery = document.getElementById('search-input').value;
  window.location.href = `index.html?search=${encodeURIComponent(searchQuery)}`;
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
});