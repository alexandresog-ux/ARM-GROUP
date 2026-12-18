import { test, expect } from '@playwright/experimental-ct-react'
import { HeroImage } from '@/components/HeroImage'

test('masque l’image des lecteurs d’écran (aria-hidden)', async ({ mount }) => {
  const component = await mount(<HeroImage src="/images/arm-group-hero.webp" />)
  await expect(component).toHaveAttribute('aria-hidden', 'true')
})

test('rend une image en cover plein cadre', async ({ mount }) => {
  const component = await mount(<HeroImage src="/images/arm-group-hero.webp" />)
  const img = component.locator('img')
  await expect(img).toHaveAttribute('alt', '')
  await expect(img).toHaveClass(/object-cover/)
})
