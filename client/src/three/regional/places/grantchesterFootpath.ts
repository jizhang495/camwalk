import type { Feature, Vec2 } from '../../../geo'
import { collegeGlazing } from '../../blocks/collegeGlazing'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { length, yawOf } from '../../roadPlan'
import { clippedHedge } from '../clippedHedge'
import { coat } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import { sheetSign } from '../kingStreetEast'
import type { Place } from '../placePainters'
import { alongParts, houseDoor, sheet, shrub, threshold, walls } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { at, fence, finger, front, plate, rails, returnFence, side, yaw } from './plans/grantchesterFootpath'

// John Sutton, 20 December 2021, https://www.geograph.org.uk/photo/7048576.
// Look across High Street from the church side. Two narrow sashes above
// one another, a circular plaque and two low stacks stand above the hedge.
const render = coat('render:#edeae1')
const iron = 'enamel:#363332'
const eaves = 2.96
const ridge = 6.32

function cottage(k: Kit, site: Feature) {
  walls(k, site, eaves, (face, base, i) => {
    const { w } = face
    const end = i === 1 || i === 3
    const openings: Hole[] = []
    const window = (x: number, low: number, top: number, width: number) =>
      openings.push({ kind: 'window', x, w: width, low, top, lights: 3, deep: 0.139 })
    if (end) {
      window(w / 2, 0.76, 2.26, 0.97)
      window(w / 2, 3.02, 4.55, 0.95)
    } else {
      // Estimated returns. Both entrances face the path behind the hedge.
      for (const t of [0.11, 0.4, 0.6, 0.89]) window(w * t, 0.82, 2.13, 1.06)
      if (i === 0)
        for (const t of [0.25, 0.75]) {
          const low = threshold(k, site, face, w * (t - 0.5))
          openings.push({ kind: 'door', x: w * t, w: 1.06, low, top: low + 2.12, lights: 0, deep: 0.15 })
        }
    }
    k.at(-w / 2, 0, 0, 0, () => {
      const tops: Vec2[] = [
        [0, eaves],
        [w, eaves],
      ]
      if (end) tops.splice(1, 0, [w / 2, ridge])
      paintWall(k, { w, base, tops, holes: openings, paint: () => render })
      for (const { kind, x, low, top, w: width, deep } of openings) {
        if (kind === 'door') {
          k.at(x, low, -deep, 0, () => houseDoor(k, 0, 0, 'enamel:#44534b'))
          continue
        }
        const mid = (low + top) / 2
        if (i === 3) {
          // The upper window has a higher meeting rail and pale curtains.
          collegeGlazing(k, x, mid, -deep, width, top - low, {
            style: 'sash',
            seed: low * 9,
            rail: 0.65,
            curtain: low > 2 ? 'parted' : 'none',
          })
          const frame = '#e5e2d7'
          for (const s of [-1, 1]) {
            k.box(x + s * (width / 2 - 0.026), mid, -0.11, 0.052, top - low, 0.06, frame)
            k.box(x + s * 0.143, mid, -0.13, 0.022, top - low, 0.027, frame)
            k.box(x, mid + s * ((top - low) / 2 - 0.023), -0.11, width, 0.046, 0.06, frame)
          }
          k.box(x, low + 0.65 * (top - low), -0.098, width, 0.062, 0.062, frame)
          k.box(x, low + 0.34 * (top - low), -0.117, width, 0.023, 0.032, frame)
        } else sashWindow(k, x, mid, -deep, width, top - low, 3)
        k.box(x, low - 0.02, -0.035, width + 0.058, 0.059, 0.226, '#894a33')
      }
      if (i === 3) {
        k.cyl(w / 2, 2.62, 0.009, 0.153, 0.153, 0.026, '#743b28', 16, Math.PI / 2)
        k.cyl(w / 2, 2.62, 0.026, 0.132, 0.132, 0.016, '#a46038', 16, Math.PI / 2)
      }
    })
  })
  const [a, b, , d] = site.points
  const half = length(a, d) / 2
  const run = length(a, b)
  // The ridge is parallel to the long walls. Leave the plaster gables
  // nearly flush with the tiles and carry the gutters past both corners.
  k.at((a[0] + d[0]) / 2, 0, (a[1] + d[1]) / 2, yawOf(d, a), () => {
    const reach = half + 0.23
    const lip = ridge - ((ridge - eaves) * reach) / half
    for (const s of [-1, 1]) {
      const x = s * reach
      const from = s > 0 ? 0.071 : -run - 0.071
      const to = -run - from
      sheet(
        k,
        [
          [x, lip, from],
          [x, lip, to],
          [0, ridge, to],
          [0, ridge, from],
        ],
        'plainClay:#b7613a'
      )
      k.box(x, lip - 0.063, -run / 2, 0.055, 0.128, run + 0.16, '#9c563d')
      k.box(x - s * 0.13, lip - 0.092, -run / 2, 0.26, 0.027, run, '#dacdb7')
      k.rod(x + s * 0.081, lip - 0.038, 0.09, x + s * 0.081, lip - 0.038, -run - 0.09, 0.064, iron, 8)
      for (const z of [from, to])
        k.box(
          x / 2,
          (ridge + lip) / 2 - 0.043,
          z,
          Math.hypot(reach, ridge - lip),
          0.083,
          0.033,
          '#a75637',
          0,
          0,
          -s * Math.atan2(ridge - lip, reach)
        )
      for (const z of [-0.29, 0.29 - run]) {
        const pipe = s * (half + 0.057)
        k.rod(pipe, -0.58, z, pipe, lip - 0.37, z, 0.041, iron, 7)
        k.rod(pipe, lip - 0.38, z, x + s * 0.08, lip - 0.04, z, 0.041, iron, 7)
      }
    }
    k.rod(0, ridge, 0.1, 0, ridge, -run - 0.1, 0.115, '#a35c3d', 10)
    for (const [x, z, top] of [
      [0.74, -3.13, 6.99],
      [0.94, -11.5, 7.09],
    ]) {
      const stock = 'mixedStock:#cbb098:#806e62:0.83'
      k.box(x, (top + 4.3) / 2, z, 0.98, top - 4.3, 0.66, stock)
      k.box(x, top - 0.102, z, 1.076, 0.13, 0.756, stock)
      for (const u of [-0.307, 0, 0.307]) k.cyl(x + u, top + 0.025, z, 0.128, 0.137, 0.076, '#635047', 8)
    }
  })
}

// Wood grain runs up the posts and along each of the three rails.
function barrier(k: Kit) {
  for (const x of [-0.566, 0.566]) {
    k.box(x, 0.55, 0, 0.12, 1.4, 0.126, 'weatheredOak:#6f6754')
    k.box(x, 1.253, 0, 0.102, 0.014, 0.112, 'weatheredOak:#746957')
  }
  for (const y of [0.128, 0.536, 0.946]) {
    k.box(0, y, 0, 1.21, 0.092, 0.064, '#665c49')
    for (const s of [-1, 1]) {
      const x = s * 0.51,
        z = s * 0.033
      sheet(
        k,
        [
          [x, y - 0.046, z],
          [x, y + 0.046, z],
          [-x, y + 0.046, z],
          [-x, y - 0.046, z],
        ],
        'weatheredOak:#766d58'
      )
      k.cyl(x + 0.056 * s, y, 0.064, 0.014, 0.014, 0.008, 'metal:#554e40', 6, Math.PI / 2)
    }
  }
}

function* paling(k: Kit, line: Vec2[], height: number) {
  const tints = ['#968e81', '#746d66', '#837e73', '#9f9688', '#807968']
  yield* alongParts(k, line, 1.82, (wide, bay, last) => {
    for (const x of last ? [-wide / 2, wide / 2] : [-wide / 2]) {
      k.box(x, height / 2, 0, 0.117, height + 0.18, 0.126, 'weatheredOak:#94866d')
      k.cyl(x, height + 0.131, 0, 0.013, 0.086, 0.097, '#9d917e', 4, 0, Math.PI / 4)
    }
    const n = Math.round(wide / 0.146)
    for (let i = 0; i < n; i++) {
      const tint = tints[(bay + i * 3 + Math.floor(i / 3)) % tints.length]
      const top = height + 0.023 * Math.sin((i + bay * n) * 3.35)
      k.box(((i + 0.5) / n - 0.5) * wide, top / 2, 0, wide / n - 0.004, top, 0.037, 'weatheredOak:' + tint)
    }
    for (const y of [0.28, height - 0.22]) k.box(0, y, 0.044, wide, 0.089, 0.05, '#726554')
  })
}

// White cycle and pedestrian symbols share a single print with the
// destination. Omit the illegible fine print and temporary yellow notice.
function arm(k: Kit, name: string, y: number, angle: number) {
  const ink = 'enamel:#222329'
  k.at(0, y, 0, angle, () => {
    k.box(0.337, 0, 0, 0.604, 0.151, 0.029, ink)
    for (const z of [-0.015, 0.015]) k.tri([0.639, -0.075, z], [0.711, 0, z], [0.639, 0.075, z], ink)
    sheetSign(
      k,
      [0.37, 0, 0.017],
      0.672,
      0.15,
      750,
      (ctx, w, h) => {
        ctx.scale(w / 448, h / 100)
        ctx.strokeStyle = ctx.fillStyle = '#f5f3eb'
        ctx.lineWidth = 5
        ctx.lineJoin = ctx.lineCap = 'round'
        ctx.stroke(new Path2D('M9 9H395L433 50L395 91H9Z'))
        ctx.font = 'bold 39px Arial'
        ctx.fillText(name, 21, 64, 211)
        ctx.lineWidth = 7
        ctx.stroke(new Path2D('M252 56L266 40L279 53L289 53 M266 40L260 60L248 76 M260 60L275 76'))
        for (const [x, r] of [
          [271, 7],
          [319, 17],
          [380, 17],
        ]) {
          ctx.beginPath()
          ctx.arc(x, x === 271 ? 26 : 61, r, 0, Math.PI * 2)
          if (r === 7) ctx.fill()
          else ctx.stroke()
        }
        ctx.lineWidth = 4
        ctx.stroke(new Path2D('M319 61L336 39H371L349 61H319 M349 61L332 30M324 30H340M380 61L365 26H380'))
      },
      { clear: true }
    )
  })
}

export default {
  homes: { w179316404: cottage },
  *paint(k) {
    clippedHedge(k, front, 1.65, 0.78, '#82915c')
    thicket(k, side, 0.84, 2.42, { rough: 0.08, sprays: 4, size: 0.67 })
    for (const [x, z, size] of [
      [-4.4, -6.99, 0.49],
      [-6.5, -6.98, 0.62],
      [-9.7, -7.1, 0.38],
      [1.79, -6.35, 0.36],
    ])
      shrub(k, ...at(x, z), size)
    yield
    yield* paling(k, fence, 1.9)
    yield* paling(k, returnFence, 1.54)
    for (const { x, z } of rails) {
      const p = at(x, z)
      rigid(k, k.ground(...p), () => k.at(p[0], 0, p[1], yaw, () => barrier(k)))
    }
    yield
    rigid(k, k.ground(...finger), () =>
      k.at(finger[0], 0, finger[1], yaw, () => {
        k.cyl(0, 1.22, 0, 0.039, 0.041, 2.62, iron, 10)
        k.cyl(0, 2.546, 0, 0.032, 0.044, 0.041, iron, 10)
        for (const y of [2.237, 2.404]) k.cyl(0, y, 0, 0.046, 0.046, 0.116, '#4d4b4a', 10)
        arm(k, 'Newnham', 2.404, 1.09)
        arm(k, 'Trumpington', 2.237, -0.08)
      })
    )
    rigid(k, k.ground(...plate), () =>
      k.at(plate[0], 0, plate[1], yaw, () => {
        for (const x of [-0.374, 0.374]) k.box(x, 0.304, 0, 0.048, 0.791, 0.054, 'weatheredOak:#b1a58c')
        k.box(0, 0.677, 0.032, 0.836, 0.153, 0.032, '#756e60')
        k.sign(0, 0.677, 0.052, 0.81, 0.133, 'HIGH STREET', '#ede7d5', '#302f2e', 0, {
          font: 'Georgia,serif',
          border: true,
          weight: 500,
          pixelsPerMetre: 690,
        })
      })
    )
    for (let i = 0; i < 86; i++) {
      const p =
        i < 68
          ? at(-1.85 - i * 0.154, -6.53 + Math.sin(i * 8) * 0.37)
          : at(1.69 + (i - 68) * 0.072, -6.19 - (i - 68) * 0.117)
      tuft(k, ...p, 0.09 + (i % 5) * 0.022, i % 2 ? '#758339' : '#707342')
    }
  },
} satisfies Place
