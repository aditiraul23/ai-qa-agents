# Swag Labs (saucedemo.com) Application Guide

Base URL: https://www.saucedemo.com

Locators are not listed here on purpose: the Playwright script generator finds them on the
live site with Playwright MCP and keeps them in `playwright/saucedemo/locators.json`.

## Test Users
All users share one password. It is a secret: it lives only in `.env` as `SAUCEDEMO_PASSWORD`
(see `.env.example`), never in test cases, scripts or other files. In test cases write
"the valid password"; in scripts use `password()` from `playwright/saucedemo/test-data.ts`.

| Username | Behaviour |
|---|---|
| standard_user | Normal user, everything works |
| locked_out_user | Login is blocked with a "locked out" error |
| problem_user | Known UI bugs (wrong product images, some form fields misbehave) |
| performance_glitch_user | Login is slow (several seconds); use longer timeouts |
| error_user | Some actions throw errors (for example on checkout) |
| visual_user | Visual differences, for visual testing |

## Pages and URLs
| Page | URL | How to get there |
|---|---|---|
| Login | / | Open the base URL |
| Products | /inventory.html | Log in |
| Cart | /cart.html | Click the cart icon (top right) |
| Checkout: Your Information | /checkout-step-one.html | Cart, then Checkout |
| Checkout: Overview | /checkout-step-two.html | Fill first name, last name, postal code, then Continue |
| Checkout: Complete | /checkout-complete.html | Overview, then Finish |

The menu (top left, "Open Menu") has All Items, About, Logout and Reset App State.

## Messages (exact text)
- Empty username: `Epic sadface: Username is required`
- Empty password: `Epic sadface: Password is required`
- Wrong credentials: `Epic sadface: Username and password do not match any user in this service`
- Locked user: `Epic sadface: Sorry, this user has been locked out.`
- Opening a protected page without login: `Epic sadface: You can only access '/inventory.html' when you are logged in.`
- Checkout form: `Error: First Name is required`, `Error: Last Name is required`, `Error: Postal Code is required`
- Order complete: `Thank you for your order!`
- Products page title: `Products`

## Products and prices
| Product | Price |
|---|---|
| Sauce Labs Backpack | $29.99 |
| Sauce Labs Bike Light | $9.99 |
| Sauce Labs Bolt T-Shirt | $15.99 |
| Sauce Labs Fleece Jacket | $49.99 |
| Sauce Labs Onesie | $7.99 |
| Test.allTheThings() T-Shirt (Red) | $15.99 |

Cheapest: Onesie ($7.99). Most expensive: Fleece Jacket ($49.99).
Sort options: Name (A to Z), Name (Z to A), Price (low to high), Price (high to low).

## Checkout overview
- Shows `Item total: $X`, `Tax: $Y` (8% of item total) and `Total: $Z` (item total + tax).

## Notes
- The cart badge (number on the cart icon) only appears when the cart has items.
- Cart contents are stored in the browser's local storage. Each test starts with a fresh browser context, so the cart starts empty.
- There is no real payment. Any first name, last name and postal code is accepted.
