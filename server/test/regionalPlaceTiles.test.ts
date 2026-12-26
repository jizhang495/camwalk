import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import * as T from 'three'
import { createServer } from 'vite'
import type { Marker } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { build, Kit } from '../../client/src/three/kit'
import { placeHomes, places, placeTrees, placeWays } from '../../client/src/three/regional/places'
import { studies } from '../../client/src/three/regional/streetStudies'

const three = path.join(import.meta.dirname, '../../client/src/three')
const address = (file: string) => pathToFileURL(path.join(three, file)).href
/** What Vite makes of `import.meta.glob` in some files: the names it finds, and whether they load on demand. */
async function globs(files: string[]) {
  const server = await createServer({
    configFile: false,
    root: path.join(three, '../..'),
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  })
  try {
    const found = new Map<string, { names: string[]; lazy: boolean }>()
    for (const file of files) {
      const { code } = (await server.transformRequest('/src/three/' + file, { ssr: true }))!
      const entries = [...code.matchAll(/"(\.\/[^"]+\.ts)": *(\(\) *=>)?/g)]
      found.set(address(file), { names: entries.map(([, name]) => name), lazy: entries.some((e) => e[2]) })
    }
    return found
  } finally {
    await server.close()
  }
}

// Load the district code as the game does. Vite supplies the file lists and Node the files. Vite
// would compile the whole client for this one test, and plan every street a second time.
// Reading them all still takes a while, so two tests share it.
let loaded: ReturnType<typeof load> | undefined
const game = () => (loaded ??= load())
async function load() {
  const found = await globs([
    'blocks/discovery.ts',
    'regional/placePainters.ts',
    'regional/places.ts',
    'regional/streetStudies.ts',
  ])
  // Outside Vite these two read their folders themselves.
  for (const [file, known] of [
    ['regional/places.ts', places],
    ['regional/streetStudies.ts', studies],
  ] as const) {
    const names = found.get(address(file))!.names.map((name) => name.split('/').at(-1)!.slice(0, -3))
    assert.deepEqual(names.sort(), [...known.keys()].sort(), file)
    found.delete(address(file))
  }
  const hooks = registerHooks({
    load(url, context, next) {
      const result = next(url, context),
        list = found.get(url)
      if (!list || !result.source) return result
      const { names, lazy } = list
      const files = names.map((name, i) => {
        const own = JSON.stringify(name)
        return own + (lazy ? `:()=>import(${own}).then((m)=>m.default)` : ':file' + i)
      })
      const imports = lazy ? [] : names.map((name, i) => `import file${i} from ${JSON.stringify(name)};`)
      const source = String(result.source).replace(
        /import\.meta\.glob(?:<[^(]*>)?\([^)]*\)/,
        () => `({${files.join()}})`
      )
      return { ...result, source: imports.join('') + source }
    },
  })
  try {
    const painting = await import('../../client/src/three/regional/placePainters')
    await Promise.all(painting.placePacks.map((pack) => pack.load()))
    return { ...painting, ...(await import('../../client/src/three/Region')) }
  } finally {
    hooks.deregister()
  }
}

/** Lets every painter do its work and keeps nothing of it. The Kit itself refuses only shaded faces on terrain. */
class Blank extends Kit {
  override tri(...args: Parameters<Kit['tri']>) {
    if (args[5]) super.tri(...args)
  }
  override box() {}
  override cyl() {}
  override rod() {}
  override ball() {}
  override sign() {}
  override mountSign() {}
  override convexGround() {}
  override groundWall() {}
}

test('Tiles draw every ground, street, home and tree of a place', async (t) => {
  const { painters, regionalDistricts, outerWood } = await game()
  const drawn = new Set<string>()
  const real = [...painters]
  t.after(() => real.forEach(([name, place]) => painters.set(name, place)))
  for (const [name, place] of real)
    painters.set(name, {
      id: name,
      paint: place.paint && (() => void drawn.add(name)),
      ribbon: place.ribbon && ((_, f) => void drawn.add(f.id)),
      homes: Object.fromEntries(Object.keys(place.homes ?? {}).map((id) => [id, () => void drawn.add(id)])),
    })
  const homes = new Map(region.buildings.map((f) => [f.id, f.points[0]]))
  const spots = [...places.values()].flatMap(({ bounds: b, homes: own = [], ways = [] }) => [
    ...(b ? [[(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]] : []),
    ...own.map((id) => homes.get(id)!),
    ...region.roads.filter((f) => ways.includes(f.id)).map((f) => f.points[0]),
  ])
  for (const district of regionalDistricts)
    if (spots.some(([x, z]) => district.near(x, z, 1))) district.paint(new Blank())
  const missing = [
    ...[...places].filter(([, { bounds }]) => bounds).map(([name]) => name),
    // The ground of a place can cover a way in one piece.
    ...[...placeWays].filter(([, name]) => painters.get(name)?.ribbon).map(([id]) => id),
    ...placeHomes.keys(),
  ].filter((id) => !drawn.has(id))
  assert.deepEqual(missing, [])

  const width = 100,
    planted = new Set<string>()
  for (const cell of new Set(placeTrees.map(({ point }) => point.map((v) => Math.floor(v / width)).join()))) {
    const [i, j] = cell.split(',').map(Number),
      trees: Marker[] = []
    outerWood(i, j, width, trees)
    for (const { id } of trees) planted.add(id)
  }
  assert.deepEqual(
    placeTrees.filter(({ id }) => !planted.has(id)),
    []
  )
})

test('The bounds of a place fit its painted ground', async (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  // Signs only need a canvas of some size here.
  const pen = new Proxy({} as Record<string, unknown>, {
    get: (_, key) => (key === 'measureText' ? () => ({ width: 100 }) : () => undefined),
    set: () => true,
  })
  const canvas = { width: 1, height: 1, getContext: () => pen }
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { createElement: () => canvas } })
  t.after(() => Reflect.deleteProperty(globalThis, 'document'))
  const loose: string[] = []
  for (const [name, { bounds }] of places) {
    if (!bounds) continue
    const { default: place } = await import(`../../client/src/three/regional/places/${name}.ts`)
    const { min, max } = new T.Box3().setFromObject(
      build((k) => {
        for (const _ of place.paint(k) ?? []) continue
      })
    )
    // A ground outside them appears late. Loose ones keep it in memory for too long.
    const gaps = [min.x - bounds[0], min.z - bounds[1], bounds[2] - max.x, bounds[3] - max.z]
    if (!gaps.every((gap) => gap >= 0 && gap < 4))
      loose.push(`${name} covers ${[min.x, min.z, max.x, max.z].map((v) => v.toFixed(1)).join(', ')}`)
  }
  assert.deepEqual(loose, [])
})

// Two finishes at one height flicker, e.g. the square w164348387 and the paths
// across it.
test('The outline of a square lies apart from the paths that cross it', async () => {
  const { regionalDistricts } = await game()
  const levels = new Map<number, Set<string>>()
  class Survey extends Kit {
    override tri(...[a, b, c, finish]: Parameters<Kit['tri']>) {
      const y = a[1]
      if (b[1] !== y || c[1] !== y || y >= 0 || y < -0.03) return
      if ([a, b, c].some(([x, , z]) => Math.hypot(x + 1960, z + 645) < 60))
        levels.set(y, (levels.get(y) ?? new Set()).add(finish))
    }
  }
  for (const district of regionalDistricts) if (district.near(-1960, -645, 60)) district.paint(new Survey())
  assert.deepEqual([...(levels.get(-0.027) ?? [])], ['flags:#e3dacc'])
  assert.ok(levels.get(-0.021)?.size, 'Paths cross the square')
})
