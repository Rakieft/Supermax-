import { expect, test } from '@playwright/test'

const routes = [
  '/',
  '/products',
  '/products/1',
  '/cart',
  '/checkout',
  '/login',
  '/register',
  '/order-confirmation',
  '/orders',
  '/orders/SM-000125',
  '/profile',
]

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
})

test('all public routes render without console errors', async ({ page }) => {
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  for (const route of routes) {
    await page.goto(route)
    await expect(page.locator('body')).toBeVisible()
  }

  expect(errors).toEqual([])
})

test('customer can add to cart, update quantity, checkout and see confirmation', async ({ page }) => {
  await page.goto('/products/1')
  await page.getByRole('button', { name: /Ajouter au panier/i }).first().click()
  await page.getByRole('link', { name: /Voir le panier/i }).click()

  await expect(page.getByRole('heading', { name: 'Panier' })).toBeVisible()
  await page.getByRole('button', { name: /Augmenter la quantite/i }).click()
  await page.getByRole('button', { name: /Diminuer la quantite/i }).click()
  await page.getByRole('link', { name: /Passer la commande/i }).click()

  await page.getByLabel('Prenom', { exact: true }).fill('Jean')
  await page.getByLabel('Nom', { exact: true }).fill('Baptiste')
  await page.getByLabel('Telephone', { exact: true }).fill('+509 0000-0000')
  await page.getByLabel('Email', { exact: true }).fill('jean@example.com')
  await page.getByLabel('Adresse', { exact: true }).fill('Delmas 33')
  await page.getByLabel('Commune', { exact: true }).fill('Port-au-Prince')
  await page.getByLabel('Zone', { exact: true }).fill('Ouest')
  await page.locator('form').getByRole('button', { name: /Confirmer la commande/i }).click()

  await expect(page.getByRole('heading', { name: /Commande confirmee/i })).toBeVisible()
})

test('cart empty state supports removing an item', async ({ page }) => {
  await page.goto('/products/2')
  await page.getByRole('button', { name: /Ajouter au panier/i }).first().click()
  await page.goto('/cart')
  await page.getByRole('button', { name: /Supprimer le produit/i }).click()
  await expect(page.getByRole('heading', { name: 'Votre panier est vide' })).toBeVisible()
})

test('mobile homepage renders navigation and search', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.getByRole('link', { name: /SuperMax accueil/i })).toBeVisible()
  await expect(page.getByRole('button', { name: /Ouvrir le menu/i })).toBeVisible()
  await expect(page.getByRole('textbox', { name: /Rechercher/i })).toBeVisible()
})
