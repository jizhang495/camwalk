import { LatheGeometry, Matrix4, Vector2, type BufferGeometry } from 'three'
import { stamp, terrain, type Kit } from '../kit'
import { limestone } from '../limestone'
import { fitzBoundary } from './fitzBoundary'

// 17 July 2024, Bastian Greshake Tzovaras, Panoramax. The main gate
// stands between two pairs of wreath piers. The masonry gives way to
// iron fencing at the garden wicket beside the Marlay link.
// https://panoramax.openstreetmap.fr/images/a3/20/da/cb/0549-42fb-bf89-27ffd0870192.jpg
// https://panoramax.openstreetmap.fr/images/74/78/b5/6b/b7ed-4478-96a2-df7096f1aca7.jpg
const iron = 'enamel:#31433b',
  gold = 'metal:#ca9d48'
const stone = limestone('#b9b7ae', 0.12),
  plinth = limestone('#a3a197', 0.36),
  cap = limestone('#aba99e', 0.42)
const punched = ['tooledStone:#838174', 'tooledStone:#908f81', 'tooledStone:#8c887f', 'tooledStone:#838577']

function pier(k: Kit, w: number, wreath: boolean) {
  k.box(0, 0.265, 0, w, 0.818, w, plinth)
  if (wreath) k.box(0, 0.495, w / 2, w - 0.035, 0.311, 0.019, 'honedStone:#77786e')
  k.box(0, 0.694, 0, w + 0.04, 0.105, w + 0.04, cap)
  k.box(0, 1.486, 0, w - 0.23, 1.494, w - 0.23, stone)
  k.box(0, 2.24, 0, w - 0.072, 0.102, w - 0.072, cap)
  k.box(0, 2.358, 0, w + 0.194, 0.14, w + 0.194, plinth)
  k.box(0, 2.457, 0, w - 0.06, 0.067, w - 0.06, cap)
  if (!wreath) return
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    k.box(0.24 * Math.cos(a), 1.563 + 0.24 * Math.sin(a), (w - 0.23) / 2, 0.094, 0.128, 0.147, plinth, 0, 0, a)
  }
}

// One turned profile in place of a cone and two blocks. Spend more of
// the silhouette on the rounded belly than on facets around the shaft.
// Both ends disappear into the stone courses, even where the grade changes.
let baluster: BufferGeometry | undefined
function turnedStone() {
  const profile = [
    new Vector2(0.158, 1.013),
    new Vector2(0.069, 1.158),
    new Vector2(0.155, 1.235),
    new Vector2(0.164, 1.354),
    new Vector2(0.065, 1.637),
    new Vector2(0.165, 1.872),
  ]
  const shape = new LatheGeometry(profile, 5)
  const { position, uv } = shape.attributes
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.74 * uv.getX(i), position.getY(i))
  return shape.toNonIndexed()
}

function balustrade(k: Kit, w: number) {
  // Andrew Dunn's sunlit 2004 frontage shows deep punches only on the
  // bottom row of blocks. The recessed bed also closes the joints on slopes.
  // https://commons.wikimedia.org/wiki/File:FitzwilliamMuseum.jpg
  k.box(0, 0.186, 0, w, 0.662, 0.518, 'honedStone:#5b5a52')
  const blocks = Math.round(w / 1.08)
  const span = w / blocks
  for (let i = 0; i < blocks; i++) {
    const x = (i + 0.5) * span - w / 2
    k.box(x, 0.178, 0, span - 0.019, 0.655, 0.568, punched[(i + Math.floor(i / 3)) % punched.length])
  }
  k.box(0, 0.74, 0, w, 0.484, 0.558, 'honedStone:#898880')
  k.box(0, 0.562, 0, w, 0.026, 0.572, 'honedStone:#656356')
  k.box(0, 0.514, 0, w, 0.082, 0.617, cap)
  k.box(0, 0.894, 0, w, 0.057, 0.57, 'honedStone:#67685f')
  k.box(0, 0.989, 0, w, 0.153, 0.606, cap)
  k.box(0, 1.889, 0, w, 0.135, 0.476, 'honedStone:#89887e')
  k.box(0, 2.003, 0, w, 0.102, 0.584, cap)
  // Shallow S-shaped cast brackets turn back under the protective rail.
  // https://historicengland.org.uk/listing/the-list/list-entry/1126276
  k.box(0, 0.952, 0.333, w, 0.046, 0.068, iron)
  const spikes = Math.round(w / 0.205)
  for (let i = 0; i < spikes; i++) {
    const x = w * ((i + 0.5) / spikes - 0.5)
    k.tri([x - 0.019, 0.945, 0.358], [x, 0.776, 0.334], [x + 0.019, 0.945, 0.358], iron)
  }
  const posts = Math.round(w / 2.02)
  for (let i = 0; i < posts; i++) {
    const x = w * ((i + 0.5) / posts - 0.5)
    k.box(x, 0.943, 0.346, 0.102, 0.102, 0.096, iron)
    k.box(x, 0.837, 0.331, 0.054, 0.258, 0.068, iron)
    for (const side of [-1, 1]) {
      const bow = x + side * 0.073
      k.rod(x, 0.882, 0.356, bow, 0.72, 0.384, 0.023, iron, 5)
      k.rod(bow, 0.72, 0.384, bow, 0.65, 0.38, 0.023, iron, 5)
      k.rod(bow, 0.65, 0.38, x + side * 0.028, 0.605, 0.358, 0.023, iron, 5)
    }
    k.box(x, 0.6, 0.321, 0.089, 0.061, 0.12, iron)
    if (i === 0 || i === posts - 1) {
      k.cyl(x, 1.024, 0.347, 0.009, 0.043, 0.086, gold, 5)
      for (const side of [-1, 1]) k.rod(x, 0.983, 0.354, x + side * 0.073, 1.029, 0.362, 0.018, gold, 4)
    }
  }
  const count = Math.round(w / 0.477)
  const place = new Matrix4()
  for (let i = 0; i < count; i++) {
    const x = w * ((i + 0.5) / count - 0.5)
    stamp(k, (baluster ??= turnedStone()), place.makeTranslation(x, 0, 0), 'render:#aaa79e')
  }
}

function rail(k: Kit, w: number, kind: 'pickets' | 'leaf' | 'wicket') {
  const leaf = kind === 'leaf',
    wicket = kind === 'wicket'
  if (leaf) {
    k.box(0, 0.32, 0, w, 0.408, 0.106, iron)
    k.box(0, 0.586, 0, w, 0.063, 0.102, iron)
    for (const y of [0.969, 1.532]) k.box(0, y, 0, w, 0.082, 0.072, iron)
    k.box(0, 1.761, 0, w, 0.078, 0.091, iron)
    for (const side of [-1, 1]) k.box(side * (w / 2 - 0.052), 1.07, 0, 0.101, 1.98, 0.156, iron)
  } else if (wicket) {
    k.box(0, 0.103, 0, w, 0.083, 0.08, iron)
  } else {
    k.box(0, 0.147, 0, w, 0.533, 0.352, plinth)
    k.box(0, 0.445, 0, w, 0.074, 0.362, cap)
  }
  k.box(0, 1.937, 0, w, 0.05, 0.073, iron)
  const n = Math.round(w / (leaf ? 0.161 : 0.174))
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    const tall = leaf || (!wicket && i % 12 === 0)
    k.box(
      x,
      wicket ? 1.047 : 1.211,
      0,
      leaf ? 0.061 : tall ? 0.044 : 0.029,
      wicket ? 1.924 : 1.596,
      tall ? 0.052 : 0.031,
      iron
    )
    if (tall) {
      k.cyl(x, 2.07, 0, 0.004, 0.056, 0.151, gold, 6)
      if (leaf) k.cyl(x, 0.553, 0, 0.003, 0.042, 0.112, gold, 6)
    }
  }
}

// Keep the pillars vertical and carry each short rail along the grade.
// Only the district owns this street boundary.
export function museumBoundary(k: Kit) {
  terrain(k, () => {
    for (const {
      centre: [x, z],
      yaw,
      width,
      kind,
    } of fitzBoundary) {
      k.at(x, 0, z, yaw, () => {
        if (kind === 'pier' || kind === 'wreath') pier(k, width, kind === 'wreath')
        else if (kind === 'balustrade') balustrade(k, width)
        else rail(k, width, kind)
      })
    }
  })
}
