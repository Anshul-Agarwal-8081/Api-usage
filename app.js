/* ══════════════════════════════════════════════════════════════
   Public API Playground — app.js
   Integrates: Dog CEO · Official Joke API · RandomUser · JSONPlaceholder
   Uses: fetch() + async/await · Loading/Error states · Modular functions
   ══════════════════════════════════════════════════════════════ */

// ── API Endpoints ──────────────────────────────────────────────
const APIS = {
  dog: 'https://dog.ceo/api/breeds/image/random',
  joke: 'https://official-joke-api.appspot.com/random_joke',
  user: 'https://randomuser.me/api/',
  posts: (type) => `https://jsonplaceholder.typicode.com/${type}?_limit=10`,
};

// ── State ──────────────────────────────────────────────────────
let currentDogUrl = '';
let currentTab = 'posts';

// ══════════════════════════════════════════════
// HELPER: Show / Hide UI States
// ══════════════════════════════════════════════

/**
 * Controls visibility of multiple elements at once.
 * @param {string[]} hideIds - IDs to hide
 * @param {string[]} showIds - IDs to show
 */
function setVisibility(hideIds, showIds) {
  hideIds.forEach(id => document.getElementById(id)?.classList.add('hidden'));
  showIds.forEach(id => document.getElementById(id)?.classList.remove('hidden'));
}

/** Show a brief toast notification at the bottom of the screen. */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.classList.add('hidden'), 350);
  }, 2500);
}

// ══════════════════════════════════════════════
// 1. DOG FINDER — https://dog.ceo/api
// ══════════════════════════════════════════════

/**
 * Parses the breed from the dog image URL.
 * URL format: https://images.dog.ceo/breeds/<breed-or-sub>/file.jpg
 * @param {string} url - Image URL from the API
 * @returns {string} Human-readable breed name
 */
function parseBreedFromUrl(url) {
  try {
    // Path segment looks like: /breeds/hound-basset/file.jpg
    const parts = url.split('/breeds/')[1].split('/')[0].split('-');
    return parts.reverse().join(' '); // e.g. "basset hound"
  } catch {
    return 'Unknown Breed';
  }
}

/** Fetch a random dog image and display it with breed info. */
async function fetchDog() {
  // Show loading state; hide everything else
  setVisibility(
    ['dog-placeholder', 'dog-image-wrap', 'dog-error', 'btn-copy-dog', 'dog-url-display'],
    ['dog-loading']
  );
  document.getElementById('btn-dog').disabled = true;

  try {
    const response = await fetch(APIS.dog);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    // data = { status: "success", message: "<imageUrl>" }
    const imageUrl = data.message;
    const breed = parseBreedFromUrl(imageUrl);

    currentDogUrl = imageUrl;

    // Populate UI
    document.getElementById('dog-img').src = imageUrl;
    document.getElementById('dog-breed-badge').textContent = `🐕 ${breed}`;
    document.getElementById('dog-url-display').textContent = imageUrl;

    // Wait for image to load before showing
    document.getElementById('dog-img').onload = () => {
      setVisibility(['dog-loading'], ['dog-image-wrap', 'btn-copy-dog', 'dog-url-display']);
    };
    document.getElementById('dog-img').onerror = () => {
      throw new Error('Image failed to load');
    };

  } catch (error) {
    console.error('[Dog API Error]', error);
    document.getElementById('dog-error-msg').textContent = `Failed to fetch dog: ${error.message}`;
    setVisibility(['dog-loading'], ['dog-error']);
  } finally {
    document.getElementById('btn-dog').disabled = false;
  }
}

/** Copy the current dog image URL to clipboard. */
async function copyDogUrl() {
  if (!currentDogUrl) return;
  try {
    await navigator.clipboard.writeText(currentDogUrl);
    showToast('✅ Image URL copied to clipboard!');
  } catch {
    // Fallback for browsers without clipboard API
    showToast('❌ Could not copy — try manually selecting the URL below.');
  }
}

// ══════════════════════════════════════════════
// 2. JOKE GENERATOR — official-joke-api.appspot.com
// ══════════════════════════════════════════════

/**
 * Fetch a random joke and display setup + punchline.
 * Response shape: { id, type, setup, punchline }
 */
async function fetchJoke() {
  setVisibility(
    ['joke-placeholder', 'joke-content', 'joke-error', 'btn-next-joke'],
    ['joke-loading']
  );
  document.getElementById('btn-joke').disabled = true;

  try {
    const response = await fetch(APIS.joke);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    // data = { id, type, setup, punchline }

    document.getElementById('joke-setup').textContent = data.setup;
    document.getElementById('joke-punchline').textContent = data.punchline;

    setVisibility(['joke-loading'], ['joke-content', 'btn-next-joke']);

  } catch (error) {
    console.error('[Joke API Error]', error);
    document.getElementById('joke-error-msg').textContent = `Failed to fetch joke: ${error.message}`;
    setVisibility(['joke-loading'], ['joke-error']);
  } finally {
    document.getElementById('btn-joke').disabled = false;
  }
}

// ══════════════════════════════════════════════
// 3. RANDOM USER — randomuser.me/api
// ══════════════════════════════════════════════

/**
 * Fetch a random user profile and display their details.
 * Response shape: { results: [{ name, email, picture, location, dob, phone }] }
 */
async function fetchUser() {
  setVisibility(
    ['user-placeholder', 'user-content', 'user-error'],
    ['user-loading']
  );
  document.getElementById('btn-user').disabled = true;

  try {
    const response = await fetch(APIS.user);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const user = data.results[0]; // API returns array; we only need first result

    // Extract values
    const fullName = `${user.name.first} ${user.name.last}`;
    const email = user.email;
    const country = user.location.country;
    const age = user.dob.age;
    const phone = user.phone;
    const avatarUrl = user.picture.large; // Use large picture for better quality

    // Populate UI elements
    document.getElementById('user-avatar').src = avatarUrl;
    document.getElementById('user-name').textContent = fullName;
    document.getElementById('user-email').textContent = email;
    document.getElementById('user-country').textContent = country;
    document.getElementById('user-age').textContent = `${age} years old`;
    document.getElementById('user-phone').textContent = phone;

    setVisibility(['user-loading'], ['user-content']);

  } catch (error) {
    console.error('[User API Error]', error);
    document.getElementById('user-error-msg').textContent = `Failed to fetch user: ${error.message}`;
    setVisibility(['user-loading'], ['user-error']);
  } finally {
    document.getElementById('btn-user').disabled = false;
  }
}

// ══════════════════════════════════════════════
// 4. JSON PLACEHOLDER — jsonplaceholder.typicode.com
// ══════════════════════════════════════════════

/** Switch the active tab inside the Posts card. */
function switchTab(tab) {
  currentTab = tab;

  // Update tab button styles
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`tab-${tab}`)?.classList.add('active');

  // Clear results to prompt fresh fetch
  const list = document.getElementById('posts-list');
  list.innerHTML = '';
  setVisibility(['posts-list', 'posts-count-badge'], ['posts-placeholder']);
}

/**
 * Build HTML for a single item in the list.
 * Handles different data shapes (posts, comments, albums, photos).
 */
function buildPostItemHTML(item, type, index) {
  let titleText = '';
  let bodyText = '';
  let idLabel = '';

  switch (type) {
    case 'posts':
      idLabel = `POST #${item.id}`;
      titleText = item.title;
      bodyText = item.body;
      break;
    case 'comments':
      idLabel = `COMMENT #${item.id}`;
      titleText = item.name;
      bodyText = item.body;
      break;
    case 'albums':
      idLabel = `ALBUM #${item.id}`;
      titleText = item.title;
      bodyText = `User ID: ${item.userId}`;
      break;
    case 'photos':
      idLabel = `PHOTO #${item.id}`;
      titleText = item.title;
      bodyText = `Album ID: ${item.albumId}`;
      break;
    default:
      idLabel = `#${item.id}`;
      titleText = item.title || '';
  }

  // Add staggered animation delay for list items
  const delay = `${index * 40}ms`;

  return `
    <div class="post-item" style="animation-delay: ${delay}">
      <div class="post-id">${idLabel}</div>
      <div class="post-title">${titleText}</div>
      ${bodyText ? `<div class="post-body">${bodyText}</div>` : ''}
    </div>
  `;
}

/**
 * Fetch data from JSONPlaceholder based on the currently active tab.
 * Supports: posts, comments, albums, photos
 */
async function fetchPosts() {
  setVisibility(
    ['posts-placeholder', 'posts-list', 'posts-error', 'posts-count-badge'],
    ['posts-loading']
  );
  document.getElementById('btn-posts').disabled = true;

  try {
    const url = APIS.posts(currentTab);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    // data = array of items (posts/comments/albums/photos)

    const list = document.getElementById('posts-list');
    list.innerHTML = data.map((item, i) => buildPostItemHTML(item, currentTab, i)).join('');

    // Show count badge
    const badge = document.getElementById('posts-count-badge');
    badge.textContent = `${data.length} results`;

    setVisibility(['posts-loading'], ['posts-list', 'posts-count-badge']);

  } catch (error) {
    console.error('[Posts API Error]', error);
    document.getElementById('posts-error-msg').textContent = `Failed to fetch ${currentTab}: ${error.message}`;
    setVisibility(['posts-loading'], ['posts-error']);
  } finally {
    document.getElementById('btn-posts').disabled = false;
  }
}

// ══════════════════════════════════════════════
// INIT: Smooth scroll for nav links
// ══════════════════════════════════════════════
document.querySelectorAll('.header-nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
