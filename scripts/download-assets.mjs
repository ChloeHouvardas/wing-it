/**
 * Downloads bird audio and images from iNaturalist (no API key required).
 * Run once: node scripts/download-assets.mjs
 */

import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const AUDIO_DIR = path.join(ROOT, 'public', 'audio')
const IMAGE_DIR = path.join(ROOT, 'public', 'images')

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Scientific names used to query iNaturalist
const BIRDS = [
  { id: 'american-robin',           scientificName: 'Turdus migratorius' },
  { id: 'black-capped-chickadee',   scientificName: 'Poecile atricapillus' },
  { id: 'canada-goose',             scientificName: 'Branta canadensis' },
  { id: 'common-loon',              scientificName: 'Gavia immer' },
  { id: 'bald-eagle',               scientificName: 'Haliaeetus leucocephalus' },
  { id: 'downy-woodpecker',         scientificName: 'Dryobates pubescens' },
  { id: 'blue-jay',                 scientificName: 'Cyanocitta cristata' },
  { id: 'dark-eyed-junco',          scientificName: 'Junco hyemalis' },
  { id: 'ruby-throated-hummingbird',scientificName: 'Archilochus colubris' },
  { id: 'cedar-waxwing',            scientificName: 'Bombycilla cedrorum' },
  { id: 'american-goldfinch',       scientificName: 'Spinus tristis' },
  { id: 'white-breasted-nuthatch',  scientificName: 'Sitta carolinensis' },
  { id: 'song-sparrow',             scientificName: 'Melospiza melodia' },
  { id: 'red-winged-blackbird',     scientificName: 'Agelaius phoeniceus' },
  { id: 'great-blue-heron',         scientificName: 'Ardea herodias' },
  { id: 'killdeer',                 scientificName: 'Charadrius vociferus' },
  { id: 'northern-cardinal',        scientificName: 'Cardinalis cardinalis' },
  { id: 'pileated-woodpecker',      scientificName: 'Dryocopus pileatus' },
  { id: 'barn-swallow',             scientificName: 'Hirundo rustica' },
  { id: 'common-raven',             scientificName: 'Corvus corax' },
]

const HEADERS = { 'User-Agent': 'WingItApp/1.0 (educational bird quiz)' }

async function getJson(url) {
  const res = await fetch(url, { headers: HEADERS })
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`)
  return res.json()
}

async function downloadBinary(url, destPath) {
  const res = await fetch(url, { headers: HEADERS })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await writeFile(destPath, buf)
  return buf.length
}

/** Get the best photo URL for a species from iNaturalist taxa */
async function getPhotoUrl(scientificName) {
  const q = encodeURIComponent(scientificName)
  const data = await getJson(
    `https://api.inaturalist.org/v1/taxa?q=${q}&rank=species&per_page=3`
  )
  // Find the exact species match
  const taxon = data.results.find(
    (t) => t.name.toLowerCase() === scientificName.toLowerCase()
  ) || data.results[0]
  if (!taxon) throw new Error('Species not found')
  const url = taxon.default_photo?.medium_url
  if (!url) throw new Error('No photo available')
  return url
}

/** Get the best audio URL from iNaturalist observations */
async function getAudioUrl(scientificName) {
  const q = encodeURIComponent(scientificName)
  const data = await getJson(
    `https://api.inaturalist.org/v1/observations?taxon_name=${q}&sounds=true&per_page=5&order_by=votes&quality_grade=research`
  )
  for (const obs of data.results) {
    const sound = obs.sounds?.[0]
    if (sound?.file_url) return sound.file_url
  }
  throw new Error('No audio observations found')
}

function extFromUrl(url) {
  const base = url.split('?')[0]
  const ext = base.split('.').pop().toLowerCase()
  return ['mp3', 'ogg', 'wav', 'm4a', 'flac'].includes(ext) ? ext : 'mp3'
}

async function main() {
  await mkdir(AUDIO_DIR, { recursive: true })
  await mkdir(IMAGE_DIR, { recursive: true })

  const audioMap = {}
  const imageMap = {}
  let audioFailed = 0
  let imageFailed = 0

  for (const bird of BIRDS) {
    console.log(`\n[${bird.id}]`)

    // ── Image ──────────────────────────────────────────────
    const imageDest = path.join(IMAGE_DIR, `${bird.id}.jpg`)
    if (existsSync(imageDest)) {
      console.log(`  image  ✓ cached`)
      imageMap[bird.id] = `/images/${bird.id}.jpg`
    } else {
      try {
        await sleep(300)
        const photoUrl = await getPhotoUrl(bird.scientificName)
        console.log(`  image  ↓ ${photoUrl.slice(0, 70)}`)
        await sleep(200)
        const bytes = await downloadBinary(photoUrl, imageDest)
        console.log(`  image  ✓ ${(bytes / 1024).toFixed(0)} KB`)
        imageMap[bird.id] = `/images/${bird.id}.jpg`
      } catch (e) {
        console.log(`  image  ✗ ${e.message}`)
        imageFailed++
        imageMap[bird.id] = null
      }
    }

    // ── Audio ──────────────────────────────────────────────
    // Check for any pre-existing audio file with any extension
    const existingAudio = ['ogg', 'mp3', 'wav', 'm4a'].find((ext) =>
      existsSync(path.join(AUDIO_DIR, `${bird.id}.${ext}`))
    )
    if (existingAudio) {
      console.log(`  audio  ✓ cached`)
      audioMap[bird.id] = `/audio/${bird.id}.${existingAudio}`
    } else {
      try {
        await sleep(300)
        const audioUrl = await getAudioUrl(bird.scientificName)
        const ext = extFromUrl(audioUrl)
        const audioDest = path.join(AUDIO_DIR, `${bird.id}.${ext}`)
        console.log(`  audio  ↓ ${audioUrl.slice(0, 70)}`)
        await sleep(200)
        const bytes = await downloadBinary(audioUrl, audioDest)
        console.log(`  audio  ✓ ${(bytes / 1024).toFixed(0)} KB (.${ext})`)
        audioMap[bird.id] = `/audio/${bird.id}.${ext}`
      } catch (e) {
        console.log(`  audio  ✗ ${e.message}`)
        audioFailed++
        audioMap[bird.id] = null
      }
    }
  }

  // ── Print summary ───────────────────────────────────────
  console.log('\n\n── Final results ─────────────────────────────────')
  for (const bird of BIRDS) {
    const a = audioMap[bird.id] ?? 'FAILED'
    const i = imageMap[bird.id] ?? 'FAILED'
    console.log(`  ${bird.id}`)
    console.log(`    audio: ${a}`)
    console.log(`    image: ${i}`)
  }
  console.log(`\nAudio failures: ${audioFailed}  Image failures: ${imageFailed}`)
  if (audioFailed === 0 && imageFailed === 0) {
    console.log('\nAll assets downloaded successfully!')
    console.log('Now update src/data/birds.js with local paths.')
  }
}

main().catch(console.error)
