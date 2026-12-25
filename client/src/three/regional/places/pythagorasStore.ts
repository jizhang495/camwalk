import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, threshold, walls } from '../placeParts'

// Low college building beside the garden of the School of Pythagoras. Nothing
// but its outline is known: OpenStreetMap w158913935 calls it a university
// building, and the Environment Agency surface of 2022 has only sheds and
// shrubs up to 2.5 m there. No photograph or planning record was found. This is
// a plain single-storey shell in the brick and slate of its neighbours, and
// every height, opening and finish of it is an estimate.
const brick = 'stock:#cbbda8',
  slate = 'slate:#a09f9d',
  frame = '#4d5350',
  eaves = 2.55,
  ridge = 4.1

function store(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  walls(k, site, eaves, (face, base, i) => {
    k.box(0, (base + eaves) / 2, -0.11, face.w, eaves - base, 0.22, brick)
    if (i % 2) return
    const n = 5,
      pitch = face.w / n
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5) * pitch - face.w / 2
      if (!i && j % 2) houseDoor(k, x, threshold(k, site, face, x), 'matte:#4a5650', frame, false)
      else glazed(k, x, 1.05, 1.5, 1.1, { frame, lights: 3 })
    }
  })
  k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yawOf(a, b), () =>
    pitched(k, {
      w: Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
      d: Math.hypot(d[0] - a[0], d[1] - a[1]) / 2,
      eaves,
      ridge,
      finish: slate,
      wall: brick,
      trim: frame,
    })
  )
}

export default { homes: { w158913935: store } } satisfies Place
