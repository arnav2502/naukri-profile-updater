import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

test('Update Naukri Resume Headline', async ({ page }) => {
  const email = process.env.NAUKRI_EMAIL;
  const password = process.env.NAUKRI_PASSWORD;

  if (!email || !password) {
    throw new Error('NAUKRI_EMAIL or NAUKRI_PASSWORD is missing in the .env file');
  }

  // Open Naukri
  await page.goto('https://www.naukri.com/', {
    waitUntil: 'domcontentloaded'
  });

  // Login
  await page.getByRole('link', { name: 'Login', exact: true }).click();

  await page.getByRole('textbox', {
    name: /Email ID \/ Username|Enter your active Email ID/i
  }).fill(email);

  await page.getByRole('textbox', {
    name: /Password|Enter your password/i
  }).fill(password);

  await page.getByRole('button', {
    name: 'Login',
    exact: true
  }).click();

  // Wait for login
  await page.waitForLoadState('networkidle');

  // Open profile
  await page.getByRole('link', {
    name: /View profile/i
  }).click();

  await page.waitForLoadState('networkidle');

  // Click Resume Headline edit button
  await page.locator('#lazyResumeHead').getByText('editOneTheme').click();

  // Resume headline textbox
  const headline = page.getByRole('textbox', {
    name: /Minimum 5 words/i
  });

  await expect(headline).toBeVisible();

  // Current text
  const current = (await headline.inputValue()).trim();

  console.log('Current:', current);

  let updated = current.endsWith('.')
    ? current.slice(0, -1)
    : current + '.';

  console.log('Updated:', updated);

  await headline.fill(updated);

  // Save
  await page.getByRole('button', {
    name: 'Save'
  }).click();

  // Wait for save
  await page.waitForTimeout(3000);

  console.log('Profile Updated Successfully');
});