# Quick Start Guide - Lift Off Playwright Tests

## 5-Minute Setup

### 1. Configure Environment
```bash
# Edit .env file
nano .env

# Set these values:
BASE_URL=https://marketplace.staging.kargo.com/
USERNAME=kargoqa@gmail.com
PASSWORD=K@rgo123!
API_BASE_URL=<your-api-endpoint-here>  # REQUIRED - e.g., https://api.staging.kargo.com/v1
AUTH_TOKEN=                             # Leave blank - auto-extracted
```

**IMPORTANT:** You must set `API_BASE_URL` before running tests!

### 2. Run All Tests
```bash
yarn test
```

### 3. View Results
```bash
yarn report
```

---

## Run Specific Test Suites

```bash
# Backend API tests only
yarn test:backend

# Frontend UI tests only
yarn test:ui

# Inventory Service tests only
yarn test:inventory

# Integration & E2E tests only
yarn test:e2e
```

---

## Run Specific Test Case

```bash
# Run single test by name
yarn test -g "TC-2.1.1"

# Run tests matching pattern
yarn test -g "TC-2.1"
```

---

## Debug Mode

```bash
# Interactive debug mode
yarn test:debug

# UI mode (browser-based test runner)
yarn test:ui-mode
```

---

## Test Execution Flow

1. **Login** - Browser logs in with credentials from `.env`
2. **Extract Auth Token** - Token auto-extracted and stored
3. **Run Tests** - Tests use token for API calls and UI interactions
4. **Generate Report** - HTML report created in `playwright-report/`

---

## Environment Setup Checklist

- [ ] `.env` file exists
- [ ] `BASE_URL` is set
- [ ] `USERNAME` and `PASSWORD` are correct
- [ ] `API_BASE_URL` is set to your API endpoint
- [ ] Network access to both UI and API endpoints verified

---

## Common Issues

**"AUTH_TOKEN not set" error**
- Verify login succeeds (check credentials)
- Check network connectivity to BASE_URL
- Try running with `--debug` flag to see login flow

**"API_BASE_URL not configured" error**
- Set `API_BASE_URL` in `.env` file
- Use full URL with protocol: `https://...`
- Don't include trailing slash

**Tests timeout**
- Increase timeout in `playwright.config.js`
- Check network latency
- Run with `--debug` to see what's happening

**Cannot find selectors**
- UI may have changed
- Run with `--debug` to inspect page
- Update selectors in test files

---

## Test Suite Overview

| Suite | Command | Tests | Focus |
|-------|---------|-------|-------|
| Backend API | `npm run test:backend` | 17 | API endpoints, models, sync-diff |
| Frontend UI | `npm run test:ui` | 17 | UI components, tabs, forms, review modal |
| Inventory Service | `npm run test:inventory` | 7 | Mobile App inventory logic |
| Integration & E2E | `npm run test:e2e` | 12+ | Full workflows, inheritance chains |

---

## Next Steps

1. Set `API_BASE_URL` in `.env`
2. Run `npm test` to execute all tests
3. Check results in `playwright-report/`
4. Debug any failures with `npm run test:debug`

Good luck! 🚀
