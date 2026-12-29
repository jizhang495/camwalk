import { rigid, terrain, type Kit } from '../../kit'
import { footwayBack, forecourt } from '../footwayBack'
import { blockPlans, type Opening, type Wall } from '../homeBlockPlan'
import { coat, flat, panel, sheet } from '../homeFinish'
import { balustrade } from '../homeModern'
import type { Place } from '../placePainters'
import { along } from '../wallFrame'

// Travelodge, Newmarket Road. N Chadwick, 3 June 2016.
// https://www.geograph.org.uk/photo/5219958
// The narrower screen has extra crossbars. In the wider one, the rails
// sit behind the mullions. Estimate the divisions from the 6.18 m return.
const frame = 'enamel:#373d41'

// N Chadwick, 15 March 2014. Four sheltered bays on either side of
// the entrance. The brick blades taper to narrow posts by the glass.
// https://www.geograph.org.uk/photo/3964237
function streetWing(k: Kit, wall: Wall, floors: number[], west: boolean, datum: number) {
  const first = west ? 3 : 8
  const { bays, openings } = wall
  const end = bays[west ? 11 : 18]
  const zinc = 'enamel:#51647b'
  const stock = coat('gault:#c0a682')
  const out = west ? 1.06 : 0.76
  const band = (l: number, r: number, bottom: number, top: number, deep: number) =>
    k.box((l + r) / 2, (bottom + top) / 2, deep / 2, r - l, top - bottom, deep, zinc)

  // The existing narrow zinc strip starts at 9.40 m. Bring the dark
  // breaks down to the heads of the windows and cap the exposed cedar.
  for (let i = 2; i <= 4; i++) {
    const high = i === 3 ? 9.4 : floors[i] + 0.14
    if (i > 2) {
      band(0, bays[first], floors[i] - 0.39, high, 0.1)
      if (end > bays[first + 8]) band(bays[first + 8], end, floors[i] - 0.39, high, 0.1)
    }
    band(bays[first], bays[first + 8], floors[i] - 0.59, high, out * 0.78)
  }
  band(0, end, floors[4] + 2.27, wall.stretches[0].y0 - 0.06, 0.12)
  band(bays[west ? 1 : 7], west ? end + 0.2 : end, 3.13, 3.59, west ? 1.46 : 0.39)
  // Blue outer lights within the reveal, behind the frame and in front
  // of the individual rooms. Retain their blinds and the sky reflection.
  const outer = flat('plateGlass:#64b5f6')
  for (const o of openings) {
    if (o.x >= end || o.letter !== 'F' || !o.floor) continue
    const l = o.x - o.w / 2
    const r = o.x + o.w / 2
    panel(k, l + 0.055, r - 0.055, o.low + 0.055, o.top - 0.055, -o.deep + 0.03, outer, 0, 1.1, 1.8)
    sheet(k, l, r, o.low + 0.64, o.low + 0.7, -o.deep + 0.082, frame)
    // Folded drip beneath the projecting sill on the exposed brick.
    if (o.floor <= 2 && (o.x < bays[first] || o.x > bays[first + 8]))
      sheet(k, l - 0.04, r + 0.04, o.low - 0.114, o.low - 0.06, 0.049, frame)
  }

  for (let i = first; i <= first + 8; i += 2) {
    const x = bays[i]
    const top = floors[4] + 0.64
    const l = x - 0.2
    const r = x + 0.2
    panel(k, l, r, 3.13, top, out, stock)
    k.at(l, 0, 0, -Math.PI / 2, () => panel(k, 0, out, 3.13, top, 0, stock))
    k.at(r, 0, 0, Math.PI / 2, () => panel(k, -out, 0, 3.13, top, 0, stock))
    k.box(x, top, out / 2, 0.45, 0.066, out + 0.04, 'metal:#7e8585')
    if (!west) k.box(x, 3.105, out / 2, 0.4, 0.05, out, frame)
    const foot = k.ground(x, 0.1) - datum - 0.04
    k.box(x, (3.13 + foot) / 2, 0.04, 0.29, 3.13 - foot, 0.18, frame)
    if (i === first + 8) continue
    // The redder sheltered cedar runs across, ending at each jamb.
    const jamb = (bays[i + 1] + bays[i + 2]) / 2 - 0.525
    for (const y of floors.slice(1, 4)) {
      for (let j = 1; j <= 10; j++) {
        const at = y + j * 0.225
        sheet(k, r, jamb, at, at + 0.025, 0.033, '#86553c')
      }
    }
  }
}

function stairGlazing(k: Kit, floors: number[]) {
  const low = 3.67
  const top = floors.at(-1)! - 0.45
  const middle = (low + top) / 2
  // Narrow masonry return and the steel cap over the two glazed shafts.
  panel(k, 0, 0.41, 3.58, top + 0.67, 0.07, coat('gault:#c9b89e'))
  k.box(3.29, top + 0.44, 0.11, 5.78, 0.84, 0.24, 'enamel:#546577')
  k.box(3.29, top + 0.89, 0.112, 5.84, 0.06, 0.28, 'metal:#8496a4')
  for (const [l, r, tint, rails] of [
    [0.51, 2.62, 'lamplitGlass:#75b2df', false],
    [3.05, 5.99, 'lamplitGlass:#c9d7da', true],
  ] as const) {
    panel(k, l, r, low, top, 0.04, flat(tint), 0, 0.79, 1.26)
    sheet(k, l, r, low, top, 0.16, 'plateGlass:#a5bcc2')
    for (const x of [l, (l + r) / 2, r]) k.box(x, middle, 0.17, 0.069, top - low, 0.084, frame)
    for (const y of [low, top]) k.box((l + r) / 2, y, 0.12, r - l, 0.085, 0.21, frame)
    for (const y of floors.slice(2, -1)) {
      k.box((l + r) / 2, y - 0.12, 0.09, r - l, 0.22, 0.12, 'enamel:#8794a0')
      if (rails) balustrade(k, l + 0.04, r - 0.04, y, 0.114, '#604f41', 1.02)
      else sheet(k, l, r, y + 0.51, y + 0.57, 0.18, frame)
      sheet(k, l, r, y + 1.07, y + 1.14, 0.19, frame)
    }
  }
  k.box(1.01, middle, 0.17, 0.054, top - low, 0.084, frame)
}

// Keep the flight inside the existing solid. Only the paved apron in
// front of the bottom riser is walkable. Depth and five rises estimated.
function entrance(k: Kit, { x, w, top, deep }: Opening, datum: number) {
  const l = x - w / 2
  const r = x + w / 2
  const toe = k.ground(x, 0) - datum + 0.03
  const steps = 5
  const rise = 0.15
  const landing = toe + steps * rise
  for (let i = 0; i < steps; i++) {
    const front = -0.3 * i
    const back = i === steps - 1 ? -deep : front - 0.3
    const high = toe + (i + 1) * rise
    // Carry the risers to the building datum below the sloping pavement.
    k.box(x, high / 2, (front + back) / 2, w, high, front - back, 'stone:#bab7b0')
    sheet(k, l, r, high - 0.036, high, front + 0.009, '#d9d7cf')
  }
  const rail = 'metal:#c2c3c1'
  for (const u of [l + 0.12, x + 1.24, r - 0.12]) {
    for (const [y, z] of [
      [toe + rise, -0.1],
      [landing, -1.3],
    ])
      k.box(u, y + 0.46, z, 0.039, 0.92, 0.039, rail)
    k.rod(u, toe + rise + 0.92, -0.1, u, landing + 0.92, -1.3, 0.024, rail, 6)
  }
  // The double doors occupy the first two of the six lights between the 160 mm end posts.
  const bay = (w - 0.16) / 6
  const meeting = l + 0.08 + bay
  for (const u of [meeting - bay / 2, meeting + bay / 2]) {
    k.box(u, landing + 0.085, -deep + 0.09, bay, 0.17, 0.048, frame)
    k.box(u, landing + 1.02, -deep + 0.09, bay, 0.095, 0.048, frame)
  }
  for (const u of [meeting - 0.12, meeting + 0.12])
    k.box(u, landing + 1, -deep + 0.136, 0.035, 0.42, 0.067, rail)
  // Set the letters just above the canopy on two shallow fixing rails.
  k.box(x, top + 0.25, 0.45, w + 0.34, 0.5, 1.06, frame)
  k.box(x, top + 0.51, 0.48, w + 0.41, 0.06, 1.1, 'enamel:#67717c')
  for (const u of [x - 1.89, x, x + 1.89]) k.box(u, top + 1.05, 0.67, 0.046, 1.06, 0.064, 'metal:#6a757d')
  for (const h of [0.82, 1.42]) k.box(x, top + h, 0.72, 4.84, 0.033, 0.066, 'metal:#85959d')
  k.sign(x, top + 1.17, 0.77, 4.92, 0.94, 'Travelodge', 'transparent', '#f7f6ee', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 600,
    height: 0.84,
    raised: true,
  })
  for (const u of [x - 2, x, x + 2]) k.box(u, top - 0.013, 0.38, 0.16, 0.023, 0.12, 'light:#fff0d5')
}

export default {
  *paint(k) {
    const { site, datum, volumes } = blockPlans.get('w238100179')!
    const { floors, walls } = volumes[0]
    const [door] = walls.find((wall) => wall.source.includes(18))!.openings
    const [a, b] = site.points.slice(18, 20)
    rigid(k, datum, () =>
      along(k, a, b, () => {
        stairGlazing(k, floors)
        entrance(k, door, datum)
      })
    )
    yield
    // Paving continues under both window walls. Meet the back of the
    // south footway across the split in Newmarket Road. Stop the wings
    // just outside each return, keeping the full flight's lighter flags.
    const back = [...footwayBack('w367718570', -1).slice(0, -1), ...footwayBack('w834716400', -1, 0, 16)]
    terrain(k, () => {
      forecourt(back, [[1693.67, -555.11], [1669.82, -550.07], a], (p, q, r) => k.tri(p, q, r, 'flags:#aaa69b'))
      forecourt(back, [a, b], (p, q, r) => k.tri(p, q, r, 'flags:#c7c3b9'))
      forecourt(back, [b, [1664.43, -543.46], [1643.18, -539]], (p, q, r) => k.tri(p, q, r, 'flags:#b7b0a3'))
    })
    for (const edge of [16, 20]) {
      yield
      const wall = walls.find((w) => w.source.includes(edge))!
      rigid(k, datum, () =>
        along(k, site.points[edge], site.points[edge + 1], () =>
          streetWing(k, wall, floors, edge === 20, datum)
        )
      )
    }
  },
} satisfies Place
