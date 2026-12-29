import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board as lettering, onEdge, type Site } from './gwydirParts'
import { coat, face, panel, shaded, sheet, type Point } from './homeFinish'
import { board, lobby, turret, type Box } from './stMartinPlan'
import { black } from './stMartinParts'

// Bell turret of St Martin's: a broad and a narrow brick pier with the bell
// between them. Heights are scaled on the brick courses of the close view and
// on the court view. The survey shows it as one blurred point at the same place.
const silver = '#dbe2e6',
  // The turret is browner than the walls, and the rain has blackened its head.
  brick = coat('gault:#af855c:#af9779:0.79')
const narrow = turret.top + 0.17,
  sill = 3.42

/** One brick pier. Its sides darken towards the top, and `inner` names the side in the slot. */
function brickPier(k: Kit, { u, v, top }: Box, foot: number, inner: 'north' | 'south') {
  const sides: [Vec2, Vec2, string][] = [
    [[u[0], v[1]], [u[1], v[1]], 'south'],
    [[u[1], v[1]], [u[1], v[0]], 'east'],
    [[u[1], v[0]], [u[0], v[0]], 'north'],
    [[u[0], v[0]], [u[0], v[1]], 'west'],
  ]
  for (const [p, q, side] of sides)
    onEdge(k, p, q, (w) => {
      const dark = side === inner ? 0.55 : 1,
        phase = p[0] + p[1]
      const steps: Vec2[] = [
        [foot, 0.96],
        [3.2, 1],
        [top - 1.3, 0.86],
        [top - 0.45, 0.62],
        [top, 0.44],
      ]
      for (let i = 1; i < steps.length; i++) {
        const [[a, m], [b, n]] = [steps[i - 1], steps[i]]
        const ring: Point[] = [
          [0, a, 0],
          [w, a, 0],
          [w, b, 0],
          [0, b, 0],
        ]
        face(
          k,
          ring,
          brick,
          ring.map(([x, y]): Vec2 => [x + phase, y]),
          [m, m, n, n].map((t) => t * dark)
        )
      }
    })
  k.box(
    (u[0] + u[1]) / 2,
    top - 0.02,
    (v[0] + v[1]) / 2,
    u[1] - u[0] - 0.01,
    0.05,
    v[1] - v[0] - 0.01,
    '#6b665a'
  )
}

export function bellTurret(k: Kit, s: Site) {
  const { u, v, slot, top } = turret,
    foot = s.foot([u[0], v[0]], [u[0], v[1]]),
    mid = (u[0] + u[1]) / 2,
    centre = (slot[0] + slot[1]) / 2,
    gap = slot[1] - slot[0]
  brickPier(k, { u, v: [v[0], slot[0]], top }, foot, 'south')
  brickPier(k, { u, v: [slot[1], v[1]], top: narrow }, foot, 'north')
  // Wall under the slot, flush with both piers, and the weathered sill.
  onEdge(k, [u[0], slot[0]], [u[0], slot[1]], () => panel(k, 0, gap, foot, sill, 0, shaded(brick, 0.97), v[1]))
  onEdge(k, [u[1], slot[1]], [u[1], slot[0]], () => panel(k, 0, gap, foot, sill, 0, brick))
  k.box(mid, sill + 0.03, centre, u[1] - u[0] + 0.12, 0.07, gap, '#4d5a54')
  // Three slatted boards on each side under a lid.
  for (let i = 0; i < 3; i++)
    for (const at of [u[0] + 0.05, u[1] - 0.05])
      k.box(at, top - 0.1 - i * 0.13, centre, 0.05, 0.105, gap, i % 2 ? '#5a5650' : '#4b4743')
  k.box(mid, top - 0.03, centre, u[1] - u[0] - 0.06, 0.04, gap, '#4b4743')
  // Concrete beam with the hangers of the bell.
  const beam = top - 0.82
  k.box(mid, beam, centre, 0.3, 0.24, gap, 'portland:#a89f90')
  k.box(mid, beam - 0.16, centre, 0.36, 0.035, 0.46, '#7a3a30')
  for (const t of [-0.17, 0.17])
    for (const d of [-0.17, 0.17]) {
      k.cyl(mid + d, beam + 0.02, centre + t, 0.013, 0.013, 0.42, '#7a3a30', 5)
      k.cyl(mid + d, beam + 0.15, centre + t, 0.03, 0.03, 0.035, '#7a3a30', 6)
    }
  const bell = 'metal:#3c4a42',
    crown = beam - 0.2
  const rings: Vec2[] = [
    [0, 0.12],
    [-0.05, 0.165],
    [-0.24, 0.19],
    [-0.36, 0.235],
    [-0.43, 0.285],
  ]
  for (let i = 1; i < rings.length; i++) {
    const [[a, r], [b, q]] = [rings[i - 1], rings[i]]
    k.cyl(mid, crown + (a + b) / 2, centre, r, q, a - b, bell, 14)
  }
  k.ball(mid, crown - 0.46, centre, 0.04, 0.04, 0.04, 'metal:#5b5148')
  // Pulley and rope on the flank of the broad pier.
  k.box(mid - 0.1, crown - 0.95, slot[0] + 0.045, 0.16, 0.2, 0.09, 'portland:#a89f90')
  k.cyl(mid - 0.1, crown - 0.96, slot[0] + 0.115, 0.1, 0.1, 0.04, '#5d8a72', 12, Math.PI / 2)
  k.rod(mid - 0.1, crown - 0.9, slot[0] + 0.14, mid, crown - 0.45, centre, 0.008, '#d8d2c2', 4)
  k.rod(mid - 0.1, sill + 0.05, slot[0] + 0.14, mid - 0.1, crown - 0.95, slot[0] + 0.14, 0.008, '#d8d2c2', 4)

  onEdge(k, [u[0], v[0]], [u[0], v[1]], (w) => {
    const x = (slot[0] - v[0]) / 2
    // Steel cross on the broad pier.
    k.box(x, top - 0.34 - 1.02, 0.035, 0.19, 2.04, 0.03, silver)
    for (const t of [-1, 1]) k.box(x + t * 0.3, top - 0.94, 0.035, 0.41, 0.19, 0.029, silver)
    // Upright letters read down the narrow one.
    const strip = w - (slot[1] - v[0]),
      long = 2.72
    lettering(
      k,
      w - strip / 2 - 0.02,
      narrow - 0.2 - long / 2,
      0.045,
      0.6,
      long,
      (c, wide, high) => {
        c.translate(wide / 2, high / 2)
        c.rotate(Math.PI / 2)
        c.font = `700 ${wide * 0.8}px Arial, Helvetica, sans-serif`
        c.fillStyle = 'rgba(30,26,22,0.85)'
        c.fillText('St Martin’s', wide * 0.035, wide * 0.035, high * 0.97)
        c.fillStyle = silver
        c.fillText('St Martin’s', 0, 0, high * 0.97)
      },
      { scale: 420, clear: true }
    )
  })
  // Two floodlights near the south corner.
  onEdge(k, [u[0], v[1]], [u[1], v[1]], (w) => {
    for (const y of [3.62, 3.3]) {
      k.box(w - 0.12, y, 0.05, 0.04, 0.05, 0.1, black)
      k.cyl(w - 0.12, y - 0.02, 0.13, 0.05, 0.075, 0.13, black, 8, 0.9)
    }
  })
}

/** White letters on the road wall and the blue board in front of it. */
export function roadSigns(k: Kit, s: Site) {
  const { u, v } = lobby
  onEdge(k, [u[0], v[0]], [u[0], v[1]], (w) =>
    lettering(
      k,
      w - 2.45,
      2.83,
      0.03,
      4.1,
      0.42,
      (c, wide, high) => {
        c.font = `600 ${high * 0.68}px Arial, Helvetica, sans-serif`
        c.fillStyle = '#f6f5f0'
        c.fillText('St Martin’s Church and Centre', wide / 2, high * 0.53, wide * 0.99)
      },
      { scale: 370, clear: true }
    )
  )
  const wide = board.v[1] - board.v[0],
    g = s.grade(board.u, (board.v[0] + board.v[1]) / 2),
    blue = '#23398c',
    [foot, head] = [g + 0.5, g + 1.98]
  onEdge(k, [board.u, board.v[0]], [board.u, board.v[1]], () => {
    for (const x of [0.06, wide - 0.06]) k.box(x, g + 0.95, 0, 0.12, 2.1, 0.12, blue)
    k.box(wide / 2, (foot + head) / 2, 0, wide - 0.12, head - foot, 0.07, blue)
    // Flat arch over the panel.
    const n = 12,
      arc = (i: number): Vec2 => [(wide * i) / n, head + 0.3 * Math.sin((Math.PI * i) / n) ** 1.4]
    for (let i = 0; i < n; i++) {
      const [a, b] = [arc(i), arc(i + 1)]
      for (const [z, t] of [
        [0.045, 1],
        [-0.045, -1],
      ]) {
        const ring: [number, number, number][] = [
          [a[0], head, z],
          [b[0], head, z],
          [b[0], b[1], z],
          [a[0], a[1], z],
        ]
        if (t < 0) ring.reverse()
        k.tri(ring[0], ring[1], ring[2], blue)
        k.tri(ring[0], ring[2], ring[3], blue)
      }
      k.box(
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2,
        0,
        Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.01,
        0.035,
        0.11,
        '#dfe3ec',
        0,
        0,
        Math.atan2(b[1] - a[1], b[0] - a[0])
      )
    }
    lettering(
      k,
      wide / 2,
      head + 0.04,
      0.052,
      1.5,
      0.34,
      (c, w, h) => {
        c.fillStyle = blue
        c.fillRect(0, 0, w, h)
        c.fillStyle = '#eef0f6'
        c.font = `700 ${h * 0.62}px Arial, Helvetica, sans-serif`
        c.fillText('St Martin’s', w / 2, h * 0.5)
      },
      { scale: 300 }
    )
    // Posters and lines of small print. Their words cannot be read in the photograph.
    const print = 0.05
    for (const [x, tint, patch] of [
      [0.52, '#dfe2e6', '#d9843a'],
      [wide - 0.52, '#8fc3d2', '#e0b23f'],
    ] as const) {
      sheet(k, x - 0.24, x + 0.24, foot + 0.42, head - 0.2, print, tint)
      sheet(k, x - 0.21, x + 0.21, foot + 0.48, foot + 0.72, print + 0.004, patch)
    }
    for (let i = 0; i < 11; i++) {
      const half = 0.3 + 0.12 * Math.sin(i * 2.3)
      sheet(
        k,
        wide / 2 - half,
        wide / 2 + half,
        head - 0.24 - i * 0.11,
        head - 0.2 - i * 0.11,
        print,
        '#aab6dd'
      )
    }
  })
}
