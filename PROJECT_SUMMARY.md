# Lift Off Feature - Playwright Automation Project Summary

## Overview
Complete end-to-end Playwright automation test suite for the Lift Off feature covering App Bundle Targeting across campaigns, placements, and line items.

## Project Statistics

- **Total Test Cases:** 78+
- **Test Suites:** 4
- **Helper Files:** 4
- **Coverage Areas:** Backend API, Frontend UI, Inventory Service, E2E Integration
- **Configuration:** Environment-based with automatic token extraction

## File Structure

```
qa-playground/
├── helpers/
│   ├── config.js               # Configuration management
│   ├── auth.js                 # Authentication & token extraction
│   ├── api.js                  # API request utilities
│   └── testData.js             # Test data creation helpers
├── tests/
│   ├── backend-api.spec.js     # 17 tests - API endpoints & models
│   ├── frontend-ui.spec.js     # 17 tests - UI components & interactions
│   ├── inventory-service.spec.js # 7 tests - Mobile App inventory logic
│   └── integration-e2e.spec.js # 12+ tests - Full workflows & inheritance
├── .env                        # Environment variables (DO NOT COMMIT)
├── .env.example                # Environment template
├── playwright.config.js        # Playwright configuration
├── package.json                # Dependencies & scripts
├── README.md                   # Full documentation
├── QUICKSTART.md               # Quick setup guide
└── PROJECT_SUMMARY.md          # This file
```

## Test Suite Breakdown

### 1. Backend API Tests (backend-api.spec.js)
**Section 2 of Test Plan - 17 Test Cases**

Focus: App Bundle Targeting Models, API Controllers, Sync-Diff Integration

- TC-2.1.1 to TC-2.1.4: Model relationships, attributes, revision tracking, CRUD ops
- TC-2.2.1 to TC-2.2.3: Campaign/Placement/LineItem model updates, inheritance logic
- TC-2.3.1 to TC-2.3.3: API controller updates, app_bundle_targeting in responses
- TC-2.4.1 to TC-2.4.4: Sync-diff integration, field mapping, campaign updates

### 2. Frontend UI Tests (frontend-ui.spec.js)
**Section 3 of Test Plan - 17 Test Cases**

Focus: App Bundles Tab, Component Features, Review Modal

- TC-3.1.1 to TC-3.1.4: Tab visibility and navigation for campaigns, placements, line items
- TC-3.2.1 to TC-3.2.7: CSV import/export, targeting mode toggle, bundle management, validation
- TC-3.3.1 to TC-3.3.4: Delta detection, delta table rendering, format support, review actions

### 3. Inventory Service Tests (inventory-service.spec.js)
**Section 4 of Test Plan - 7 Test Cases**

Focus: Mobile App Inventory Targeting Logic

- TC-4.1.1 to TC-4.1.5: ROK handling, multi-platform behavior, leakage prevention, regression testing
- TC-4.2.1 to TC-4.2.2: Device type mapping, helper methods

### 4. Integration & E2E Tests (integration-e2e.spec.js)
**Section 5 of Test Plan - 12+ Test Cases**

Focus: Complete Workflows and Inheritance Chains

- TC-5.1.1 to TC-5.1.4: Campaign flow, targeting setup, placement creation, inheritance
- TC-5.2.1 to TC-5.2.2: Placement flow, targeting updates, review workflow
- TC-5.3.1 to TC-5.3.4: Line item flow, full hierarchy testing, inheritance chain verification

## Helper Modules

### config.js
- Loads environment variables via dotenv
- Exports BASE_URL, credentials, API settings
- Sets viewport to 65% of 1920x1080 (1248x702)

### auth.js
- `login(page)` - Automated login flow
- `extractAuthToken(page)` - Extracts token from localStorage/cookies
- `getAuthHeader()` - Returns Authorization header with Bearer token

### api.js
- `get()` - GET requests
- `post()` - POST requests
- `put()` - PUT requests
- `del()` - DELETE requests
- Automatic authentication header injection on all requests

### testData.js
Helper methods for test data:
- Campaign creation: `createTestCampaign()`
- Placement creation: `createTestPlacement()`
- Line item creation: `createTestLineItem()`
- App bundle targeting operations (campaign/placement/line item level)
- Entity detail retrieval (get campaign/placement/line item details)

## Key Features

✅ **Automatic Authentication**
- Logs in at test start
- Auto-extracts auth token
- Injects token into all API calls

✅ **Reusable Helpers**
- Test data creation utilities
- API request wrapper functions
- Configuration management

✅ **Mixed Testing Approach**
- API calls for backend validation
- UI interactions for frontend verification
- Combination of both for integration testing

✅ **Clean Organization**
- Separated concerns (config, auth, API, test data)
- No Page Object Model (per requirements)
- Sequential test execution for stability

✅ **Comprehensive Coverage**
- 78+ test cases across 4 suites
- Backend, Frontend, API, Integration tests
- Inheritance chain validation
- Error handling and edge cases

## Setup Instructions

### 1. Install Dependencies
```bash
yarn install
```

### 2. Configure Environment
```bash
# Copy template
cp .env.example .env

# Edit .env and set:
API_BASE_URL=<your-api-endpoint>
```

### 3. Run Tests
```bash
yarn test                 # All tests
yarn test:backend         # Backend API only
yarn test:ui              # Frontend UI only
yarn test:inventory       # Inventory service only
yarn test:e2e             # Integration & E2E only
```

### 4. View Reports
```bash
yarn report
```

## Configuration Requirements

| Variable | Required | Example |
|----------|----------|---------|
| BASE_URL | Yes | https://marketplace.staging.kargo.com/ |
| USERNAME | Yes | kargoqa@gmail.com |
| PASSWORD | Yes | K@rgo123! |
| API_BASE_URL | **Yes** | https://api.staging.kargo.com/v1 |
| AUTH_TOKEN | No | Auto-extracted on login |

**CRITICAL:** Must set `API_BASE_URL` before running tests

## Yarn Commands

```bash
yarn test              # Run all tests
yarn test:backend      # Backend API tests
yarn test:ui           # Frontend UI tests
yarn test:inventory    # Inventory tests
yarn test:e2e          # E2E tests
yarn test:debug        # Debug mode
yarn test:ui-mode      # Interactive UI mode
yarn report            # Show HTML report
yarn codegen           # Record test actions
```

## Test Execution Flow

1. **Setup Phase**
   - Create browser context with 1248x702 viewport
   - Navigate to BASE_URL
   - Execute login with provided credentials

2. **Token Extraction**
   - Extract auth token from localStorage/sessionStorage/cookies
   - Store in `process.env.AUTH_TOKEN`
   - Inject into Authorization header for API calls

3. **Test Execution**
   - Create test data (campaigns, placements, line items)
   - Make API calls for backend testing
   - Interact with UI for frontend testing
   - Verify results via API responses and UI state

4. **Report Generation**
   - Create HTML report in `playwright-report/`
   - Capture screenshots of failures
   - Record videos of failed tests

## Data Cleanup

Tests do NOT automatically clean up created data. Options:

1. **Manual Cleanup** - Delete test campaigns from UI after test run
2. **Add Cleanup Logic** - Extend test.afterEach() with DELETE calls
3. **Use Timestamps** - Test data auto-timestamped to identify test runs

## Troubleshooting Guide

### Auth Issues
- Verify credentials in `.env`
- Check network connectivity to BASE_URL
- Run with `--debug` to see login flow

### API Issues
- Ensure `API_BASE_URL` is set correctly
- Verify Bearer token extraction works
- Check API endpoint accessibility

### UI Issues
- Verify selectors match current UI
- Run with `--debug` to inspect page
- Use `playwright codegen` to record actions

### Timeout Issues
- Increase timeout in `playwright.config.js`
- Check network latency
- Reduce number of parallel workers

## Performance Notes

- **Sequential Execution:** Tests run sequentially (1 worker) for stability
- **Headless Mode:** Enabled for faster execution
- **Viewport Size:** 65% of 1920x1080 (1248x702)
- **Timeout:** 60 seconds per test
- **Retries:** Disabled (0 retries)

## Browser Support

Currently configured for **Chrome only** (Chromium)

To add other browsers, update `playwright.config.js`:
```javascript
projects: [
  { name: 'chromium', use: devices['Desktop Chrome'] },
  { name: 'firefox', use: devices['Desktop Firefox'] },
  { name: 'webkit', use: devices['Desktop Safari'] },
]
```

## Reporting

After test run, view HTML report:
```bash
npm run report
```

Report includes:
- Test results summary
- Pass/fail breakdown by test
- Screenshots of failures
- Video recordings of failed tests
- Detailed test execution times

## Next Steps

1. ✅ Set `API_BASE_URL` in `.env`
2. ✅ Run `npm test` to execute all tests
3. ✅ Check results in HTML report
4. ✅ Debug any failures with `npm run test:debug`
5. ✅ Integrate with CI/CD pipeline

## Support & Maintenance

- **Add New Tests:** Create new `.spec.js` file in `tests/` directory
- **Update Helpers:** Modify relevant helper file in `helpers/` directory
- **Configuration Changes:** Update `playwright.config.js` or `.env`
- **Selector Updates:** Update test files when UI changes

---

**Project Created:** 2024
**Framework:** Playwright with Node.js
**Test Framework:** Playwright Test (@playwright/test)
**Total Test Cases:** 78+
