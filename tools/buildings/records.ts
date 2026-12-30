/** Build the offline inventory from the same files as the game. No network or WebGL required. */
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { city, type Feature, type Vec2 } from '../../client/src/geo'
import { blockFile, buildingFootprints, buildingUrl } from '../../client/src/geo/buildingFootprints'
import { region } from '../../client/src/geo/region'
import { regionalHeight } from '../../client/src/geo/regionalHeights'
import heights from '../../client/src/geo/heights.json'
import { views } from '../blocks/views'
import { buildingOwners } from '../catalogue/catalogue.mjs'
import { photoIndex } from '../catalogue/photos.mjs'
import { landmarks } from '../../client/src/geo/walkingRoute'
import { streetPreview } from '../../client/src/geo/previews'
import { nearest } from '../../client/src/three/streetPlan'
import { normalize } from './search'
import {
  readSiteNotes,
  siteEvidence,
  validSource,
  type Assessment,
  type Frontage,
  type Photo,
} from './siteNotes'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
export { normalize, searchBuildings } from './search'
export { parseSiteNotes, type Frontage } from './siteNotes'

const blockDir = new URL('../../client/src/three/blocks/', import.meta.url)
const sources = {
  osm: {
    url: city.source,
    regionalUrl: 'https://download.geofabrik.de/europe/united-kingdom/england/cambridgeshire.html',
    attribution: city.attribution,
    copyright: city.copyright,
    license: city.license,
  },
  lidar: {
    urls: [
      'https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178',
      'https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc',
    ],
    attribution: '© Environment Agency copyright and/or database right 2022. All rights reserved.',
    license: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/',
    flown: '2019-12-11', // Confirmed within the central profile crop only.
    regionalComposite: '2022 composite, local flight date unverified',
    method: 'tools/heights/README.md',
  },
}

type Block = {
  path: string
  pos: Vec2
  view: Vec2
  pitch: number
  connected: boolean
  wall: string | null
  roof: string | null
  eaves: number | null
}
type RoofGrid = { origin: Vec2; width: number; height: number; offsetsDmBase64: string }
export type BuildingRecord = Feature & {
  regional: boolean
  holes: Vec2[][]
  district: string
  blockId?: string
  name: string
  address: string | null
  aliases: string[]
  osmUrl: string
  survey: { eaves: number; ridge: number; roof: RoofGrid | null; eaveEdge?: 0 | 1 } | null
  model: Block | null
  references: string[]
  photos?: Photo[]
  assessment?: Assessment
  confidence: {
    footprint: 'mapped'
    address: 'mapped' | 'unknown'
    height: 'survey estimate' | 'mapped' | 'unknown'
    facade: 'documented' | 'model only' | 'unknown'
  }
  frontages: Frontage[]
  approaches: { name: string; address?: string; image?: string; pos: Vec2; view: Vec2; pitch: number }[]
  issues: string[]
  lastVerified: string | null
}

// Preserve the one-metre roof profile, including its map origin. A missing profile
// is distinct from the absence of a survey and from a model's own eave override.
function survey(id: string, row?: (number | string)[]): BuildingRecord['survey'] {
  if (!row) return null
  const [low, high, x, z, width, data] = row
  assert(typeof low === 'number' && typeof high === 'number' && low > 0 && high >= low, id + ' heights')
  let roof: RoofGrid | null = null
  if (row.length !== 2) {
    assert(
      row.length === 6 &&
        typeof x === 'number' &&
        typeof z === 'number' &&
        typeof width === 'number' &&
        Number.isInteger(width) &&
        width > 1 &&
        typeof data === 'string',
      id + ' grid format'
    )
    const samples = Buffer.from(data, 'base64')
    const height = samples.length / width
    assert(
      samples.toString('base64') === data &&
        Number.isInteger(height) &&
        height > 1 &&
        samples.every((v) => v <= high - low),
      id + ' invalid roof grid'
    )
    roof = { origin: [x, z], width, height, offsetsDmBase64: data }
  }
  return { eaves: low / 10, ridge: high / 10, roof }
}

async function readModel(site: (typeof views)[number]) {
  const path = site.id + '.ts'
  const url = new URL(path, blockDir)
  const { default: m }: { default: BuildingDetail } = await import(url.href)
  const [x, z, u, v, y] = m.view
  const pitch = +Math.atan2(y - 1.68, Math.hypot(x - u, z - v)).toFixed(4)
  const stale = 'Stale block view ' + path + ' — run npm run blocks -- --write'
  assert.deepEqual(
    [m.id, m.name, [x, z], [u, v], pitch],
    [site.id, site.name, site.pos, site.view, site.pitch],
    stale
  )
  assert.equal(m.partOf, 'partOf' in site ? site.partOf : undefined, stale)
  const aliases: string[] = site.aliases
  for (const alias of m.aliases ?? []) assert(aliases.includes(alias), stale)
  const model: Block = {
    path: 'client/src/three/blocks/' + path,
    pos: [x, z],
    view: [u, v],
    pitch,
    connected: site.connected,
    wall: m.wall ?? null,
    roof: m.roof ?? null,
    eaves: m.eaves ?? null,
  }
  // Only the building's own comments count as references. A shared helper
  // can refer to different streets, and a reference isn't a verification.
  const comments = (await readFile(url, 'utf8'))
    .split(/\r?\n/)
    .filter((line) => line.trimStart().startsWith('//'))
  const references = comments
    .flatMap((line) => line.match(/https?:\/\/[^\s<>"`]+/g) ?? [])
    .map((s) => s.replace(/[.,;]$/, ''))
  assert(references.every(validSource), 'Invalid model reference ' + path)
  return { model, references, name: m.name, aliases }
}

export async function loadCatalogue({ includeRegion = false } = {}) {
  const owners = await buildingOwners()
  const photographs = photoIndex()
  const surveys = new Map(Object.entries(heights))
  const files = (await readdir(blockDir)).filter(blockFile)
  assert.deepEqual(files.sort(), views.map((v) => v.id + '.ts').sort(), 'Run npm run blocks -- --write')
  const notes = await readSiteNotes()
  for (const id of notes.keys()) assert(buildingFootprints.has(id), 'Unmapped building ' + id + '.json')
  for (const id of [...surveys.keys(), ...views.map((v) => v.id)])
    assert(buildingFootprints.has(id), 'Unmapped ID ' + id)
  // Bound peak memory when importing thousands of models and reading their source.
  const blocks = new Map<string, Awaited<ReturnType<typeof readModel>>>()
  const batchSize = 64
  for (let i = 0; i < views.length; i += batchSize) {
    const batch = views.slice(i, i + batchSize)
    const models = await Promise.all(batch.map(readModel))
    batch.forEach(({ id }, index) => blocks.set(id, models[index]))
  }
  // A contextual photo alone does not establish a model or named frontage.
  const outer = region.buildings.filter(
    ({ id }) => includeRegion || blocks.has(id) || notes.get(id)?.frontages?.length
  )
  const buildings = [...city.buildings, ...outer].map((b, index): BuildingRecord => {
    const { id, tags, points, holes = [] } = b
    assert(
      [points, ...holes].every(
        (ring) => ring.length >= 3 && ring.every((p) => p.length === 2 && p.every(Number.isFinite))
      ),
      id + ' invalid footprint'
    )
    const owner = owners.get(id)
    const block = blocks.get(id)
    const evidence = notes.get(id)
    const frontages = evidence?.frontages ?? []
    // A trading name can occur more than once. Only attach an individual
    // approach when the camera actually targets this footprint.
    const approaches = frontages.flatMap(({ name, address }) => {
      const shot = landmarks.find(
        (v) =>
          v.name !== block?.name &&
          [v.name, ...v.aliases].some((a) => normalize(a) === normalize(name)) &&
          points.some((a, i) => nearest(v.view[0], v.view[1], a, points[(i + 1) % points.length]) < 1.5)
      )
      if (!shot) return []
      const { pos, view, pitch } = shot
      return [{ name, address, image: streetPreview(shot.name)?.src, pos, view, pitch }]
    })
    const photos = evidence?.references?.slice() ?? []
    for (const { photo, view } of siteEvidence(id, evidence, photographs).views) {
      if (!photos.some((p) => p.url === photo.url))
        photos.push({
          url: photo.url,
          photographer: photo.photographer,
          date: photo.date,
          description: view.name,
        })
    }
    const references = [
      ...new Set([
        ...(block?.references ?? []),
        ...frontages.map((f) => f.source),
        ...photos.map((p) => p.url),
      ]),
    ]
    const address =
      [tags['addr:housename'], tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ') || null
    const name = block?.name ?? tags.name ?? (frontages.map((f) => f.name).join(' · ') || address || id)
    const aliases = [
      ...new Set(
        [tags.name, ...(block?.aliases ?? []), ...frontages.map((f) => f.name)].filter((a) => a && a !== name)
      ),
    ]
    const local = index >= city.buildings.length ? regionalHeight(id) : undefined
    const measured = local ? { ...local, roof: null } : survey(id, surveys.get(id))
    return {
      id,
      name,
      address,
      aliases,
      tags,
      points,
      holes,
      district: owner?.district ?? 'Outside study',
      blockId: owner?.block,
      regional: index >= city.buildings.length,
      osmUrl: buildingUrl(id),
      survey: measured,
      model: block?.model ?? null,
      references,
      photos: photos.length ? photos : undefined,
      assessment: evidence?.assessment,
      frontages,
      approaches,
      confidence: {
        footprint: 'mapped',
        address: address ? 'mapped' : 'unknown',
        height: measured ? 'survey estimate' : tags.height ? 'mapped' : 'unknown',
        // A reference can be a rejected angle, or only show the approach.
        facade:
          block?.references.length || frontages.length || evidence?.references?.length
            ? 'documented'
            : block
              ? 'model only'
              : 'unknown',
      },
      lastVerified: evidence?.lastVerified ?? null,
      issues: evidence?.issues ?? [],
    }
  })
  return { version: 1, projection: city.projection, sources, buildings }
}
