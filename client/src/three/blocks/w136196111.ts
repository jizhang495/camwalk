import { wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans } from '../regional/homeBlockPlan'
import { coat, face, flat, panel, shaded, sheet, soldiers } from '../regional/homeFinish'
import { paintWall, type Hole } from '../regional/homeFronts'
import { sheetSign } from '../regional/kingStreetEast'
import type { P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Arbury Fast-Fit, 33-35 Histon Road. The hall behind is described in
// regional/streets/w4076093.ts. This file draws its shaped brick front.
//
// Front, signs, shutter and windows: Stephen Craven, 27 April 2024, measured against the
// houses beside it. https://www.geograph.org.uk/photo/7796845
// Still trading under the name in October 2025:
// https://uk.trustpilot.com/review/fast-fit.co.uk/location/arbury-cambridge
// It was once a corn merchant's store: https://www.geograph.org.uk/photo/842978
// Eaves and ridge: Environment Agency 1 m height survey, 11 December 2019.
// Estimated: the side and rear walls, and the roof covering.
const wall = coat('brick:#6e4026:#967358:1'),
  weathered = shaded(wall, 0.57),
  dark = coat('brick:#4e3427:#755b46:1').tint,
  concrete = 'castConcrete:#988365',
  steel = 'metal:#8d9694',
  rail = 'enamel:#2d3030'

const base = 4.93
function parapet(k: Kit, width: number) {
  const steps = [
    [0, 2.35, 6.2],
    [2.35, 2.8, 6.5],
    [4.25, 6, 7.65],
    [6, width / 2, 8.1],
  ]
  // The upright course follows the coping round both concave returns.
  const head = (u: number, U: number, y: number, Y: number) =>
    soldiers(
      k,
      [
        [u, y - 0.21, 0.045],
        [U, Y - 0.21, 0.045],
        [U, Y, 0.045],
        [u, y, 0.045],
      ],
      weathered,
      0.21,
      u,
      U
    )
  const slab = (u: number, U: number, top: number) => {
    k.box((u + U) / 2, (base + top) / 2, -0.15, U - u, top - base, 0.36, wall.tint)
    panel(k, u, U, base, top - 0.21, 0.045, wall, 0, 1, 0.52)
    head(u, U, top, top)
    k.box((u + U) / 2, top + 0.03, -0.13, U - u + 0.04, 0.09, 0.48, dark)
  }
  for (const [u, U, top] of steps) {
    slab(u, U, top)
    slab(width - U, width - u, top)
  }
  // The concave sweep on each side, in five chords below a coping.
  const sweep = (t: number): [number, number] => {
    const a = (t * Math.PI) / 2
    return [2.8 + 1.45 * Math.sin(a), 6.5 + 0.85 * (1 - Math.cos(a))]
  }
  for (const side of [0, 1])
    for (let i = 0; i < 5; i++) {
      const pair = [sweep(i / 5), sweep((i + 1) / 5)].map(([u, y]) => [side ? width - u : u, y])
      const [[u, y], [U, Y]] = side ? pair.reverse() : pair
      const ring: [number, number][] = [
        [u, base],
        [U, base],
        [U, Y - 0.21],
        [u, y - 0.21],
      ]
      const at = (z: number) => ring.map(([a, b]): P3 => [a, b, z])
      face(k, at(0.045), wall, ring, [1, 1, 0.52, 0.52])
      head(u, U, y, Y)
      ring[2][1] = Y
      ring[3][1] = y
      face(k, at(-0.33).reverse(), wall, ring.slice().reverse())
      const long = Math.hypot(U - u, Y - y) + 0.03
      k.box(
        (u + U) / 2,
        (y + Y) / 2 + 0.03,
        -0.13,
        long,
        0.09,
        0.48,
        'castConcrete:#685940',
        0,
        0,
        Math.atan2(Y - y, U - u)
      )
    }
}

// About 75 mm between the folds. Turn the shared 200 mm ribs across
// the shutter so the two shoulders filter together as they recede.
function shutter(k: Kit, { x, w, low, top, deep }: Hole) {
  const l = x - w / 2,
    r = x + w / 2,
    z = -deep,
    h = top - low,
    slats = { ...flat('ribbedMetal:#9ca7a5'), turn: Math.PI / 2, scale: 0.2 / 0.075 }
  panel(k, l, r, low, top - 0.52, z + 0.02, slats)
  panel(k, l, r, top - 0.52, top, z + 0.02, slats, 0, 1, 0.45)
  for (const u of [l + 0.05, r - 0.05]) k.box(u, low + h / 2, z + 0.074, 0.096, h, 0.12, rail)
  k.box(x, low + 0.04, z + 0.054, w, 0.08, 0.059, steel)
  k.box(x, top + 0.22, -0.068, w + 0.32, 0.44, 0.32, concrete)
  k.box(x, top - 0.055, z / 2, w, 0.11, deep, rail)
  const door = r - 0.97
  for (const u of [door - 0.415, door + 0.415]) k.box(u, low + 1.04, z + 0.056, 0.062, 2.08, 0.058, steel)
  k.box(door, low + 2.055, z + 0.056, 0.87, 0.06, 0.056, rail)
  k.box(door - 0.34, low + 1.03, z + 0.107, 0.08, 0.31, 0.065, '#383b36')
  k.box(door - 0.28, low + 1.09, z + 0.164, 0.19, 0.038, 0.05, 'enamel:#bea25d')
}

function steelWindow(k: Kit, { x, w, low, top, deep }: Hole, patched: boolean) {
  const l = x - w / 2,
    h = top - low,
    z = -deep,
    panes = ['glass:#575b5a', 'glass:#5b6461', 'glass:#83938e', 'glass:#424b4c'],
    frame = 'enamel:#dedbcf'
  for (let row = 0; row < 6; row++) {
    const y = low + (h * row) / 6
    for (let j = 0; j < 3; j++) {
      const u = l + (j * w) / 3
      const tint =
        patched && row < 2 ? ['#aaa495', '#d2ccb9', '#c1c1ae'][(j + row) % 3] : panes[(j + row * 3) % 4]
      sheet(k, u, u + w / 3, y, y + h / 6, z, tint)
    }
  }
  for (let j = 0; j <= 3; j++) k.box(l + (j * w) / 3, low + h / 2, z + 0.025, 0.024, h, 0.054, frame)
  for (let j = 0; j <= 6; j++) k.box(x, low + (j * h) / 6, z + 0.02, w, 0.024, 0.044, frame)
  k.box(x, top + 0.05, 0, w + 0.13, 0.1, 0.135, concrete)
  k.box(x, low - 0.018, -0.023, w + 0.07, 0.05, 0.225, rail)
}

// Draw the dated lettering as type. No copies of logos, product art,
// phone numbers or short-lived offers on the smaller service boards.
function signs(k: Kit) {
  k.box(9.1, 5.82, 0.079, 7.68, 1.26, 0.12, '#e1d9c7')
  sheetSign(k, [9.1, 5.82, 0.15], 7.57, 1.16, 140, (ctx, w, h) => {
    ctx.scale(w / 1024, h / 160)
    ctx.fillStyle = '#eba32a'
    ctx.fillRect(0, 0, 1024, 160)
    ctx.textAlign = 'center'
    ctx.font = '900 108px Georgia,serif'
    ctx.lineWidth = 9
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#fff8e9'
    ctx.fillStyle = '#a12232'
    ctx.strokeText('ARBURY FAST-FIT', 512, 93, 966)
    ctx.fillText('ARBURY FAST-FIT', 512, 93, 966)
    ctx.fillStyle = '#312324'
    ctx.fillRect(27, 106, 970, 2)
    ctx.font = '700 47px Arial,sans-serif'
    ctx.fillText('TYRES–EXHAUSTS–BATTERIES', 512, 149, 947)
  })
  for (const u of [5.56, 12.62]) {
    k.box(u, 6.56, 0.14, 0.078, 0.13, 0.29, rail)
    k.box(u, 6.61, 0.29, 0.41, 0.17, 0.12, rail, 0.45)
  }
  const paper = '#eee6d4',
    navy = '#31395e',
    gold = '#efc24b',
    red = '#972d2d'
  for (const [u, y, w, h, bg, ink, title] of [
    [4.37, 3.05, 2.34, 0.64, paper, '#82372e', 'WHEEL ALIGNMENT'],
    [3.71, 1.82, 0.79, 1.22, '#454a4b', gold, 'TYRES'],
    [4.99, 1.82, 0.8, 1.22, red, gold, 'BATTERIES'],
    [5.9, 1.97, 0.54, 0.84, '#292925', paper, 'TYRES'],
    [12.04, 2.23, 0.57, 0.47, paper, red, 'PARKING'],
    [13.06, 1.64, 0.89, 1.27, navy, gold, 'AIR CON'],
    [14.4, 1.64, 0.88, 1.27, navy, gold, 'SERVICING'],
    [14.6, 2.73, 1.87, 0.58, '#6897ad', paper, 'AIR CON RE-GAS'],
  ] as const) {
    k.box(u, y, 0.025, w, h, 0.044, paper)
    k.box(u, y, 0.053, w - 0.052, h - 0.052, 0.016, bg)
    k.sign(u, y + 0.18 * h, 0.071, w - 0.09, Math.min(0.35, h * 0.49), title, 'transparent', ink, 0, {
      font: 'Arial,sans-serif',
      height: 1.14,
      border: false,
      weight: 900,
      pixelsPerMetre: 144,
    })
    k.box(u, y - h * 0.32, 0.07, w - 0.07, h * 0.17, 0.018, ink)
    for (let i = 0; i < 3; i++)
      k.box(u, y - (i + 1) * h * 0.061, 0.072, w * (i === 2 ? 0.4 : 0.7), 0.017, 0.016, paper)
  }
}

const model: BuildingDetail = {
  id: 'w136196111',
  name: 'Arbury Fast-Fit',
  view: [-446.4, -1268, -455.7, -1276.4, 4],
  mass(k, site) {
    // Lift only the standard infill on edge 2. The hall, rear service
    // door and both roof profiles remain in the Canterbury Street plan.
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    const walls = main.walls.map((w) => (w.source.includes(2) ? { ...w, foot: 8.2, patches: [] } : w))
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
    const [a, b] = [site.points[2], site.points[3]]
    const width = Math.hypot(b[0] - a[0], b[1] - a[1])
    const district = k.scope === 'district'
    const floor = district ? wallProfile(a, b, plan.datum, -0.12).base : 0
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      parapet(k, width)
      const sill = district ? k.ground(9.03, 0) - plan.datum + 0.016 : 0
      const bay: Hole = { kind: 'shop', x: 9.03, w: 5.08, low: sill, top: 4.7, deep: 0.34, lights: 1 }
      const left: Hole = { kind: 'window', x: 1.8, w: 0.82, low: 1.23, top: 3.96, deep: 0.095, lights: 3 }
      const right: Hole = { ...left, x: 16.26, w: 1.05, top: 4.02 }
      k.at(0, 0, 0.045, 0, () => {
        paintWall(k, {
          w: width,
          base: floor,
          tops: [
            [0, base],
            [width, base],
          ],
          holes: [bay, left, right],
          paint: () => wall,
          sills: 'street',
        })
        shutter(k, bay)
        steelWindow(k, left, false)
        steelWindow(k, right, true)
        signs(k)
        const drain = width - 0.24
        k.cyl(drain, 3.37, 0.092, 0.045, 0.045, 3.68, steel, 7)
        k.box(drain, 5.09, 0.102, 0.21, 0.18, 0.185, steel)
        k.box(0.12, 2.6, 0.06, 0.1, 5.2, 0.1, steel)
      })
    })
    return true
  },
}
export default model
