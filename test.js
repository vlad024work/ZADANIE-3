const { test, expect } = require('@playwright/test');

test('Проверка футера на сайте only.digital', async ({ page }) => {
  // Открываем главную страницу
  await page.goto('https://only.digital/');

  // Проверяем наличие футера
  const footer = await page.locator('footer');
  await expect(footer).toBeVisible();

  // Проверяем наличие элементов в футере
  await expect(footer.locator('text=© 2014 - 2025')).toBeVisible();
  await expect(footer.locator('text=hello@only.digital')).toBeVisible();
  await expect(footer.locator('text=+7 (495) 740 99 79')).toBeVisible();
  await expect(footer.locator('text=telegram for contact')).toBeVisible();
  await expect(footer.locator('text=Start a project')).toBeVisible();
});
