# Lift Off Feature - Playwright Automation

Comprehensive Playwright automation test suite for the Lift Off feature (App Bundle Targeting).

## Project Structure

```
qa-playground/
├── helpers/
│   ├── config.js           # Configuration management
│   ├── auth.js             # Authentication and token extraction
│   ├── api.js              # API request helpers
│   └── testData.js         # Test data creation and API helpers
├── tests/
│   ├── backend-api.spec.js       # Backend API tests (Section 2)
│   ├── frontend-ui.spec.js       # Frontend UI tests (Section 3)
│   ├── inventory-service.spec.js # Inventory service tests (Section 4)
│   └── integration-e2e.spec.js   # Integration & E2E tests (Section 5)
├── .env.example            # Environment variables template
├── .env                    # Environment variables (git ignored)
├── playwright.config.js    # Playwright configuration
├── package.json            # Project dependencies
└── README.md               # This file
```

## Setup

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` file and add:**
   ```
   BASE_URL=https://marketplace.staging.kargo.com/
   USERNAME=kargoqa@gmail.com
   PASSWORD=K@rgo123!
   API_BASE_URL=<your-api-base-url>
   AUTH_TOKEN=<leave-blank-initially>
   ```

   **Before running tests:**
   - Set `API_BASE_URL` to your API endpoint (e.g., https://api.staging.kargo.com/v1)
   - Leave `AUTH_TOKEN` blank - it will be auto-extracted after login

## Running Tests

### Run all tests:
```bash
yarn test
```

### Run specific test file:
```bash
yarn test tests/backend-api.spec.js
yarn test tests/frontend-ui.spec.js
yarn test tests/inventory-service.spec.js
yarn test tests/integration-e2e.spec.js
```

### Run specific test:
```bash
yarn test -g "TC-2.1.1"
```

### Debug mode:
```bash
yarn test:debug
```

### UI mode (interactive):
```bash
yarn test:ui-mode
```

## Test Coverage

- **78+ Test Cases** organized in 4 test suites:
  1. **Backend API Tests** (17 tests) - Section 2 of test plan
  2. **Frontend UI Tests** (17 tests) - Section 3 of test plan
  3. **Inventory Service Tests** (7 tests) - Section 4 of test plan
  4. **Integration & E2E Tests** (12+ tests) - Section 5 of test plan

### Test Case Mapping

| Test Suite | Test File | Section | Test Cases |
|-----------|-----------|---------|-----------|
| Backend API | backend-api.spec.js | 2 | TC-2.1.1 to TC-2.4.4 |
| Frontend UI | frontend-ui.spec.js | 3 | TC-3.1.1 to TC-3.3.4 |
| Inventory Service | inventory-service.spec.js | 4 | TC-4.1.1 to TC-4.2.2 |
| Integration & E2E | integration-e2e.spec.js | 5 | TC-5.1.1 to TC-5.3.4 |

## Helper Files

### `helpers/config.js`
- Loads environment variables via `.env` file
- Exports configuration object with BASE_URL, credentials, API settings, etc.
- Sets viewport to 65% of 1920x1080 (1248x702)

### `helpers/auth.js`
- `login(page)` - Logs in and extracts auth token
- `extractAuthToken(page)` - Extracts token from localStorage/cookies
- `getAuthHeader()` - Returns Authorization header for API calls

### `helpers/api.js`
- `get(endpoint)` - GET request
- `post(endpoint, data)` - POST request
- `put(endpoint, data)` - PUT request
- `del(endpoint)` - DELETE request
- All methods include authentication headers

### `helpers/testData.js`
- `createTestCampaign(overrides)` - Create a test campaign
- `createTestPlacement(campaignId, overrides)` - Create a test placement
- `createTestLineItem(campaignId, placementId, overrides)` - Create a test line item
- `addAppBundleTargetingToCampaign(campaignId, bundleIds, operator)` - Add app bundle targeting
- `addAppBundleTargetingToPlacement(campaignId, placementId, bundleIds, operator)` - Add placement targeting
- `addAppBundleTargetingToLineItem(campaignId, placementId, lineItemId, bundleIds, operator)` - Add line item targeting
- `getCampaignDetails(campaignId)` - Get campaign details via API
- `getPlacementDetails(campaignId, placementId)` - Get placement details
- `getLineItemDetails(campaignId, placementId, lineItemId)` - Get line item details

## Key Features

### Authentication
- Automatic login on test start
- Token extraction from UI session
- Token stored in `process.env.AUTH_TOKEN` for API calls
- Automatic header injection for all API requests

### Test Data
- Dynamic test campaign/placement/line item creation
- Mix of API and UI interactions
- Auto-generated names with timestamps to avoid conflicts
- Helper methods for common operations

### UI Testing
- 65% viewport size (1248x702 pixels)
- Headless Chrome only
- Selectors support text matching and CSS/XPath
- Automatic wait for navigation and network idle

### API Testing
- Bearer token authentication
- JSON request/response handling
- Error handling with detailed messages
- Supports campaign → placement → line item hierarchy

## Test Data Cleanup

Tests do NOT automatically clean up created data. To clean up:

1. Manually delete test campaigns from UI
2. Or add cleanup logic to `test.afterEach()` in test files

Example cleanup:
```javascript
test.afterEach(async () => {
  if (campaignId) {
    await del(`/campaigns/${campaignId}`);
  }
});
```

## Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

Screenshots and videos of failed tests are saved in:
- `test-results/` (for failures)
- `playwright-report/` (HTML report)

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_URL` | Yes | Base URL for UI testing |
| `USERNAME` | Yes | Login username |
| `PASSWORD` | Yes | Login password |
| `API_BASE_URL` | Yes | API base URL (set before running tests) |
| `AUTH_TOKEN` | No | Auth token (auto-extracted, can be pre-set) |

## Important Notes

1. **API_BASE_URL must be set** - Tests will fail if not configured
2. **Auth token is auto-extracted** - Don't hardcode in `.env`
3. **Tests run sequentially** - Parallel execution disabled to maintain test stability
4. **Headless mode enabled** - Set `headless: false` in config for debugging
5. **No cleanup** - Manual test data cleanup recommended after test runs

## Troubleshooting

### "AUTH_TOKEN not set"
- Ensure login is successful before API calls run
- Check credentials in `.env` are correct
- Verify browser can reach BASE_URL

### "API_BASE_URL not configured"
- Set `API_BASE_URL` in `.env` file before running tests
- Make sure it's a valid URL with protocol (https://)

### Tests timeout
- Check network connectivity
- Increase timeout in `playwright.config.js` if needed
- Run in UI mode to debug (`--ui` flag)

### No selectors found
- UI may have changed - inspect page and update selectors
- Use `--debug` flag to pause and inspect elements

## Contributing

When adding new tests:
1. Follow naming convention: `TC-X.X.X: Test description`
2. Use helper methods from `helpers/` directory
3. Include descriptive comments for complex logic
4. Update this README with new test case mappings
5. Keep tests independent and reusable

## License

Internal use only.
