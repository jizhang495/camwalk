import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { edge, strip } from './darwinCollege'

// The exposed bridge end has scattered grey and dark buff headers but
// little contrast at the joints. Run a single course around the corner.
const stock = 'mixedStock:#effbf5:#9b917c:0.43'
const coping = 'honedStone:#b3aa98'
const cap = 'metal:#b6bec7'
const parapet = 6.06

// Pale gault reflects more than the untinted stock map. A linear gain
// of 1.75 gives a mean face reflectance of (0.56, 0.48, 0.33). Keep the
// lowest courses duller where they meet the damp bridge pavement.
function courses(k: Kit, l: number, r: number, base: number, left: number, right = left) {
  const bottom = base < 1 ? 1.29 : 1.75
  const top = left < 1 ? 1.29 : 1.75
  if (right > base) k.tri([l, base, 0], [r, base, 0], [r, right, 0], stock, undefined, [bottom, bottom, top])
  if (left > base) k.tri([l, base, 0], [r, right, 0], [l, left, 0], stock, undefined, [bottom, top, top])
}

// The small polychrome relief is read from Geograph 6433827. The two
// halves, gold edge, helmet, folded mantling and scroll are distinct.
// Fine charges and the lettering on the ribbon are indistinct.
function collegeArms(k: Kit) {
  const gilt = '#dbb360'
  const red = '#ae3940'
  const blue = '#3266ac'
  const silver = '#cdced2'
  const edge = '#ad915e'
  function face(z: number, finish: string, ...p: Vec2[]) {
    for (let i = 2; i < p.length; i++) {
      const a = p[0],
        b = p[i - 1],
        c = p[i]
      k.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], finish)
    }
  }
  for (const s of [-1, 1]) {
    // Curl each mantle out around the helmet and down behind the rim.
    for (let i = 0; i < 3; i++) {
      const x = s * (0.24 + 0.02 * i),
        y = 0.31 - 0.18 * i
      k.rod(0, y - 0.115, 0.019, x, y, 0.019, 0.034, blue, 5)
      k.rod(x, y, 0.019, x + s * 0.035, y - 0.111, 0.017, 0.025, gilt, 5)
      k.rod(x * 0.69, y - 0.018, 0.046, x, y + 0.023, 0.034, 0.019, i ? silver : red, 4)
    }
    k.box(s * 0.101, -0.396, 0.014, 0.22, 0.079, 0.03, edge, 0, 0, s * 0.242)
    k.box(s * 0.101, -0.39, 0.032, 0.21, 0.056, 0.017, gilt, 0, 0, s * 0.242)
  }
  k.cyl(0, 0.26, 0.006, 0.089, 0.116, 0.24, '#828486', 8)
  for (let i = -2; i <= 2; i++) k.box(i * 0.033, 0.29, 0.104 - i * i * 0.006, 0.014, 0.086, 0.025, silver)
  k.rod(-0.084, 0.393, 0.031, 0.084, 0.393, 0.031, 0.026, gilt, 6)
  const outline: Vec2[] = [
    [-0.195, 0.121],
    [-0.181, -0.182],
    [-0.12, -0.282],
    [0, -0.369],
    [0.12, -0.282],
    [0.181, -0.182],
    [0.195, 0.121],
  ]
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i],
      b = outline[(i + 1) % outline.length]
    k.tri([...a, 0], [...b, 0], [...b, 0.052], edge)
    k.tri([...a, 0], [...b, 0.052], [...a, 0.052], edge)
  }
  face(0.052, gilt, ...outline)
  face(0.057, silver, [-0.171, 0.095], [-0.158, -0.171], [-0.104, -0.26], [0, -0.334], [0, 0.095])
  face(0.061, red, [-0.17, 0.087], [-0.168, 0.015], [0, -0.195], [0, -0.12])
  for (let i = 0; i < 3; i++)
    k.cyl(-0.134 + i * 0.051, 0.003 - i * 0.062, 0.065, 0.014, 0.014, 0.009, gilt, 6, Math.PI / 2)
  face(0.057, blue, [0, 0.095], [0, -0.334], [0.104, -0.26], [0.158, -0.171], [0.171, 0.095])
  face(0.061, red, [0, -0.112], [0, -0.334], [0.104, -0.26], [0.158, -0.171], [0.162, -0.083])
  k.rod(0.075, -0.272, 0.068, 0.075, 0.07, 0.068, 0.015, gilt, 5)
  for (const side of [-1, 1]) k.rod(0.075, -0.047, 0.068, 0.075 + side * 0.056, 0.044, 0.068, 0.014, gilt, 5)
}

function serviceOpening(k: Kit, x: number, door: boolean) {
  const iron = 'enamel:#27282c'
  const h = 2.1,
    w = 0.84
  // A real 130 mm reveal, with a dark well behind the pitched blades.
  k.box(x, 1.65, -0.165, w, h, 0.07, door ? '#514033' : '#14151b')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.019), 1.65, -0.069, 0.038, h, 0.146, '#514b44')
    k.box(x, 1.65 + s * (h / 2 - 0.025), -0.072, w, 0.05, 0.14, iron)
  }
  if (door) {
    for (let i = 1; i < 6; i++) strip(k, x + (i - 3) * 0.128, 1.65, -0.126, 0.009, 2, '#30251f')
    k.box(x - 0.292, 1.57, -0.084, 0.045, 0.19, 0.092, iron)
    k.box(x, 0.57, -0.02, w, 0.112, 0.24, 'honedStone:#71685d')
    return
  }
  const l = x - 0.385,
    r = x + 0.385
  for (let i = 0; i < 28; i++) {
    const y = 0.675 + i * 0.071
    k.tri([l, y, -0.012], [r, y, -0.012], [r, y + 0.048, -0.09], '#302824')
    k.tri([l, y, -0.012], [r, y + 0.048, -0.09], [l, y + 0.048, -0.09], '#302824')
    strip(k, x, y - 0.008, -0.012, 0.77, 0.016, '#928f8b')
  }
}

// x = 0 at the corner, negative towards the water. The two louvres
// straddle the join between the high gable and the lower parapet.
function bridgeFace(k: Kit, w: number, low: number) {
  courses(k, -w, 0, -1.3, 0.6)
  let next = -w
  for (const x of [-5.58, -3.98, -2.24]) {
    courses(k, next, x - 0.42, 0.6, 1.2)
    courses(k, next, x - 0.42, 1.2, 2.7)
    serviceOpening(k, x, x < -5)
    next = x + 0.42
  }
  courses(k, next, 0, 0.6, 1.2)
  courses(k, next, 0, 1.2, 2.7)
  courses(k, -w, 0, 2.7, parapet)
  courses(k, -w, -low, parapet, 8.664)
  const peak = -(w + low) / 2
  k.tri([-w, 8.664, 0], [-low, 8.664, 0], [peak, 10.01, 0], stock, undefined, [1.75, 1.75, 1.75])
  for (const x of [-w, -low]) k.rod(x, 8.664, 0.037, peak, 10.01, 0.037, 0.09, cap, 4)
  k.box(-low / 2, parapet, -0.085, low, 0.104, 0.19, coping)
  k.box(-low / 2 - 0.035, 5.309, -0.143, low - 0.07, 1.514, 0.078, 'stock:#e4dcc6')
  k.at(-1.275, 4.86, 0, 0, () => collegeArms(k))
  // Thin conduit turns along the brickwork beneath the high gable.
  k.rod(-2.56, parapet, 0.026, -2.56, 4.66, 0.026, 0.019, cap, 5)
  k.rod(-2.56, 4.66, 0.026, -4.14, 4.66, 0.026, 0.019, cap, 5)
  for (const x of [-2.65, -3.34, -4.04]) k.box(x, 4.64, 0.029, 0.027, 0.079, 0.045, '#4a4945')
}

function streetReturn(k: Kit, w: number) {
  // The brick upstand screens the lower pitched sheet roof. Its far
  // end meets the existing acoustic wall at the original eave.
  const ridge = 6.31
  courses(k, 0, w, -1.3, 0.6)
  courses(k, 0, w, 0.6, 1.2)
  courses(k, 0, w, 1.2, 4.595)
  for (const [a, b, h, t] of [
    [0, w / 2, parapet, ridge],
    [w / 2, w, ridge, 4.595],
  ]) {
    courses(k, a, b, 4.595, h, t)
    // Pull the back of the upstand inside the acute corner.
    const back = Math.max(0.065, a)
    k.tri([back, 4.595, -0.165], [b, t, -0.165], [back, h, -0.165], stock)
    if (t > 4.595) k.tri([back, 4.595, -0.165], [b, 4.595, -0.165], [b, t, -0.165], stock)
    k.box(
      (a + b) / 2,
      (h + t) / 2,
      -0.08,
      Math.hypot(b - a, t - h),
      0.074,
      0.183,
      coping,
      0,
      0,
      Math.atan2(t - h, b - a)
    )
  }
  // Seen nearly end-on from the bridge. Model the deep timber cheek
  // and folded flashing, retaining the three narrow panels on the face.
  k.at(2.13, 3.726, 0, 0, () => {
    k.box(0, 0.016, 0.127, 0.738, 1.004, 0.277, '#978c81')
    k.box(0, -0.498, 0.132, 0.726, 0.03, 0.279, '#b8a999')
    for (const s of [-1, 1]) {
      k.box(s * 0.369, 0, 0.116, 0.013, 0.869, 0.192, '#aba9a1')
      k.box(0, s * 0.475, 0.269, 0.754, 0.086, 0.057, '#837973')
    }
    for (const i of [-1, 0, 1]) k.box(i * 0.233, 0, 0.273, 0.174, 0.863, 0.04, '#aaa094')
    k.box(0, 0.538, 0.151, 0.813, 0.062, 0.345, 'enamel:#a1a3aa')
    k.box(0, 0.616, 0.017, 0.805, 0.134, 0.039, 'enamel:#ced2cf')
  })
}

function lantern(k: Kit) {
  const boards = ['#d6d3d2', '#ccc8c6', '#d6d4d4', '#c8c4c4', '#cfcbca']
  k.box(0, 6.227, 0, 1.846, 5.543, 1.88, '#918a84')
  for (let i = 0; i < 4; i++) {
    const width = i % 2 ? 1.88 : 1.846
    const depth = i % 2 ? 0.923 : 0.94
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      strip(k, 0, 7.297, depth + 0.007, width, 0.128, '#453f3e')
      for (let j = 0; j < 12; j++) {
        const x = width * ((j + 0.5) / 12 - 0.5)
        const tint = boards[(j + i) % boards.length]
        strip(k, x, 8.153, depth + 0.015, width / 12 - 0.004, 1.585, tint)
        strip(k, x, 6.159, depth + 0.015, width / 12 - 0.004, 2.167, tint)
      }
      for (const x of [-width / 2, 0, width / 2]) k.box(x, 7.01, depth + 0.016, 0.056, 3.924, 0.049, '#b6b2ad')
      k.box(0, 7.36, depth + 0.025, width, 0.049, 0.081, '#ada69f')
    })
  }
  k.box(0, 8.961, 0, 1.949, 0.083, 1.973, '#998268')
  k.box(0, 9.026, 0, 2.001, 0.072, 2.033, 'metal:#7c848f')
  k.box(0, 9.116, 0, 1.958, 0.14, 1.984, cap)
}

export function darwinBridge(k: Kit, river: Vec2, row: Vec2, corner: Vec2, streetEnd: Vec2, link: Vec2) {
  const low = Math.hypot(row[0] - corner[0], row[1] - corner[1])
  edge(k, river, corner, (w) => k.at(w / 2, 0, 0, 0, () => bridgeFace(k, w, low)))
  edge(k, corner, streetEnd, (w) => k.at(-w / 2, 0, 0, 0, () => streetReturn(k, w)))
  // The upper return to the lantern is visible over the parapet. Carry
  // the same courses around the skew joint without a projecting end cap.
  edge(k, row, link, (w) =>
    k.at(low - w / 2, 0, 0, 0, () => {
      courses(k, -low, w - low, -1.3, 4.595)
      courses(k, -low, w - low, 4.595, 8.664)
    })
  )
  // Stand the lantern clear of the higher block on the lower roof.
  k.at(34.053, 0, -9.537, 0, () => lantern(k))
}
