import { rigid, type Kit } from '../../kit'
import { dormer } from '../burleighParts'
import { panes, side } from '../fitzroyParts'
import { coat, face } from '../homeFinish'
import { homePlans, roofHeight, toWorld, type Block, type HomePlan } from '../homePlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { openings, threshold } from '../suburbanHome'

// Open Eco Homes, Ascham Road, p. 2. Both PV groups face south-west,
// on the garden side. Follow the height of each actual HomePlan plane.
function panels(k: Kit, roof: Block, u: number, v: number, count: number, w: number, len: number) {
  const y = roofHeight(roof.planes, [u, v])
  const [, slope] = roof.planes.find(([, b]) => b < -0.05)!
  k.at(u, y, -v, 0, () => {
    const pitch = Math.atan(slope)
    for (let i = 0; i < count; i++) {
      const centre = (i - (count - 1) / 2) * w
      k.box(centre, 0.069, 0, w - 0.008, 0.046, len, 'metal:#444a51', pitch)
      k.box(centre, 0.11, 0, w - 0.047, 0.021, len - 0.05, 'glass:#172135', pitch)
      // Fine cell ribbons sit on the tilted face of the glass.
      for (let j = -2; j <= 2; j++)
        k.box(centre + (j * w) / 6, 0.127, 0, 0.006, 0.005, len - 0.057, 'metal:#697282', pitch)
      for (let j = -4; j <= 4; j++) {
        const step = (j * (len - 0.06)) / 10
        k.box(
          centre,
          0.127 - step * Math.sin(pitch),
          step * Math.cos(pitch),
          w - 0.052,
          0.005,
          0.006,
          'metal:#697282',
          pitch
        )
      }
    }
  })
}

// Both dormers have a shallow canted front and a roughcast gable
// with an exposed king post. Keep the Burleigh roof and lead cheeks.
function attic(k: Kit, x: number, w: number, base: number, slope: number) {
  const d = 0.46,
    eaves = 7.48,
    apex = 8.51,
    frame = '#98a39b',
    verge = '#71837d'
  dormer(k, { d, eaves, apex, verge, frame, x, w, base, slope })
  const sill = base + d * slope + 0.08,
    h = eaves - sill - 0.04,
    half = w / 2 - 0.096,
    centre = half - 0.36
  k.at(x, 0, -d, 0, () => {
    face(
      k,
      [
        [-half, eaves, 0.018],
        [half, eaves, 0.018],
        [0, apex - 0.132, 0.018],
      ],
      coat('dash:#b9a891'),
      [
        [-half, 0],
        [half, 0],
        [0, apex - eaves - 0.132],
      ]
    )
    k.box(0, eaves, 0.037, w, 0.094, 0.165, frame)
    for (const sign of [-1, 0, 1]) {
      const height = sign === 0 ? 0.862 : 0.446
      k.box(sign * half * 0.485, eaves + height / 2, 0.055, 0.092, height, 0.08, frame)
    }
    const sash = (a: [number, number], b: [number, number], n: number) =>
      side(k, a, b, (span) => {
        panes(k, span / 2, sill + h / 2, 0, span, h, n, 1, frame, {
          stile: 0.058,
          bar: 0.052,
          glass: 'glass:#464d59',
        })
        k.box(span / 2, sill + h * 0.665, 0.05, span, 0.057, 0.067, frame)
        k.box(span / 2, sill - 0.026, 0.013, span, 0.075, 0.17, 'metal:#676862')
      })
    sash([-half, -0.081], [-centre, -0.24], 1)
    sash([-centre, -0.24], [centre, -0.24], 3)
    sash([centre, -0.24], [half, -0.081], 1)
  })
}

function joinery(k: Kit, p: HomePlan, kitchen: Block) {
  const oak = 'weatheredOak:#ab713b'
  const low = threshold(p)
  for (const s of [-1, 1])
    panes(k, p.door + s * 0.687, low + 0.875, -0.248, 0.353, 1.723, 1, 3, oak, {
      stile: 0.046,
      bar: 0.052,
      glass: 'glass:#394047',
    })

  const edge = kitchen.edges.find((e) => e.face === 'rear')!
  const doors = openings(p, kitchen, edge)
  side(k, edge.p, edge.q, () => {
    for (const { x, w, low, top } of doors) {
      const h = top - low
      panes(k, x, low + h / 2, 0.008, w, h, 3, 1, oak, { stile: 0.093, bar: 0.136, glass: 'glass:#22272c' })
      k.box(x, low + 0.152, 0.052, w, 0.175, 0.062, oak)
      k.box(x, low - 0.061, 0.164, w + 0.09, 0.12, 0.462, 'weatheredOak:#765039')
      k.box(
        x + (x < 3 ? 1 : -1) * (w / 2 - 0.051),
        low + h * 0.475,
        0.101,
        0.034,
        0.117,
        0.072,
        'metal:#b0aea0'
      )
    }
  })
}

export default {
  paint(k) {
    const p = homePlans.get('w179453979')![0]
    const { frame, datum, depth, wings, main } = p
    const kitchen = wings.find((w) => w.place === 'rear')!
    const { p: a, q: b } = kitchen.edges.find((e) => e.face === 'rear')!
    pave(
      k,
      [
        toWorld(frame, a),
        toWorld(frame, b),
        toWorld(frame, [b[0], b[1] + 1.87]),
        toWorld(frame, [a[0], a[1] + 1.87]),
      ],
      -0.018,
      'flags:#a49486'
    )
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
        joinery(k, p, kitchen)
        // Cast-iron downpipe returning around the wall by the entrance.
        const pipe = 'metal:#373330'
        k.rod(-0.32, 5.34, -0.81, -0.086, 5.03, -0.81, 0.048, pipe, 7)
        k.rod(-0.086, 5.04, -0.81, -0.086, 3.76, -0.81, 0.048, pipe, 7)
        k.rod(-0.086, 3.78, -0.81, -0.086, 3.51, -0.335, 0.048, pipe, 7)
        k.rod(-0.086, 3.54, -0.335, -0.086, 0.05, -0.335, 0.048, pipe, 7)
        k.box(0.651, 1.993, 0.086, 0.076, 0.221, 0.16, 'enamel:#e5e3d9')
        panels(k, kitchen, 3.96, depth + 1.04, 5, 0.88, 1.552)
        panels(k, main, 3.04, depth - 0.614, 2, 0.799, 1.274)
        const [flank] = main.planes.find(([a]) => a > 0.1)!
        const [, rear] = main.planes.find(([, b]) => b < -0.1)!
        k.at(0, 0, -4.205, -Math.PI / 2, () => attic(k, 0, 2.37, roofHeight(main.planes, [0, 4.205]), flank))
        k.at(0, 0, -depth, Math.PI, () => attic(k, -5.84, 2.24, roofHeight(main.planes, [5.84, depth]), -rear))
      })
    )
  },
} satisfies Place
