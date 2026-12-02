# pw-saucedemo

![Playwright Tests](https://github.com/secreetz45/pw-saucedemo-6304240043/actions/workflows/playwright.yml/badge.svg)

Test E2E untuk [Swag Labs](https://www.saucedemo.com) memakai Playwright, Page Object Model, dan GitHub Actions.

## Menjalankan di lokal

```bash
npm ci
npx playwright install
npx playwright test                    # semua browser
npx playwright test --project=chromium # satu browser
npx playwright show-report
```

Password dibaca dari `SAUCE_PASSWORD` (di CI dari GitHub Secret); jika kosong dipakai `secret_sauce`.

## Struktur folder

```
.github/workflows/playwright.yml   workflow CI (matrix chromium, firefox, webkit)
pages/                             page object: Login, Inventory, Cart, Checkout
tests/fixtures.js                  custom fixture (page object + loggedIn)
tests/01-login-pertama.spec.js     test pertama (Arrange-Act-Assert)
tests/login.spec.js                login data-driven
tests/checkout.spec.js             belanja & checkout
tests/keranjang-urut.spec.js       hapus dari keranjang & pengurutan (Tugas 1)
tests/problem-user.spec.js         temuan bug problem_user (Tugas 2)
playwright.config.js               konfigurasi
```
