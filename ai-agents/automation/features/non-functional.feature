Feature: AC7 - Non-functional
  Source: artifacts/scenarios.md

  @TC-A11Y-001 @web @positive @regression @P2 @AC7
  Scenario: TC-A11Y-001 - Control labels
    When the user checks every main screen for controls without a label
    Then every control has a label

  @TC-A11Y-002 @web @positive @regression @P2 @AC7
  Scenario: TC-A11Y-002 - WCAG AA contrast
    When the user checks every main screen for text and control contrast
    Then the contrast meets WCAG AA

  @TC-A11Y-IOS-001 @ios @positive @smoke @P1 @AC7
  Scenario: TC-A11Y-IOS-001 - VoiceOver checkout
    Given "VoiceOver" is enabled
    When the user completes checkout using "VoiceOver"
    Then checkout can be completed using "VoiceOver"

  @TC-A11Y-ANDROID-001 @android @positive @smoke @P1 @AC7
  Scenario: TC-A11Y-ANDROID-001 - TalkBack checkout
    Given "TalkBack" is enabled
    When the user completes checkout using "TalkBack"
    Then checkout can be completed using "TalkBack"

  @TC-NFR-001 @web @positive @regression @P2 @AC7
  Scenario: TC-NFR-001 - Console and crashes
    Given the browser console is being monitored
    When the user completes a full purchase
    Then no console errors or crashes occurred

  @TC-NFR-002 @web @positive @regression @P1 @AC7
  Scenario: TC-NFR-002 - Performance glitch user login
    Given the user is on the Sauce Demo login page
    When the user logs in as "performance_glitch_user"
    Then the login completes in under 5 seconds
