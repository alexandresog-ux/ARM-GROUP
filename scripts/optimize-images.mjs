import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const IMAGES_DIR = join(process.cwd(), 'public', 'images')
const MAX_WIDTH = 1920
const QUALITY = 75
const THRESHOLD = 400 * 1024

const files = (await readdir(IMAGES_DIR)).filter((f) => f.endsWith('.webp'))

let saved = 0

for (const file of files) {
  const path = join(IMAGES_DIR, file)
  const before = (await stat(path)).size

  if (before < THRESHOLD) {
    console.log(`skip  ${file} (${(before / 1024).toFixed(0)} Ko)`)
    continue
  }

  const metadata = await sharp(path).metadata()
  const width = metadata.width ?? 0

  const pipeline = sharp(path)
  const resized = width > MAX_WIDTH ? pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true }) : pipeline

  const buffer = await resized.webp({ quality: QUALITY, effort: 5 }).toBuffer()
  const after = buffer.length

  if (after >= before) {
    console.log(`keep  ${file} (${(before / 1024).toFixed(0)} Ko, non compressible)`)
    continue
  }

  const { writeFile } = await import('node:fs/promises')
  await writeFile(path, buffer)
  saved += before - after
  console.log(
    `ok    ${file}: ${(before / 1024).toFixed(0)} Ko → ${(after / 1024).toFixed(0)} Ko`,
  )
}

console.log(`\nTotal économisé : ${(saved / (1024 * 1024)).toFixed(2)} Mo`)
