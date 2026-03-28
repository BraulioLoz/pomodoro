/**
 * Builds lightweight carousel previews under public/backgrounds/thumbs/
 * (max width 280px). Run: npm run generate:thumbs
 */
import sharp from 'sharp'
import { readdir, mkdir, stat } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const srcDir = path.join(root, 'public', 'backgrounds')
const outDir = path.join(srcDir, 'thumbs')
const MAX_WIDTH = 280

async function needsRegen(inputPath, outputPath) {
  try {
    const [inSt, outSt] = await Promise.all([stat(inputPath), stat(outputPath)])
    return inSt.mtimeMs > outSt.mtimeMs
  } catch {
    return true
  }
}

const entries = await readdir(srcDir, { withFileTypes: true })
const files = entries
  .filter((e) => e.isFile() && /\.(jpe?g|png)$/i.test(e.name))
  .map((e) => e.name)

if (files.length === 0) {
  console.warn('generate-thumbnails: no images in', srcDir)
  process.exit(0)
}

await mkdir(outDir, { recursive: true })

let built = 0
let skipped = 0

for (const file of files) {
  const inputPath = path.join(srcDir, file)
  const outputPath = path.join(outDir, file)

  if (!(await needsRegen(inputPath, outputPath))) {
    skipped++
    continue
  }

  const ext = path.extname(file).toLowerCase()
  let pipeline = sharp(inputPath).rotate().resize({
    width: MAX_WIDTH,
    withoutEnlargement: true,
  })

  if (ext === '.png') {
    await pipeline.png({ compressionLevel: 9 }).toFile(outputPath)
  } else {
    await pipeline.jpeg({ quality: 82, mozjpeg: true }).toFile(outputPath)
  }

  built++
  console.log('thumb:', file)
}

console.log(`generate-thumbnails: ${built} built, ${skipped} skipped`)
