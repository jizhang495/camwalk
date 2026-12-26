import type { Vec2 } from '../../geo'
import { buildingLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import { lights, range, ridge } from './nevileCourt'
import { along } from './trinityGreatHall'
import {
  age,
  ashlar,
  coping,
  cornice,
  courtBands,
  courtBay,
  downpipe,
  iron,
  sash,
  stockStack,
  trim,
} from './trinityEssex'
import type { BuildingDetail } from './types'

// The Essex range on Great Court, the Old Kitchen return in Nevile's
// Court and the sloping service side opposite Bishop's Hostel.
// https://www.trin.cam.ac.uk/download/trinity-college-annual-record-2009/?wpdmdl=29302#page=55
// https://commons.wikimedia.org/wiki/File:Nevile%27s_Court_at_Trinity_College_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:Trinity_College_Great_Court_drone_view.jpg
const id = 'w166155974'
const gault = 'stock:#e2d1b6'
const cut: Vec2 = [-105.01, -273.02]
const rear: Vec2 = [-102.748, -286.534]
type Point = [number, number, number]

// The service doors are almost a metre lower than Windy Passage.
function door(k: Kit, x: number, width: number, stair = false) {
  const ground = k.scope === 'district' ? k.ground(x, 0.193) - buildingLevel(id) : 0
  const sill = ground + 0.081,
    h = stair ? 2.663 : 2.361
  const y = sill + h / 2
  const joinery = stair ? '#463026' : '#504940'
  k.box(x, sill - 0.147, 0.094, width + 0.517, 0.294, 0.303, age)
  k.box(x, y, 0.064, width + 0.483, h + 0.053, 0.207, ashlar)
  k.box(x, y, 0.134, width + 0.165, h, 0.099, '#30251c')
  panel(k, x, y, 0.189, width, h - 0.149, joinery)
  for (const s of [-1, 1]) {
    const u = x + s * width * 0.244
    panel(k, u, y - 0.547, 0.197, width * 0.353, 0.811, '#302521')
    panel(k, u, y - 0.547, 0.203, width * 0.303, 0.751, joinery)
    panel(k, u, y + 0.422, 0.197, width * 0.353, 0.866, stair ? '#302521' : 'glass:#41505a')
  }
  k.box(x, y + h / 2 + 0.065, 0.084, width + 0.602, 0.192, 0.284, trim)
  k.box(x + width * 0.349, sill + 1.054, 0.219, 0.192, 0.061, 0.065, iron)
  if (stair) {
    k.box(x, y + h / 2 + 0.214, 0.103, width + 0.804, 0.122, 0.413, age)
    k.box(x, sill + h - 0.259, 0.208, width - 0.109, 0.243, 0.044, 'glass:#4e606a')
    for (const s of [-1, 1]) panel(k, x + s * 0.205, sill + h - 0.256, 0.232, 0.041, 0.243, ashlar)
  }
}

function passage(k: Kit, w: number) {
  // The southern half faces Q across a two-metre passage. Keep the
  // opening opposite Q clear and omit the court balconies and pipe.
  const exposed = 9.091
  k.at((w - exposed) / 2, 0, 0, 0, () => {
    courtBands(k, exposed, 2)
    courtBay(k, -2.018)
    courtBay(k, 2.018)
    downpipe(k, -exposed / 2 + 0.154)
  })
  k.at(-exposed / 2, 0, 0, 0, () => {
    const span = w - exposed
    k.box(0, 0.086, 0.006, span, 0.796, 0.112, age)
    k.box(0, 3.975, 0.046, span, 0.116, 0.217, ashlar)
    k.box(0, 11.031, 0.031, span, 0.178, 0.246, iron)
    for (const i of [-1, 0, 1]) {
      const x = 0.509 + 3.107 * i
      if (i) sash(k, x, 1.346, 0.934, 1.683, 4)
      sash(k, x, 5.03, 1.017, 2.009, 4)
      sash(k, x, 9.088, 0.918, 1.027, 2)
    }
    door(k, 0.51, 1.379, true)
  })
}

function service(k: Kit, w: number, h: number, lowWidth: number) {
  k.box(0, -0.353, 0.012, w, 1.465, 0.151, 'stone:#97836f')
  k.box(0, 0.387, 0.063, w, 0.125, 0.173, age)
  k.box(0, 3.419, 0.043, w, 0.178, 0.181, ashlar)
  k.box((lowWidth - w) / 2, h - 0.133, 0.019, lowWidth, 0.167, 0.242, iron)
  for (const x of [-7.355, -4.105, -0.846, 3.865, 6.979]) {
    if (x === -4.105) door(k, x, 2.241)
    else {
      sash(k, x, 1.122, 1.316, 1.331, 3)
      panel(k, x, 0.083, 0.112, 1.192, 0.387, '#3d3932')
      for (let i = -1; i <= 1; ++i) panel(k, x, 0.076 + i * 0.097, 0.132, 1.17, 0.043, iron)
    }
    sash(k, x, 4.366, 1.284, 1.866, 4)
    if (x < 0) sash(k, x, 7.496, 1.044, 0.985, 2)
    else sash(k, x, 8.176, 1.179, 1.501, 3)
  }
  for (const x of [-5.817, 0.887, 8.501]) {
    const foot = k.scope === 'district' ? k.ground(x, 0.18) - buildingLevel(id) - 0.081 : 0
    const top = (x < lowWidth - w / 2 ? h : cornice) - 0.11
    k.cyl(x, (top + foot) / 2, 0.184, 0.06, 0.06, top - foot, iron, 7)
    k.box(x, top - 0.076, 0.147, 0.228, 0.319, 0.278, iron)
  }
}

function arch(k: Kit, x: number, pitch: number, filled: boolean) {
  const spring = 2.83,
    r = 1.278
  // Return the stone to a solid back. The arches line up with the
  // cloister, but the terrace remains closed on this side of the court.
  const depth = filled ? 0.052 : -0.248
  const inset = filled ? 'portland:#b9946a' : 'plaster:#aea597'
  k.box(x, 1.908, depth - 0.119, pitch, 5.078, 0.238, inset)
  const pier = pitch / 2 - r
  for (const side of [-1, 1]) k.box(x + side * (r + pier / 2), 1.908, -0.127, pier, 5.078, 0.394, ashlar)
  const point = (i: number, radius: number, z: number): Point => [
    x + radius * Math.cos((i * Math.PI) / 12),
    spring + radius * Math.sin((i * Math.PI) / 12),
    z,
  ]
  for (let i = 0; i < 12; ++i) {
    const a = point(i, r, 0.07),
      b = point(i + 1, r, 0.07)
    const c = point(i, r + 0.19, 0.19),
      d = point(i + 1, r + 0.19, 0.19)
    const e = point(i, r, depth),
      f = point(i + 1, r, depth)
    const u = (i * r * Math.PI) / 12,
      v = ((i + 1) * r * Math.PI) / 12
    k.tri(a, b, e, age, [
      [u, 0],
      [v, 0],
      [u, depth - 0.07],
    ])
    k.tri(e, b, f, age, [
      [u, depth - 0.07],
      [v, 0],
      [v, depth - 0.07],
    ])
    k.tri(a, c, b, ashlar)
    k.tri(b, c, d, ashlar)
    const A: Point = [a[0], 4.43, a[2]],
      B: Point = [b[0], 4.43, b[2]]
    k.tri(a, A, b, ashlar)
    k.tri(A, B, b, ashlar)
  }
  for (const s of [-1, 1]) {
    k.box(x + s * 1.377, 1.209, 0.083, 0.193, 3.249, 0.227, age)
    k.box(x + s * 1.377, spring, 0.119, 0.302, 0.129, 0.248, ashlar)
  }
  k.box(x, 4.191, 0.141, 0.261, 0.244, 0.224, ashlar)
  if (filled) k.at(x, 0, 0.06, 0, () => sash(k, 0, 1.118, 0.756, 1.119, 3, 2))
}

function kitchen(k: Kit, w: number, bays: number) {
  // Continue the string courses and mullioned lights of r9449787.
  // The first arch beside the terrace is blocked below its springing.
  k.box(0, 6.289, -0.125, w, 3.723, 0.407, 'portland:#dbbc91')
  k.box(0, 9.614, 0.011, w, 2.954, 0.119, 'portland:#efdbb8')
  for (const y of [4.47, 8.127]) {
    k.box(0, y, 0.108, w + 0.085, 0.235, 0.261, age)
    k.box(0, y + 0.13, 0.123, w + 0.109, 0.079, 0.309, ashlar)
  }
  coping(k, w, bays)
  const pitch = w / bays
  for (let i = 0; i < bays; ++i) {
    const x = (i + 0.5 - bays / 2) * pitch
    arch(k, x, pitch, i === 0 && bays === 3)
    k.at(x, 0, 0.084, 0, () => {
      lights(k, 0, 6.574, 1.75, 2.066, 3, 'portland:#c4a47e')
      lights(k, 0, 9.943, 1.745, 1.343, 3, ashlar, false)
    })
  }
  downpipe(k, bays === 3 ? -pitch / 2 : -w / 2 + 0.156)
}

export default {
  id,
  name: 'Trinity College · Essex range and Old Kitchen',
  view: [-75.975, -282.892, -93.281, -285.486, 4.14],
  wall: gault,
  roof: 'slate:#a4a4a2',
  // Only the back of the service range has the lower measured eaves.
  // The north end of this way contains two other mapped buildings.
  shell(b) {
    return { ...b, points: [cut, ...b.points.slice(13, 19), rear] }
  },
  facade: () => true,
  extra(k, site, h) {
    const p = site.points
    // Close the shell on the inside edges of w681114793 and w681114794.
    // They supply the three bays against the Wren and the projecting
    // three bays around S stair. Never put a second wall on either face.
    const serviceEnd = [cut, p[12], p[11], p[10], p[9]]
    const shell: Vec2[] = [
      ...serviceEnd,
      p[8],
      p[7],
      p[6],
      [-99.06, -290.93],
      [-97.76, -299.98],
      [-105.45, -301.34],
      ...p.slice(18, 25).reverse(),
      rear,
    ]
    const returns = [p[24], p[23], p[22]].map((a) => shell.indexOf(a))
    range(k, site, shell, cornice, ashlar, [0, 1, 2, 3, ...returns])
    // The Ketton facing stops at the angle onto the service yard.
    // https://www.esc.cam.ac.uk/files/woodcock2023buildingstones.pdf#page=13
    for (let i = 1; i < serviceEnd.length; ++i) {
      const a = serviceEnd[i - 1],
        b = serviceEnd[i]
      const base = k.scope === 'district' ? wallFooting(a, b, buildingLevel(id), -0.14) : -0.14
      along(k, a, b, (w) => {
        k.box(0, (cornice + base) / 2, -0.09, w + 0.024, cornice - base, 0.18, gault)
        k.box(0, cornice - 0.083, 0.019, w + 0.032, 0.168, 0.201, iron)
      })
    }
    range(
      k,
      site,
      [p[2], p[1], p[0], p[27], [-95.11, -309.32], [-96.62, -299.88], [-94.85, -299.63]],
      cornice,
      ashlar,
      []
    )

    along(k, p[2], p[0], (w) => {
      // The middle survey point is 43 mm in front of the chord.
      k.at(0, 0, 0.053, 0, () => {
        courtBands(k, w, 2)
        courtBay(k, -1.998)
        courtBay(k, 1.998)
        downpipe(k, w / 2 - 0.119)
      })
    })
    along(k, p[9], p[6], (w) => passage(k, w))
    along(k, p[24], p[22], (w) => kitchen(k, w, 3))
    along(k, p[22], p[21], (w) => kitchen(k, w, 1))
    along(k, p[14], p[12], (w) => service(k, w, h, length(p[14], cut)))
    along(k, p[17], p[15], () => {
      door(k, -0.187, 1.124)
      sash(k, -0.149, 4.134, 0.815, 1.667, 3, 2)
      sash(k, -0.149, 7.562, 0.804, 0.955, 2, 2)
    })

    // The long ridge continues behind the central projection. Three
    // tall transverse stacks sit on the slope facing Great Court.
    k.at(p[9][0], 0, p[9][1], yawOf(p[9], p[0]), () => {
      const w = length(p[9], p[0])
      k.at(0.741, 0, -0.173, 0, () => ridge(k, w - 0.897, 9.094, cornice, 2.326))
      for (const x of [5.517, 16.274, 28.748]) stockStack(k, x, -3.279, 4.413)
    })
    k.at(p[24][0], 0, p[24][1], yawOf(p[24], p[22]), () => {
      ridge(k, 10.519, 10.312, cornice, 2.549)
      k.box(5.81, 13.722, -5.156, 1.337, 1.094, 1.305, 'metal:#626662')
      k.cyl(5.81, 14.641, -5.156, 0.127, 1.262, 0.863, 'slate:#879194', 4, 0, Math.PI / 4)
    })
  },
} satisfies BuildingDetail
