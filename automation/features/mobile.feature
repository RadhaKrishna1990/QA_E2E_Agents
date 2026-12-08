Feature: AC6 - Mobile-specific (iOS and Android)
  Source: artifacts/scenarios.md
  Screen sizes: run once per device (5.4" to 6.9" phones and a tablet)
  by setting IOS_DEVICE / ANDROID_DEVICE in .env.

  @TC-MOBILE-IOS-001 @ios @positive @smoke @P1 @AC6
  Scenario: TC-MOBILE-IOS-001 - iOS responsive layout
    When the user views every main screen of the app
    Then no screen has clipped or overlapping elements

  @TC-MOBILE-ANDROID-001 @android @positive @smoke @P1 @AC6
  Scenario: TC-MOBILE-ANDROID-001 - Android responsive layout
    When the user views every main screen of the app
    Then no screen has clipped or overlapping elements

  @TC-MOBILE-IOS-002 @ios @positive @regression @P2 @AC6
  Scenario: TC-MOBILE-IOS-002 - iOS gestures and keyboard
    Given the user is logged in as "standard_user"
    When the user scrolls to the last product and taps its "Add to cart" button
    And the user swipes back to the top of the page
    Then the cart badge shows 1
    When the user is on the checkout information page
    And the user taps the "First Name" field
    Then the "First Name" field is not hidden by the keyboard
    And the Continue button can be reached while the keyboard is open

  @TC-MOBILE-ANDROID-002 @android @positive @regression @P2 @AC6
  Scenario: TC-MOBILE-ANDROID-002 - Android gestures and keyboard
    Given the user is logged in as "standard_user"
    When the user scrolls to the last product and taps its "Add to cart" button
    And the user swipes back to the top of the page
    Then the cart badge shows 1
    When the user is on the checkout information page
    And the user taps the "First Name" field
    Then the "First Name" field is not hidden by the keyboard
    And the Continue button can be reached while the keyboard is open

  @TC-MOBILE-IOS-003 @ios @positive @regression @P1 @AC6
  Scenario: TC-MOBILE-IOS-003 - iOS rotation
    Given the user is logged in as "standard_user"
    And the user adds these products to the cart:
      | Sauce Labs Backpack |
    And the user is on the checkout information page
    And the user enters first name, last name and postal code
    When the device is rotated to landscape
    Then the checkout form still has the entered values
    And the cart badge shows 1

  @TC-MOBILE-ANDROID-003 @android @positive @regression @P1 @AC6
  Scenario: TC-MOBILE-ANDROID-003 - Android rotation
    Given the user is logged in as "standard_user"
    And the user adds these products to the cart:
      | Sauce Labs Backpack |
    And the user is on the checkout information page
    And the user enters first name, last name and postal code
    When the device is rotated to landscape
    Then the checkout form still has the entered values
    And the cart badge shows 1

  @TC-MOBILE-IOS-004 @ios @positive @regression @P1 @AC6
  Scenario: TC-MOBILE-IOS-004 - iOS background and network recovery
    Given the user is logged in as "standard_user"
    And the user adds these products to the cart:
      | Sauce Labs Backpack |
    And the user is on the checkout information page
    And the user enters first name, last name and postal code
    When the app is sent to the background and brought back
    Then the checkout form still has the entered values
    And the cart badge shows 1
    When the network connection is lost and then restored
    Then a sensible network message is shown
    And the checkout form still has the entered values

  @TC-MOBILE-ANDROID-004 @android @positive @regression @P1 @AC6
  Scenario: TC-MOBILE-ANDROID-004 - Android background and network recovery
    Given the user is logged in as "standard_user"
    And the user adds these products to the cart:
      | Sauce Labs Backpack |
    And the user is on the checkout information page
    And the user enters first name, last name and postal code
    When the app is sent to the background and brought back
    Then the checkout form still has the entered values
    And the cart badge shows 1
    When the network connection is lost and then restored
    Then a sensible network message is shown
    And the checkout form still has the entered values

  @TC-MOBILE-IOS-005 @ios @positive @regression @P2 @AC6
  Scenario: TC-MOBILE-IOS-005 - iOS swipe-back and Safe Area
    Given the user is logged in as "standard_user"
    And the user opens the product "Sauce Labs Backpack"
    When the user swipes back from the left edge of the screen
    Then the Products page is displayed
    And the layout respects the iOS Safe Area

  @TC-MOBILE-ANDROID-005 @android @positive @regression @P2 @AC6
  Scenario: TC-MOBILE-ANDROID-005 - Android Back and permissions
    Given the user is logged in as "standard_user"
    And the user opens the product "Sauce Labs Backpack"
    When the user presses the Android hardware Back button
    Then the Products page is displayed
    And Android permission prompts behave correctly
