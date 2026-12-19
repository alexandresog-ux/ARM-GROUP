import { test, expect } from '@playwright/experimental-ct-react'
import { Button } from '@/components/Button'

test('rend un bouton <button> avec le libellé', async ({ mount }) => {
  const component = await mount(<Button>Envoyer</Button>)
  await expect(component).toBeVisible()
  await expect(component).toHaveText('Envoyer')
  await expect(component).toHaveAttribute('type', 'button')
})

test('applique la classe de variante', async ({ mount }) => {
  const component = await mount(<Button variant="secondary">En savoir plus</Button>)
  await expect(component).toHaveClass(/btn-secondary/)
})

test('rend un lien <a> quand href est fourni', async ({ mount }) => {
  const component = await mount(
    <Button href="/contact" variant="primary">
      Nous contacter
    </Button>,
  )
  await expect(component).toHaveAttribute('href', '/contact')
  await expect(component).toHaveClass(/btn-primary/)
})

test('désactive le bouton', async ({ mount }) => {
  const component = await mount(<Button disabled>Valider</Button>)
  await expect(component).toBeDisabled()
})

test('affiche la flèche quand arrow est actif', async ({ mount }) => {
  const component = await mount(<Button arrow>Continuer</Button>)
  await expect(component.locator('svg')).toHaveCount(1)
})

test('applique la variante sombre (btn-dark)', async ({ mount }) => {
  const component = await mount(<Button variant="dark">Réessayer</Button>)
  await expect(component).toHaveClass(/btn-dark/)
  await expect(component).not.toHaveClass(/btn-primary/)
})
