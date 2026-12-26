import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { homePlans, toWorld } from '../homePlan'
import { kerb, kerbside, road, walk } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { flowers, front, named } from '../sturtonFronts'
import { kerbMarks, kerbOf, patches } from '../sturtonKerb'
import { bays, drives, east, lines, west } from './plans/sturtonMid'

// The surface of Sturton Street from Sleaford Street to Milford Street. Double
// yellow lines on the west side and the row of cars on the east side:
// https://www.geograph.org.uk/photo/6035220 (January 2019) and
// https://www.geograph.org.uk/photo/5219974 (June 2016). Estimated: where the lines
// and the bays start and end. The red cornice of 100 on its side to Sleaford Street:
// https://www.geograph.org.uk/photo/6661189 (1 November 2020). The cypress of 115:
// https://capturingcambridge.org/sturton-town/sturton-street/ (12 September 2021), like
// the gate beside it and the boxes and name of 113.
const way = 'w1113762765'
const left = kerbOf(west, [[67.4, 70.84]], drives)
const right = kerbOf(east, [[0, 3.4]], [])

/**
 * The street bends by two degrees at Milford Street, where its two mapped ways meet. Each ends square to
 * its own line, which leaves a wedge between them on the east side, 13 cm wide at the back of the pavement.
 */
function bend(k: Kit) {
  const [south, north] = [way, 'w3128389'].map((id) => region.roads.find((f) => f.id === id)!),
    [a, b] = [roadSection(south, south.points.length - 2), roadSection(north, 0)]
  const wedge: typeof a = { ...a, point: (t, r, h) => (t ? b.point(0, r, h) : a.point(1, r, h)) }
  terrain(k, () => {
    strip(k, wedge, 0, 2.95, road, -0.009)
    strip(k, wedge, 2.95, 3.08, kerb, 0.004)
    strip(k, wedge, 3.08, [4.22, 4.6], walk, -0.028)
    for (const inset of [0.2, 0.33]) strip(k, wedge, 2.925 - inset, 2.975 - inset, 'marking:#cbb057', -0.003)
  })
}

/** Cornice of the former shop round the corner of Sleaford Street, on brackets. */
function cornice(k: Kit) {
  const { frame, datum, main } = homePlans.get('w134241454')![0],
    red = '#8a3530',
    dark = '#6d2926'
  // The end wall runs back from the left end of the front, not quite square to it.
  const { p, q } = main.edges.find((e) => e.face === 'left')!,
    [[u, v], [a, b]] = p[1] < q[1] ? [p, q] : [q, p],
    long = Math.min(7.4, Math.hypot(a - u, b - v))
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () =>
      k.at(u, 0, -v, Math.atan2(v - b, u - a), () => {
        k.box(-long / 2 + 0.1, 2.93, 0.15, long + 0.2, 0.09, 0.32, red)
        k.box(-long / 2 + 0.08, 2.84, 0.11, long + 0.12, 0.1, 0.22, dark)
        k.box(-long / 2, 2.7, 0.03, long, 0.2, 0.06, red)
        for (let i = 0; i < 9; i++) k.box(-0.14 - i * 0.88, 2.74, 0.12, 0.11, 0.22, 0.18, red)
      })
    )
  )
}
/** Slender cypress before the bay of 115, behind its hedge and as high as the upper windows. */
function cypress(k: Kit) {
  const { frame } = homePlans.get('w134271452')![0],
    [x, z] = toWorld(frame, [3.35, -1.3]),
    green = foliage('#5d8440')
  rigid(k, k.ground(x, z), () => {
    for (const [y, w, h] of [
      [0, 0.9, 1.6],
      [0.9, 0.86, 1.5],
      [1.75, 0.7, 1.35],
      [2.6, 0.46, 1.25],
    ])
      leafyShrub(k, [x, y, z], w, h, green, { size: 0.3, cards: 75, seed: y })
  })
}

/** Iron gate of the passage beside 115, open against the wall of 113. */
function sideGate(k: Kit) {
  const { frame, garden } = homePlans.get('w134271452')![0],
    [[from]] = garden!.gates,
    [x, z] = toWorld(frame, [from - 0.28, -1.55]),
    iron = '#1f2123'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(-frame.dz, frame.dx) + Math.PI / 2, () => {
      const wide = 1.15,
        high = 1.02
      k.box(-0.03, high / 2, 0, 0.05, high + 0.1, 0.05, iron)
      for (const y of [0.1, 0.55, high - 0.03]) k.box(wide / 2, y, 0, wide, 0.03, 0.02, iron)
      for (let i = 0; i < 11; i++)
        k.rod(i * (wide / 10), 0.1, 0, i * (wide / 10), high - 0.03, 0, 0.009, iron, 5)
      // Scrolls along the top.
      for (let i = 0; i < 12; i++) {
        const at = (j: number): [number, number, number] => {
          const t = (j / 12) * Math.PI
          return [wide / 2 - 0.54 * Math.cos(t), high + 0.1 * Math.abs(Math.sin(2 * t)) + 0.05 * Math.sin(t), 0]
        }
        k.rod(...at(i), ...at(i + 1), 0.009, iron, 5)
      }
    })
  )
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, right)
    kerbside(k, f, index, section, -1, left)
    streetParking(k, f.id, index)
  },
  *paint(k) {
    const edges = { [-1]: west, 1: east }
    kerbMarks(k, way, edges, lines, bays, { [-1]: left, 1: right })
    // Before the shop on the corner of Sleaford Street.
    patches(k, way, edges, [[1, 3.4, 6.6, 'tarmac']])
    bend(k)
    yield
    cornice(k)
    cypress(k)
    sideGate(k)
    yield
    // White boxes with pelargoniums on both upper sills of 113, and its name between them.
    front(k, 'w134271453', (_, holes) =>
      holes.filter((h) => h[2] > 2.4).forEach((h) => flowers(k, h, foliage('#6d8a3f'), '#cfccc2'))
    )
    named(k, 'w134271453', ['FITZROY', 'COTTAGE'])
  },
}
export default place
