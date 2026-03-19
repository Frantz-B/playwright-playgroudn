# Lift Off Feature - Comprehensive Test Plan

## Overview
The Lift Off feature introduces App Bundle Targeting support at Campaign, Placement, and Line Item levels, along with Mobile App platform migrations and inventory service enhancements. This includes new ad slot types, format associations, runtime environments, and API endpoints.

---

## 1. Database Migrations & Schema

### 1.1 Mobile App Ad Slot Deprecation (PR #9443)
**Related Issues:** KME-10515

#### Test Cases:
- [ ] **TC-1.1.1:** Verify all Mobile App ad slots (152 total) are soft-deleted
  - Query `pub_ad_slot` where `platform_id` = Mobile App and check `deleted_at` is populated

- [ ] **TC-1.1.2:** Verify format-to-slot associations are removed (15 entries deleted)
  - Query `pub_ad_slot_type__ad_unit_format` and confirm no Mobile App entries exist

- [ ] **TC-1.1.3:** Verify format-platform associations are soft-deleted (17 entries)
  - Query `ad_unit_format__platform` for Mobile App and verify `deleted_at` is set

- [ ] **TC-1.1.4:** Verify cascade cleanup preserves referenced executions (138 preserved)
  - Check `ad_unit_execution__format__platform` entries still exist for ad_creative/line_item FK references

- [ ] **TC-1.1.5:** Verify add-ons are hard-deleted (196 entries)
  - Query `ad_unit_add_on__execution__format__platform` - confirm no Mobile App records

---

### 1.2 Mobile App Ad Slot Re-enable (PR #9445)
**Related Issues:** KME-10517

#### New Ad Slot Types Created:
| Type | ID | Status | Associated Formats |
|------|----|---------|--------------------|
| VAST Video | 33 | ACTIVE | Instream Video |
| Spotlight - Overlay | 53 | ACTIVE | Venti, Middle Banner, Key Art, Outstream Video, Non-VAST Outstream Video, Fabrik Outstream |
| Interstitial | 14 | ACTIVE | VAST Interstitial |
| Middle | 16 | ACTIVE | Middle Banner, Venti, Key Art, Outstream Video, Non-VAST Outstream Video, Fabrik Outstream |

#### Test Cases:
- [ ] **TC-1.2.1:** Verify new ad slot types are created with correct IDs
  - Query `pub_ad_slot_type` and confirm IDs 33, 53, 14, 16 exist with correct names

- [ ] **TC-1.2.2:** Verify ad slot type associations are correct
  - Query `pub_ad_slot_type__ad_unit_format` and verify each type has correct format mappings

- [ ] **TC-1.2.3:** Verify format-platform associations exist for Mobile App
  - Check `ad_unit_format__platform` for:
    - Instream Video (skipped if exists)
    - Venti (created with 320x460, 300x250, 1x1 dimensions)
    - Middle Banner (restored with 8 dimensions)

- [ ] **TC-1.2.4:** Verify executions are copied from Mobile Web source (47 + 46 executions)
  - Check `ad_unit_execution__format__platform` contains copied executions for Venti and Middle Banner

---

### 1.3 App Bundle Targeting Tables (PR #9429)
**Related Issues:** KME-10444

#### New Tables Created:
- `ad_campaign__app_bundle_targeting`
- `ad_placement__app_bundle_targeting`
- `ad_line_item__app_bundle_targeting`

#### Test Cases:
- [ ] **TC-1.3.1:** Verify tables are created with correct schema
  - Tables must have: id, entity_id, operator (include/exclude), bundle_list (JSON), created_at, deleted_at

- [ ] **TC-1.3.2:** Verify foreign key relationships exist
  - `ad_campaign__app_bundle_targeting.campaign_id` → `ad_campaign`
  - `ad_placement__app_bundle_targeting.placement_id` → `ad_placement`
  - `ad_line_item__app_bundle_targeting.line_item_id` → `ad_line_item`

- [ ] **TC-1.3.3:** Verify rollback capability
  - Ensure tables support soft-delete (deleted_at column)

---

### 1.4 Runtime Environment Addition (PR #9441)
**Related Issues:** KME-10517

#### Test Cases:
- [ ] **TC-1.4.1:** Verify "In App" runtime environment is created
  - Query `ad_runtime_environment` and confirm new entry with name "In App"

- [ ] **TC-1.4.2:** Verify runtime_environment_id FK added to platform table
  - Query `platform` table and verify `runtime_environment_id` column exists

- [ ] **TC-1.4.3:** Verify all platforms are mapped to correct runtime environments
  - Mobile App → In App
  - Mobile Web → Mobile Web runtime
  - Desktop → Desktop runtime
  - CTV → CTV runtime

---

## 2. Backend API & Models

### 2.1 App Bundle Targeting Models (PR #9429)
**Related Issues:** KME-10444

#### Models to Test:
- `CampaignAppBundleTargeting`
- `PlacementAppBundleTargeting`
- `LineItemAppBundleTargeting`

#### Test Cases:
- [ ] **TC-2.1.1:** Verify model relationships
  - Campaign → appBundleTargeting (one-to-many)
  - Placement → appBundleTargeting (one-to-many)
  - LineItem → appBundleTargeting (one-to-many)

- [ ] **TC-2.1.2:** Verify fillable/cast attributes
  - Attributes: operator, bundle_list (JSON cast)
  - Valid operators: "include", "exclude"

- [ ] **TC-2.1.3:** Verify revision tracking
  - Created/updated records appear in revision history

- [ ] **TC-2.1.4:** Test CRUD operations on each model
  - Create: POST new app bundle targeting
  - Read: GET existing app bundle targeting
  - Update: PUT/PATCH app bundle targeting
  - Delete: Soft-delete app bundle targeting

---

### 2.2 Campaign/Placement/LineItem Model Updates (PR #9429, #9428)
**Related Issues:** KME-10444, KME-10445

#### Test Cases:
- [ ] **TC-2.2.1:** Verify getAppBundleTargeting() method
  - Returns appBundleTargeting relationship data
  - Handles null gracefully

- [ ] **TC-2.2.2:** Verify updateAppBundleTargeting() method
  - Creates/updates app bundle targeting records
  - Validates operator (include/exclude)
  - Validates bundle_list JSON format

- [ ] **TC-2.2.3:** Verify inheritance logic
  - Campaign app bundle targeting propagates to placements
  - Placement app bundle targeting propagates to line items
  - Child can override parent targeting

---

### 2.3 API Controller Updates (PR #9429)
**Related Issues:** KME-10444

#### Controllers Updated:
- `CampaignsController`
- `PlacementsController`
- `LineItemsController`

#### Test Cases:
- [ ] **TC-2.3.1:** Verify app_bundle_targeting in API responses
  - GET /campaigns/{id} includes app_bundle_targeting
  - GET /placements/{id} includes app_bundle_targeting
  - GET /line-items/{id} includes app_bundle_targeting

- [ ] **TC-2.3.2:** Verify putAction handles app_bundle_targeting updates
  - PUT /campaigns/{id} with app_bundle_targeting updates correctly
  - PUT /placements/{id} with app_bundle_targeting updates correctly
  - PUT /line-items/{id} with app_bundle_targeting updates correctly

- [ ] **TC-2.3.3:** Verify deletions are handled
  - DELETE app bundle targeting removes records correctly
  - Cascading deletes don't affect other entities

---

### 2.4 Sync-Diff Integration (PR #9428)
**Related Issues:** KME-10445

#### Test Cases:
- [ ] **TC-2.4.1:** Verify addAppBundleTargeting() method
  - Adds app bundle targeting data to line item payload
  - Extracts bundle IDs and operator correctly

- [ ] **TC-2.4.2:** Verify computeAppBundleTargeting() method
  - Computes deltas correctly
  - Handles inheritance chain properly

- [ ] **TC-2.4.3:** Verify sync-diff field mapping
  - app_bundle_targeting is included in affected fields
  - Diff tracking works for campaign, placement, line item levels

- [ ] **TC-2.4.4:** Verify campaignUpdated() logic
  - Identifies affected line items when campaign targeting changes
  - Propagates changes correctly through hierarchy

---

## 3. Frontend UI

### 3.1 App Bundle Targeting Tabs (PR #9430)
**Related Issues:** KME-10443

#### Routes Added:
- `campaigns/{id}/app-bundles`
- `placements/{id}/app-bundles`
- `line-items/{id}/app-bundles`

#### Test Cases:
- [ ] **TC-3.1.1:** Verify "App Bundles" tab appears in Campaign details
  - Tab visible when platform = Mobile App
  - Tab hidden for other platforms (CTV, Desktop, etc.)

- [ ] **TC-3.1.2:** Verify "App Bundles" tab appears in Placement details
  - Tab visible when placement type is Mobile App
  - Tab hidden for CTV placements

- [ ] **TC-3.1.3:** Verify "App Bundles" tab appears in Line Item details
  - Tab visible for Mobile App line items
  - Tab hidden for multi-platform or CTV line items

- [ ] **TC-3.1.4:** Verify tab navigation
  - Clicking "App Bundles" tab loads directive/component correctly
  - URL updates appropriately

---

### 3.2 App Bundle Targeting Component (PR #9430, #9441)
**Related Issues:** KME-10443, KME-10516

#### Features:
- CSV upload/paste support
- Include/Exclude toggle
- Bundle list management (add/remove/edit)
- Inheritance status display
- Edit/View modes

#### Test Cases:
- [ ] **TC-3.2.1:** Verify CSV import functionality
  - Upload valid CSV with app bundle IDs
  - Validate bundle ID format
  - Display parsed bundles correctly

- [ ] **TC-3.2.2:** Verify CSV paste functionality
  - Paste bundle IDs separated by commas/newlines
  - Parse correctly and populate bundle list

- [ ] **TC-3.2.3:** Verify CSV export functionality
  - Export current bundle list as CSV
  - Format includes headers and data rows

- [ ] **TC-3.2.4:** Verify targeting mode toggle (Include/Exclude)
  - Toggle between "Include" and "Exclude" modes
  - Save mode to backend correctly
  - Display badge showing current mode

- [ ] **TC-3.2.5:** Verify bundle management UI
  - Add individual bundle
  - Remove individual bundle
  - Clear all bundles (with confirmation)
  - Edit bundle details

- [ ] **TC-3.2.6:** Verify inheritance display
  - Show when targeting is inherited from parent
  - Display "Re-Inherit" button when overridden
  - Show edit/save/cancel buttons in edit mode

- [ ] **TC-3.2.7:** Verify validation
  - Reject invalid bundle ID formats
  - Require at least one bundle when mode is set
  - Show error messages clearly

---

### 3.3 Review Modal Updates (PR #9428, #9441)
**Related Issues:** KME-10445, KME-10516

#### Updated Components:
- `ReviewLineItem` (Campaign, Placement, Line Item)
- `ReviewAppBundleTargetingDeltaTable` (new)

#### Test Cases:
- [ ] **TC-3.3.1:** Verify delta detection in review modal
  - Changes to app_bundle_targeting trigger delta display
  - Delta shows added, removed, and modified bundles

- [ ] **TC-3.3.2:** Verify ReviewAppBundleTargetingDeltaTable rendering
  - Displays operator change (include ↔ exclude)
  - Shows bundle IDs being added/removed
  - Color-codes additions (green) and removals (red)

- [ ] **TC-3.3.3:** Verify format support
  - Parses JSON format deltas
  - Parses legacy text format deltas
  - Displays both uniformly

- [ ] **TC-3.3.4:** Verify review actions
  - Accept/Reject app bundle targeting changes
  - Changes propagate correctly after approval

---

## 4. Inventory Service Integration

### 4.1 Mobile App Inventory Targeting (PR #9455)
**Related Issues:** KME-10393

#### New Behavior:
- Enforce inclusion-only targeting for Mobile App-only line items
- Prevent Mobile Web ROK biddables from leaking to Mobile App slots
- Define explicit device type mapping for Mobile App (phone)

#### Test Cases:
- [ ] **TC-4.1.1:** Mobile App-only ROK line item
  - Verify `ad_slots_exclude=false`
  - Verify `return_converted_inclusion_list=true`
  - Resulting ad slots are inclusion-only (no exclusions)

- [ ] **TC-4.1.2:** Mobile App-only non-ROK line item
  - Verify `ad_slots_exclude=false`
  - Verify standard inclusion list behavior applies

- [ ] **TC-4.1.3:** Multi-platform line item (Mobile App + Mobile Web)
  - Verify normal ROK/exclusion behavior preserved
  - No forced inclusion-only mode

- [ ] **TC-4.1.4:** Mobile Web ROK biddable without Mobile App platform
  - Verify all Mobile App ad slots appear in exclusion list
  - Prevent leakage to Mobile App inventory

- [ ] **TC-4.1.5:** CTV/Desktop/other platforms
  - Verify zero behavioral change
  - No regression in existing logic

---

### 4.2 Device Type Mapping (PR #9455)
**Related Issues:** KME-10393

#### Test Cases:
- [ ] **TC-4.2.1:** Verify Mobile App device type is explicitly "phone"
  - Platform.getMobileAppId() returns correct ID
  - device_type mapping set to "phone" for Mobile App

- [ ] **TC-4.2.2:** Verify helper methods work correctly
  - LineItem.hasMobileAppPlatform() returns true/false correctly
  - LineItem.isMobileAppOnly() returns true/false correctly
  - Platform.getMobileAppId() returns cached value

---

## 5. Integration & End-to-End

### 5.1 Campaign Flow with App Bundle Targeting
**Related Issues:** KME-10443, KME-10444

#### Test Cases:
- [ ] **TC-5.1.1:** Create campaign with Mobile App platform
  - Campaign created successfully
  - "App Bundles" tab visible

- [ ] **TC-5.1.2:** Set app bundle targeting at campaign level
  - Add bundles in include mode
  - Save to backend
  - Verify in API response

- [ ] **TC-5.1.3:** Create placement under campaign
  - Placement inherits campaign app bundle targeting
  - Can override with different bundles/mode

- [ ] **TC-5.1.4:** Create line item under placement
  - Line item inherits placement app bundle targeting
  - Can override independently

---

### 5.2 Placement Flow with App Bundle Targeting
**Related Issues:** KME-10443, KME-10444

#### Test Cases:
- [ ] **TC-5.2.1:** Edit placement app bundle targeting
  - Switch between include/exclude modes
  - Add/remove bundles
  - Save changes

- [ ] **TC-5.2.2:** Review placement changes
  - Delta table shows targeting changes
  - Accept/Reject workflow functions

---

### 5.3 Line Item Flow with App Bundle Targeting
**Related Issues:** KME-10443, KME-10444, KME-10445

#### Test Cases:
- [ ] **TC-5.3.1:** Create line item with app bundle targeting
  - Bundle IDs validated
  - Operator saved correctly
  - Payload includes correct sync-diff data

- [ ] **TC-5.3.2:** Update line item app bundle targeting
  - Changes trigger review modal
  - Deltas computed correctly
  - Changes sync to backend service

- [ ] **TC-5.3.3:** Delete line item app bundle targeting
  - Record soft-deleted
  - Line item reverts to inherited targeting (if applicable)

---

## 6. Edge Cases & Error Handling

### Test Cases:
- [ ] **TC-6.1:** Invalid bundle ID format
  - UI rejects malformed bundle IDs
  - Error message displayed

- [ ] **TC-6.2:** Empty bundle list with targeting enabled
  - UI prevents save without bundles
  - Shows validation error

- [ ] **TC-6.3:** Cross-platform scenarios
  - Mobile App + CTV line items don't show app bundle tab
  - Mobile App + Mobile Web shows normal behavior (no forced inclusion)

- [ ] **TC-6.4:** Concurrent updates
  - Handles simultaneous app bundle targeting changes
  - Last write wins or merge logic applied

- [ ] **TC-6.5:** Rollback scenarios
  - Soft-deleted records can be restored
  - Orphaned bundle references handled

- [ ] **TC-6.6:** Database constraint violations
  - Foreign key constraints enforced
  - Cascading deletes work correctly

---

## 7. Regression Testing

### Test Cases:
- [ ] **TC-7.1:** Existing campaign/placement/line item workflows
  - No changes to non-Mobile App entities
  - Targeting for other platforms unaffected

- [ ] **TC-7.2:** Review modal for other targeting types
  - Device, geography, domain targeting still work
  - Review deltas for non-app-bundle changes display correctly

- [ ] **TC-7.3:** Ad slot inventory
  - Existing ad slot assignments unaffected
  - CTV ad slots work normally

- [ ] **TC-7.4:** API backward compatibility
  - Existing endpoints still return same data
  - app_bundle_targeting field optional in responses

- [ ] **TC-7.5:** UI navigation
  - Existing tabs/routes still accessible
  - No broken links or missing pages

---

## 8. Performance Testing

### Test Cases:
- [ ] **TC-8.1:** Large bundle lists (1000+ bundles)
  - CSV import/export performs within acceptable time
  - UI remains responsive

- [ ] **TC-8.2:** Database query performance
  - Retrieving app_bundle_targeting doesn't cause N+1 queries
  - Join operations optimized

- [ ] **TC-8.3:** Sync-diff computation with inheritance
  - Diff calculation completes within acceptable time for large hierarchies
  - No timeout issues

---

## 9. Data Validation & Constraints

### Test Cases:
- [ ] **TC-9.1:** Operator validation
  - Only "include" or "exclude" accepted
  - Invalid operators rejected

- [ ] **TC-9.2:** Bundle ID validation
  - Bundle IDs must match expected format
  - Duplicates handled (deduplicated or rejected)

- [ ] **TC-9.3:** JSON structure validation
  - bundle_list JSON structure validated
  - Malformed JSON rejected

- [ ] **TC-9.4:** Referential integrity
  - Foreign key constraints prevent orphaned records
  - Deleting parent cascades appropriately

---

## 10. Acceptance Criteria

All PRs merged:
- [ ] PR #9445 - Mobile App ad slot types migration
- [ ] PR #9441 - App bundle targeting UI integration
- [ ] PR #9443 - Mobile App ad slot deprecation
- [ ] PR #9428 - Sync-diff integration for app bundles
- [ ] PR #9429 - App bundle targeting models & API
- [ ] PR #9430 - App bundle targeting UI components
- [ ] PR #9455 - Inventory service Mobile App integration

Test Coverage:
- [ ] All 78+ test cases executed
- [ ] No critical/high severity bugs remaining
- [ ] Regression testing passed
- [ ] Performance acceptable
- [ ] Data integrity verified

---

## 11. Sign-Off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| QA Lead | | | |
| Dev Lead | | | |
| Product Manager | | | |

---

## Notes & Known Issues

- Unit tests not implemented in PRs (deferred)
- Manual testing required for UI components
- Video walkthroughs available in PR #9441 for reference
- PSR-12 compliance verified (backend only)
