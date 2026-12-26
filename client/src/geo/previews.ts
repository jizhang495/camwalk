import { destinations, exteriorEntrances, viewpoints } from './walkingRoute'
import { regionalApproaches, regionalCourtViews, regionalStreetViews } from './regionalApproaches'
import type { Vec2 } from './index'

// These cameras also set map pins, arrival headings and survey exclusions.
// New cameras work without an image. Only the landmarks below get a preview.
type Shot = { name: string; pos: Vec2; view: Vec2; pitch: number }
export const streetViews: Shot[] = [
  ...viewpoints,
  { name: 'King’s Parade', pos: destinations.parade, view: [-3, -124], pitch: 0.14 },
  { name: 'King’s College Chapel', pos: destinations.chapel, view: [-30, -101], pitch: 0.32 },
  { name: 'Pembroke College Old Court', pos: destinations.court, view: [142, 247], pitch: 0.16 },
  { name: 'Market Square', pos: destinations.market, view: [108.7, -152.44], pitch: 0.05 },
  {
    name: 'Scudamore’s Mill Lane Punting Station',
    pos: destinations.dock,
    view: [-107.8, 274.2],
    pitch: -0.02,
  },
  { name: 'King’s College Bridge', pos: destinations.bridge, view: [-93, -13], pitch: 0.13 },
  ...regionalCourtViews,
  ...regionalStreetViews,
]

// The order here is also the order for tools/atlas/render.mjs --street.
// Select a specific stop rather than inferring an image from a shared entrance.
export const landmarkNames = [
  'King’s Parade',
  'King’s College Chapel',
  'Market Square',
  'Cambridge Guildhall',
  'Great St Mary’s',
  'Senate House',
  'Corpus Clock',
  'St Bene’t’s Church',
  'The Eagle',
  'Old Cavendish Laboratory',
  'Museum of Zoology',
  'Museum of Archaeology and Anthropology',
  'Sedgwick Museum of Earth Sciences',
  'Pembroke College Old Court',
  'Peterhouse',
  'Queens’ College Old Gate',
  'King’s College Bridge',
  'Scudamore’s Mill Lane Punting Station',
  'Clare College · Old Court',
  'Trinity Great Gate',
  'Wren Library',
  'St John’s College Great Gate',
  'Bridge of Sighs',
  'Round Church',
  'Kettle’s Yard',
  'Cambridge University Library',
  'Fitzwilliam Museum',
  'Cambridge University Botanic Garden',
  'Cambridge Railway Station',
  'Cambridge Central Mosque',
  'Norfolk Building, St Edmund’s College',
]
export const landmarkViews = landmarkNames.flatMap((name) => {
  const shot = streetViews.find((s) => s.name === name) ?? regionalApproaches.find((s) => s.name === name)
  if (!shot) return []
  const src = '/atlas/views/' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.webp'
  return [{ ...shot, src }]
})

export function streetPreview(name: string) {
  const shot = landmarkViews.find((s) => s.name === name)
  if (!shot) return
  const gate = exteriorEntrances.get(name)
  return { src: shot.src, subject: gate ?? name, label: gate ? 'Exterior preview' : 'Street preview' }
}
