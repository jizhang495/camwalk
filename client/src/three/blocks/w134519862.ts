import type { Kit } from '../kit'
import { paradeGallery } from '../ParadeGallery'
import { paradeBalcony, paradeDrain } from '../ParadeShops'
import { coat, flat, soldiers } from '../regional/homeFinish'
import { paintWall, type Hole } from '../regional/homeFronts'
import { bar, ellipse, panel, strip } from '../regional/millPanels'
import { length, yawOf } from '../streetPlan'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

const iron = 'metal:#262629',
  white = '#efede5'

// The same three projecting balconies appear in both overlapping photos.
// The other upper opening has a short plain guard over a sash.
function guard(k: Kit, x: number, low: number, w: number, sash: boolean) {
  if (sash) {
    bar(k, x, low - 0.039, 0.287, w + 0.176, 0.092, 0.292, white)
    for (let i = 0; i < 4; i++) bar(k, x + (i / 3 - 0.5) * w, low + 0.04, 0.307, 0.02, 1.01, 0.063, iron)
    for (const y of [0.121, 0.258, 0.53]) bar(k, x, low + y, 0.307, w, 0.021, 0.031, iron)
    return
  }
  const span = w + 0.154
  // Guard occupies about two fifths of the tall glazed opening.
  paradeBalcony(k, x, low, span, 0.906)
  const pitch = span / 12
  for (let i = 0; i < 12; i++) {
    const u = x + (i - 5.5) * pitch
    for (const s of [-1, 1]) {
      const edge = u + (s * pitch) / 2
      strip(k, edge, low + 0.538, u, low + 0.69, 0.453, 0.015, iron)
      strip(k, edge, low + 0.692, u, low + 0.593, 0.452, 0.013, iron)
    }
    for (const y of [0.151, 0.835]) ellipse(k, u, low + y, 0.453, 0.031, 0.027, iron, 4)
  }
  for (const y of [0.116, 0.186, 0.703]) bar(k, x, low + y, 0.462, span, 0.015, 0.029, iron)
}

function opening(k: Kit, hole: Hole, upper: boolean, sash: boolean) {
  const { x, w, low, top, lights } = hole
  const h = top - low,
    mid = (low + top) / 2
  const z = 0.142 - hole.deep
  for (const s of [-1, 1]) {
    const y = mid + (s * h) / 4,
      depth = z + (sash && s > 0 ? 0.022 : 0)
    windowGlass(k, x, y, depth, w, h / 2, upper ? 6 : 4, s < 0, upper ? 'glass:#8a9db4' : 'glass:#675e52')
    for (let i = 1; i < lights; i++) {
      const u = x + (i / lights - 0.5) * w
      bar(k, u, y, depth + 0.054, sash ? 0.026 : i === 2 ? 0.107 : 0.092, h / 2, 0.046, white)
    }
    bar(k, x, y, depth + 0.042, w, sash || s < 0 ? 0.025 : 0.083, 0.033, white)
    const jamb = sash ? 0.058 : 0.105
    bar(k, x + (s * (w - jamb)) / 2, mid, 0.127, jamb, h, 0.082, white)
    bar(k, x, mid + (s * (h - 0.055)) / 2, 0.124, w, 0.063, 0.081, white)
  }
  bar(k, x, mid, 0.133, w, sash ? 0.052 : 0.029, 0.083, white)
  const a = x - w / 2,
    b = x + w / 2,
    spread = sash ? 0.18 : 0.239
  soldiers(
    k,
    [
      [a, top, 0.15],
      [b, top, 0.15],
      [b + spread, top + 0.276, 0.15],
      [a - spread, top + 0.276, 0.15],
    ],
    coat(upper && sash ? 'gault:#8f7b62:#ccbb9e:0.9' : 'gault:#67574a:#b8ac98:0.92'),
    0.276,
    a,
    b
  )
  guard(k, x, low, w, sash)
}

// The two views overlap at the little iron plate beside the northern
// balcony. Lettering on the framed tablet is too small to identify.
function wallPlates(k: Kit, w: number) {
  // No. 11, pale stone inset between the pipe and the balcony.
  k.at(0.755, 4.976, 0.142, 0, () => {
    bar(k, 0, 0, 0.014, 0.654, 0.418, 0.021, iron)
    bar(k, 0, 0, 0.029, 0.623, 0.39, 0.024, 'portland:#e8cca0')
    bar(k, 0, 0, 0.047, 0.354, 0.155, 0.029, 'metal:#343437')
    panel(k, 0, 0, 0.05, 0.321, 0.126, '#59626b')
    for (const s of [-1, 1])
      for (const t of [-1, 1]) ellipse(k, s * 0.153, t * 0.056, 0.055, 0.007, 0.007, white, 6)
    for (const y of [-0.024, 0.021]) {
      panel(k, -0.074, y, 0.056, 0.119, 0.012, '#cfcdc1')
      panel(k, 0.069, y, 0.056, 0.137, 0.012, '#cfcdc1')
    }
  })
  k.at(w * 0.284 + 1.227, 4.422, 0.142, 0, () => {
    bar(k, 0, 0, 0.078, 0.236, 0.384, 0.091, iron)
    bar(k, 0, 0, 0.089, 0.201, 0.331, 0.022, 'metal:#403c3c')
    for (const s of [-1, 1]) bar(k, 0, s * 0.18, 0.103, 0.237, 0.024, 0.038, 'metal:#232329')
  })

  // No. 10, a small pointed shield and a pair of blue service markers.
  k.at(w * 0.713 + 1.205, 5.89, 0.142, 0, () => {
    bar(k, 0, 0, 0.045, 0.218, 0.241, 0.055, iron)
    k.tri([-0.109, -0.119, 0.045], [0, -0.169, 0.045], [0.109, -0.119, 0.045], iron)
    bar(k, 0, 0.128, 0.071, 0.276, 0.032, 0.045, iron)
    const emboss = 'metal:#50515a'
    for (const s of [-1, 1]) {
      strip(k, s * 0.088, -0.098, 0, -0.143, 0.052, 0.014, emboss)
      strip(k, s * 0.088, -0.098, s * 0.088, 0.104, 0.052, 0.014, emboss)
      ellipse(k, s * 0.065, 0.082, 0.054, 0.018, 0.018, emboss, 8)
    }
    panel(k, 0, 0.006, 0.053, 0.035, 0.1, emboss)
    panel(k, 0, -0.04, 0.053, 0.084, 0.021, emboss)
  })
  for (const s of [-1, 1])
    k.at(w - 0.34 + s * 0.091, 4.008, 0.142, 0, () => {
      bar(k, 0, 0, 0.024, 0.177, 0.211, 0.03, '#a2a99f')
      panel(k, 0, 0, 0.028, 0.166, 0.202, '#6083a8')
      for (const y of [-0.062, 0.071]) panel(k, 0, y, 0.031, 0.058, 0.015, white)
      for (const y of [-0.023, 0, 0.023]) panel(k, -0.023, y, 0.032, 0.035, 0.008, white)
      for (const d of [-1, 1]) {
        panel(k, -0.023 - d * 0.015, d * 0.012, 0.032, 0.008, 0.024, white)
        strip(k, 0.026, -0.026, 0.026 + d * 0.017, 0.026, 0.032, 0.009, white)
      }
    })
}

function fittings(k: Kit, w: number, top: number) {
  wallPlates(k, w)
  // Above Primavera a pair of opposed curved irons brackets the lower head.
  const path = [
    [0, 0],
    [0.128, 0.035],
    [0.194, 0.141],
    [0.157, 0.337],
    [0.152, 0.482],
    [0.25, 0.572],
    [0.337, 0.594],
  ]
  for (const s of [-1, 1]) {
    const x = 0.714 * w + s * 0.953
    for (let i = 1; i < path.length; i++) {
      const [a, b] = path[i - 1],
        [c, d] = path[i]
      strip(k, x + s * a, 6.371 + b, x + s * c, 6.371 + d, 0.185, 0.05, iron)
    }
  }
  paradeDrain(k, w - 0.078, top)
  bar(k, w - 0.109, 9.581, 0.268, 0.218, 0.169, 0.229, iron)
  // The lower copper collar sits immediately above the stone tablet.
  k.cyl(0.161, 6.105, 0.262, 0.118, 0.116, 1.692, '#e7e3dc', 10)
  for (const y of [5.264, 6.947]) k.cyl(0.161, y, 0.262, 0.153, 0.147, 0.102, '#8b533c', 10)
  k.cyl(0.161, 5.131, 0.262, 0.144, 0.068, 0.18, '#704634', 10)
  k.rod(0.161, 5.068, 0.262, 0.161, 4.863, 0.182, 0.057, '#8b533c', 8)
  bar(k, 0.161, 4.814, 0.219, 0.129, 0.329, 0.091, '#814438')
  // The blue blade faces along the Parade.
  k.at(0.536 * w, 5.95, 0.593, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.831, 1.414, 0.069, '#6ab2c6')
    for (const s of [-1, 1]) {
      k.box(0, 0, s * 0.041, 0.749, 1.311, 0.022, '#e9e8df')
      k.sign(0, 0, s * 0.057, 1.206, 0.214, 'PRIMAVERA', 'transparent', '#2b2524', s < 0 ? Math.PI : 0, {
        vertical: true,
        border: false,
        tracking: 0.177,
      })
    }
  })
  k.rod(w * 0.536, 6.657, 0.134, w * 0.536, 6.657, 1.049, 0.022, iron, 6)
}

function frontage(k: Kit, w: number, top: number) {
  paradeGallery(k, w)
  const holes: Hole[] = []
  for (const upper of [false, true])
    for (const south of [false, true]) {
      const sash = upper && south
      const hole: Hole = {
        kind: 'window',
        x: w * (south ? 0.713 : 0.284),
        low: sash ? 7.482 : upper ? 6.966 : 3.76,
        top: upper ? 9.347 : 6.12,
        w: sash ? 1.27 : upper ? 2.006 : 2.043,
        deep: 0.101,
        lights: sash ? 3 : 4,
      }
      holes.push(hole)
      opening(k, hole, upper, sash)
    }
  // Buff gault on both storeys. The few pink and black repairs are confined to the parapet.
  const gault = coat('gault:#b39a7f:#d4bfa4:0.94')
  const crown = flat('mixedStock:#d4cec1:#c9bba4:0.61', 1.07)
  k.at(0, 0, 0.142, 0, () =>
    paintWall(k, {
      w,
      base: 3.584,
      tops: [
        [0, top],
        [w, top],
      ],
      holes,
      paint: (y) => (y > top - 0.423 ? crown : gault),
      reveal: coat('gault:#98836c'),
      sills: 'plain',
    })
  )
  for (const x of [0.012, w - 0.012]) bar(k, x, (3.584 + top) / 2, 0.143, 0.024, top - 3.584, 0.159, '#a99683')
  bar(k, w / 2, top - 0.533, 0.237, w, 0.162, 0.213, 'portland:#c5bcae')
  bar(k, w / 2, top - 0.425, 0.299, w, 0.064, 0.293, 'stone:#b5a793')
  bar(k, w / 2, top, 0.263, w, 0.086, 0.244, 'stone:#bbae98')
  // Two slim single-pot stacks emerging over the low parapet in the same views.
  for (const u of [0.079, 0.932]) {
    const x = u * w
    k.box(x, top + 1.23, -2.72, 0.586, 2.76, 0.94, 'stock:#ccbaa7')
    k.box(x, top + 2.64, -2.72, 0.637, 0.137, 1.019, 'stock:#baab99')
    k.cyl(x, top + 2.956, -2.72, 0.159, 0.194, 0.51, '#ccad86', 9)
    k.cyl(x, top + 3.2, -2.72, 0.193, 0.18, 0.07, '#ab8e6b', 9)
  }
  fittings(k, w, top)
}

// Historic England 1126175. Whn64's 10.jpg and 11.jpg overlap across
// the two bays. The storefront division falls north of the centre line.
const model: BuildingDetail = {
  id: 'w134519862',
  // Both shops and the solid blue street door between them share this wall.
  shopOpenings: [{ from: [17.75, -50.81], to: [16.61, -41.32], head: 3.584 }],
  name: '10 King’s Parade',
  aliases: ['primavera', 'primavera gallery'],
  view: [7.38, -44.2, 16.9, -43.9, 4.0412],
  facade(_, { yaw, x }) {
    return Math.sin(yaw) < -0.69 && x < 21
  },
  extra(k, { points }, top) {
    const a = points[points.length - 1],
      b = points[0]
    k.at(a[0], 0, a[1], yawOf(a, b), () => frontage(k, length(a, b), top))
  },
}
export default model
