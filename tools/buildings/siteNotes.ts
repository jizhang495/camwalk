/** Read contributor notes without loading the city, its models or any images. */
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { viewKey, type Match } from '../catalogue/photos.mjs'

const ratings = {
  exterior: ['basic', 'detailed', 'verified'],
  interior: ['none', 'partial', 'accessible'],
  materials: ['default', 'customised', 'verified'],
  priority: ['ordinary', 'destination', 'landmark'],
} as const

export type Assessment = { [K in keyof typeof ratings]?: (typeof ratings)[K][number] }
export type Frontage = { name: string; source: string; windows?: string; address?: string }
export type Photo = { url: string; photographer?: string; date?: string; description?: string }
export type SiteNotes = {
  assessment?: Assessment
  frontages?: Frontage[]
  references?: Photo[]
  photoViews?: string[]
  issues?: string[]
  lastVerified?: string
}

export function parseAssessment(value: unknown): Assessment | undefined {
  if (value === undefined) return
  assert(value && typeof value === 'object' && !Array.isArray(value), 'Expected a building assessment')
  const entries = Object.entries(value)
  assert(entries.length, 'Empty building assessment')
  for (const [key, rating] of entries) {
    assert(Object.hasOwn(ratings, key), 'Unexpected assessment field ' + key)
    const options: readonly string[] = ratings[key as keyof Assessment]
    assert(options.includes(rating), 'Invalid assessment for ' + key)
  }
  return value as Assessment
}

export function validSource(url: string) {
  const source = new URL(url)
  return ['https:', 'http:'].includes(source.protocol) && !source.username && !source.password
}

function nonempty(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function validDate(date: string) {
  return (
    nonempty(date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date
  )
}

// A contributor can describe a single building without replacing any map or survey fields.
export function parseSiteNotes(text: string): SiteNotes {
  const notes: SiteNotes = JSON.parse(text)
  const allowed = ['assessment', 'frontages', 'references', 'photoViews', 'issues', 'lastVerified']
  assert(
    Object.keys(notes).every((field) => allowed.includes(field)),
    'Unexpected building field'
  )
  const assessment = parseAssessment(notes.assessment)
  if (notes.photoViews !== undefined) {
    const links = notes.photoViews
    assert(
      Array.isArray(links) && links.length && links.every((id) => typeof id === 'string' && viewKey.test(id)),
      'Invalid photo view'
    )
    assert.equal(new Set(links).size, links.length, 'Duplicate photo view')
  }
  // A photo or a partial assessment need not identify a tenant.
  if (notes.frontages !== undefined || (!notes.photoViews && !assessment))
    assert(Array.isArray(notes.frontages) && notes.frontages.length, 'Include at least one sourced frontage')
  for (const f of notes.frontages ?? []) {
    assert(
      Object.keys(f).every((field) => ['name', 'source', 'windows', 'address'].includes(field)),
      'Unexpected frontage field'
    )
    assert(
      nonempty(f.name) && nonempty(f.source) && validSource(f.source),
      'Invalid frontage name or source URL'
    )
    if (f.windows !== undefined) assert(nonempty(f.windows), 'Invalid window description')
    if (f.address !== undefined) assert(nonempty(f.address), 'Invalid frontage address')
  }
  if (notes.references !== undefined) {
    assert(Array.isArray(notes.references), 'Expected an array of photographic references')
    for (const photo of notes.references) {
      assert(
        Object.keys(photo).every((key) => ['url', 'photographer', 'date', 'description'].includes(key)),
        'Unexpected photograph field'
      )
      assert(nonempty(photo.url) && validSource(photo.url), 'Invalid photograph URL')
      if (photo.photographer !== undefined) assert(nonempty(photo.photographer), 'Invalid photographer')
      if (photo.description !== undefined) assert(nonempty(photo.description), 'Invalid photograph description')
      if (photo.date !== undefined)
        assert(validDate(photo.date), 'Expected a real photograph date (YYYY-MM-DD)')
    }
  }
  if (notes.issues !== undefined)
    assert(Array.isArray(notes.issues) && notes.issues.every(nonempty), 'Invalid issues')
  if (notes.lastVerified !== undefined)
    assert(validDate(notes.lastVerified), 'Expected a real verification date (YYYY-MM-DD)')
  if (assessment?.exterior === 'verified' || assessment?.materials === 'verified')
    assert(
      notes.lastVerified && (notes.references?.length || notes.photoViews?.length),
      'Verified ratings need a lastVerified date and a photograph or linked view'
    )
  return notes
}

export type EvidenceLevel = 'missing' | 'sourced' | 'camera-matched'

export function siteEvidence(id: string, site: SiteNotes | undefined, photos: Map<string, Match>) {
  const views = (site?.photoViews ?? []).map((ref) => {
    const match = photos.get(ref)
    assert(match && match.view.targets.includes(id), 'Missing or misassigned photo ' + ref + ' for ' + id)
    return match
  })
  // Supporting citations can reuse a frame. Controls and rejected angles do not establish a match.
  const matched = views.some(
    ({ view }) =>
      view.camera &&
      view.role !== 'support' &&
      view.role !== 'context' &&
      !['Excluded', 'Walking control', 'Zoom control'].includes(view.status ?? '')
  )
  const assessment = site?.assessment
  if (assessment?.exterior === 'verified' || assessment?.materials === 'verified')
    assert(matched || site?.references?.length, id + ' needs a photograph or a matched view for verification')
  const sourced = views.length || site?.frontages?.length || site?.references?.length
  const level: EvidenceLevel = matched ? 'camera-matched' : sourced ? 'sourced' : 'missing'
  return { views, level }
}

export async function readSiteNotes(): Promise<Map<string, SiteNotes>> {
  const sitesDir = new URL('./sites/', import.meta.url)
  const notes = new Map<string, SiteNotes>()
  for (const filename of await readdir(sitesDir)) {
    if (!filename.endsWith('.json')) continue
    const id = filename.slice(0, -5)
    try {
      notes.set(id, parseSiteNotes(await readFile(new URL(filename, sitesDir), 'utf8')))
    } catch (error) {
      throw new Error(filename + ': ' + error)
    }
  }
  return notes
}
