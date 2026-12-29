import type { Kit } from '../kit'
import {
  along,
  box,
  bronze,
  buff,
  columns,
  deck,
  onWall,
  pipe,
  steel,
  walling,
  type Row,
} from '../regional/helmoreParts'
import { sheet } from '../regional/homeFinish'
import { grow } from '../regional/matthewSchoolParts'
import { doors, glaze, type Light } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// Helmore, Bradmore Street end. David Howard, 25 June 2023, Geograph 7523209.
// https://www.geograph.org.uk/photo/7523209
// The lower storey is mostly below the forecourt here. The three tiers above
// have much taller lights than those further north on w135077621.
const crown = 14.3,
  brickTop = 13.6,
  plinth = 1.13,
  render = 'render:#e9e7df',
  edge = 'metal:#494c50',
  beam = 'enamel:#c2c8c7'
const floors: Row[] = [
  [1.92, 2.82, [0.34, 0.67]],
  [5.52, 2.82, [0.34, 0.67]],
  [9.08, 2.86, [0.34, 0.67]],
]

function lights(plain: number[], rows = floors) {
  const openings = columns({ plain, rows, wide: 1.01 })
  for (const [i, o] of openings.entries()) {
    o.glass = o.sill < 2 ? 'glass:#899792' : i % 4 === 1 ? 'glass:#77756e' : 'glass:#42515c'
    o.ledge = bronze
  }
  return openings
}

// Tall East Road windows. The three panes read differently behind bronze
// transoms, with vertical blinds drawn across a few of the lower lights.
function frontLight(k: Kit, o: Light, blinds: boolean) {
  const { x, w, sill, h, deep = 0.15, rails = [] } = o,
    frame = 'enamel:#56483d',
    levels = [sill, ...rails.map((t) => sill + h * t), sill + h],
    glass = sill < 2 ? ['#9caeab', '#8d9f9f', '#acbcb9'] : ['#819399', '#61747d', '#9caeb6']
  for (const side of [-1, 1])
    k.box(x + side * (w / 2 - 0.026), sill + h / 2, 0.035 - deep, 0.052, h, 0.07, frame)
  for (const [i, y] of levels.entries()) {
    const rim = i === 0 || i === levels.length - 1
    k.box(x, rim ? y + (i ? -0.025 : 0.025) : y, 0.04 - deep, w - 0.104, rim ? 0.05 : 0.075, 0.08, frame)
    if (!i) continue
    const n = blinds && i < 3 ? 7 : 1
    for (let j = 0; j < n; j++) {
      const l = x - w / 2 + (j * w) / n,
        tint = n === 1 ? glass[i - 1] : j % 2 ? '#a6a297' : '#8e8c81'
      sheet(k, l, l + w / n, levels[i - 1], y, 0.004 - deep, 'glass:' + tint)
    }
  }
  k.box(x, sill - 0.018, 0.03 - deep / 2, w + 0.045, 0.046, deep + 0.075, frame)
}

// The blue lower panels and entrance are partly hidden by a tree. Estimate
// the divisions within one deep opening, with a pair of doors under the hood.
function entrance(k: Kit, l: number, r: number, base: number, foot: number) {
  const x = (l + r) / 2,
    sill = base + 0.04,
    h = brickTop - 0.28 - sill,
    blue = 'enamel:#243e88',
    opening: Light = {
      x,
      sill,
      h,
      w: r - l - 0.8,
      paint: 'metal:#53636a',
      glass: 'glass:#344e61',
      deep: 0.52,
      leaves: 12,
      rails: [2.7, 4.98, 6.9, 8.65, 10.5, 12.2].map((y) => (y - sill) / h),
      fill(k, o) {
        glaze(k, o)
        const door = x - o.w / 6
        k.box(door, foot + 1.57, -0.42, o.w / 3, 3.2, 0.09, blue)
        doors(
          k,
          { x: door, sill: foot, w: 2.48, h: 2.35, deep: 0.34 },
          { leaves: 2, paint: steel, glass: 0.12, rows: 1, cols: 1, pull: true }
        )
        k.box(door, foot + 2.51, 0.47, 4.2, 0.15, 1.78, beam)
        k.sign(door, foot + 2.9, -0.36, 1.75, 0.37, 'Welcome', 'transparent', '#ffdf53', 0, {
          border: false,
          weight: 600,
        })
      },
    }
  walling(k, box(l, base, r, brickTop), render, [opening])
}

// The open steelwork extends from the high parapet to the posts on the
// forecourt. Their shafts and guards belong to places/helmoreSouth. The
// soffit is 26.36 m ODN at the existing foundation level.
function screen(k: Kit, w: number) {
  const span = 28.5,
    x = w - 17.5,
    out = 15.1
  for (const z of [-0.2, out]) {
    k.box(x, 13.94, z, span + 0.3, 0.4, 0.34, beam)
    k.box(x, 14.17, z, span + 0.34, 0.07, 0.38, edge)
  }
  for (let i = -2; i <= 2; i++) {
    const u = x + (i * span) / 4
    k.box(u, 13.95, out / 2 - 0.1, 0.27, 0.38, out, beam)
    k.box(u, 14.17, out / 2 - 0.1, 0.31, 0.07, out, edge)
  }
  // Leave sky between the shallow blades at the oblique view from East Road.
  const bays = 25
  for (let i = 1; i < bays; i++) k.box(x, 14.07, (out * i) / bays, span, 0.052, 0.19, 'enamel:#e3e7e5', 0.2)
}

const model: BuildingDetail = {
  id: 'w135077620',
  name: 'Helmore Building, Bradmore Street end',
  partOf: 'w135077623',
  view: [1039.29, 9.89, 1056.55, 14.01, 6.2],
  wall: 'stock:#b8956c',
  roof: 'matte:#6b6d6f',
  eaves: crown,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 7) return false
    // East Road. Measure from the Bradmore corner, the right end as seen
    // from the street. The third low window has no lights above it.
    onWall(k, site, p[5], p[6], (w, base, ground) => {
      const left = w - 32.9,
        right = w - 15.5,
        plain = [4.2, 6.48, 10.15, 12.55].map((u) => w - u),
        east = columns({ plain, rows: floors, wide: 1.08 })
      east.push(...columns({ plain: [w - 8.73], rows: [floors[0]], wide: 1.08 }))
      for (const o of east) {
        const blinds = (o.x === plain[0] && o.sill === floors[1][0]) || (o.x === plain[1] && o.sill < 2)
        o.fill = (k, light) => frontLight(k, light, blinds)
      }
      walling(k, box(right, plinth, w, brickTop), buff, east)
      walling(k, box(right, base, w, plinth), render, [
        { x: plain[1], sill: ground(plain[1]), w: 0.96, h: 0.64, paint: bronze, glass: 'glass:#778783' },
      ])
      k.box((right + w) / 2, plinth, 0.025, w - right, 0.075, 0.1, steel)
      pipe(k, w - 11.55, base, brickTop - 0.35)
      entrance(k, left, right, base, ground(w - 27))
      walling(k, box(0, base, left, plinth), render)
      walling(k, box(0, plinth, left, brickTop), buff, lights([1.6]))
      screen(k, w)
    })

    // The first narrow window and the service boxes turn the corner. The
    // remaining bays and the existing door position along Bradmore are estimates.
    onWall(k, site, p[6], p[0], (w, base, ground) => {
      const x = w * 0.7,
        openings = lights([2.5, 4.65, 8.25, 13.65])
      openings.push(...lights([x], floors.slice(1)), {
        x,
        sill: ground(x),
        w: 1.96,
        h: 2.4,
        deep: 0.23,
        fill: (k, o) => doors(k, o, { paint: bronze, leaves: 2, glass: 0.16, rows: 1, cols: 1, pull: true }),
      })
      walling(k, box(0, base, w, brickTop), buff, openings)
      for (const [l, r] of [
        [0, x - 0.98],
        [x + 0.98, w],
      ])
        k.box((l + r) / 2, (base + plinth) / 2, 0.01, r - l, plinth - base, 0.04, render)
      // Corner bracket, dark lens and clipped conduit to the lighter boxes.
      k.box(0.18, 5.75, 0.04, 0.26, 0.24, 0.09, edge)
      k.rod(0.18, 5.74, 0.05, 0.15, 5.74, 0.25, 0.036, steel)
      k.rod(0.21, 5.8, 0.22, 0.05, 5.68, 0.37, 0.097, beam)
      k.rod(0.05, 5.68, 0.37, 0.02, 5.66, 0.4, 0.079, 'glass:#283037')
      k.box(0.18, 4.95, 0.016, 0.034, 1.56, 0.04, steel)
      k.box(0.32, 4.18, 0.016, 0.29, 0.034, 0.04, steel)
      k.box(0.59, 4.32, 0.08, 0.55, 0.31, 0.18, edge)
      k.box(0.59, 4.35, 0.18, 0.52, 0.24, 0.07, beam)
      k.box(0.88, 4.7, 0.08, 0.31, 0.18, 0.18, render)
    })

    // Keep the two party walls blank. The shorter walls look into the yard.
    for (let i = 0; i < 5; i++)
      onWall(k, site, p[i], p[i + 1], (w, base) => {
        const n = i === 1 ? 4 : i === 3 ? 3 : 0,
          plain = Array.from({ length: n }, (_, j) => (w * (j + 0.5)) / n)
        walling(k, box(0, base, w, brickTop), buff, lights(plain))
      })

    const inner = grow(p, -0.36)
    p.forEach((a, i) => {
      const next = (i + 1) % p.length,
        b = p[next],
        c = inner[next],
        d = inner[i]
      k.tri([a[0], brickTop, a[1]], [b[0], brickTop, b[1]], [c[0], crown, c[1]], edge)
      k.tri([a[0], brickTop, a[1]], [c[0], crown, c[1]], [d[0], crown, d[1]], edge)
      along(k, d, c, (w) => k.box(w / 2, crown, 0, w + 0.04, 0.075, 0.11, 'metal:#373b3e'))
    })
    deck(k, inner, crown, 'matte:#6b6d6f')
    return true
  },
}
export default model
