Feature: AC3 - Cart
  Source: artifacts/scenarios.md

  Background:
    Given the user is logged in as "standard_user"

  @TC-CART-001 @web @positive @smoke @P1 @AC3
  Scenario: TC-CART-001 - Add item
    When the user adds these products to the cart:
      | Sauce Labs Backpack |
    Then the cart badge shows 1
    And the cart lists exactly these items:
      | Sauce Labs Backpack |

  @TC-CART-002 @web @positive @regression @P1 @AC3
  Scenario: TC-CART-002 - Add multiple items
    When the user adds these products to the cart:
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light   |
      | Sauce Labs Bolt T-Shirt |
    And the user opens the cart
    Then the cart badge shows 3
    And the cart lists exactly these items:
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light   |
      | Sauce Labs Bolt T-Shirt |

  @TC-CART-003 @web @positive @regression @P1 @AC3
  Scenario: TC-CART-003 - Remove item
    Given the user adds these products to the cart:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    When the user opens the cart
    And the user removes "Sauce Labs Backpack" from the cart
    Then the cart badge shows 1
    And the cart lists exactly these items:
      | Sauce Labs Bike Light |

  @TC-CART-004 @web @positive @regression @P2 @AC3
  Scenario: TC-CART-004 - Cart persists across page navigation
    Given the user adds these products to the cart:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    When the user navigates between pages
    And the user opens the cart
    Then the cart contents are unchanged

  @TC-CART-005 @ios @positive @regression @P1 @AC3
  Scenario: TC-CART-005 - iOS cart persists when backgrounded
    Given the user adds these products to the cart:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    When the app is sent to the background and brought back
    And the user opens the cart
    Then the cart contents are unchanged

  @TC-CART-006 @android @positive @regression @P1 @AC3
  Scenario: TC-CART-006 - Android cart persists when backgrounded
    Given the user adds these products to the cart:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    When the app is sent to the background and brought back
    And the user opens the cart
    Then the cart contents are unchanged
