import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { city, type Feature, type Vec2 } from '../../client/src/geo'
import context from '../../client/src/geo/mapContext.json'
import { decode, region } from '../../client/src/geo/region'
import { output, type Catalogue } from './catalogue.mjs'
import type { ProgressIndex } from './progress.mjs'
import { area } from './validate.mjs'

// Label anchors in map metres keep text inside concave districts.
const labels: Record<string, [Vec2, string]> = {
  D01: [[315, -146], '#feb99e'],
  D02: [[-2070, -1700], '#efd09b'],
  D03: [[-1670, -105], '#91c9c9'],
  D04: [[-2000, 1940], '#bbd6a1'],
  D05: [[-620, 2530], '#f0cf82'],
  D06: [[1360, 1640], '#dfb7a3'],
  D07: [[2110, -40], '#a9c9e9'],
  D08: [[3370, -2065], '#e8d986'],
  D09: [[2040, -3200], '#b8b2da'],
  D10: [[1630, -1800], '#9dd8bb'],
  D11: [[1155, -2760], '#94ccda'],
  D12: [[255, -1940], '#f3c1d0'],
  D13: [[-1140, -2605], '#c4ccee'],
}

function display(rings: Vec2[][]) {
  return rings.map((ring) => ring.map(([x, z]) => [+x.toFixed(4), +z.toFixed(4)]))
}

const outline = (feature: Feature) => [feature.points, ...(feature.holes ?? [])]
function road({ tags, points }: Feature) {
  const type = /^(motorway|trunk|primary|secondary|tertiary)(_link)?$/.test(tags.highway)
    ? 'road'
    : /^(residential|unclassified|living_street)$/.test(tags.highway)
      ? 'street'
      : 'service'
  return [type, tags.name ?? tags.ref ?? '', points]
}

// Use the same complementary road and water layers as the game map. The
// anonymous backdrop buildings have no reliable link to catalogue IDs.
function background() {
  const roads = [
    ...city.roads.map(road),
    ...region.roads.map(road),
    ...region.railways.map((f) => ['rail', f.tags.name ?? '', f.points]),
    ...city.rivers.map((f) => [f.tags.waterway === 'river' ? 'water' : 'stream', f.tags.name ?? '', f.points]),
  ]
  for (const [type, rows] of [
    ['road', context.major],
    ['street', context.streets],
    ['service', context.lanes],
    ['rail', context.railways],
  ] as const) {
    for (const row of rows) roads.push([type, '', decode(row)])
  }
  const water = [
    ...city.water.map(outline),
    ...region.water.map(outline),
    ...context.water.map((row) => row.split('.').map(decode)),
  ]
  const places = [...city.grass, ...region.grass]
    .filter((f) => f.tags.name)
    .map(({ tags, points }) => {
      const [sx, sy] = points.reduce(([x, y], [a, b]) => [x + a, y + b], [0, 0])
      return [tags.name, Math.round(sx / points.length), Math.round(sy / points.length)]
    })
  return { roads, water, places }
}

export async function writeMap(catalogue: Catalogue, progress: ProgressIndex) {
  const blocks = catalogue.blocks.map(
    ({ id, name, district, description, category, review, rings, buildings }) => {
      const footprints = Object.keys(buildings).length
      return {
        id,
        name,
        district,
        description,
        use: category,
        review,
        rings: display(rings),
        footprints,
        hectares: area(rings) / 10000,
      }
    }
  )
  const districts = catalogue.districts.map(({ id, name, description, rings }) => {
    const [pt, col] = labels[id]
    const { game, survey } = progress.totals.get(id)!
    const label = name.replace(' & ', ' &|').split('|')
    return {
      id,
      name,
      note: description,
      label,
      pt,
      col,
      rings: display(rings),
      footprints: game + survey,
      hectares: area(rings) / 10000,
    }
  })
  const records = catalogue.buildings.map(({ id, block, name, uses, feature, source, evidence }) => {
    const p = progress.byId.get(id)
    return [
      id,
      block,
      name,
      uses,
      source,
      evidence,
      feature ? outline(feature) : null,
      p && [p.dedicated, p.measured, p.siteRecord, p.evidence, p.assessment],
    ]
  })
  const data = {
    districts,
    blocks,
    records,
    coverage: Object.fromEntries(progress.totals),
    aliases: catalogue.aliases,
    uses: Object.fromEntries(Object.entries(catalogue.categories).map(([id, c]) => [id, [c.name, c.colour]])),
    ...background(),
  }
  const read = (path: string) => readFile(new URL(path, import.meta.url), 'utf8')
  const [template, script] = await Promise.all([read('./map.html'), read('./map.js')])
  // Keep survey text out of the HTML parser and avoid replacement tokens in place names.
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')
  const html = template.replace('/*JS*/', () => script).replace('/*JSON*/ null', () => json)
  await mkdir(output, { recursive: true })
  await writeFile(new URL('index.html', output), html)
}
