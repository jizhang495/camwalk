import type { Feature } from '../../geo'
import { luardRoad } from '../blocks/luardRoad'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { casement, onFacet } from './homeFronts'
import { pitched } from './placeParts'

// Hills Road Nos. 224–230. Each pair has two main gables and
// one shared rear gable spanning the two narrow garden wings.
const slate = 'slate:#5a5559'
const timber = '#553928'
const pale = 'render:#e5ddca'
const stone = 'stone:#d7c5a6'
const sash = '#f1ede2'

type AtticProfile = {
  eaves: number
  crest: number
  rearEaves: number
  rearCrest: number
  split: number
}

export function atticBay(k: Kit, x: number, finish: string, d: number, half: number, eaves: number) {
  const width = half * 2
  const glazing = width - 1.38
  k.box(x, 1.654, (d - 0.069) / 2, width, 4.112, d + 0.069, finish)
  k.box(x, (eaves + 3.71) / 2, (d - 0.069) / 2, width, eaves - 3.71, d + 0.069, pale)
  k.box(x, 3.703, d + 0.041, width + 0.122, 0.151, 0.219, timber)
  for (const y of [0.88, 4.317]) {
    casement(k, x, y, glazing, 2.102, d + 0.016, 3, 'top', sash)
    k.box(x, y - 0.051, d + 0.041, glazing + 0.334, 0.146, 0.249, stone)
    k.box(x, y + 2.17, d + 0.053, glazing + 0.427, 0.194, 0.198, stone)
    for (const j of [-1, 1]) {
      k.box(x + (j * glazing) / 6, y + 1.044, d + 0.079, 0.118, 2.16, 0.132, stone)
      k.box(x + j * (glazing / 2 + 0.017), y + 1.044, d + 0.061, 0.128, 2.16, 0.172, stone)
      k.box(x + j * (glazing / 2 + 0.022), y + 2.14, d + 0.103, 0.234, 0.292, 0.226, stone)
    }
  }
  k.at(x, 0, d - 2.542, Math.PI / 2, () =>
    pitched(k, {
      w: 2.542,
      d: half,
      eaves,
      ridge: eaves + 2.96,
      finish: coat(slate).tint,
      wall: pale,
      trim: timber,
      verge: 0.177,
      over: 0.123,
      hips: [0, 0.264],
    })
  )
  k.box(x, eaves - 0.041, d + 0.039, width + 0.126, 0.142, 0.172, timber)
  for (const s of [-1, 1]) {
    k.box(x + s * (half - 0.068), (eaves + 3.734) / 2, d + 0.034, 0.115, eaves - 3.734, 0.105, timber)
    k.box(x + s * 0.769, eaves + 0.94, d + 0.046, 0.117, 1.879, 0.098, timber)
    k.box(x + s * 1.179, eaves + 0.633, d + 0.046, 0.086, 1.639, 0.09, timber, 0, 0, s * 0.534)
  }
  casement(k, x, eaves + 0.319, 1.219, 1.541, d + 0.017, 2, 'top', sash)
  k.box(x, eaves + 0.274, d + 0.097, 1.492, 0.128, 0.256, timber)
  k.box(x, eaves + 1.961, d + 0.046, 1.431, 0.107, 0.108, timber)
}

// The surveyed party edge runs in opposite directions in each
// footprint. Use complementary fractions to line up both ridges.
export function atticRoof(k: Kit, b: Feature, south: boolean, finish: string, profile: AtticProfile) {
  const { eaves, crest, rearEaves, rearCrest, split } = profile
  const { wall, point, roof, ridge } = luardRoad(k, b, {
    eaves,
    roofRise: crest - eaves,
    wall: finish,
    roof: slate,
  })
  const seam = south ? 4 + split : 1 - split
  const centre = point(south ? 4 + split / 2 : 1 - split / 2, crest)
  const outside = point(2.5, crest)
  const hip = point(seam, rearCrest)
  const back = point(south ? 5 : 0, rearCrest)
  const foot = point(south ? 1 : 4, rearEaves)
  if (south) {
    roof(3, 4, centre, outside)
    roof(outside, centre, seam, 1, 2)
    roof(hip, back, point(0, rearEaves), foot)
    ridge(hip, back)
    // Seal the shared wall without adding a second verge or gutter.
    const a = point(4),
      c = point(seam)
    k.tri(a, c, centre, finish)
    const low = point(4, -0.402)
    k.tri(low, c, a, finish)
    k.tri(low, point(5, -0.402), c, finish)
    k.tri(c, point(5, -0.402), back, finish)
    k.tri(c, back, hip, finish)
  } else {
    roof(1, 2, outside, centre)
    roof(centre, outside, 3, 4, seam)
    roof(foot, point(5, rearEaves), back, hip)
  }
  ridge(centre, outside)
  const a = south ? hip : foot,
    c = south ? foot : hip
  onFacet(k, [a[0], a[2]], [c[0], c[2]], (w) => {
    k.box(w / 2, (eaves + rearEaves) / 2, 0, w, eaves - rearEaves, 0.102, finish)
    k.tri([0, rearEaves, 0], [w, rearEaves, 0], [south ? 0 : w, rearCrest, 0], finish)
  })
  onFacet(k, b.points[5], b.points[0], (w) => {
    const peak = south ? 0 : w
    k.tri([0, rearEaves, 0], [w, rearEaves, 0], [peak, rearCrest, 0], finish)
    k.rod(south ? w : 0, rearEaves, 0.052, peak, rearCrest, 0.052, 0.099, timber, 5)
  })
  return wall
}
