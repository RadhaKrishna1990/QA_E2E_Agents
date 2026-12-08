# End-to-end QA coverage for login, cart and checkout (API, Web UI, iOS, Android)

**Project:** KAN · **Issue type:** Story · **Priority:** High · **Labels:** qa, api, ui, mobile, ios, android, automation-ready  
**System under test:** Sauce Demo – https://www.saucedemo.com (test users: `standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`; password `secret_sauce`)

## User story

**As a** shopper,  
**I want to** log in, add products to my cart and complete checkout on web, iOS and Android,  
**so that** I can buy items reliably on any device, with the backend behaving correctly behind every screen.

## Scope

| Layer | In scope |
| --- | --- |
| API | Auth, product list, cart, checkout/order endpoints (status codes, schema, negative cases, response time) |
| Web UI | Chrome, Firefox, Safari, Edge – login, inventory, sort, cart, checkout, logout |
| iOS | iPhone (latest iOS and latest − 1), Safari mobile web / native app, portrait and landscape |
| Android | Pixel and Samsung (Android 13+), Chrome mobile web / native app, portrait and landscape |

## Acceptance criteria

### AC1 – Login

* **Given** a valid user, **when** they log in with correct credentials, **then** they land on the Products page.
* **Given** `locked_out_user`, **when** they log in, **then** the message "Sorry, this user has been locked out." is shown.
* **Given** an empty username or password, **when** they submit, **then** a field-specific validation error is shown.

### AC2 – Products and sorting

* **Given** a logged-in user, **then** 6 products are shown, each with a name, price, image and an "Add to cart" button.
* **When** the user sorts by Name (A–Z / Z–A) or Price (low–high / high–low), **then** the list reorders correctly.

### AC3 – Cart

* **When** the user adds or removes items, **then** the cart badge count updates immediately and the cart page lists exactly those items.
* The cart persists across page navigation and app backgrounding (mobile).

### AC4 – Checkout

* **Given** items in the cart, **when** the user enters first name, last name and postal code, **then** the overview shows the correct item total, tax and total.
* Missing checkout fields show "Error: <Field> is required".
* **When** the user clicks Finish, **then** "Thank you for your order!" is shown and the cart is emptied.

### AC5 – API

* Auth returns **200** plus a token/session for valid credentials, and **401** for invalid or locked users.
* Product list returns **200**, the response matches the JSON schema, and the price is a positive number.
* Add/remove cart returns **200/201**; an invalid product ID returns **404**; a malformed payload returns **400**.
* Create order returns **201** with an order ID; calling it with an empty cart returns **400**.
* p95 response time is **< 800 ms**, and calls without a token return **401**.

### AC6 – Mobile-specific (iOS and Android)

* Layout is responsive with no clipped or overlapping elements, on screens from 5.4" to 6.9" and on tablets.
* Tap, scroll and swipe gestures work, and the soft keyboard doesn't hide input fields or buttons.
* Rotating the device keeps the app state (cart, form data).
* Background → foreground and loss → recovery of network show a sensible message and no data loss.
* Platform behaviour is correct: iOS swipe-back and Safe Area; Android hardware Back button and permissions.

### AC7 – Non-functional

* Accessibility: every control has a label, contrast meets WCAG AA, and VoiceOver / TalkBack can complete checkout.
* No console errors or crashes; `performance_glitch_user` login completes in under 5 seconds.

## Sub-tasks (each one can be handed to its own agent)

1. **\[API\] Validate auth, product, cart and order endpoints.** Tools: Postman/Newman or RestAssured. Covers AC5.
2. **\[UI\] Cross-browser E2E for the login → checkout flow.** Tools: Playwright or Selenium. Covers AC1–AC4 and AC7.
3. **\[iOS\] Mobile tests on iPhone simulator and a real device.** Tools: Appium/XCUITest. Covers AC1–AC4 and AC6.
4. **\[Android\] Mobile tests on emulator and a real device.** Tools: Appium/Espresso. Covers AC1–AC4 and AC6.
5. **\[Report\] Consolidate results, log defects and attach evidence.** Includes screenshots and HAR files.

## Definition of done

* All acceptance criteria are passing on every target platform, and test cases are linked to this story.
* Automated suites run in CI and their results are attached.
* No open Critical or High defects, and all Medium ones are triaged.
