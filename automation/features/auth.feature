@AC1
Feature: AC1 - Login

  @TC-AUTH-ANDROID-001 @android @positive @smoke @P1 @AC1
  Scenario: TC-AUTH-ANDROID-001 - Valid login opens Products page
    Given the Android app or Chrome mobile web is open on the login page
    When the user logs in with the valid standard Android user
    Then the Products page is displayed
