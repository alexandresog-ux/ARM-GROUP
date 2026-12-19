import { existsSync, readFileSync, statSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { Article } from '../src/data/content'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const PUBLIC_DIR = resolve(ROOT, 'public')
const DEFAULT_AUTHOR = 'ARM GROUP'
const API_VERSION = '2025-01-01'
const CATEGORY_VALUES = new Set([
  'ARM GROUP',
  'ARM EXPRESS',
  'ARM HARVEST',
  'ARM ESTATE',
  'Innovation',
])

interface CliOptions {
  apply: boolean
  force: boolean
  help: boolean
}

interface ExistingCoverImage {
  _type?: string
  asset?: { _ref?: string }
  alt?: string
  [key: string]: unknown
}

type MigratedArticle = {
  _id: string
  _type: 'article'
  title: string
  slug: { _type: 'slug'; current: string }
  excerpt: string
  category: string
  publishedAt: string
  author: string
  coverImage: {
    _type: 'image'
    asset: { _type: 'reference'; _ref: string }
    alt: string
    [key: string]: unknown
  }
  body: Array<{
    _type: 'block'
    _key: string
    style: 'normal'
    markDefs: never[]
    children: Array<{
      _type: 'span'
      _key: string
      marks: never[]
      text: string
    }>
  }>
  seo: {
    metaTitle: string
    metaDescription: string
  }
}

interface ImagePlan {
  relativePath: string
  sourcePath: string
  exists: boolean
  size: number
  alt: string
}

export function parseArgs(argv: string[]): CliOptions {
  const allowed = new Set(['--dry-run', '--apply', '--force', '--help', '-h'])
  const unknown = argv.filter((arg) => !allowed.has(arg))

  if (unknown.length > 0) {
    throw new Error(`Arguments inconnus : ${unknown.join(', ')}`)
  }

  const apply = argv.includes('--apply')
  const force = argv.includes('--force')

  if (apply && argv.includes('--dry-run')) {
    throw new Error('--apply et --dry-run sont exclusifs.')
  }

  if (force && !apply) {
    throw new Error('--force nécessite --apply.')
  }

  return {
    apply,
    force,
    help: argv.includes('--help') || argv.includes('-h'),
  }
}

export function findBlockingArticleIds(ids: string[]): string[] {
  return ids.filter((id) => id.startsWith('article-'))
}

export function assertApplyAllowed(
  blockingIds: string[],
  force: boolean,
): void {
  if (blockingIds.length === 0 || force) return

  throw new Error(
    `--apply refusé : ${blockingIds.length} document(s) article-* existent déjà (${blockingIds.join(', ')}). Utilisez --force pour les remplacer explicitement.`,
  )
}

function loadEnvFile(filePath: string): void {
  if (!existsSync(filePath)) return

  const lines = readFileSync(filePath, 'utf8').split(/\r?\n/)

  for (const line of lines) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/)
    if (!match) continue

    const key = match[1]
    let value = match[2].trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    if (process.env[key] === undefined) {
      process.env[key] = value
    }
  }
}

async function loadArticles(): Promise<Article[]> {
  const moduleUrl = pathToFileURL(resolve(ROOT, 'src/data/content.ts')).href
  const contentModule = (await import(moduleUrl)) as { articles: Article[] }
  return contentModule.articles
}

function articleId(article: Article): string {
  return `article-${article.slug}`
}

function planImage(article: Article): ImagePlan {
  const relativePath = article.image.replace(/^\//, '')
  const sourcePath = resolve(PUBLIC_DIR, relativePath)
  const exists = existsSync(sourcePath)

  return {
    relativePath: `public/${relativePath}`,
    sourcePath,
    exists,
    size: exists ? statSync(sourcePath).size : 0,
    alt: article.title,
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`
}

function buildDocument(
  article: Article,
  coverImage: MigratedArticle['coverImage'],
): MigratedArticle {
  return {
    _id: articleId(article),
    _type: 'article',
    title: article.title,
    slug: { _type: 'slug', current: article.slug },
    excerpt: article.excerpt,
    category: article.category,
    publishedAt: `${article.isoDate}T00:00:00.000Z`,
    author: DEFAULT_AUTHOR,
    coverImage,
    body: article.content.map((paragraph, index) => ({
      _type: 'block',
      _key: `paragraph-${index + 1}`,
      style: 'normal',
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: `span-${index + 1}`,
          marks: [],
          text: paragraph,
        },
      ],
    })),
    seo: {
      metaTitle: article.title,
      metaDescription: article.excerpt,
    },
  }
}

function printHelp(): void {
  console.log(
    'Usage : node scripts/migrate-articles-to-sanity.ts [--dry-run | --apply [--force]]',
  )
  console.log('  --dry-run  Affiche le plan de migration (défaut).')
  console.log(
    '  --apply    Téléverse les images et écrit les 5 documents dans Sanity.',
  )
  console.log(
    '  --force    Autorise --apply à remplacer des documents article-* existants.',
  )
}

function printHeader(total: number): void {
  console.log('ARM GROUP — migration des articles vers Sanity')
  console.log('Mode : DRY-RUN (aucune écriture dans Sanity)')
  console.log('Source : src/data/content.ts')
  console.log(`Articles : ${total}`)
}

function printDryRun(article: Article, position: number, total: number): void {
  const image = planImage(article)
  const document = buildDocument(article, {
    _type: 'image',
    asset: { _type: 'reference', _ref: '<asset téléversé>' },
    alt: image.alt,
  })

  console.log('')
  console.log(`${position}/${total} — ${article.title}`)
  console.log('-'.repeat(72))
  console.log(`_id                 : ${document._id}`)
  console.log(`title               : ${document.title}`)
  console.log(`slug.current        : ${document.slug.current}`)
  console.log(`excerpt             : ${document.excerpt}`)
  console.log(`category            : ${document.category}`)
  console.log(
    `publishedAt         : ${document.publishedAt} (source : ${article.isoDate})`,
  )
  console.log(
    `author              : ${document.author} (valeur par défaut du schéma)`,
  )
  console.log(
    `body                : ${document.body.length} paragraphes Portable Text (style normal)`,
  )
  document.body.forEach((block, index) => {
    console.log(`  ${index + 1}. ${block.children[0].text}`)
  })
  console.log(
    `coverImage          : ${image.relativePath} (${formatBytes(image.size)}) → ${
      image.exists ? 'à téléverser' : 'FICHIER INTROUVABLE'
    }`,
  )
  console.log(`coverImage.alt      : ${image.alt}`)
  console.log(`seo.metaTitle       : ${document.seo.metaTitle}`)
  console.log(`seo.metaDescription : ${document.seo.metaDescription}`)
  console.log('seo.ogImage         : non migré (absent de la source)')

  if (!image.exists) {
    process.exitCode = 1
  }
}

function printDryRunSummary(articles: Article[]): void {
  const missing = articles.filter((article) => !planImage(article).exists)

  console.log('')
  console.log('Résumé dry-run :')
  console.log(
    `- ${articles.length} documents article avec _id déterministe article-<slug>`,
  )
  console.log(`- ${articles.length} images à téléverser depuis public/images/`)
  console.log('- Aucune écriture effectuée (dry-run par défaut)')
  if (missing.length > 0) {
    console.log(`- ${missing.length} image(s) introuvable(s) : ${missing.map((article) => article.slug).join(', ')}`)
  }
  console.log(
    '- Pour appliquer : node scripts/migrate-articles-to-sanity.ts --apply',
  )
}

async function applyMigration(
  articles: Article[],
  force: boolean,
): Promise<void> {
  loadEnvFile(resolve(ROOT, '.env.local'))
  loadEnvFile(resolve(ROOT, '.env'))

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
  const token = process.env.SANITY_API_WRITE_TOKEN

  if (!projectId || !dataset || !token) {
    throw new Error(
      'Variables requises pour --apply : NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_WRITE_TOKEN.',
    )
  }

  const { createClient } = await import('@sanity/client')
  const client = createClient({
    projectId,
    dataset,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || API_VERSION,
    token,
    useCdn: false,
  })

  console.log('')
  console.log(`Application sur ${projectId}/${dataset}`)

  const existingIds = await client.fetch<string[]>(
    '*[_type == "article" && defined(_id)]._id',
  )
  const blockingIds = findBlockingArticleIds(existingIds)
  assertApplyAllowed(blockingIds, force)

  if (blockingIds.length > 0) {
    console.log(
      `Garde-fou : ${blockingIds.length} document(s) article-* existant(s) (${blockingIds.join(', ')}) — remplacement forcé (--force).`,
    )
  } else {
    console.log('Garde-fou : aucun document article-* existant.')
  }

  let uploaded = 0
  let reused = 0

  for (const article of articles) {
    const id = articleId(article)
    const existing = await client.fetch<{ coverImage?: ExistingCoverImage } | null>(
      '*[_id == $id][0]{ coverImage }',
      { id },
    )

    let coverImage: MigratedArticle['coverImage']

    if (existing?.coverImage?.asset?._ref) {
      coverImage = {
        ...existing.coverImage,
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: existing.coverImage.asset._ref,
        },
        alt: article.title,
      }
      reused += 1
      console.log(
        `  image   : asset existant réutilisé (${existing.coverImage.asset._ref})`,
      )
    } else {
      const image = planImage(article)

      if (!image.exists) {
        throw new Error(`Image introuvable : ${image.sourcePath}`)
      }

      const asset = await client.assets.upload(
        'image',
        readFileSync(image.sourcePath),
        {
          filename: basename(image.sourcePath),
          label: article.title,
        },
      )

      coverImage = {
        _type: 'image',
        asset: { _type: 'reference', _ref: asset._id },
        alt: article.title,
      }
      uploaded += 1
      console.log(`  image   : téléversée (${asset._id})`)
    }

    const document = buildDocument(article, coverImage)
    await client.createOrReplace(document)
    console.log(`  document: createOrReplace(${document._id})`)
  }

  console.log('')
  console.log(
    `Résumé apply : ${articles.length} documents, ${uploaded} image(s) téléversée(s), ${reused} asset(s) réutilisé(s).`,
  )
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2))

  if (options.help) {
    printHelp()
    return
  }

  const articles = await loadArticles()
  const slugs = new Set(articles.map((article) => article.slug))

  if (slugs.size !== articles.length) {
    throw new Error('Slugs dupliqués dans src/data/content.ts.')
  }

  for (const article of articles) {
    if (!CATEGORY_VALUES.has(article.category)) {
      throw new Error(
        `Catégorie inconnue pour ${article.slug} : ${article.category}`,
      )
    }
  }

  if (options.apply) {
    await applyMigration(articles, options.force)
    return
  }

  printHeader(articles.length)
  articles.forEach((article, index) => {
    printDryRun(article, index + 1, articles.length)
  })
  printDryRunSummary(articles)
}

const isDirectRun =
  process.argv[1] !== undefined &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url

if (isDirectRun) {
  main().catch((error: unknown) => {
    console.error('')
    console.error(
      `Erreur : ${error instanceof Error ? error.message : String(error)}`,
    )
    process.exitCode = 1
  })
}
