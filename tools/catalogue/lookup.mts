import { mkdir, writeFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'
import { buildingFootprints } from '../../client/src/geo/buildingFootprints'
import { featureFilter } from '../buildings/search'
import { address, loadCatalogue, models, output, roads, type Block, type Building } from './catalogue.mjs'
import { writeMap } from './map.mjs'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    find: { type: 'string' },
    category: { type: 'string' },
    batch: { type: 'string' },
    street: { type: 'string' },
    help: { type: 'boolean' },
  },
})
const usage = 'npm run districts -- [D01 | B005 | --category college | --find "Mill Road"]'
if (
  positionals.length + Object.keys(values).length > 1 ||
  Object.values(values).some((v) => typeof v === 'string' && !v.trim())
)
  throw Error(usage)
if (values.help) {
  console.log(usage)
} else if (values.batch !== undefined || values.street !== undefined) {
  // Existing street sheets and saved grid references still resolve by their old IDs.
  await import('../region/districts.mjs')
} else {
  const data = await loadCatalogue()
  const { districts, blocks, buildings, aliases, categories } = data
  const byBlock = new Map(blocks.map((b) => [b.id, b]))
  const line = (...fields: (string | number | undefined)[]) =>
    fields.map((value) => String(value ?? '').replace(/[\r\n\t]/g, ' ')).join('\t')
  const blockRow = (b: Block) =>
    line(b.district, b.id, b.category, b.name, Object.keys(b.buildings).length, b.review)
  const buildingRow = (b: Building) =>
    line(byBlock.get(b.block)!.district, b.block, b.id, b.uses.join('|'), b.name, b.source)
  const blockHeader = line('District', 'Block', 'Category', 'Name', 'Footprints', 'Review')
  const buildingHeader = line('District', 'Block', 'ID', 'Uses', 'Name', 'Source')
  const query = positionals[0]?.toUpperCase()
  const resolved = aliases[query] ?? query
  const district = districts.find((d) => d.id === resolved)
  const block = byBlock.get(resolved)
  if (values.category || district) {
    const category = values.category?.toLowerCase()
    if (category && !Object.hasOwn(categories, category))
      throw Error('Choose a category from ' + Object.keys(categories).join(', '))
    const matches = blocks.filter((b) => (district ? b.district === district.id : b.category === category))
    console.log([blockHeader, ...matches.map(blockRow)].join('\n'))
  } else if (block) {
    console.log(blockRow(block))
    console.log([buildingHeader, ...buildings.filter((b) => b.block === block.id).map(buildingRow)].join('\n'))
  } else if (values.find || query) {
    const raw = (values.find ?? positionals[0]).trim()
    const match = featureFilter(raw)
    const result: string[] = []
    const uid = raw.toUpperCase()
    for (const d of districts)
      if (d.id === uid || match(d.id, [d.name])) result.push(line(d.id, 'District', d.name))
    for (const b of blocks)
      if (b.id === (aliases[uid] ?? uid) || match(b.id, [b.name, b.group])) result.push(blockRow(b))
    const assigned = new Set<string>()
    for (const b of buildings) {
      assigned.add(b.id)
      const tags = b.feature?.tags ?? {}
      if (match(b.id, [b.name, tags.name, address(tags), ...(models.get(b.id)?.aliases ?? [])]))
        result.push(buildingRow(b))
    }
    // The driving perimeter excludes some existing scenery. Keep those IDs searchable.
    for (const { id, tags } of buildingFootprints.values()) {
      if (assigned.has(id)) continue
      const model = models.get(id)
      if (match(id, [tags.name, address(tags), model?.name, ...(model?.aliases ?? [])]))
        result.push(line('Outside study', id, model?.name || tags.name || address(tags)))
    }
    for (const { id, tags } of roads) {
      if (match(id, [tags.name, tags.ref])) result.push(line('Way', id, tags.highway, tags.name || tags.ref))
    }
    if (!result.length) throw Error('No matching district, block, building or way for ' + raw)
    console.log(result.join('\n'))
  } else {
    await mkdir(output, { recursive: true })
    const save = (file: string, body: string) => writeFile(new URL(file, output), body + '\n')
    const bounds = new Map(
      blocks.map(({ id, rings }) => {
        const xs = rings[0].map((p) => p[0]),
          zs = rings[0].map((p) => p[1])
        return [id, [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)]]
      })
    )
    const survey = buildings.filter((b) => b.source === 'survey')
    const outlines = buildings.flatMap(({ feature: f }) =>
      f ? [{ id: f.id, points: f.points, holes: f.holes }] : []
    )
    await save('blocks.tsv', [blockHeader, ...blocks.map(blockRow)].join('\n'))
    await save('buildings.tsv', [buildingHeader, ...buildings.map(buildingRow)].join('\n'))
    await save(
      'survey-ids.json',
      JSON.stringify(Object.fromEntries(survey.map((b) => [b.id, bounds.get(b.block)])))
    )
    await save('outlines.json', JSON.stringify(outlines))
    await writeMap(data)
    console.log(
      districts.length,
      'districts ·',
      blocks.length,
      'blocks ·',
      buildings.length,
      'footprints ·',
      outlines.length,
      'outlines'
    )
    console.log('test-results/districts/index.html · blocks.tsv · buildings.tsv')
    if (outlines.length < buildings.length)
      console.log('Optional survey outlines: see tools/catalogue/README.md')
  }
  console.log('© OpenStreetMap contributors · ODbL · https://www.openstreetmap.org/copyright')
}
