import { test, expect } from '@playwright/experimental-ct-react'
import { Breadcrumb } from '@/components/Breadcrumb'

const items = [
  { label: 'Accueil', href: '/' },
  { label: 'Actualités', href: '/actualites' },
  { label: 'Titre de l’article' },
]

test('expose un fil d’Ariane accessible', async ({ mount }) => {
  const component = await mount(<Breadcrumb items={items} />)
  await expect(component).toHaveAttribute('aria-label', 'Fil d’Ariane')
  await expect(component.locator('li')).toHaveCount(3)
})

test('marque la dernière page avec aria-current', async ({ mount }) => {
  const component = await mount(<Breadcrumb items={items} />)
  await expect(component.locator('li').last()).toContainText('Titre de l’article')
  await expect(component.locator('[aria-current="page"]')).toHaveText(
    'Titre de l’article',
  )
})

test('linke les ancêtres et laisse le courant en texte', async ({ mount }) => {
  const component = await mount(<Breadcrumb items={items} />)
  await expect(component.locator('a[href="/actualites"]')).toHaveText('Actualités')
  await expect(component.locator('a')).toHaveCount(2)
})
