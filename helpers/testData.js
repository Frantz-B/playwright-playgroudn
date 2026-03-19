const config = require('./config');
const { post, get } = require('./api');

/**
 * Create a test campaign with Mobile App platform
 * @param {object} overrides - Optional field overrides
 * @returns {Promise<object>} - Created campaign data
 */
async function createTestCampaign(overrides = {}) {
  const campaignData = {
    name: `Test Campaign - ${Date.now()}`,
    platform_ids: [await getMobileAppPlatformId()],
    status: 'active',
    ...overrides,
  };

  try {
    const response = await post('/campaigns', campaignData);
    return response;
  } catch (error) {
    console.error('Failed to create campaign:', error.message);
    throw error;
  }
}

/**
 * Create a test placement under a campaign
 * @param {number} campaignId - Campaign ID
 * @param {object} overrides - Optional field overrides
 * @returns {Promise<object>} - Created placement data
 */
async function createTestPlacement(campaignId, overrides = {}) {
  const placementData = {
    campaign_id: campaignId,
    name: `Test Placement - ${Date.now()}`,
    placement_type: 'mobile_app',
    status: 'active',
    ...overrides,
  };

  try {
    const response = await post(`/campaigns/${campaignId}/placements`, placementData);
    return response;
  } catch (error) {
    console.error('Failed to create placement:', error.message);
    throw error;
  }
}

/**
 * Create a test line item under a placement
 * @param {number} campaignId - Campaign ID
 * @param {number} placementId - Placement ID
 * @param {object} overrides - Optional field overrides
 * @returns {Promise<object>} - Created line item data
 */
async function createTestLineItem(campaignId, placementId, overrides = {}) {
  const lineItemData = {
    campaign_id: campaignId,
    placement_id: placementId,
    name: `Test Line Item - ${Date.now()}`,
    status: 'active',
    ...overrides,
  };

  try {
    const response = await post(`/campaigns/${campaignId}/placements/${placementId}/line-items`, lineItemData);
    return response;
  } catch (error) {
    console.error('Failed to create line item:', error.message);
    throw error;
  }
}

/**
 * Get Mobile App platform ID
 * @returns {Promise<number>} - Platform ID
 */
async function getMobileAppPlatformId() {
  try {
    const response = await get('/platforms');
    const mobileApp = response.find(p => p.name === 'Mobile App' || p.id === 2);
    if (!mobileApp) {
      throw new Error('Mobile App platform not found');
    }
    return mobileApp.id;
  } catch (error) {
    console.error('Failed to get Mobile App platform:', error.message);
    throw error;
  }
}

/**
 * Add app bundle targeting to campaign
 * @param {number} campaignId - Campaign ID
 * @param {array} bundleIds - Array of bundle IDs
 * @param {string} operator - 'include' or 'exclude'
 * @returns {Promise<object>} - Updated campaign data
 */
async function addAppBundleTargetingToCampaign(campaignId, bundleIds, operator = 'include') {
  const payload = {
    app_bundle_targeting: {
      operator,
      bundle_list: bundleIds,
    },
  };

  try {
    const response = await put(`/campaigns/${campaignId}`, payload);
    return response;
  } catch (error) {
    console.error('Failed to add app bundle targeting to campaign:', error.message);
    throw error;
  }
}

/**
 * Add app bundle targeting to placement
 * @param {number} campaignId - Campaign ID
 * @param {number} placementId - Placement ID
 * @param {array} bundleIds - Array of bundle IDs
 * @param {string} operator - 'include' or 'exclude'
 * @returns {Promise<object>} - Updated placement data
 */
async function addAppBundleTargetingToPlacement(campaignId, placementId, bundleIds, operator = 'include') {
  const payload = {
    app_bundle_targeting: {
      operator,
      bundle_list: bundleIds,
    },
  };

  try {
    const response = await put(`/campaigns/${campaignId}/placements/${placementId}`, payload);
    return response;
  } catch (error) {
    console.error('Failed to add app bundle targeting to placement:', error.message);
    throw error;
  }
}

/**
 * Add app bundle targeting to line item
 * @param {number} campaignId - Campaign ID
 * @param {number} placementId - Placement ID
 * @param {number} lineItemId - Line Item ID
 * @param {array} bundleIds - Array of bundle IDs
 * @param {string} operator - 'include' or 'exclude'
 * @returns {Promise<object>} - Updated line item data
 */
async function addAppBundleTargetingToLineItem(campaignId, placementId, lineItemId, bundleIds, operator = 'include') {
  const payload = {
    app_bundle_targeting: {
      operator,
      bundle_list: bundleIds,
    },
  };

  try {
    const response = await put(`/campaigns/${campaignId}/placements/${placementId}/line-items/${lineItemId}`, payload);
    return response;
  } catch (error) {
    console.error('Failed to add app bundle targeting to line item:', error.message);
    throw error;
  }
}

/**
 * Get campaign details
 * @param {number} campaignId - Campaign ID
 * @returns {Promise<object>} - Campaign data
 */
async function getCampaignDetails(campaignId) {
  return get(`/campaigns/${campaignId}`);
}

/**
 * Get placement details
 * @param {number} campaignId - Campaign ID
 * @param {number} placementId - Placement ID
 * @returns {Promise<object>} - Placement data
 */
async function getPlacementDetails(campaignId, placementId) {
  return get(`/campaigns/${campaignId}/placements/${placementId}`);
}

/**
 * Get line item details
 * @param {number} campaignId - Campaign ID
 * @param {number} placementId - Placement ID
 * @param {number} lineItemId - Line Item ID
 * @returns {Promise<object>} - Line item data
 */
async function getLineItemDetails(campaignId, placementId, lineItemId) {
  return get(`/campaigns/${campaignId}/placements/${placementId}/line-items/${lineItemId}`);
}

module.exports = {
  createTestCampaign,
  createTestPlacement,
  createTestLineItem,
  getMobileAppPlatformId,
  addAppBundleTargetingToCampaign,
  addAppBundleTargetingToPlacement,
  addAppBundleTargetingToLineItem,
  getCampaignDetails,
  getPlacementDetails,
  getLineItemDetails,
};
