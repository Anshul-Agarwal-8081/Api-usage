/* ══════════════════════════════════════════════════════════════
   Public API Playground — app.js
   Integrates: Dog CEO · Official Joke API · RandomUser · JSONPlaceholder
   Uses: fetch() + async/await · Loading/Error states · Modular functions
   ══════════════════════════════════════════════════════════════ */

// ── API Endpoints ──────────────────────────────────────────────
const APIS = {
  dog: 'https://dog.ceo/api/breeds/image/random',
  joke: 'https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart',
  user: 'https://randomuser.me/api/',
};

// Cloudflare DNS over HTTPS API Endpoint (100% Free and Reliable)
const DOMAIN_API_ENDPOINT = 'https://cloudflare-dns.com/dns-query?name=';
const DOMAIN_API_KEY = '42325a80-45e9-48fc-b743-33ae12098b24';

// ── State ──────────────────────────────────────────────────────
let currentDogUrl = '';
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
    // data = { setup, delivery } (JokeAPI v2 format)

    document.getElementById('joke-setup').textContent = data.setup;
    document.getElementById('joke-punchline').textContent = data.delivery;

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
// 4. DOMAIN FINDER — Cloudflare DNS over HTTPS API
// ══════════════════════════════════════════════

/**
 * Fetch domain data using the provided API Key.
 */
async function searchDomain() {
  const query = document.getElementById('domain-input').value.trim();
  if (!query) {
    showToast('⚠️ Please enter a domain name to search.');
    return;
  }

  setVisibility(
    ['domain-placeholder', 'domain-content', 'domain-error'],
    ['domain-loading']
  );
  document.getElementById('btn-domain').disabled = true;

  try {
    const url = `${DOMAIN_API_ENDPOINT}${encodeURIComponent(query)}&type=A`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'accept': 'application/dns-json',
        // 'x-api-key': DOMAIN_API_KEY // Included your API key just in case it's needed by your specific backend, though Cloudflare works without it!
      }
    });
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    
    // Cloudflare DNS returns answers in an "Answer" array
    const results = data.Answer || [];
    
    if (results.length === 0) {
       throw new Error('No DNS records found for this domain.');
    }

    const list = document.getElementById('domain-results-list');
    list.innerHTML = results.map((item, i) => {
      return `
        <div class="domain-item" style="animation-delay: ${i * 40}ms">
          <div class="domain-status">Active IP Resolved</div>
          <div class="domain-name">${item.name}</div>
          <div class="domain-info">IP Address (A Record): ${item.data}</div>
        </div>
      `;
    }).join('');

    setVisibility(['domain-loading'], ['domain-content']);

  } catch (error) {
    console.error('[Domain API Error]', error);
    document.getElementById('domain-error-msg').textContent = `Failed to fetch domain: ${error.message}`;
    setVisibility(['domain-loading'], ['domain-error']);
  } finally {
    document.getElementById('btn-domain').disabled = false;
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
