import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { blockPlans } from '../homeBlockPlan'
import { coat, face, flat, panel } from '../homeFinish'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'

// John Sutton, 1 February 2021, https://www.geograph.org.uk/photo/6743615
// The fence runs in front of two walls. Its exact line is unknown. Keep
// the screens tight against the walls, off the door path between them.
// The dark backing shows through narrow joints between weathered boards.
const boards = ['#876a4d', '#967d61', '#897459', '#806447', '#927555', '#997f64', '#826852']
function screen(k: Kit, w: number, datum: number) {
  const bays = Math.round(w / 1.83)
  const count = bays * Math.round(w / (bays * 0.14))
  const low = Math.min(k.ground(0, 0), k.ground(w, 0)) - datum - 0.12
  const high = 1.81
  k.box(w / 2, (low + high) / 2, 0.073, w, high - low, 0.04, '#524232')
  for (let i = 0; i < count; i++) {
    const x = (i * w) / count
    const paint = flat(boards[(5 * i + Math.floor(i / 3)) % boards.length])
    panel(k, x, x + w / count - 0.006, 0.06, high + (i % 3) * 0.008, 0.106, paint, 0, 0.57, 1)
  }
  k.box(w / 2, (low + 0.1) / 2, 0.087, w, 0.1 - low, 0.065, '#645338')
  for (let i = 0; i <= bays; i++)
    k.box(0.045 + ((w - 0.09) * i) / bays, (high + low) / 2, 0.097, 0.09, high - low + 0.11, 0.09, '#70563e')
}

function westEnd(k: Kit) {
  const { frame, datum, volumes, options } = blockPlans.get('w172139890')!
  const render = coat(options.finishes!.r)
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      for (const i of [9, 11]) {
        const wall = volumes[0].walls.find((w) => w.source.includes(i))!
        alongEdge(k, wall.p, wall.q, (w) => {
          screen(k, w, datum)
          if (i !== 9) return
          // Each strip meets its own verge, including the short steep step
          // where the main roof takes over. Keep the join behind the boards.
          for (const { x0, x1, y0, y1 } of wall.stretches) {
            const uv = [
              [x0, 0.15],
              [x1, 0.15],
              [x1, y1 - 0.04],
              [x0, y0 - 0.04],
            ] as [number, number][]
            face(
              k,
              uv.map(([x, y]) => [x, y, 0.024]),
              render,
              uv,
              [0.7, 0.7, 1, 1]
            )
          }
          // A dark rainwater pipe at the junction and two small vents.
          const top = wall.stretches.at(-1)!.y1
          k.cyl(w - 0.08, (top + 1.75) / 2, 0.072, 0.045, 0.045, top - 1.75, '#39332d', 7)
          for (const [x, y] of [
            [0.67, 2.31],
            [1.87, 3.14],
          ]) {
            k.box(x, y, 0.04, 0.2, 0.19, 0.04, '#aaa18e')
            for (const dy of [-0.05, 0, 0.05]) k.box(x, y + dy, 0.063, 0.16, 0.02, 0.015, '#645b4d')
          }
        })
      }
    })
  )
}

// The reinstatement and scuffed yellow lines in Sutton's photograph.
// Estimate their lengths from the kerb returns. Use the road mitres so
// the markings follow the bend and stop short of the dropped kerbs.
function bend(k: Kit) {
  const f = region.roads.find((way) => way.id === 'w4196839')!
  for (const index of [1, 2, 3]) {
    const section = roadSection(f, index)
    const { half, d } = section
    if (index === 2) {
      strip(k, section, -half, half, 'asphalt:#938678', -0.005, 0.7, 0.7 + 0.4 / d)
    }
    const start = index === 1 ? 1 - 5.1 / d : 0
    const end = index === 3 ? 4.4 / d : 1
    for (const side of [-1, 1]) {
      for (const inset of [0.18, 0.32]) {
        const r = side * (half - inset)
        strip(k, section, r, r - side * 0.055, 'marking:#b79a51', -0.001, start, end)
      }
    }
  }
}

// Elsworth Place. Use the five projecting pairs of garage fronts on
// w172139890 and w172139885 in the 16 December 2026 OSM extract. The
// particulars for nos 2 and 6 are cited in streets/w4196839.ts. Estimate
// the limits of the forecourt and the finishes of the individual drives.
export default {
  *paint(k) {
    terrain(k, () => bend(k))
    westEnd(k)
    yield
    // Hard standing in the two visible entrance recesses opposite. The
    // limits are estimated at the mouths, below the existing door flags.
    const north = blockPlans.get('w172139888')!.site.points
    for (const i of [1, 5]) pave(k, north.slice(i, i + 4), -0.024, 'asphalt:#948b7f')
    yield
    // At the western pair of bays, the back of the 1.48 m footway
    // passes within half a metre of the corner. Follow both bends.
    pave(
      k,
      [
        [1362.8, 1768.5],
        [1368.7, 1766.3],
        [1367.54, 1762.89],
        [1364.68, 1764.3],
        [1362.58, 1767.87],
      ],
      -0.029,
      'pavers:#b3aaa0'
    )
    pave(
      k,
      [
        [1374, 1764.6],
        [1378.9, 1762.8],
        [1377.34, 1758.18],
        [1372.57, 1760.46],
      ],
      -0.029,
      'herringbone:#ac9381'
    )
    yield
    // The lane ends at (1402.1, 1752.6). Continue the hard standing
    // between its south pavement and the six eastern paths. Leave a
    // triangular lawn in the angle with the west range.
    pave(
      k,
      [
        [1386.19, 1765.25],
        [1408.8, 1756.64],
        [1415.73, 1756.54],
        [1417.87, 1755.72],
        [1417.6, 1755.03],
        [1404.28, 1755.03],
        [1403.49, 1756.58],
        [1400.2, 1757.79],
        [1394.6, 1758.16],
        [1390.28, 1757.46],
        [1385.09, 1762.4],
      ],
      -0.034,
      'asphalt:#99948f'
    )
    yield
    // Keep the door flags above the edges of the drives.
    pave(
      k,
      [
        [1390.2, 1767.9],
        [1395.2, 1766],
        [1393.76, 1762.23],
        [1388.69, 1764.14],
      ],
      -0.023,
      'herringbone:#af9787'
    )
    pave(
      k,
      [
        [1400.2, 1763.7],
        [1405.9, 1761.5],
        [1404.61, 1758.11],
        [1398.9, 1760.28],
      ],
      -0.023,
      'pavers:#b3aaa0'
    )
    pave(
      k,
      [
        [1410, 1759.8],
        [1416.1, 1757.5],
        [1415.49, 1755.96],
        [1408.75, 1756.51],
      ],
      -0.023,
      'herringbone:#b59882'
    )
  },
} satisfies Place
