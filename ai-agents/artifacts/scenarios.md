# Manual Test Cases

## AC1 - Login

### TC-LOGIN-001 - Valid login

**Tags:** @web @positive @smoke @P1 @AC1

**Preconditions:** Sauce Demo is available.

**Steps:**
1. Open the Sauce Demo login page.
2. Enter `standard_user` and `secret_sauce`.
3. Click login.

**Expected result:** The Products page is displayed.

### TC-LOGIN-002 - Locked-out login

**Tags:** @web @negative @regression @P1 @AC1

**Preconditions:** Sauce Demo is available.

**Steps:**
1. Open the Sauce Demo login page.
2. Enter `locked_out_user` and `secret_sauce`.
3. Click login.

**Expected result:** The message "Sorry, this user has been locked out." is shown.

### TC-LOGIN-003 - Empty username

**Tags:** @web @negative @regression @P2 @AC1

**Preconditions:** Sauce Demo is available.

**Steps:**
1. Open the login page.
2. Leave username empty.
3. Enter `secret_sauce` in password.
4. Click login.

**Expected result:** A field-specific validation error is shown for username.

### TC-LOGIN-004 - Empty password

**Tags:** @web @negative @regression @P2 @AC1

**Preconditions:** Sauce Demo is available.

**Steps:**
1. Open the login page.
2. Enter `standard_user` in username.
3. Leave password empty.
4. Click login.

**Expected result:** A field-specific validation error is shown for password.

## AC2 - Products and sorting

### TC-PRODUCT-001 - Product information

**Tags:** @web @positive @smoke @P1 @AC2

**Preconditions:** User is logged in.

**Steps:**
1. Open the Products page.

**Expected result:** 6 products are shown. Each product has a name, price, image and "Add to cart" button.

### TC-SORT-001 - Sort name A-Z

**Tags:** @web @positive @regression @P2 @AC2

**Preconditions:** User is logged in and the Products page is open.

**Steps:**
1. Sort by Name A-Z.

**Expected result:** Products are ordered by name from A-Z.

### TC-SORT-002 - Sort name Z-A

**Tags:** @web @positive @regression @P2 @AC2

**Preconditions:** User is logged in and the Products page is open.

**Steps:**
1. Sort by Name Z-A.

**Expected result:** Products are ordered by name from Z-A.

### TC-SORT-003 - Sort price low-high

**Tags:** @web @positive @regression @P2 @AC2

**Preconditions:** User is logged in and the Products page is open.

**Steps:**
1. Sort by Price low-high.

**Expected result:** Products are ordered by price from low to high.

### TC-SORT-004 - Sort price high-low

**Tags:** @web @positive @regression @P2 @AC2

**Preconditions:** User is logged in and the Products page is open.

**Steps:**
1. Sort by Price high-low.

**Expected result:** Products are ordered by price from high to low.

## AC3 - Cart

### TC-CART-001 - Add item

**Tags:** @web @positive @smoke @P1 @AC3

**Preconditions:** User is logged in on the Products page.

**Steps:**
1. Add an item to the cart.

**Expected result:** The cart badge count updates immediately and the cart lists the added item.

### TC-CART-002 - Add multiple items

**Tags:** @web @positive @regression @P1 @AC3

**Preconditions:** User is logged in on the Products page.

**Steps:**
1. Add multiple items to the cart.
2. Open the cart page.

**Expected result:** The cart badge count matches the number of items and the cart lists exactly those items.

### TC-CART-003 - Remove item

**Tags:** @web @positive @regression @P1 @AC3

**Preconditions:** At least one item is in the cart.

**Steps:**
1. Open the cart page.
2. Remove an item.

**Expected result:** The cart badge count updates immediately and the cart lists exactly the remaining items.

### TC-CART-004 - Cart persists across page navigation

**Tags:** @web @positive @regression @P2 @AC3

**Preconditions:** One or more items are in the cart.

**Steps:**
1. Navigate between pages.
2. Open the cart page.

**Expected result:** The cart contents remain unchanged.

### TC-CART-005 - iOS cart persists when backgrounded

**Tags:** @ios @positive @regression @P1 @AC3

**Preconditions:** One or more items are in the iOS app cart.

**Steps:**
1. Background the app.
2. Foreground the app.
3. Open the cart page.

**Expected result:** The cart contents remain unchanged.

### TC-CART-006 - Android cart persists when backgrounded

**Tags:** @android @positive @regression @P1 @AC3

**Preconditions:** One or more items are in the Android app cart.

**Steps:**
1. Background the app.
2. Foreground the app.
3. Open the cart page.

**Expected result:** The cart contents remain unchanged.

## AC4 - Checkout

### TC-CHECKOUT-001 - Complete checkout information

**Tags:** @web @positive @smoke @P1 @AC4

**Preconditions:** Items are in the cart and the checkout page is open.

**Steps:**
1. Enter first name.
2. Enter last name.
3. Enter postal code.
4. Continue to the overview.

**Expected result:** The overview shows the correct item total, tax and total.

### TC-CHECKOUT-002 - Finish order

**Tags:** @web @positive @smoke @P1 @AC4

**Preconditions:** The checkout overview is displayed.

**Steps:**
1. Click Finish.

**Expected result:** "Thank you for your order!" is shown and the cart is emptied.

### TC-CHECKOUT-003 - Missing first name

**Tags:** @web @negative @regression @P2 @AC4

**Preconditions:** The checkout information page is open.

**Steps:**
1. Leave first name empty.
2. Enter last name and postal code.
3. Continue.

**Expected result:** "Error: First Name is required" is shown.

### TC-CHECKOUT-004 - Missing last name

**Tags:** @web @negative @regression @P2 @AC4

**Preconditions:** The checkout information page is open.

**Steps:**
1. Enter first name.
2. Leave last name empty.
3. Enter postal code.
4. Continue.

**Expected result:** "Error: Last Name is required" is shown.

### TC-CHECKOUT-005 - Missing postal code

**Tags:** @web @negative @regression @P2 @AC4

**Preconditions:** The checkout information page is open.

**Steps:**
1. Enter first name and last name.
2. Leave postal code empty.
3. Continue.

**Expected result:** "Error: Postal Code is required" is shown.

## AC5 - API

### TC-API-AUTH-001 - Valid credentials

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** Auth endpoint is available.

**Request:**
- Method: POST
- Endpoint: Auth endpoint
- Headers: Content-Type: application/json
- Body: Valid credentials

**Expected result:**
- Status code: 200
- Response: Token/session is returned.

### TC-API-AUTH-002 - Invalid credentials

**Tags:** @api @negative @regression @P1 @AC5

**Preconditions:** Auth endpoint is available.

**Request:**
- Method: POST
- Endpoint: Auth endpoint
- Headers: Content-Type: application/json
- Body: Invalid credentials

**Expected result:**
- Status code: 401

### TC-API-AUTH-003 - Locked user

**Tags:** @api @negative @regression @P1 @AC5

**Preconditions:** Auth endpoint is available.

**Request:**
- Method: POST
- Endpoint: Auth endpoint
- Headers: Content-Type: application/json
- Body: Credentials for `locked_out_user`

**Expected result:**
- Status code: 401

### TC-API-PRODUCT-001 - Product list

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** Valid token/session is available.

**Request:**
- Method: GET
- Endpoint: Product list endpoint
- Headers: Authorization: Bearer <token>

**Expected result:**
- Status code: 200
- Response: Matches the JSON schema and contains positive prices.

### TC-API-CART-001 - Add cart item

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** Valid token/session is available.

**Request:**
- Method: POST
- Endpoint: Cart endpoint
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: Valid product ID

**Expected result:**
- Status code: 200 or 201

### TC-API-CART-002 - Remove cart item

**Tags:** @api @positive @regression @P1 @AC5

**Preconditions:** Valid token/session is available and the cart contains an item.

**Request:**
- Method: POST
- Endpoint: Cart endpoint
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: Valid product ID

**Expected result:**
- Status code: 200 or 201

### TC-API-CART-003 - Invalid product ID

**Tags:** @api @negative @regression @P2 @AC5

**Preconditions:** Valid token/session is available.

**Request:**
- Method: POST
- Endpoint: Cart endpoint
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: Invalid product ID

**Expected result:**
- Status code: 404

### TC-API-CART-004 - Malformed payload

**Tags:** @api @negative @regression @P2 @AC5

**Preconditions:** Valid token/session is available.

**Request:**
- Method: POST
- Endpoint: Cart endpoint
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: Malformed payload

**Expected result:**
- Status code: 400

### TC-API-ORDER-001 - Create order

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** Valid token/session is available and the cart contains items.

**Request:**
- Method: POST
- Endpoint: Order endpoint
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: Cart items

**Expected result:**
- Status code: 201
- Response: Order ID is returned.

### TC-API-ORDER-002 - Create order with empty cart

**Tags:** @api @negative @regression @P1 @AC5

**Preconditions:** Valid token/session is available and the cart is empty.

**Request:**
- Method: POST
- Endpoint: Order endpoint
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: Empty cart

**Expected result:**
- Status code: 400

### TC-API-AUTH-004 - Request without token

**Tags:** @api @negative @regression @P1 @AC5

**Preconditions:** API endpoint is available.

**Request:**
- Method: GET
- Endpoint: Protected API endpoint
- Headers: None

**Expected result:**
- Status code: 401

### TC-API-PERF-001 - p95 response time

**Tags:** @api @positive @regression @P2 @AC5

**Preconditions:** API endpoints are available.

**Request:**
- Method: Measured API calls
- Endpoint: API endpoints
- Headers: Valid token/session where required

**Expected result:**
- p95 response time: Below 800 ms

## AC6 - Mobile-specific

### TC-MOBILE-IOS-001 - iOS responsive layout

**Tags:** @ios @positive @smoke @P1 @AC6

**Preconditions:** iOS app or Safari mobile web is available.

**Steps:**
1. View the application on 5.4-inch to 6.9-inch screens and tablets.

**Expected result:** The layout is responsive with no clipped or overlapping elements.

### TC-MOBILE-ANDROID-001 - Android responsive layout

**Tags:** @android @positive @smoke @P1 @AC6

**Preconditions:** Android app or Chrome mobile web is available.

**Steps:**
1. View the application on 5.4-inch to 6.9-inch screens and tablets.

**Expected result:** The layout is responsive with no clipped or overlapping elements.

### TC-MOBILE-IOS-002 - iOS gestures and keyboard

**Tags:** @ios @positive @regression @P2 @AC6

**Preconditions:** iOS app or Safari mobile web is available.

**Steps:**
1. Use tap, scroll and swipe gestures.
2. Open a field that displays the soft keyboard.

**Expected result:** Gestures work and the soft keyboard does not hide input fields or buttons.

### TC-MOBILE-ANDROID-002 - Android gestures and keyboard

**Tags:** @android @positive @regression @P2 @AC6

**Preconditions:** Android app or Chrome mobile web is available.

**Steps:**
1. Use tap, scroll and swipe gestures.
2. Open a field that displays the soft keyboard.

**Expected result:** Gestures work and the soft keyboard does not hide input fields or buttons.

### TC-MOBILE-IOS-003 - iOS rotation

**Tags:** @ios @positive @regression @P1 @AC6

**Preconditions:** iOS app state includes cart and form data.

**Steps:**
1. Rotate the device from portrait to landscape.

**Expected result:** Cart and form state are preserved.

### TC-MOBILE-ANDROID-003 - Android rotation

**Tags:** @android @positive @regression @P1 @AC6

**Preconditions:** Android app state includes cart and form data.

**Steps:**
1. Rotate the device from portrait to landscape.

**Expected result:** Cart and form state are preserved.

### TC-MOBILE-IOS-004 - iOS background and network recovery

**Tags:** @ios @positive @regression @P1 @AC6

**Preconditions:** iOS app state is populated.

**Steps:**
1. Background and foreground the app.
2. Lose and recover network connectivity.

**Expected result:** A sensible message is shown and no data is lost.

### TC-MOBILE-ANDROID-004 - Android background and network recovery

**Tags:** @android @positive @regression @P1 @AC6

**Preconditions:** Android app state is populated.

**Steps:**
1. Background and foreground the app.
2. Lose and recover network connectivity.

**Expected result:** A sensible message is shown and no data is lost.

### TC-MOBILE-IOS-005 - iOS swipe-back and Safe Area

**Tags:** @ios @positive @regression @P2 @AC6

**Preconditions:** iOS app or Safari mobile web is available.

**Steps:**
1. Use swipe-back.
2. Verify the Safe Area layout.

**Expected result:** iOS swipe-back works and the layout respects Safe Area.

### TC-MOBILE-ANDROID-005 - Android Back and permissions

**Tags:** @android @positive @regression @P2 @AC6

**Preconditions:** Android app or Chrome mobile web is available.

**Steps:**
1. Use the hardware Back button.
2. Verify permissions behaviour.

**Expected result:** Android hardware Back and permissions behaviour is correct.

## AC7 - Non-functional

### TC-A11Y-001 - Control labels

**Tags:** @web @positive @regression @P2 @AC7

**Preconditions:** Web application is available.

**Steps:**
1. Inspect controls and labels.

**Expected result:** Every control has a label.

### TC-A11Y-002 - WCAG AA contrast

**Tags:** @web @positive @regression @P2 @AC7

**Preconditions:** Web application is available.

**Steps:**
1. Check text and control contrast.

**Expected result:** Contrast meets WCAG AA.

### TC-A11Y-IOS-001 - VoiceOver checkout

**Tags:** @ios @positive @smoke @P1 @AC7

**Preconditions:** iOS app or Safari mobile web is available and VoiceOver is enabled.

**Steps:**
1. Complete checkout using VoiceOver.

**Expected result:** Checkout can be completed using VoiceOver.

### TC-A11Y-ANDROID-001 - TalkBack checkout

**Tags:** @android @positive @smoke @P1 @AC7

**Preconditions:** Android app or Chrome mobile web is available and TalkBack is enabled.

**Steps:**
1. Complete checkout using TalkBack.

**Expected result:** Checkout can be completed using TalkBack.

### TC-NFR-001 - Console and crashes

**Tags:** @web @positive @regression @P2 @AC7

**Preconditions:** Web application is available.

**Steps:**
1. Exercise the application.

**Expected result:** No console errors or crashes occur.

### TC-NFR-002 - Performance glitch user login

**Tags:** @web @positive @regression @P1 @AC7

**Preconditions:** Sauce Demo is available.

**Steps:**
1. Enter `performance_glitch_user` and `secret_sauce`.
2. Click login.
3. Measure login completion time.

**Expected result:** Login completes in under 5 seconds.

## 📊 Tag Summary

### 1. Overview
| 🧪 Total | 🌐 Web | 🤖 Android | 🍎 iOS | 🔌 API | 🔥 Smoke | 🔁 Regression |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **48** | 22 | 7 | 7 | 12 | 13 | 35 |

### 2. Distribution
| Category | Tag | Count | % | Bar |
|---|---|---:|---:|---|
| Platform | 🌐 `@web` | 22 | 46% | █████████ |
| Platform | 🤖 `@android` | 7 | 15% | ███ |
| Platform | 🍎 `@ios` | 7 | 15% | ███ |
| Platform | 🔌 `@api` | 12 | 25% | █████ |
| Type | ✅ `@positive` | 36 | 75% | ███████████████ |
| Type | ⚠️ `@negative` | 12 | 25% | █████ |
| Suite | 🔥 `@smoke` | 13 | 27% | █████ |
| Suite | 🔁 `@regression` | 35 | 73% | ███████████████ |
| Priority | 🔴 `@P1` | 28 | 58% | ████████████ |
| Priority | 🟠 `@P2` | 20 | 42% | ████████ |
| Priority | 🟢 `@P3` | 0 | 0% | |

### 3. Acceptance Criteria Coverage
| AC | Description | 🌐 Web | 🤖 Android | 🍎 iOS | 🔌 API | ✅ Pos | ⚠️ Neg | Total |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `@AC1` | Login | 4 | — | — | — | 1 | 3 | **4** |
| `@AC2` | Products & sorting | 5 | — | — | — | 5 | — | **5** |
| `@AC3` | Cart | 4 | 1 | 1 | — | 6 | — | **6** |
| `@AC4` | Checkout | 5 | — | — | — | 2 | 3 | **5** |
| `@AC5` | API | — | — | — | 12 | 6 | 6 | **12** |
| `@AC6` | Mobile-specific | — | 5 | 5 | — | 10 | — | **10** |
| `@AC7` | Non-functional | 4 | 1 | 1 | — | 6 | — | **6** |
| **Total** | | **22** | **7** | **7** | **12** | **36** | **12** | **48** |

### 4. Test Case Matrix
| Test Case | AC | 🌐 | 🤖 | 🍎 | 🔌 | Type | Suite | Priority |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| TC-LOGIN-001 | AC1 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-LOGIN-002 | AC1 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-LOGIN-003 | AC1 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🟠 P2 |
| TC-LOGIN-004 | AC1 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🟠 P2 |
| TC-PRODUCT-001 | AC2 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-SORT-001 | AC2 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-SORT-002 | AC2 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-SORT-003 | AC2 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-SORT-004 | AC2 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-CART-001 | AC3 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CART-002 | AC3 | ✅ | | | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-CART-003 | AC3 | ✅ | | | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-CART-004 | AC3 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-CART-005 | AC3 | | | ✅ | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-CART-006 | AC3 | | ✅ | | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-CHECKOUT-001 | AC4 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CHECKOUT-002 | AC4 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CHECKOUT-003 | AC4 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🟠 P2 |
| TC-CHECKOUT-004 | AC4 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🟠 P2 |
| TC-CHECKOUT-005 | AC4 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🟠 P2 |
| TC-API-AUTH-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-AUTH-002 | AC5 | | | | ✅ | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-API-AUTH-003 | AC5 | | | | ✅ | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-API-PRODUCT-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-CART-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-CART-002 | AC5 | | | | ✅ | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-API-CART-003 | AC5 | | | | ✅ | ⚠️ Neg | 🔁 Reg | 🟠 P2 |
| TC-API-CART-004 | AC5 | | | | ✅ | ⚠️ Neg | 🔁 Reg | 🟠 P2 |
| TC-API-ORDER-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-ORDER-002 | AC5 | | | | ✅ | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-API-AUTH-004 | AC5 | | | | ✅ | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-API-PERF-001 | AC5 | | | | ✅ | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-MOBILE-IOS-001 | AC6 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-MOBILE-IOS-002 | AC6 | | | ✅ | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-MOBILE-IOS-003 | AC6 | | | ✅ | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-IOS-004 | AC6 | | | ✅ | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-IOS-005 | AC6 | | | ✅ | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-MOBILE-ANDROID-001 | AC6 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-MOBILE-ANDROID-002 | AC6 | | ✅ | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-MOBILE-ANDROID-003 | AC6 | | ✅ | | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-ANDROID-004 | AC6 | | ✅ | | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-ANDROID-005 | AC6 | | ✅ | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-A11Y-001 | AC7 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-A11Y-002 | AC7 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-A11Y-IOS-001 | AC7 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-A11Y-ANDROID-001 | AC7 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-NFR-001 | AC7 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-NFR-002 | AC7 | ✅ | | | | ✅ Pos | 🔁 Reg | 🔴 P1 |

### 5. Execution Routing
| Runner | Tags | Test Cases | Command |
|---|---|---:|---|
| WebdriverIO (Web) | `@web` | 22 | `npx wdio run wdio.web.conf.ts` |
| WebdriverIO + Appium (Android) | `@android` | 7 | `npx wdio run wdio.android.conf.ts` |
| WebdriverIO + Appium (iOS) | `@ios` | 7 | `npx wdio run wdio.ios.conf.ts` |
| Postman + Newman (API) | `@api` | 12 | `newman run postman/collection.json -e postman/qa.json` |
