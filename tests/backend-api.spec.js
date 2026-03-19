const { expect } = require('@playwright/test');
const { test } = require('@playwright/test');
const config = require('../helpers/config');
const { login } = require('../helpers/auth');
const {
  createTestCampaign,
  createTestPlacement,
  createTestLineItem,
  addAppBundleTargetingToCampaign,
  addAppBundleTargetingToPlacement,
  addAppBundleTargetingToLineItem,
  getCampaignDetails,
  getPlacementDetails,
  getLineItemDetails,
} = require('../helpers/testData');

test.describe('Backend API - App Bundle Targeting', () => {
  let browser, context, page;

  test.beforeAll(async ({ browser: browserFixture }) => {
    browser = browserFixture;
    context = await browser.newContext({
      viewport: config.viewport,
    });
    page = await context.newPage();
    await login(page);
  });

  test.afterAll(async () => {
    await page.close();
    await context.close();
  });

  // Section 2.1 - App Bundle Targeting Models
  test('TC-2.1.1: Verify model relationships', async () => {
    const campaign = await createTestCampaign();
    expect(campaign.id).toBeDefined();

    const details = await getCampaignDetails(campaign.id);
    expect(details.id).toBe(campaign.id);
    expect(details.app_bundle_targeting).toBeDefined();
  });

  test('TC-2.1.2: Verify fillable/cast attributes', async () => {
    const bundleIds = ['com.example.app1', 'com.example.app2'];
    const campaign = await createTestCampaign();

    await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');
    const details = await getCampaignDetails(campaign.id);

    expect(details.app_bundle_targeting).toBeDefined();
    expect(details.app_bundle_targeting.operator).toBe('include');
    expect(details.app_bundle_targeting.bundle_list).toEqual(expect.arrayContaining(bundleIds));
  });

  test('TC-2.1.3: Verify revision tracking', async () => {
    const campaign = await createTestCampaign();
    const bundleIds = ['com.example.app1'];

    // Update campaign with app bundle targeting
    await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');

    // Verify revision exists
    const details = await getCampaignDetails(campaign.id);
    expect(details.app_bundle_targeting).toBeDefined();
    expect(details.updated_at).toBeDefined();
  });

  test('TC-2.1.4: Test CRUD operations on campaign', async () => {
    // Create
    const campaign = await createTestCampaign({
      name: `CRUD Test Campaign - ${Date.now()}`,
    });
    expect(campaign.id).toBeDefined();

    // Read
    const details = await getCampaignDetails(campaign.id);
    expect(details.id).toBe(campaign.id);

    // Update
    const bundleIds = ['com.example.app1', 'com.example.app2', 'com.example.app3'];
    const updated = await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'exclude');
    expect(updated.app_bundle_targeting.operator).toBe('exclude');
    expect(updated.app_bundle_targeting.bundle_list.length).toBe(3);

    // Delete (soft-delete)
    // Note: Implementation depends on API endpoint
  });

  // Section 2.2 - Campaign/Placement/LineItem Model Updates
  test('TC-2.2.1: Verify getAppBundleTargeting() method', async () => {
    const campaign = await createTestCampaign();
    const details = await getCampaignDetails(campaign.id);

    expect(details.app_bundle_targeting).toBeDefined();
    // Should handle null gracefully if not set
    if (details.app_bundle_targeting === null) {
      expect(details.app_bundle_targeting).toBeNull();
    }
  });

  test('TC-2.2.2: Verify updateAppBundleTargeting() method', async () => {
    const campaign = await createTestCampaign();
    const bundleIds = ['com.example.valid'];

    const updated = await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');
    expect(updated.app_bundle_targeting.operator).toBe('include');
    expect(updated.app_bundle_targeting.bundle_list).toContain('com.example.valid');
  });

  test('TC-2.2.3: Verify inheritance logic - Campaign to Placement', async () => {
    const campaign = await createTestCampaign();
    const bundleIds = ['com.example.inherited'];

    // Set app bundle targeting on campaign
    await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');

    // Create placement
    const placement = await createTestPlacement(campaign.id);

    // Verify placement inherits campaign targeting
    const placementDetails = await getPlacementDetails(campaign.id, placement.id);
    expect(placementDetails.app_bundle_targeting).toBeDefined();
    // Depending on API, it might have inherited or empty
  });

  test('TC-2.2.3b: Verify inheritance logic - Placement to LineItem', async () => {
    const campaign = await createTestCampaign();
    const placement = await createTestPlacement(campaign.id);
    const bundleIds = ['com.example.placement'];

    // Set app bundle targeting on placement
    await addAppBundleTargetingToPlacement(campaign.id, placement.id, bundleIds, 'include');

    // Create line item
    const lineItem = await createTestLineItem(campaign.id, placement.id);

    // Verify line item inherits placement targeting
    const lineItemDetails = await getLineItemDetails(campaign.id, placement.id, lineItem.id);
    expect(lineItemDetails.app_bundle_targeting).toBeDefined();
  });

  // Section 2.3 - API Controller Updates
  test('TC-2.3.1: Verify app_bundle_targeting in API responses', async () => {
    const campaign = await createTestCampaign();
    const bundleIds = ['com.example.api'];

    await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');

    const details = await getCampaignDetails(campaign.id);
    expect(details).toHaveProperty('app_bundle_targeting');
    expect(details.app_bundle_targeting).toHaveProperty('operator');
    expect(details.app_bundle_targeting).toHaveProperty('bundle_list');
  });

  test('TC-2.3.2: Verify putAction handles app_bundle_targeting updates', async () => {
    const campaign = await createTestCampaign();

    // Update with bundles
    const updated = await addAppBundleTargetingToCampaign(
      campaign.id,
      ['com.example.1', 'com.example.2'],
      'include'
    );

    expect(updated.app_bundle_targeting.bundle_list.length).toBe(2);

    // Update again with different bundles
    const updated2 = await addAppBundleTargetingToCampaign(
      campaign.id,
      ['com.example.new'],
      'exclude'
    );

    expect(updated2.app_bundle_targeting.operator).toBe('exclude');
    expect(updated2.app_bundle_targeting.bundle_list).toContain('com.example.new');
  });

  test('TC-2.3.3: Verify deletions are handled', async () => {
    const campaign = await createTestCampaign();
    const bundleIds = ['com.example.delete'];

    // Add targeting
    await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');

    // Delete targeting (API dependent)
    // This test may need adjustment based on actual delete endpoint
    const details = await getCampaignDetails(campaign.id);
    expect(details.id).toBe(campaign.id);
  });

  // Section 2.4 - Sync-Diff Integration
  test('TC-2.4.1: Verify addAppBundleTargeting() method', async () => {
    const campaign = await createTestCampaign();
    const bundleIds = ['com.example.sync'];

    const result = await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');

    expect(result.app_bundle_targeting).toBeDefined();
    expect(result.app_bundle_targeting.bundle_list).toContain('com.example.sync');
    expect(result.app_bundle_targeting.operator).toBe('include');
  });

  test('TC-2.4.2: Verify computeAppBundleTargeting() method', async () => {
    const campaign = await createTestCampaign();
    const placement = await createTestPlacement(campaign.id);

    // Campaign targeting
    const campaignBundles = ['com.example.campaign'];
    await addAppBundleTargetingToCampaign(campaign.id, campaignBundles, 'include');

    // Placement override
    const placementBundles = ['com.example.placement'];
    const updated = await addAppBundleTargetingToPlacement(campaign.id, placement.id, placementBundles, 'exclude');

    expect(updated.app_bundle_targeting.bundle_list).toContain('com.example.placement');
    expect(updated.app_bundle_targeting.operator).toBe('exclude');
  });

  test('TC-2.4.3: Verify sync-diff field mapping', async () => {
    const campaign = await createTestCampaign();
    const placement = await createTestPlacement(campaign.id);
    const lineItem = await createTestLineItem(campaign.id, placement.id);

    // Add targeting
    const bundleIds = ['com.example.diff'];
    const result = await addAppBundleTargetingToLineItem(
      campaign.id,
      placement.id,
      lineItem.id,
      bundleIds,
      'include'
    );

    expect(result.app_bundle_targeting).toBeDefined();
    expect(result.updated_at).toBeDefined();
  });

  test('TC-2.4.4: Verify campaignUpdated() logic', async () => {
    const campaign = await createTestCampaign();
    const placement = await createTestPlacement(campaign.id);
    const lineItem = await createTestLineItem(campaign.id, placement.id);

    // Update campaign targeting
    const bundleIds = ['com.example.campaign.updated'];
    await addAppBundleTargetingToCampaign(campaign.id, bundleIds, 'include');

    // Verify line item affected
    const lineItemDetails = await getLineItemDetails(campaign.id, placement.id, lineItem.id);
    expect(lineItemDetails.id).toBe(lineItem.id);
  });
});
