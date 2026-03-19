const config = require('./config');

/**
 * Login to the application and extract auth token
 * @param {Page} page - Playwright page object
 * @returns {Promise<string>} - Auth token from response or localStorage
 */
async function login(page) {
  await page.goto(config.baseUrl);

  // Check if already logged in
  const currentUrl = page.url();
  if (currentUrl.includes('/dashboard') || currentUrl.includes('/campaigns')) {
    console.log('Already logged in');
    return await extractAuthToken(page);
  }

  // Fill login form
  await page.fill('input[type="email"]', config.username);
  await page.fill('input[type="password"]', config.password);
  await page.click('button[type="submit"]');

  // Wait for navigation after login
  await page.waitForNavigation({ timeout: 30000 });

  // Extract and store auth token
  const token = await extractAuthToken(page);

  if (token) {
    process.env.AUTH_TOKEN = token;
  }

  return token;
}

/**
 * Extract auth token from localStorage or cookies
 * @param {Page} page - Playwright page object
 * @returns {Promise<string>} - Auth token
 */
async function extractAuthToken(page) {
  try {
    // Try to get token from localStorage
    const token = await page.evaluate(() => {
      return localStorage.getItem('authToken') ||
             localStorage.getItem('auth_token') ||
             localStorage.getItem('token') ||
             sessionStorage.getItem('authToken') ||
             sessionStorage.getItem('auth_token') ||
             sessionStorage.getItem('token');
    });

    if (token) {
      return token;
    }

    // Try to get from cookies
    const cookies = await page.context().cookies();
    const authCookie = cookies.find(c =>
      c.name.toLowerCase().includes('auth') ||
      c.name.toLowerCase().includes('token')
    );

    return authCookie?.value || null;
  } catch (error) {
    console.warn('Failed to extract auth token:', error.message);
    return null;
  }
}

/**
 * Get authorization header for API calls
 * @returns {object} - Authorization header
 */
function getAuthHeader() {
  const token = process.env.AUTH_TOKEN;
  if (!token) {
    throw new Error('AUTH_TOKEN not set. Please login first or set AUTH_TOKEN in .env');
  }
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

module.exports = {
  login,
  extractAuthToken,
  getAuthHeader,
};
