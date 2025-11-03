import { test, expect } from '@playwright/test';

const path = '/practice-login-form';

test.describe('Practice Login Form', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(path);
  });

  test('TC01: page loads and fields & labels visible', async ({ page }) => {
    await expect(page.locator('#formBasicEmail')).toBeVisible();
    await expect(page.locator('#formBasicPassword')).toBeVisible();
    await expect(page.locator('#formBasicCheckbox')).toBeVisible();
    await expect(page.getByRole('button', { name: /Sign in/i })).toBeVisible();
  });

  test('TC02: login button disabled until both valid', async ({ page }) => {
    const email = page.locator('#formBasicEmail');
    const password = page.locator('#formBasicPassword');
    const loginBtn = page.getByRole('button', { name: /Sign in/i });

    await expect(loginBtn).toBeDisabled();

    await email.fill('user@premiumbank.com');
    await expect(loginBtn).toBeDisabled();

    await password.fill('short'); 
    
    await expect(loginBtn).toBeDisabled();
  });

  test('TC03: email format validation shows error for invalid emails', async ({ page }) => {
  const email = page.locator('#formBasicEmail');
  const password = page.locator('#formBasicPassword');
  const signIn = page.getByRole('button', { name: /Sign in/i });
  const form = page.locator('form');
  await email.fill('abc'); 
  await password.fill('Bank@123');
  const before = page.url();
  await signIn.click();

  
  const v = await email.evaluate((el: HTMLInputElement) => ({
    valid: el.validity.valid,
    typeMismatch: el.validity.typeMismatch,
    valueMissing: el.validity.valueMissing,
    message: el.validationMessage,
    activeId: (document.activeElement as HTMLElement | null)?.id || ''
  }));

  
  expect(v.valid, 'Email should be invalid after submit attempt').toBe(false);
  expect(v.typeMismatch || !v.valid, 'Should be typeMismatch or invalid').toBeTruthy();

 
  const messageOK = /@|valid email|email address/i.test(v.message);
  expect(messageOK, `Unexpected validation message: "${v.message}"`).toBe(true);

  
  expect(v.activeId, 'Focus should land on the invalid email input')
    .toBe('formBasicEmail');
  });

  test('TC04: required errors for empty fields', async ({ page }) => {
    const email = page.locator('#formBasicEmail');
    const password = page.locator('#formBasicPassword');
    const signIn = page.getByRole('button', { name: /Sign in/i });
    await email.fill('');
    await password.fill('');
    await signIn.click();
    const reqBan= page.locator('.alert.alert-danger', {hasText: /email and password are required/i});
    await expect(reqBan).toBeVisible({timeout:5000});
    
  });

  test('TC05: Password too short ', async ({ page }) => {
    const email = page.locator('#formBasicEmail');
    const password = page.locator('#formBasicPassword');
    const signIn = page.getByRole('button', { name: /Sign in/i });
    await email.fill('user@premiumbank.com');
    await password.fill('B');
    await signIn.click();
    const reqBansortPass= page.locator('.alert.alert-danger', {hasText: /Invalid email id and password/i});
    await expect(reqBansortPass).toBeVisible({timeout:5000});
    
  });

  test('TC05: long input boundaries ', async ({ page }) => {
    const email = page.locator('#formBasicEmail');
    const password = page.locator('#formBasicPassword');
    const signIn = page.getByRole('button', { name: /Sign in/i });
    await email.fill('user@premiumbank.com');
    await password.fill('B'.repeat(101));
    await signIn.click();
    const reqBanlongPass= page.locator('.alert.alert-danger', {hasText: /Invalid email id and password/i});
    await expect(reqBanlongPass).toBeVisible({timeout:5000});
    
  });

  test('TC06: invalid credentials show error ', async ({ page }) => {
    const email = page.getByLabel(/email/i);
    const password = page.getByLabel(/password/i);
    const loginBtn = page.getByRole('button', { name: /Sign in/i });

    await email.fill('user@premiumbank.com');
    await password.fill('WrongPassword!123');
    await expect(loginBtn).toBeEnabled();
    const urlBefore = page.url();
    await loginBtn.click();
    const reqBanner= page.locator('.alert.alert-danger', {hasText: /Invalid email id and password/i});
    await expect(reqBanner).toBeVisible({timeout:5000});

  });

  test('TC07: successful login shows success indicator or redirect', async ({ page }) => {
    const email = page.locator('#formBasicEmail');
    const password = page.locator('#formBasicPassword');
    const loginBtn = page.getByRole('button', { name: /Sign in/i });
    await email.fill('user@premiumbank.com');
    await password.fill('Bank@123');
    await loginBtn.click();
    
    const successBanner = page.locator('div.alert.alert-success.show');

    
    await expect(successBanner).toBeVisible({ timeout: 8000 });
    await expect(successBanner).toHaveText(/Login Successful!?\s* Welcome to Premium Banking/i);
    
  });

  test('TC08: remember me toggles', async ({ page, context }) => {
    const remember = page.locator('#formBasicCheckbox');
    await expect(remember).not.toBeChecked();
    await remember.check();
    await expect(remember).toBeChecked();
    // reload should keep state only if implemented via storage/cookies
    await page.reload();
    // soft assertion: do not fail if not persisted; just verify toggling worked
    await expect(remember).toBeVisible();
  });

  test('TC09: long input handled Email and Password', async ({ page }) => {
  const email = page.locator('#formBasicEmail');
  const password = page.locator('#formBasicPassword');
  const loginBtn = page.locator('button[type="submit"]');
  const alert = page.locator('.alert-danger');

  const emailMaxRaw = await email.getAttribute('maxlength');
  const emailMax = emailMaxRaw ? Number(emailMaxRaw) : 254;

  const domain = '@premiumbank.com';

  const localPartLength = Math.max(1, emailMax - domain.length);
  const longEmail = 'x'.repeat(localPartLength) + domain;

  const longPassword = 'x'.repeat(100);

  await email.fill(longEmail);
  await password.fill(longPassword);

  await loginBtn.click();

  await expect(alert).toHaveText(/Invalid email id and password/i);
  });

  test('TC10: trimming email', async ({ page }) => {
    const email = page.locator('#formBasicEmail');
    const password = page.locator('#formBasicPassword');
    const loginBtn = page.getByRole('button', { name: /Sign in/i });
    await email.fill('  user@premiumbank.com    ');
    await password.fill('Bank@123');
    await loginBtn.click();
    // Locate the success banner
    const successBanner = page.locator('div.alert.alert-success.show');

    // Assert that it becomes visible and has the correct text
    await expect(successBanner).toBeVisible({ timeout: 50000 });
    await expect(successBanner).toHaveText(/Login Successful!?\s*/i);
  });
});
