import { expect, test } from '@playwright/test'

test('登录页可访问并渲染', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#app')).not.toBeEmpty()
  await expect(page).toHaveTitle(/Pets Community/)
})

test('演示账号可登录进入首页', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: '登录' }).click()
  await expect(page).toHaveURL(/dashboard/)
})
