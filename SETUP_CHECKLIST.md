# Lift Off Playwright Automation - Setup Checklist

## Pre-Requisites
- [ ] Node.js installed (v16 or higher)
- [ ] npm installed
- [ ] Git (if cloning)
- [ ] Network access to staging environment

## Installation & Configuration

### Step 1: Project Setup
- [ ] Navigate to project directory
- [ ] Run `yarn install` (already done if you see yarn.lock)
- [ ] Verify Playwright installed: `yarn playwright --version`

### Step 2: Environment Configuration
- [ ] Copy `.env.example` to `.env` (or already exists)
- [ ] Open `.env` file in text editor
- [ ] Verify these values are set:
  ```
  BASE_URL=https://marketplace.staging.kargo.com/
  USERNAME=kargoqa@gmail.com
  PASSWORD=K@rgo123!
  ```
- [ ] **CRITICAL:** Set `API_BASE_URL` to your API endpoint
  - Example: `API_BASE_URL=https://api.staging.kargo.com/v1`
  - Or: `API_BASE_URL=https://api-staging.kargo.com/api/v1`
  - Ask your team for the correct endpoint
- [ ] Leave `AUTH_TOKEN` blank (auto-extracted during login)
- [ ] Save `.env` file

### Step 3: Network Verification
- [ ] Test connectivity to `BASE_URL` in browser
- [ ] Test connectivity to `API_BASE_URL` (in browser or via curl)
- [ ] Verify credentials work for manual login

## Running Tests

### Quick Test (Single Test Case)
```bash
yarn test -g "TC-2.1.1"
```
- [ ] Single test completes without errors
- [ ] Check terminal output for results

### Run Full Test Suite
```bash
yarn test
```
- [ ] All 78+ tests execute
- [ ] Review summary at end of run
- [ ] Check for pass/fail breakdown

### Run Specific Suite
```bash
yarn test:backend
```
- [ ] Backend tests complete
- [ ] Check for any failures

### View Reports
```bash
yarn report
```
- [ ] HTML report opens in default browser
- [ ] Screenshots and videos available for failures

## Troubleshooting

### Setup Issues

**yarn install fails**
- [ ] Check Node version: `node --version`
- [ ] Clear yarn cache: `yarn cache clean`
- [ ] Try again: `yarn install`

**Playwright not found**
- [ ] Run: `yarn add -D @playwright/test`
- [ ] Verify: `yarn playwright --version`

### Configuration Issues

**"API_BASE_URL not configured"**
- [ ] Verify `API_BASE_URL` is set in `.env`
- [ ] URL should start with `https://`
- [ ] Don't include trailing slash
- [ ] Restart tests: `npm test`

**"AUTH_TOKEN not set" error**
- [ ] Check credentials in `.env` are correct
- [ ] Verify network connectivity to `BASE_URL`
- [ ] Try login manually in browser
- [ ] Run in debug mode: `npm run test:debug`

**Login fails**
- [ ] Verify username/password in `.env`
- [ ] Test login manually in browser at `BASE_URL`
- [ ] Check if 2FA is enabled on account
- [ ] Ensure no IP restrictions

### Runtime Issues

**Tests timeout**
- [ ] Check network latency
- [ ] Increase timeout in `playwright.config.js`
- [ ] Run single test first: `npx playwright test -g "TC-2.1.1"`

**Selectors not found**
- [ ] Run in UI mode: `npm run test:ui-mode`
- [ ] Inspect page elements
- [ ] UI may have changed - update selectors

**API calls fail**
- [ ] Verify `API_BASE_URL` is correct
- [ ] Test endpoint manually: `curl -H "Authorization: Bearer TOKEN" API_BASE_URL/campaigns`
- [ ] Check token extraction: `npm run test:debug` and inspect browser console

## Post-Setup Verification

### Verify Installation
- [ ] `yarn playwright --version` returns version number
- [ ] `yarn test:backend` runs at least one test

### Verify Configuration
- [ ] `.env` file has `API_BASE_URL` set
- [ ] Can access `BASE_URL` in browser
- [ ] Can access `API_BASE_URL` from terminal

### Verify Tests
- [ ] Run single test: `yarn test -g "TC-2.1.1"`
- [ ] Check console output
- [ ] Verify no auth errors

### Verify Reports
- [ ] Run: `yarn test`
- [ ] Run: `yarn report`
- [ ] HTML report opens successfully

## Test Execution Plan

### Day 1: Backend API Tests
```bash
yarn test:backend
```
- [ ] Run all 17 backend tests
- [ ] Check for API endpoint failures
- [ ] Debug any auth issues
- [ ] Review results

### Day 2: Frontend UI Tests
```bash
yarn test:ui
```
- [ ] Run all 17 UI tests
- [ ] Verify tab navigation works
- [ ] Check bundle management features
- [ ] Debug selector issues

### Day 3: Inventory Service Tests
```bash
yarn test:inventory
```
- [ ] Run all 7 inventory tests
- [ ] Verify Mobile App logic
- [ ] Check device type mapping
- [ ] Debug API issues

### Day 4: Integration & E2E Tests
```bash
yarn test:e2e
```
- [ ] Run all 12+ E2E tests
- [ ] Verify full workflows
- [ ] Check inheritance chains
- [ ] Debug integration issues

### Day 5: Full Suite + Reporting
```bash
yarn test
yarn report
```
- [ ] All tests run successfully
- [ ] Generate final report
- [ ] Document any failures
- [ ] Create test summary

## Documentation

- [ ] Read `README.md` for full documentation
- [ ] Read `QUICKSTART.md` for quick reference
- [ ] Read `PROJECT_SUMMARY.md` for project overview
- [ ] Review test plan: `Lift_Off_Test_Plan.md`

## Environment Variables Reference

```
BASE_URL              ✅ Already set
USERNAME              ✅ Already set
PASSWORD              ✅ Already set
API_BASE_URL          ⚠️ YOU MUST SET THIS
AUTH_TOKEN            ⚠️ Leave blank (auto-extracted)
```

## Helpful Commands

```bash
# Run all tests
npm test

# Run specific suite
npm run test:backend    # Backend API
npm run test:ui         # Frontend UI
npm run test:inventory  # Inventory Service
npm run test:e2e        # Integration & E2E

# Debug
npm run test:debug      # Pause & debug
npm run test:ui-mode    # Interactive UI

# Reports
npm run report          # View HTML report
npm run codegen        # Record test actions

# Utilities
npx playwright --version    # Check installation
npx playwright install      # Install browsers
```

## Common Scenarios

### I'm getting "AUTH_TOKEN not set"
1. Check credentials in `.env` are correct
2. Run `yarn test:debug` to see login flow
3. Manually test login at `BASE_URL`
4. Ensure account doesn't have 2FA enabled

### I'm getting "API_BASE_URL not configured"
1. Open `.env` file
2. Find `API_BASE_URL=` line
3. Add your API endpoint URL
4. Save file and restart tests

### Tests are timing out
1. Check your network connection
2. Verify both `BASE_URL` and `API_BASE_URL` are accessible
3. Try single test: `yarn test -g "TC-2.1.1"`
4. Increase timeout if network is slow

### I see "Cannot find selectors"
1. Run `yarn test:ui-mode`
2. Inspect page to see current elements
3. Update selectors in test file
4. Run test again

### I want to debug a specific test
1. Run: `yarn test -g "TC-NUMBER" --debug`
2. Use browser dev tools to inspect
3. Playwright debugger will pause and wait for commands
4. Check locators and page state

## When You're Done

1. [ ] All 78+ tests passing
2. [ ] HTML report generated and reviewed
3. [ ] No critical errors in logs
4. [ ] Test data cleanup completed (if needed)
5. [ ] Documentation updated
6. [ ] Project ready for CI/CD integration

## Support

- **Questions?** Check `README.md` and `QUICKSTART.md`
- **Issues?** See Troubleshooting section above
- **Errors?** Run with `--debug` flag and inspect output
- **Selectors?** Run with `--ui-mode` to inspect page

---

**✅ Setup Complete!**

Once all checkboxes are checked, you're ready to run the full test suite:

```bash
npm test
```

Good luck! 🚀
