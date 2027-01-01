import type { Kit } from '../kit'
import { casework, chair, table } from './girtonReading'
import { coat, soldiers } from './homeFinish'
import { panel } from './hughesHall'
import { oars } from './kimberleyBoats'
import { sheet } from './placeParts'
import { frame, lead, ribbon } from './wolfsonParts'
import { glass, hole, pierced } from './wychfieldParts'

// KSJ Room, looking north across East Court. Two photographs show a slim
// header course over each opening, dark timber, two shaded lamps and a higher
// band of golden glazing bars. The lead sill sits just above the Hall arcade.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3771-1024x683.jpg
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3774-1024x683.jpg
const stock = coat('gault:#b78a58:#ba946c:0.43')
export const wall = stock.tint

export function courtGlass(k: Kit, l: number, r: number) {
  const w = r - l,
    mid = (l + r) / 2
  const bays = [-1, 0, 1].map((s) => hole(mid + s * w * 0.321, w * 0.261, 0.065, 2.491))
  pierced(k, [l, r], [-0.35, 5.785], bays, wall, 0.176, stock.gain)
  for (const [i, h] of bays.entries()) {
    const x = (h.l + h.r) / 2
    const door = i === 1
    glass(k, h, -0.176, {
      lights: door ? 2 : 3,
      bars: [door ? 0.824 : 0.52],
      bar: 0.083,
      frame,
      tint: 'plateGlass:#869291',
    })
    k.box(x, 0.167, -0.122, h.r - h.l, 0.207, 0.039, frame)
    if (door) {
      for (const s of [-1, 1]) k.box(x + s * 0.092, 1.067, -0.067, 0.032, 0.341, 0.065, 'metal:#9b7749')
      k.box(x, 0.039, -0.031, h.r - h.l, 0.103, 0.327, 'portland:#9a958b')
    }
    const a = h.l - 0.108,
      b = h.r + 0.108
    soldiers(
      k,
      [
        [a, h.Y, 0.012],
        [b, h.Y, 0.012],
        [b, h.Y + 0.174, 0.012],
        [a, h.Y + 0.174, 0.012],
      ],
      stock,
      0.174,
      a,
      b
    )
  }
  k.box(mid, 3.921, 0.069, w + 0.062, 0.142, 0.22, lead)
  const left = l + 0.24,
    right = r - 0.24
  ribbon(k, left, right, 3.986, 5.705, 9, 'matte:#bd8a50', 0.077, 0.096)
  const width = (right - left) / 9
  for (const i of [0, 3, 5, 8]) {
    const a = left + i * width
    panel(k, a + 0.042, a + width - 0.042, 4.016, 5.691, 0.021, i === 5 ? '#c3bcab' : '#c8bca3')
  }
  for (const i of [1, 4, 7]) {
    const x = left + (i + 0.5) * width
    for (const y of [4.061, 5.64]) k.box(x, y, 0.043, width, 0.084, 0.061, 'matte:#a16b39')
  }
  k.box(mid, 5.761, 0.074, w + 0.071, 0.135, 0.189, lead)
  sheet(
    k,
    [
      [l - 0.039, 5.821, 0.167],
      [r + 0.039, 5.821, 0.167],
      [r - 0.3, 6.4, -0.5],
      [l + 0.3, 6.4, -0.5],
    ],
    lead
  )
}

// The guide identifies the oar wall, carpet, tables and chairs. The Fellows'
// handbook records the book collection and newspapers. Furniture can be
// moved and the layout visible behind the closed glazing is indicative.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-main-buildings
// https://www.wolfson.cam.ac.uk/sites/default/files/2024-11/wolfson_fellows_handbook_1.pdf#page=9
export function commonRoom(k: Kit, l: number, r: number) {
  const wood = 'wood:#835234',
    cloth = '#785046'
  const mid = (l + r) / 2
  k.box(mid, 0.009, -2.51, r - l, 0.115, 4.987, '#645948')
  k.box(mid, 1.753, -4.954, r - l, 3.511, 0.117, '#735442')
  k.box(mid, 3.432, -2.513, r - l, 0.118, 5.019, '#c6b89c')
  for (const x of [l + 0.043, r - 0.043]) k.box(x, 1.739, -2.494, 0.108, 3.471, 4.925, wood)
  k.at(mid, 0.068, 0, 0, () => {
    k.at((r - l) / 2 - 0.139, 0, -2.516, -Math.PI / 2, () =>
      oars(k, 0, 1.926, 2.801, '#ab8058', { turn: 0.388, blade: '#772e32' })
    )
    // The college gives the height of the coffee machine as 1.40 m.
    k.box(0.272, 0.416, -4.575, 1.731, 0.832, 0.593, wood)
    k.box(0.272, 0.856, -4.575, 1.801, 0.054, 0.619, '#a37b54')
    k.box(0.539, 1.141, -4.617, 0.372, 0.517, 0.425, '#333332')
    k.box(0.539, 1.262, -4.398, 0.319, 0.179, 0.053, 'metal:#938a7c')
    k.cyl(0.09, 0.944, -4.462, 0.053, 0.044, 0.123, '#c8bda9', 8)
    for (const s of [-1, 1]) {
      const x = s * 2.366
      k.at(x, 0, -4.449, 0, () => casework(k, s < 0 ? 1.584 : 1.479, 4, wood))
      k.at(x, 0, -1.563, 0, () => {
        table(k, 1.673, 0.845, wood, wood, 0.694)
        k.box(-s * 0.339, 0.724, 0.066, 0.467, 0.059, 0.282, '#c2baa7', 0, 0.224 * s)
        k.box(-s * 0.368, 0.769, 0.103, 0.451, 0.031, 0.277, '#d3c9b4', 0, 0.116 * s)
        const a = s * 0.688
        k.cyl(a, 0.866, 0.129, 0.024, 0.046, 0.347, 'metal:#987141', 8)
        k.cyl(a, 1.061, 0.129, 0.132, 0.194, 0.232, '#e8c88e', 10)
      })
      k.at(x + s * 0.323, 0, -2.39, -s * 0.153, () => chair(k, cloth, wood))
      k.at(x - s * 0.412, 0, -2.283, s * 0.201, () => chair(k, wood, wood))
    }
  })
}
