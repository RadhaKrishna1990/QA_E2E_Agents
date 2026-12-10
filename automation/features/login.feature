Feature: AC1 - Login
  As a shopper I want to log in so that I can buy items.
  Source: artifacts/scenarios.md

  Background:
    Given the user is on the Sauce Demo login page

  @TC-LOGIN-001 @web @positive @smoke @P1 @AC1
  Scenario: TC-LOGIN-001 - Valid login
    When the user logs in as "standard_user"
    Then the Products page is displayed

  @TC-AUTH-ANDROID-001 @android @positive @smoke @P1 @AC1
  Scenario: TC-AUTH-ANDROID-001 - Valid login opens Products page
    When the user logs in as "standard_user"
    Then the Products page is displayed

  @TC-LOGIN-002 @web @negative @regression @P1 @AC1
  Scenario: TC-LOGIN-002 - Locked-out login
    When the user logs in as "locked_out_user"
    Then the login error "Sorry, this user has been locked out." is shown

  @TC-LOGIN-003 @web @negative @regression @P2 @AC1
  Scenario: TC-LOGIN-003 - Empty username
    When the user submits the login form with an empty "username"
    Then a validation error is shown for the "username" field

  @TC-LOGIN-004 @web @negative @regression @P2 @AC1
  Scenario: TC-LOGIN-004 - Empty password
    When the user submits the login form with an empty "password"
    Then a validation error is shown for the "password" field

  @TC-IOS-LOGIN-001 @ios @positive @smoke @P1 @AC1
  Scenario: TC-IOS-LOGIN-001 - iOS valid login
    When the user logs in as "standard_user"
    Then the Products page is displayed

  @TC-IOS-LOGIN-002 @ios @negative @regression @P1 @AC1
  Scenario: TC-IOS-LOGIN-002 - iOS locked-out login
    When the user logs in as "locked_out_user"
    Then the login error "Sorry, this user has been locked out." is shown

  @TC-IOS-LOGIN-003 @ios @negative @regression @P2 @AC1
  Scenario: TC-IOS-LOGIN-003 - iOS empty username
    When the user submits the login form with an empty "username"
    Then a validation error is shown for the "username" field

  @TC-IOS-LOGIN-004 @ios @negative @regression @P2 @AC1
  Scenario: TC-IOS-LOGIN-004 - iOS empty password
    When the user submits the login form with an empty "password"
    Then a validation error is shown for the "password" field
