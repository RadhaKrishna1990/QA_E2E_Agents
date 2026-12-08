Feature: AC4 - Checkout
  Source: artifacts/scenarios.md

  Background:
    Given the user is logged in as "standard_user"
    And the user adds these products to the cart:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    And the user is on the checkout information page

  @TC-CHECKOUT-001 @web @positive @smoke @P1 @AC4
  Scenario: TC-CHECKOUT-001 - Complete checkout information
    When the user enters first name, last name and postal code
    And the user continues to the overview
    Then the overview shows the correct item total, tax and total

  @TC-CHECKOUT-002 @web @positive @smoke @P1 @AC4
  Scenario: TC-CHECKOUT-002 - Finish order
    Given the user enters first name, last name and postal code
    And the user continues to the overview
    When the user clicks Finish
    Then the message "Thank you for your order!" is shown
    And the cart is empty

  @TC-CHECKOUT-003 @web @negative @regression @P2 @AC4
  Scenario: TC-CHECKOUT-003 - Missing first name
    When the user continues with "First Name" left empty
    Then the checkout error "Error: First Name is required" is shown

  @TC-CHECKOUT-004 @web @negative @regression @P2 @AC4
  Scenario: TC-CHECKOUT-004 - Missing last name
    When the user continues with "Last Name" left empty
    Then the checkout error "Error: Last Name is required" is shown

  @TC-CHECKOUT-005 @web @negative @regression @P2 @AC4
  Scenario: TC-CHECKOUT-005 - Missing postal code
    When the user continues with "Postal Code" left empty
    Then the checkout error "Error: Postal Code is required" is shown
