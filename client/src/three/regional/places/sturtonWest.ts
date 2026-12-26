import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { paintGarden } from '../homeGarden'
import { homePlans } from '../homePlan'
import { kerbside } from '../kerbside'
import { climber, creeper, evergreen } from '../newnhamPlanting'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { flowers, front, named, thicket, wave, type Rect } from '../sturtonFronts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { pier, scallops, steppedWall } from '../sturtonWalls'
import { bays, between, cars, east, gardens, lines, west } from './plans/sturtonWest'

// The surface of Sturton Street and what grows on its west side. Photographs:
// shrub of 37, ivy of 39, creeper of 47, 49 and 89 and the flowers of 33, 43 and
// 85, all 12 September 2021, on the pages of
// https://capturingcambridge.org/sturton-town/sturton-street/89-sturton-street/ and
// its neighbours. Creeper of 89 in full leaf and the double yellow lines:
// https://www.geograph.org.uk/photo/7845167 (17 July 2023). Name plate of Oswald
// Terrace: https://www.geograph.org.uk/photo/6661189 (1 November 2020).
// Estimated: where the lines and bays start and end, and the marks of the bays.
const way = 'w1113762766'
// Side streets leave no kerb, and the yards beside 23, 93 and 95 have low ones.
const left = kerbOf(
  west,
  [[0, 3]],
  [
    [39.3, 44.7],
    [220.8, 223.2],
    [231.6, 234.4],
  ]
)
const right = kerbOf(
  east,
  [
    [0, 4.4],
    [89.8, 98],
    [247.9, 252.3],
  ],
  []
)

const lush = ['#d3e08e', '#bcd17c', '#e0e8a0', '#a9c26c', '#c8d884']
const green = foliage('#5c7f3a'),
  copper = foliage('#5a3230'),
  bright = foliage('#86a24e'),
  blossom = foliage('#b8434e')

/** Stepped tops on the front walls of 35, 37 and 39, and the short walls between their doors. */
function steppedWalls(k: Kit) {
  const brick = 'brick:#8f6552'
  for (const id of ['w827854969', 'w827854970', 'w827854971']) {
    const { frame, garden } = homePlans.get(id)![0]
    terrain(k, () =>
      k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
        for (const { kind, a, b, height } of garden!.items)
          if (kind === 'wall')
            k.at(a[0], 0, -a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), () =>
              steppedWall(k, Math.hypot(b[0] - a[0], b[1] - a[1]), Math.max(0.87, height + 0.17), brick)
            )
        for (const { home, at, out } of between)
          if (home === id) {
            k.at(at, 0, 0.04, -Math.PI / 2, () => steppedWall(k, out - 0.04, 0.9, brick))
            pier(k, at, out, 0.96, 0.27, brick, 'brick:#7d5546')
          }
      })
    )
  }
}
/** Curves under the white heads of the windows, and of the doors as well where `all` says so. */
function heads(k: Kit) {
  const upper = ['w827854969', 'w827854971', 'w827854972'],
    both = ['w827854959', 'w827854958'],
    all = ['w827854956', 'w827854955', 'w827854954']
  for (const id of [...upper, ...both, ...all])
    front(k, id, ({ options }, holes) => {
      const least = upper.includes(id) ? 2.4 : both.includes(id) ? 0.3 : -1
      for (const [l, r, low, top] of holes)
        if (low > least) scallops(k, [l + 0.08, r - 0.08], top - 0.1, options.lintel!)
    })
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, right)
    kerbside(k, f, index, section, -1, left)
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, way, { [-1]: west, 1: east }, lines, bays, { [-1]: left, 1: right })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    // The last two walls of Oswald Terrace, like those of 1 to 4.
    const [model] = homePlans.get('w1493382958')![0].garden!.items
    for (const { home, gate, walls } of gardens) {
      const plan = homePlans.get(home)![0]
      const { frame, garden } = plan
      const items = walls.map(([a, b]) => ({ ...model, a, b }))
      terrain(k, () =>
        k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () =>
          paintGarden(k, { ...plan, garden: { ...garden!, paving: [], items, gates: [gate] } })
        )
      )
    }
    yield
    steppedWalls(k)
    heads(k)
    yield
    // The shrub of 37 spreads from bare stems over the whole front and part of its door.
    front(k, 'w827854970', () => {
      for (const [i, [x, y, out]] of [
        [1.2, 3.1, 0.75],
        [1.9, 3.7, 0.6],
        [2.7, 3.6, 0.8],
        [3.4, 3.2, 0.6],
        [4, 2.8, 0.8],
      ].entries())
        k.rod(2.55 + 0.09 * (i - 2), -0.05, 0.62, x, y, out, 0.03, '#4d4234', 5)
      for (const [i, [x, y, z, w, h, d, cards]] of [
        [2.35, 4.15, 0.62, 2, 1.95, 0.95, 560],
        [1.05, 3.55, 0.66, 1.15, 1.25, 0.8, 240],
        [3.65, 3.3, 0.66, 1.15, 1.35, 0.8, 180],
        [2.2, 5.6, 0.5, 1.15, 0.85, 0.7, 110],
        [2.5, 2.75, 0.8, 1.4, 0.85, 0.75, 150],
      ].entries())
        thicket(k, [x, y, z], [w, h, d], bright, { cards, seed: i * 1.3 })
    })
    // A green and a dark red shrub behind the wall of 41, both clipped.
    front(k, 'w827854972', () => {
      for (const [i, [x, wide, high]] of [
        [1.12, 1.1, 2.15],
        [2.7, 0.94, 1.9],
      ].entries())
        for (const [j, [u, y]] of [
          [-0.42, 0.7],
          [0.42, 0.7],
          [-0.42, 0.33],
          [0.42, 0.33],
        ].entries())
          thicket(
            k,
            [x + u * wide, y * high, 0.7 + 0.04 * u],
            [0.62 * wide, 0.33 * high, 0.6],
            i ? copper : green,
            { cards: 150, seed: i + j * 1.3, shoots: 0.2, clipped: true }
          )
    })
    yield
    // Clipped ivy round the window of 39.
    front(k, 'w827854971', (_, holes) =>
      climber(k, 391, [0.35, 2.62], (x) => 2.92 + 0.12 * wave(x, 1), holes, evergreen, {
        z: 0.07,
        size: 0.36,
        density: 85,
      })
    )
    // Creeper up the south corner of 47, where it stands forward of 45.
    front(k, 'w37803025', (_, holes) => {
      climber(k, 471, [-0.02, 0.55], (x) => 3 - 2.4 * x + wave(x, 2), holes, creeper, {
        density: 60,
        size: 0.4,
      })
      k.at(0, 0, 0, -Math.PI / 2, () =>
        climber(k, 472, [-1.85, 0.02], (x) => 3.5 + 0.5 * x + wave(x, 3), [], creeper, {
          density: 60,
          size: 0.42,
        })
      )
    })
    // A few shoots down from the gutter of 49.
    front(k, 'w827854959', ({ wide }, holes) =>
      climber(
        k,
        491,
        [wide - 0.62, wide + 0.05],
        (x) => 5.72 + 0.1 * wave(x, 4),
        [...holes, [wide - 0.7, wide - 0.28, 0, 4.1 + 0.2]],
        creeper,
        { foot: 2.7, density: 55, size: 0.36 }
      )
    )
    yield
    // The north end of 89 is under creeper from the gutter to the sills.
    front(k, 'w827854974', ({ wide }, holes) => {
      const fall = (x: number) => Math.max(0.9, 4.6 - 2.2 * (x - 1.4)) + wave(x, 5)
      const bare: Rect[] = Array.from({ length: 14 }, (_, i) => {
        const x = 1.3 + i * 0.24
        return [x, x + 0.24, -1, x > wide - 0.75 ? 0.75 : fall(x)]
      })
      climber(k, 891, [1.35, wide + 0.04], () => 5.74, [...holes, ...bare], lush, {
        z: 0.05,
        density: 95,
        size: 0.4,
      })
      // Round the corner on the end wall.
      k.at(wide, 0, 0, Math.PI / 2, () =>
        climber(k, 892, [-0.02, 3.4], (x) => 6.1 + 0.42 * x + wave(x, 6), [[-1, 4, -1, 1.1]], lush, {
          z: 0.05,
          density: 70,
          size: 0.44,
        })
      )
    })
    yield
    front(k, 'w37802821', (_, holes) => flowers(k, holes.find((h) => h[2] > 2.4)!, blossom))
    front(k, 'w827854976', (_, holes) =>
      holes.filter((h) => h[1] - h[0] < 1.15 && h[2] > 0.3).forEach((h) => flowers(k, h, blossom))
    )
    // Two dark red cordylines before the bay of 43.
    front(k, 'w827854973', ({ wide }) => {
      for (const [i, x] of [wide * 0.62 - 0.95, wide * 0.62 + 0.95].entries())
        clump(k, [x, 0, 0.98], 0.85, 0.62, '#8a4650', { seed: i * 2, cards: 14 })
    })
    named(k, 'w827854947', ['BEDFORD', 'COTTAGES', '1878'])
    named(k, 'w134269693', ['YORK', 'HOUSE'])
    front(k, 'w1493382955', () => {
      k.box(1.42, 4.3, 0.012, 1.42, 0.19, 0.024, '#20252b')
      k.sign(1.42, 4.3, 0.026, 1.38, 0.16, 'OSWALD TERRACE', '#20252b', '#e6e5df', 0, {
        border: false,
        height: 0.62,
        tracking: 0.08,
      })
    })
  },
}
export default place
