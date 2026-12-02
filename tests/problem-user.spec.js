// Tugas 2: skenario yang sama dijalankan untuk standard_user dan problem_user.
// Login lewat loginPage (bukan fixture loggedIn) karena user-nya berganti-ganti.
import { test, expect, PASSWORD } from './fixtures.js';

const pengguna = [
  { user: 'standard_user', diharapkanGagal: false },
  { user: 'problem_user', diharapkanGagal: true },
];

for (const { user, diharapkanGagal } of pengguna) {
  test.describe(`skenario belanja sebagai ${user}`, () => {
    test.beforeEach(async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
    });

    test(`urutkan harga dari termurah (${user})`, async ({ inventoryPage }) => {
      // BUG-01: pada problem_user pengurutan tidak mengubah urutan produk.
      test.fail(diharapkanGagal, 'BUG-01: sort lohi tidak berfungsi untuk problem_user');
      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      expect(harga).toEqual([...harga].sort((a, b) => a - b));
    });

    test(`isi form checkout sampai Overview (${user})`, async ({
      page, inventoryPage, cartPage, checkoutPage,
    }) => {
      // BUG-02: pada problem_user input Last Name tidak terisi sehingga form ditolak.
      test.fail(diharapkanGagal, 'BUG-02: form checkout problem_user tidak bisa dilanjutkan');
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation({
        firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
      });
      await expect(page).toHaveURL(/checkout-step-two\.html/);
      await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    });
  });
}
