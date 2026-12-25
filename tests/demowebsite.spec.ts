import { test, expect, type Page } from '@playwright/test';

const baseUrl = 'https://demowebshop.tricentis.com/';
const password = '123456';
const email = `nancytest+${Date.now()}@gmail.com`;

async function register(page: Page) {
  await page.goto(baseUrl);
  await page.getByRole('link', { name: 'Register' }).click();
  await page.locator('#gender-female').check();
  await page.locator('#FirstName').fill('Nancy');
  await page.locator('#LastName').fill('Joseph');
  await page.locator('#Email').fill(email);
  await page.locator('#Password').fill(password);
  await page.locator('#ConfirmPassword').fill(password);
  await page.locator('#register-button').click();
}

async function login(page: Page) {
  await register(page);
  const logoutLink = page.getByRole('link', { name: 'Log out' });
  if (await logoutLink.isVisible()) {
    await logoutLink.click();
  }
  await page.goto(baseUrl);
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#Email').fill(email);
  await page.locator('#Password').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
}

async function addLaptopToCart(page: Page) {
  await page.locator('#small-searchterms').fill('14.1-inch Laptop');
  await page.locator('input[value="Search"]').click();
  await expect(page.getByRole('heading', { name: '14.1-inch Laptop' })).toBeVisible();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.waitForTimeout(4000);
  await page.locator('a.ico-cart').first().click();
  await expect(page.locator('.cart-item-row').filter({ hasText: '14.1-inch Laptop' })).toBeVisible();
  await page.waitForTimeout(6000);
}

test('Test 1 - Register', async ({ page }) => {
  await register(page);

  await expect(
    page.getByText('Your registration completed')
  ).toBeVisible();
});

test('Test 2 - Login', async ({ page }) => {
  await login(page);
});

test('Test 3 - Add product to cart', async ({ page }) => {
  await login(page);
  await addLaptopToCart(page);
});

test('Test 4 - Remove product from cart', async ({ page }) => {
  await login(page);
  await addLaptopToCart(page);

  await page.locator('input[name="removefromcart"]').check();
  await page.getByRole('button', { name: 'Update shopping cart' }).click();
  await expect(page.getByText('Your Shopping Cart is empty!')).toBeVisible();
});

test('Test 5 - Logout', async ({ page }) => {
  await login(page);
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
});
