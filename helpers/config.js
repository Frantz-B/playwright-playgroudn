require('dotenv').config();

const config = {
  baseUrl: process.env.BASE_URL || 'https://marketplace.staging.kargo.com/',
  username: process.env.USERNAME || 'kargoqa@gmail.com',
  password: process.env.PASSWORD || 'K@rgo123!',
  apiBaseUrl: process.env.API_BASE_URL,
  authToken: process.env.AUTH_TOKEN,
  viewport: {
    width: Math.floor(1920 * 0.65),
    height: Math.floor(1080 * 0.65),
  },
  browser: 'chromium',
  headless: true,
};

module.exports = config;
