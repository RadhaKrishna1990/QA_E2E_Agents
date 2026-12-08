Feature: AC2 - Products and sorting
  Source: artifacts/scenarios.md

  Background:
    Given the user is logged in as "standard_user"

  @TC-PRODUCT-001 @web @positive @smoke @P1 @AC2
  Scenario: TC-PRODUCT-001 - Product information
    When the user opens the Products page
    Then 6 products are shown
    And each product has a name, price, image and "Add to cart" button

  @TC-SORT-001 @web @positive @regression @P2 @AC2
  Scenario: TC-SORT-001 - Sort name A-Z
    When the user sorts the products by "Name A-Z"
    Then the products are ordered by "Name A-Z"

  @TC-SORT-002 @web @positive @regression @P2 @AC2
  Scenario: TC-SORT-002 - Sort name Z-A
    When the user sorts the products by "Name Z-A"
    Then the products are ordered by "Name Z-A"

  @TC-SORT-003 @web @positive @regression @P2 @AC2
  Scenario: TC-SORT-003 - Sort price low-high
    When the user sorts the products by "Price low-high"
    Then the products are ordered by "Price low-high"

  @TC-SORT-004 @web @positive @regression @P2 @AC2
  Scenario: TC-SORT-004 - Sort price high-low
    When the user sorts the products by "Price high-low"
    Then the products are ordered by "Price high-low"
