import type { BuildingRecord } from './records'

// A search reads the names of thousands of buildings, the same ones for every query.
const plain = new Map<string, string>()
export function normalize(text: string) {
  let key = plain.get(text)
  if (key === undefined) plain.set(text, (key = simplify(text)))
  return key
}
function simplify(text: string) {
  return text
    .normalize('NFD')
    .toLowerCase()
    .replace(/\p{M}|['’]/gu, '')
    .replace(/\bsaint\b/g, 'st')
    .replace(/\bsydney\b/g, 'sidney')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

// Use the same spelling rules in the two area inventories and the offline map.
// Compare IDs before normalizing punctuation so part .2 never matches its parent.
export function featureFilter(query: string) {
  const raw = query.trim().toLowerCase()
  const byId = /^[wr]\d+(?:\.\d+)?$/.test(raw)
  const key = normalize(raw)
  return (id: string, labels: (string | undefined)[]) =>
    byId ? raw === id : !!key && labels.some((label) => !!label && normalize(label).includes(key))
}

export function searchBuildings(buildings: BuildingRecord[], query: string) {
  const id = query.trim().toLowerCase()
  if (/^[wr]\d+(?:\.\d+)?$/.test(id)) return buildings.filter((b) => b.id === id)
  const key = normalize(query)
  if (!key) return buildings
  const words = key.split(' ')
  // A partial match can span unrelated fields, e.g. Cambridge Central
  // Telephone Exchange on Post Office Terrace. Show the named shop first.
  const entrances: BuildingRecord[] = []
  const exact: BuildingRecord[] = []
  const partial: BuildingRecord[] = []
  const matchesEntrance = (a: { name: string; address?: string }) =>
    normalize(a.name) === key || normalize(a.address ?? '') === key
  for (const b of buildings) {
    const labels = [b.name, b.address, ...b.aliases, ...b.frontages.map((f) => f.address)]
    const text = normalize([...labels, b.tags.operator, b.tags.brand, b.tags.ref].join(' '))
    if (!words.every((word) => (/^\d/.test(word) ? text.split(' ').includes(word) : text.includes(word))))
      continue
    // A shop with the primary camera is omitted from approaches. Its sourced
    // frontage still outranks a neighbouring outline with the same mapped address.
    if (
      b.approaches.some(matchesEntrance) ||
      (b.model && b.frontages.some((f) => f.name === b.name && matchesEntrance(f)))
    )
      entrances.push(b)
    else if (labels.some((label) => label && normalize(label) === key)) exact.push(b)
    else partial.push(b)
  }
  return [...entrances, ...exact, ...partial]
}
