import { readFile } from 'node:fs/promises'
import { city, project, type Feature, type Vec2 } from '../../client/src/geo'
import { buildingFootprints, buildingId } from '../../client/src/geo/buildingFootprints'
import { region } from '../../client/src/geo/region'
import { views } from '../blocks/views'

export const output = new URL('../../test-results/districts/', import.meta.url)
type District = { id: string; name: string; description: string; rings: Vec2[][] }
type Properties = {
  name: string
  category: string
  buildings: Record<string, string[]>
  photoViews?: string[]
  description?: string
  group?: string
  review?: string
  aliases?: string[]
  surveyNames?: Record<string, string>
  evidence?: Record<string, string>
}
export type Block = Properties & { id: string; district: string; rings: Vec2[][] }
export type Building = {
  id: string
  name: string
  block: string
  uses: string[]
  evidence?: string
  feature?: Feature
  source: 'game' | 'survey'
}
export type Catalogue = {
  categories: Record<string, { name: string; colour: string }>
  districts: District[]
  blocks: Block[]
  buildings: Building[]
  aliases: Record<string, string>
}

type Polygon<T> = {
  id: string
  properties: T
  geometry: { type: 'Polygon'; coordinates: Vec2[][] }
}
const json = async (url: URL) => JSON.parse(await readFile(url, 'utf8'))
async function polygons<T>(file: string): Promise<Polygon<T>[]> {
  const collection = await json(new URL(file, import.meta.url))
  if (collection.type !== 'FeatureCollection' || !collection.features?.length) throw Error('Invalid ' + file)
  return collection.features
}
async function readBlocks() {
  const districts = await polygons<{ name: string; description: string }>('districts.geojson')
  const groups = await Promise.all(
    districts.map(async ({ id }) => {
      if (!/^D\d{2}$/.test(id)) throw Error('Invalid district ID ' + id)
      return { district: id, features: await polygons<Properties>('blocks/' + id + '.geojson') }
    })
  )
  return { districts, groups }
}

// The detailed model review needs only the index. Never import the catalogue in the game.
export async function buildingOwners() {
  const { groups } = await readBlocks()
  const owners = new Map<string, { district: string; block: string }>()
  for (const { district, features } of groups)
    for (const { id, properties } of features)
      for (const uid of Object.keys(properties.buildings)) owners.set(uid, { district, block: id })
  return owners
}

function rings({ id, geometry }: Polygon<unknown>) {
  if (geometry.type !== 'Polygon' || !geometry.coordinates.length) throw Error('Expected one polygon for ' + id)
  return geometry.coordinates.map((ring) => {
    if (ring.length < 4 || ring[0][0] !== ring.at(-1)![0] || ring[0][1] !== ring.at(-1)![1])
      throw Error('Open ring in ' + id)
    return ring.map(([lon, lat]) => {
      if (!Number.isFinite(lon) || !Number.isFinite(lat)) throw Error('Invalid position in ' + id)
      return project(lat, lon)
    })
  })
}

export function address(tags: Feature['tags']) {
  return [tags['addr:housename'], tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ')
}
export const roads = [...city.roads, ...region.roads]
export const models = new Map(views.map((v) => [v.id, v]))

async function surveyOutlines() {
  try {
    const rows: Feature[] = await json(new URL('survey.json', output))
    return new Map(rows.map((row) => [row.id, row]))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return new Map<string, Feature>()
    throw error
  }
}

export async function loadCatalogue(withSurvey = true): Promise<Catalogue> {
  const { districts: areas, groups } = await readBlocks()
  const categories: Catalogue['categories'] = await json(new URL('categories.json', import.meta.url))
  const districts = areas.map((area) => ({ ...area.properties, id: area.id, rings: rings(area) }))
  const aliases: Record<string, string> = Object.create(null)
  const blocks: Block[] = [],
    buildings: Building[] = []
  const survey = withSurvey ? await surveyOutlines() : new Map<string, Feature>()
  const assigned = new Set<string>()
  const known = new Set(districts.map((d) => d.id))
  if (known.size !== districts.length) throw Error('Duplicate district ID')
  for (const { district, features } of groups) {
    for (const item of features) {
      const { id, properties: p } = item
      for (const key of [id, ...(p.aliases ?? [])]) {
        if (!/^[A-Z]\d{3}(-[A-Z]?\d+)*$/.test(key) || known.has(key))
          throw Error('Invalid or duplicate block ID ' + key)
        known.add(key)
        if (key !== id) aliases[key] = id
      }
      if (!p.name || !Object.hasOwn(categories, p.category))
        throw Error('Missing name or invalid category for ' + id)
      blocks.push({ ...p, id, district, rings: rings(item) })
      for (const uid of [...Object.keys(p.evidence ?? {}), ...Object.keys(p.surveyNames ?? {})])
        if (!Object.hasOwn(p.buildings, uid)) throw Error('Orphaned metadata for ' + uid + ' in ' + id)
      for (const [uid, uses] of Object.entries(p.buildings)) {
        if (!buildingId.test(uid) || assigned.has(uid))
          throw Error('Invalid or duplicate footprint ' + uid + ' in ' + id)
        if (
          !Array.isArray(uses) ||
          new Set(uses).size !== uses.length ||
          uses.some((use) => !Object.hasOwn(categories, use))
        )
          throw Error('Invalid uses for ' + uid + ' in ' + id)
        assigned.add(uid)
        const game = buildingFootprints.get(uid)
        const feature = game ?? survey.get(uid)
        const tags = feature?.tags ?? {}
        const name = models.get(uid)?.name || p.surveyNames?.[uid] || tags.name || address(tags)
        buildings.push({
          id: uid,
          block: id,
          uses,
          feature,
          name,
          source: game ? 'game' : 'survey',
          evidence: p.evidence?.[uid],
        })
      }
    }
  }
  return { categories, districts, blocks, buildings, aliases }
}
