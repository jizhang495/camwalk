import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { streetClear } from '../../client/src/three/streetPlan'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { poundShrubs, poundWalls, wallOf } from '../../client/src/three/regional/castlePoundPlan'

type P = [number, number, number]
const ids = [
  'w146205315',
  'w192248560',
  'w147549440',
  'w147549442',
  'w147549445',
  'w147549438',
  'w146196551',
  'w146196548',
  'w147984440',
  'w192248561',
  'w147984446',
  'w147984445',
  'w147984448',
  'w147984444',
  'w146196556',
  'w146196553',
]
const signs: Record<string, string[]> = {
  w146205315: [...'劍橋華人基督教會', 'Cambridge Chinese Christian Church', '剑桥华人基督教会', 'Est. 1997 成立'],
  w146196551: ['EVE WALDRON DESIGN', 'INTERIORS', 'EVE WALDRON DESIGN', 'POUND HILL'],
}
const load = async (id: string) => (await import(`../../client/src/three/blocks/${id}.ts`)).default as BuildingDetail

/** Record a model in map coordinates. Every frame here turns about Y only. */
function survey(model: BuildingDetail, faults: string[]) {
  const site = region.buildings.find((f) => f.id === model.id)!
  const k = new Kit('building'),
    roofs: P[][] = [],
    texts: string[] = []
  let frame = { x: 0, y: 0, z: 0, yaw: 0 },
    triangles = 0
  const place = ([x, y, z]: P): P => {
    const c = Math.cos(frame.yaw),
      s = Math.sin(frame.yaw)
    return [frame.x + x * c + z * s, frame.y + y, frame.z - x * s + z * c]
  }
  const sound = (what: string, ...n: number[]) => {
    if (!n.every(Number.isFinite)) faults.push(`${model.id} ${what} ${n}`)
  }
  k.at = (x, y, z, yaw, paint) => {
    const parent = frame,
      [u, v, w] = place([x, y, z])
    frame = { x: u, y: v, z: w, yaw: parent.yaw + yaw }
    paint()
    frame = parent
  }
  k.tri = (a, b, c, finish) => {
    triangles++
    sound(finish, ...a, ...b, ...c)
    const ring = [a, b, c].map((p) => place(p as P))
    if (/^(slate|asphalt|pantile|metal|#30333a)/.test(finish)) roofs.push(ring)
  }
  k.box = (x, y, z, w, h, d, finish) => {
    triangles += 12
    sound(finish, x, y, z, w, h, d)
    if (!(Math.min(w, h, d) > 0)) faults.push(`${model.id} ${finish} ${[x, y, z, w, h, d]}`)
  }
  k.cyl = (x, y, z, _t, _b, h, c, sides = 12) => (sound(c, x, y, z, h), void (triangles += sides * 4))
  k.rod = (x, y, z, X, Y, Z, _r, c, sides = 8) => (sound(c, x, y, z, X, Y, Z), void (triangles += sides * 4))
  k.ball = () => void (triangles += 80)
  k.sign = (_x, _y, _z, _w, _h, text) => void texts.push(text)
  if (model.mass!(k, site) !== true) faults.push(`${model.id} has no mass`)
  return { site, roofs, texts, triangles }
}
const onPlot = (x: number, z: number, ring: Vec2[]) =>
  ring.reduce((odd, [ax, az], i) => {
    const [bx, bz] = ring[(i + 1) % ring.length]
    return az > z !== bz > z && x < ax + ((bx - ax) * (z - az)) / (bz - az) ? !odd : odd
  }, false)
const within = (x: number, z: number, [a, b, c]: P[]) => {
  const turn = (p: P, q: P) => (q[0] - p[0]) * (z - p[2]) - (q[2] - p[2]) * (x - p[0])
  const [r, s, t] = [turn(a, b), turn(b, c), turn(c, a)]
  return (r <= 1e-6 && s <= 1e-6 && t <= 1e-6) || (r >= -1e-6 && s >= -1e-6 && t >= -1e-6)
}

test('The buildings round Pound Hill are roofed from wall to wall', async () => {
  const faults: string[] = []
  for (const id of ids) {
    const model = await load(id),
      { site, roofs, texts, triangles } = survey(model, faults)
    if (!existsSync(new URL(`../../tools/buildings/sites/${id}.json`, import.meta.url))) faults.push(id + ' has no record')
    const xs = site.points.map((p) => p[0]),
      zs = site.points.map((p) => p[1])
    let plot = 0
    const bare: string[] = []
    for (let x = Math.min(...xs) + 0.1; x < Math.max(...xs); x += 0.4)
      for (let z = Math.min(...zs) + 0.1; z < Math.max(...zs); z += 0.4) {
        if (!onPlot(x, z, site.points)) continue
        plot++
        if (!roofs.some((ring) => within(x, z, ring))) bare.push(`${x.toFixed(1)},${z.toFixed(1)}`)
      }
    // The mapped porch of the iron hall is wider than the real one.
    if (bare.length / plot > (id === 'w192248560' ? 0.12 : 0.015)) faults.push(`${id} bare ${(bare.length / plot).toFixed(3)}: ${bare.slice(0, 12).join(' ')}`)
    if (triangles > 25000) faults.push(`${id} has ${triangles} triangles`)
    if (texts.join('|') !== (signs[id] ?? []).join('|')) faults.push(`${id} signs ${texts}`)
    const [x, z] = model.view
    if (!streetClear(x, z, 0.45)) faults.push(`${id} view`)
  }
  assert.deepEqual(faults, [])
})

test('A walker meets the porches and steps round Pound Hill and passes beside them', () => {
  const door = wallOf('w146205315', 2, 7)!,
    iron = wallOf('w192248560', 0, 8)!
  const faults: string[] = []
  const check = (what: string, [x, z]: Vec2, open: boolean, r = 0.3) => {
    if (streetClear(x, z, r) !== open) faults.push(`${what} is ${open ? 'closed' : 'open'} at ${x.toFixed(1)}, ${z.toFixed(1)}`)
  }
  check('step of the mission', door(2.1, 0.5), false)
  check('pier of the mission', door(3.5, 0.5), false)
  check('pavement before the mission', door(2.1, 1.6), true)
  check('porch of the iron hall', iron(4.1, 0.6), false)
  check('forecourt left of the porch', iron(2.6, 0.7), true)
  check('forecourt right of the porch', iron(5.6, 0.7), true)
  for (const { part, id, line } of poundWalls)
    line.slice(1).forEach(([x, z], i) => check(`wall ${part} ${id} ${i}`, [(x + line[i][0]) / 2, (z + line[i][1]) / 2], false))
  check('gap before the iron hall', [-336.9, -838.9], true)
  check('gap before Nos. 1 and 2', [-351.5, -810.9], true)
  for (const { at } of poundShrubs.filter((b) => b.h > 1.5)) check('shrub', at, false)
  assert.deepEqual(faults, [])
})
