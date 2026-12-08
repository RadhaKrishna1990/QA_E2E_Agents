### TC-AUTH-WEB-001 - Valid login opens Products page

**Tags:** @web @positive @smoke @P1 @AC1

**Preconditions:** Browser is open on the Sauce Demo login page and a valid standard user is available.

**Steps:**
1. Enter `standard_user` in the username field.
2. Enter `secret_sauce` in the password field.
3. Select Login.

**Expected result:** The Products page is shown.

### TC-AUTH-WEB-002 - Locked-out user login error

**Tags:** @web @negative @smoke @P1 @AC1

**Preconditions:** Browser is open on the Sauce Demo login page.

**Steps:**
1. Enter `locked_out_user` in the username field.
2. Enter `secret_sauce` in the password field.
3. Select Login.

**Expected result:** The message "Sorry, this user has been locked out." is shown.

### TC-AUTH-WEB-003 - Empty username validation

**Tags:** @web @negative @regression @P1 @AC1

**Preconditions:** Browser is open on the Sauce Demo login page.

**Steps:**
1. Leave the username field empty.
2. Enter `secret_sauce` in the password field.
3. Select Login.

**Expected result:** A field-specific validation error is shown for the empty username.

### TC-AUTH-WEB-004 - Empty password validation

**Tags:** @web @negative @regression @P1 @AC1

**Preconditions:** Browser is open on the Sauce Demo login page.

**Steps:**
1. Enter `standard_user` in the username field.
2. Leave the password field empty.
3. Select Login.

**Expected result:** A field-specific validation error is shown for the empty password.

### TC-AUTH-IOS-001 - Valid login opens Products page

**Tags:** @ios @positive @smoke @P1 @AC1

**Preconditions:** iOS app or Safari mobile web is open on the login page and a valid standard user is available.

**Steps:**
1. Enter `standard_user` in the username field.
2. Enter `secret_sauce` in the password field.
3. Tap Login.

**Expected result:** The Products page is shown.

### TC-AUTH-ANDROID-001 - Valid login opens Products page

**Tags:** @android @positive @smoke @P1 @AC1

**Preconditions:** Android app or Chrome mobile web is open on the login page and a valid standard user is available.

**Steps:**
1. Enter `standard_user` in the username field.
2. Enter `secret_sauce` in the password field.
3. Tap Login.

**Expected result:** The Products page is shown.

### TC-PRODUCT-WEB-001 - Six products have required details

**Tags:** @web @positive @smoke @P1 @AC2

**Preconditions:** The standard user is logged in and the Products page is open.

**Steps:**
1. Count the displayed products.
2. Inspect each product name, price, image and Add to cart button.

**Expected result:** Exactly 6 products are shown, and each product has a name, price, image and Add to cart button.

### TC-PRODUCT-WEB-002 - Sort products Name A-Z

**Tags:** @web @positive @smoke @P1 @AC2

**Preconditions:** The standard user is logged in and the Products page is open.

**Steps:**
1. Select Name (A–Z) sorting.
2. Compare the product names in displayed order.

**Expected result:** Products are reordered correctly from Name A–Z.

### TC-PRODUCT-WEB-003 - Sort products Name Z-A

**Tags:** @web @positive @regression @P2 @AC2

**Preconditions:** The standard user is logged in and the Products page is open.

**Steps:**
1. Select Name (Z–A) sorting.
2. Compare the product names in displayed order.

**Expected result:** Products are reordered correctly from Name Z–A.

### TC-PRODUCT-WEB-004 - Sort products Price low-high

**Tags:** @web @positive @regression @P2 @AC2

**Preconditions:** The standard user is logged in and the Products page is open.

**Steps:**
1. Select Price (low–high) sorting.
2. Compare the product prices in displayed order.

**Expected result:** Products are reordered from the lowest price to the highest price.

### TC-PRODUCT-WEB-005 - Sort products Price high-low

**Tags:** @web @positive @regression @P2 @AC2

**Preconditions:** The standard user is logged in and the Products page is open.

**Steps:**
1. Select Price (high–low) sorting.
2. Compare the product prices in displayed order.

**Expected result:** Products are reordered from the highest price to the lowest price.

### TC-CART-WEB-001 - Add and remove items updates cart

**Tags:** @web @positive @smoke @P1 @AC3

**Preconditions:** The standard user is logged in on the Products page and the cart is empty.

**Steps:**
1. Select Add to cart for one product.
2. Observe the cart badge.
3. Open the cart page.
4. Remove the added product.
5. Observe the cart badge and cart page.

**Expected result:** The badge count increases immediately after adding, the cart lists the added item, the badge updates immediately after removal, and the cart no longer lists the item.

### TC-CART-WEB-002 - Cart persists across page navigation

**Tags:** @web @positive @regression @P1 @AC3

**Preconditions:** The standard user is logged in and at least one product has been added to the cart.

**Steps:**
1. Open the cart page.
2. Navigate back to the Products page.
3. Navigate to the cart page again.

**Expected result:** The cart contains exactly the previously added items and the cart badge remains accurate.

### TC-CART-IOS-001 - Cart persists across backgrounding

**Tags:** @ios @positive @smoke @P1 @AC3

**Preconditions:** iOS app is open and at least one product is in the cart.

**Steps:**
1. Send the app to the background.
2. Bring the app back to the foreground.
3. Open the cart page.

**Expected result:** The cart contains exactly the previously added items after app backgrounding.

### TC-CART-ANDROID-001 - Cart persists across backgrounding

**Tags:** @android @positive @smoke @P1 @AC3

**Preconditions:** Android app is open and at least one product is in the cart.

**Steps:**
1. Send the app to the background.
2. Bring the app back to the foreground.
3. Open the cart page.

**Expected result:** The cart contains exactly the previously added items after app backgrounding.

### TC-CHECKOUT-WEB-001 - Checkout overview shows totals

**Tags:** @web @positive @smoke @P1 @AC4

**Preconditions:** The standard user is logged in and items are in the cart.

**Steps:**
1. Open the cart.
2. Select Checkout.
3. Enter a first name.
4. Enter a last name.
5. Enter a postal code.
6. Continue to the overview.

**Expected result:** The overview shows the correct item total, tax and total for the items in the cart.

### TC-CHECKOUT-WEB-002 - Missing first name validation

**Tags:** @web @negative @regression @P1 @AC4

**Preconditions:** The standard user is logged in and items are in the cart.

**Steps:**
1. Open Checkout.
2. Leave the first name field empty.
3. Enter a last name.
4. Enter a postal code.
5. Continue.

**Expected result:** The message "Error: First Name is required" is shown.

### TC-CHECKOUT-WEB-003 - Missing last name validation

**Tags:** @web @negative @regression @P1 @AC4

**Preconditions:** The standard user is logged in and items are in the cart.

**Steps:**
1. Open Checkout.
2. Enter a first name.
3. Leave the last name field empty.
4. Enter a postal code.
5. Continue.

**Expected result:** The message "Error: Last Name is required" is shown.

### TC-CHECKOUT-WEB-004 - Missing postal code validation

**Tags:** @web @negative @regression @P1 @AC4

**Preconditions:** The standard user is logged in and items are in the cart.

**Steps:**
1. Open Checkout.
2. Enter a first name.
3. Enter a last name.
4. Leave the postal code field empty.
5. Continue.

**Expected result:** The message "Error: Postal Code is required" is shown.

### TC-CHECKOUT-WEB-005 - Finish checkout empties cart

**Tags:** @web @positive @smoke @P1 @AC4

**Preconditions:** The standard user is logged in, items are in the cart and checkout information is entered.

**Steps:**
1. Continue to the checkout overview.
2. Select Finish.

**Expected result:** "Thank you for your order!" is shown and the cart is emptied.

### TC-CHECKOUT-IOS-001 - Finish checkout completes order

**Tags:** @ios @positive @smoke @P1 @AC4

**Preconditions:** iOS app or Safari mobile web is open, the user is logged in and items are in the cart.

**Steps:**
1. Enter first name, last name and postal code.
2. Continue to the overview.
3. Select Finish.

**Expected result:** "Thank you for your order!" is shown and the cart is emptied.

### TC-CHECKOUT-ANDROID-001 - Finish checkout completes order

**Tags:** @android @positive @smoke @P1 @AC4

**Preconditions:** Android app or Chrome mobile web is open, the user is logged in and items are in the cart.

**Steps:**
1. Enter first name, last name and postal code.
2. Continue to the overview.
3. Tap Finish.

**Expected result:** "Thank you for your order!" is shown and the cart is emptied.

### TC-API-AUTH-001 - Valid credentials return token

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** Valid credentials are available and no authentication token is required before login.

**Request:**
- Method: POST
- Endpoint: Auth
- Headers: Content-Type: application/json
- Body: { "username": "standard_user", "password": "secret_sauce" }

**Expected result:**
- Status code: 200
- Response: A token or session is returned.

### TC-API-AUTH-002 - Invalid credentials are unauthorized

**Tags:** @api @negative @smoke @P1 @AC5

**Preconditions:** Auth endpoint is available.

**Request:**
- Method: POST
- Endpoint: Auth
- Headers: Content-Type: application/json
- Body: { "username": "invalid_user", "password": "invalid_password" }

**Expected result:**
- Status code: 401
- Response: Authentication failure is indicated.

### TC-API-AUTH-003 - Locked user is unauthorized

**Tags:** @api @negative @smoke @P1 @AC5

**Preconditions:** Auth endpoint is available.

**Request:**
- Method: POST
- Endpoint: Auth
- Headers: Content-Type: application/json
- Body: { "username": "locked_out_user", "password": "secret_sauce" }

**Expected result:**
- Status code: 401
- Response: Authentication failure is indicated.

### TC-API-PRODUCT-001 - Product list matches schema

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** A valid authentication token or session is available.

**Request:**
- Method: GET
- Endpoint: Product list
- Headers: Authorization: Bearer <token>
- Body: None

**Expected result:**
- Status code: 200
- Response: The product list matches the JSON schema and every price is a positive number.

### TC-API-CART-001 - Add cart item succeeds

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** A valid authentication token or session is available and a valid product ID is known.

**Request:**
- Method: POST
- Endpoint: Cart
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: { "productId": "<valid_product_id>" }

**Expected result:**
- Status code: 200 or 201
- Response: The valid product is added to the cart.

### TC-API-CART-002 - Remove cart item succeeds

**Tags:** @api @positive @regression @P1 @AC5

**Preconditions:** A valid authentication token or session is available and a product is in the cart.

**Request:**
- Method: DELETE
- Endpoint: Cart item
- Headers: Authorization: Bearer <token>
- Body: None

**Expected result:**
- Status code: 200 or 201
- Response: The specified product is removed from the cart.

### TC-API-CART-003 - Invalid product ID is not found

**Tags:** @api @negative @smoke @P1 @AC5

**Preconditions:** A valid authentication token or session is available.

**Request:**
- Method: POST
- Endpoint: Cart
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: { "productId": "<invalid_product_id>" }

**Expected result:**
- Status code: 404
- Response: Invalid product ID is indicated.

### TC-API-CART-004 - Malformed cart payload is rejected

**Tags:** @api @negative @regression @P1 @AC5

**Preconditions:** A valid authentication token or session is available.

**Request:**
- Method: POST
- Endpoint: Cart
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: { "malformed": }

**Expected result:**
- Status code: 400
- Response: Malformed payload is indicated.

### TC-API-ORDER-001 - Create order succeeds

**Tags:** @api @positive @smoke @P1 @AC5

**Preconditions:** A valid authentication token or session is available and the cart contains at least one item.

**Request:**
- Method: POST
- Endpoint: Order
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: { "cart": "<cart_items>" }

**Expected result:**
- Status code: 201
- Response: An order ID is returned.

### TC-API-ORDER-002 - Empty cart order is rejected

**Tags:** @api @negative @smoke @P1 @AC5

**Preconditions:** A valid authentication token or session is available and the cart is empty.

**Request:**
- Method: POST
- Endpoint: Order
- Headers: Content-Type: application/json, Authorization: Bearer <token>
- Body: { "cart": [] }

**Expected result:**
- Status code: 400
- Response: Empty cart is indicated.

### TC-API-AUTH-004 - Call without token is unauthorized

**Tags:** @api @negative @smoke @P1 @AC5

**Preconditions:** Product, cart or order endpoint is available and no authentication token is supplied.

**Request:**
- Method: GET
- Endpoint: Authenticated endpoint
- Headers: None
- Body: None

**Expected result:**
- Status code: 401
- Response: Authentication is required.

### TC-API-PERF-001 - API p95 response time

**Tags:** @api @positive @regression @P1 @AC5

**Preconditions:** Auth, product, cart and order endpoints are available and the p95 measurement run is configured.

**Request:**
- Method: Multiple
- Endpoint: Auth, Product list, Cart and Order
- Headers: Appropriate endpoint headers
- Body: Appropriate endpoint payloads

**Expected result:**
- Status code: Endpoint-specific successful status codes
- Response: p95 response time is less than 800 ms.

### TC-MOBILE-IOS-001 - iOS responsive layout

**Tags:** @ios @positive @smoke @P1 @AC6

**Preconditions:** iPhone and tablet target devices are available and the app or Safari mobile web is open.

**Steps:**
1. View login, Products, Cart and Checkout screens in portrait.
2. View the same screens in landscape.
3. Repeat on screen sizes from 5.4" to 6.9" and on a tablet.

**Expected result:** Layout is responsive with no clipped or overlapping elements.

### TC-MOBILE-IOS-002 - iOS gestures and keyboard

**Tags:** @ios @positive @smoke @P1 @AC6

**Preconditions:** iOS app or Safari mobile web is open at the supported screens.

**Steps:**
1. Tap available controls.
2. Scroll the Product and Cart lists.
3. Swipe on supported screens.
4. Open the soft keyboard on checkout fields.

**Expected result:** Tap, scroll and swipe gestures work, and the soft keyboard does not hide input fields or buttons.

### TC-MOBILE-IOS-003 - iOS rotation preserves state

**Tags:** @ios @positive @regression @P1 @AC6

**Preconditions:** iOS app is open with items in the cart and checkout form data entered.

**Steps:**
1. Rotate the device from portrait to landscape.
2. Open the cart and checkout screens.
3. Verify entered form data.

**Expected result:** Cart items and checkout form data remain unchanged after rotation.

### TC-MOBILE-IOS-004 - iOS swipe-back and Safe Area

**Tags:** @ios @positive @smoke @P2 @AC6

**Preconditions:** iOS app or Safari mobile web is open at supported screens.

**Steps:**
1. Use iOS swipe-back where supported.
2. Inspect screen edges and controls.

**Expected result:** iOS swipe-back behavior works correctly and controls respect the Safe Area.

### TC-MOBILE-IOS-005 - iOS network recovery without data loss

**Tags:** @ios @negative @regression @P1 @AC6

**Preconditions:** iOS app is open with cart or checkout data entered.

**Steps:**
1. Lose network connectivity.
2. Restore network connectivity.
3. Verify the app state.

**Expected result:** A sensible network-loss or recovery message is shown and no cart or form data is lost.

### TC-MOBILE-ANDROID-001 - Android responsive layout

**Tags:** @android @positive @smoke @P1 @AC6

**Preconditions:** Pixel and Samsung Android devices and tablet targets are available and the app or Chrome mobile web is open.

**Steps:**
1. View login, Products, Cart and Checkout screens in portrait.
2. View the same screens in landscape.
3. Repeat on supported Android 13+ devices and tablet sizes.

**Expected result:** Layout is responsive with no clipped or overlapping elements.

### TC-MOBILE-ANDROID-002 - Android gestures and keyboard

**Tags:** @android @positive @smoke @P1 @AC6

**Preconditions:** Android app or Chrome mobile web is open at supported screens.

**Steps:**
1. Tap available controls.
2. Scroll the Product and Cart lists.
3. Swipe on supported screens.
4. Open the soft keyboard on checkout fields.

**Expected result:** Tap, scroll and swipe gestures work, and the soft keyboard does not hide input fields or buttons.

### TC-MOBILE-ANDROID-003 - Android rotation preserves state

**Tags:** @android @positive @regression @P1 @AC6

**Preconditions:** Android app is open with items in the cart and checkout form data entered.

**Steps:**
1. Rotate the device from portrait to landscape.
2. Open the cart and checkout screens.
3. Verify entered form data.

**Expected result:** Cart items and checkout form data remain unchanged after rotation.

### TC-MOBILE-ANDROID-004 - Android hardware Back and permissions

**Tags:** @android @positive @smoke @P2 @AC6

**Preconditions:** Android app is open on a supported screen.

**Steps:**
1. Use the Android hardware Back button.
2. Exercise app permissions when required.

**Expected result:** Hardware Back behavior is correct and permission behavior does not lose app state or prevent required app use.

### TC-MOBILE-ANDROID-005 - Android network recovery without data loss

**Tags:** @android @negative @regression @P1 @AC6

**Preconditions:** Android app is open with cart or checkout data entered.

**Steps:**
1. Lose network connectivity.
2. Restore network connectivity.
3. Verify the app state.

**Expected result:** A sensible network-loss or recovery message is shown and no cart or form data is lost.

### TC-NFR-WEB-001 - Performance glitch user login completes promptly

**Tags:** @web @positive @smoke @P1 @AC7

**Preconditions:** Browser is open on the Sauce Demo login page and `performance_glitch_user` is available.

**Steps:**
1. Enter `performance_glitch_user` in the username field.
2. Enter `secret_sauce` in the password field.
3. Select Login.
4. Measure the time until the Products page is shown.

**Expected result:** Login completes and the Products page is shown in under 5 seconds with no console errors or crashes.

### TC-NFR-WEB-002 - Web checkout accessibility

**Tags:** @web @positive @smoke @P1 @AC7

**Preconditions:** The standard user is logged in and items are in the cart.

**Steps:**
1. Inspect labels and accessibility names for controls in login, Products, Cart and Checkout.
2. Inspect text and background contrast.
3. Complete the checkout flow using keyboard or accessibility tooling.

**Expected result:** Every control has a label, contrast meets WCAG AA, and checkout can be completed.

### TC-NFR-IOS-001 - VoiceOver checkout

**Tags:** @ios @positive @smoke @P1 @AC7

**Preconditions:** VoiceOver is enabled and the iOS app or Safari mobile web is open.

**Steps:**
1. Log in with a valid user.
2. Add an item to the cart.
3. Complete checkout using VoiceOver.

**Expected result:** VoiceOver can identify controls and complete checkout.

### TC-NFR-ANDROID-001 - TalkBack checkout

**Tags:** @android @positive @smoke @P1 @AC7

**Preconditions:** TalkBack is enabled and the Android app or Chrome mobile web is open.

**Steps:**
1. Log in with a valid user.
2. Add an item to the cart.
3. Complete checkout using TalkBack.

**Expected result:** TalkBack can identify controls and complete checkout.

## 📊 Tag Summary

### 1. Overview
| 🧪 Total | 🌐 Web | 🤖 Android | 🍎 iOS | 🔌 API | 🔥 Smoke | 🔁 Regression |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **48** | 18 | 9 | 9 | 12 | 32 | 16 |

### 2. Distribution
| Category | Tag | Count | % | Bar |
|---|---|---:|---:|---|
| Platform | 🌐 `@web` | 18 | 38% | ████████ |
| Platform | 🤖 `@android` | 9 | 19% | ████ |
| Platform | 🍎 `@ios` | 9 | 19% | ████ |
| Platform | 🔌 `@api` | 12 | 24% | █████ |
| Type | ✅ `@positive` | 34 | 71% | ██████████████ |
| Type | ⚠️ `@negative` | 14 | 29% | ██████ |
| Suite | 🔥 `@smoke` | 32 | 67% | █████████████ |
| Suite | 🔁 `@regression` | 16 | 33% | ███████ |
| Priority | 🔴 `@P1` | 43 | 90% | ██████████████████ |
| Priority | 🟠 `@P2` | 5 | 10% | ██ |
| Priority | 🟢 `@P3` | 0 | 0% | |

### 3. Acceptance Criteria Coverage
| AC | Description | 🌐 Web | 🤖 Android | 🍎 iOS | 🔌 API | ✅ Pos | ⚠️ Neg | Total |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `@AC1` | Login | 4 | 1 | 1 | — | 3 | 3 | **6** |
| `@AC2` | Products and sorting | 5 | — | — | — | 5 | 0 | **5** |
| `@AC3` | Cart | 2 | 1 | 1 | — | 4 | 0 | **4** |
| `@AC4` | Checkout | 5 | 1 | 1 | — | 3 | 3 | **7** |
| `@AC5` | API | — | — | — | 12 | 6 | 6 | **12** |
| `@AC6` | Mobile-specific | — | 5 | 5 | — | 8 | 2 | **10** |
| `@AC7` | Non-functional | 2 | 1 | 1 | — | 4 | 0 | **4** |
| **Total** | | **18** | **9** | **9** | **12** | **34** | **14** | **48** |

### 4. Test Case Matrix
| Test Case | AC | 🌐 | 🤖 | 🍎 | 🔌 | Type | Suite | Priority |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| TC-AUTH-WEB-001 | AC1 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-AUTH-WEB-002 | AC1 | ✅ | | | | ⚠️ Neg | 🔥 Smoke | 🔴 P1 |
| TC-AUTH-WEB-003 | AC1 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-AUTH-WEB-004 | AC1 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-AUTH-IOS-001 | AC1 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-AUTH-ANDROID-001 | AC1 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-PRODUCT-WEB-001 | AC2 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-PRODUCT-WEB-002 | AC2 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-PRODUCT-WEB-003 | AC2 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-PRODUCT-WEB-004 | AC2 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-PRODUCT-WEB-005 | AC2 | ✅ | | | | ✅ Pos | 🔁 Reg | 🟠 P2 |
| TC-CART-WEB-001 | AC3 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CART-WEB-002 | AC3 | ✅ | | | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-CART-IOS-001 | AC3 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CART-ANDROID-001 | AC3 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CHECKOUT-WEB-001 | AC4 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CHECKOUT-WEB-002 | AC4 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-CHECKOUT-WEB-003 | AC4 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-CHECKOUT-WEB-004 | AC4 | ✅ | | | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-CHECKOUT-WEB-005 | AC4 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CHECKOUT-IOS-001 | AC4 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-CHECKOUT-ANDROID-001 | AC4 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-AUTH-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-AUTH-002 | AC5 | | | | ✅ | ⚠️ Neg | 🔥 Smoke | 🔴 P1 |
| TC-API-AUTH-003 | AC5 | | | | ✅ | ⚠️ Neg | 🔥 Smoke | 🔴 P1 |
| TC-API-PRODUCT-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-CART-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-CART-002 | AC5 | | | | ✅ | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-API-CART-003 | AC5 | | | | ✅ | ⚠️ Neg | 🔥 Smoke | 🔴 P1 |
| TC-API-CART-004 | AC5 | | | | ✅ | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-API-ORDER-001 | AC5 | | | | ✅ | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-API-ORDER-002 | AC5 | | | | ✅ | ⚠️ Neg | 🔥 Smoke | 🔴 P1 |
| TC-API-AUTH-004 | AC5 | | | | ✅ | ⚠️ Neg | 🔥 Smoke | 🔴 P1 |
| TC-API-PERF-001 | AC5 | | | | ✅ | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-IOS-001 | AC6 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-MOBILE-IOS-002 | AC6 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-MOBILE-IOS-003 | AC6 | | | ✅ | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-IOS-004 | AC6 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🟠 P2 |
| TC-MOBILE-IOS-005 | AC6 | | | ✅ | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-ANDROID-001 | AC6 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-MOBILE-ANDROID-002 | AC6 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-MOBILE-ANDROID-003 | AC6 | | ✅ | | | ✅ Pos | 🔁 Reg | 🔴 P1 |
| TC-MOBILE-ANDROID-004 | AC6 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🟠 P2 |
| TC-MOBILE-ANDROID-005 | AC6 | | ✅ | | | ⚠️ Neg | 🔁 Reg | 🔴 P1 |
| TC-NFR-WEB-001 | AC7 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-NFR-WEB-002 | AC7 | ✅ | | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-NFR-IOS-001 | AC7 | | | ✅ | | ✅ Pos | 🔥 Smoke | 🔴 P1 |
| TC-NFR-ANDROID-001 | AC7 | | ✅ | | | ✅ Pos | 🔥 Smoke | 🔴 P1 |

### 5. Execution Routing
| Runner | Tags | Test Cases | Command |
|---|---|:---:|---|
| WebdriverIO (Web) | `@web` | 18 | `npx wdio run wdio.web.conf.ts` |
| WebdriverIO + Appium (Android) | `@android` | 9 | `npx wdio run wdio.android.conf.ts` |
| WebdriverIO + Appium (iOS) | `@ios` | 9 | `npx wdio run wdio.ios.conf.ts` |
| Postman + Newman (API) | `@api` | 12 | `newman run postman/collection.json -e postman/qa.json` |
