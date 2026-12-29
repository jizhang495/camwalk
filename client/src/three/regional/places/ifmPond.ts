import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { broadTree } from '../castleEndTrees'
import { clump, dryGrass, type Leaves } from '../hauserParts'
import { beside } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { table } from '../prospectParts'
import { offset } from '../yardPlan'
import { bank, benches, boards, deckYaw, lawn, saplings, tables, tableYaw } from './plans/ifmPond'

// IfM Pond, Smb1001, 19 March 2022. Shore and building from OpenStreetMap.
// https://commons.wikimedia.org/wiki/File:Institute_for_Manufacturing,_Alan_Reece_Building,_Charles_Babbage_Road,_Cambridge.jpg
// The photograph shows the reed bed, a timber landing with backless seats
// and three picnic tables. Dimensions, planting and the east end are estimates.
const straw: Leaves = {
  ...dryGrass,
  width: 0.78,
  height: 0.78,
  tints: ['#d3b68e', '#f1d6ab', '#b79466', '#aca26b', '#74573b'],
}
const near: Vec2[] = [
  [-2079.9, -541.6],
  [-2066.8, -539.8],
]

// Thin stems rise well above last year's broken leaves. Only some carry
// seed heads. Fine bristles break up the outline of the brown spikes.
function rush(k: Kit, [x, z]: Vec2, h: number, r: ReturnType<typeof rng>) {
  const lean = r(0.55) - 0.275,
    stem = r() < 0.5 ? '#d5b480' : '#b28e64',
    head = 0.09 + r(0.1)
  rigid(k, k.ground(x, z) - 0.05, () =>
    k.at(x, 0, z, r(Math.PI * 2), () => {
      k.rod(0, 0, 0, lean, h, 0, 0.006, stem, 4)
      for (let i = 0; i < 3; i++) {
        const y = h * (0.14 + r(0.44)),
          u = (lean * y) / h
        k.tri([u, y, -0.009], [u, y, 0.009], [u + r(0.36) - 0.18, y + r(0.3), r(0.16) - 0.08], stem)
      }
      if (r() < 0.45) {
        const bend = lean / h
        k.rod(lean, h, 0, lean + head * bend, h + head, 0, 0.012, '#92643f', 4)
        for (let i = 0; i < 11; i++) {
          const y = r(head),
            u = lean + bend * y,
            a = i * 2.4,
            tip: P3 = [u + Math.cos(a) * 0.027, h + y + 0.04, Math.sin(a) * 0.027]
          k.tri([u, h + y, 0], [u + 0.022 * bend, h + y + 0.022, 0], tip, i % 2 ? '#d5ae77' : '#c99258')
        }
      }
    })
  )
}

// The low heads among the near rushes are open forks on individual stems.
// Start them under the water and keep the tips fine against the dark pond.
function seedStalk(k: Kit, [x, z]: Vec2, r: ReturnType<typeof rng>) {
  const h = 0.28 + r(0.4),
    lean = r(0.42) - 0.21,
    tint = r() < 0.5 ? '#8d765c' : '#b8a080'
  rigid(k, k.ground(x, z) - 0.083, () =>
    k.at(x, 0, z, r(Math.PI * 2), () => {
      k.tri([-0.005, 0, 0], [0.005, 0, 0], [lean, h, 0], tint)
      k.tri([0, 0, -0.005], [0, 0, 0.005], [lean, h, 0], tint)
      for (let i = 0; i < 5; i++) {
        const t = 0.55 + r(0.43),
          start: P3 = [lean * t, h * t, 0],
          u = start[0] + r(0.12) - 0.06,
          v = start[1] + 0.04 + r(0.07),
          w = r(0.1) - 0.05
        k.tri(start, [u - 0.002, v, w], [u + 0.002, v, w], tint)
        k.tri([u - 0.009, v, w], [u + 0.008, v - 0.01, w], [u, v + 0.02, w + 0.013], tint)
      }
    })
  )
}

function* reeds(k: Kit) {
  const r = rng(336051827),
    side = beside(bank)
  // Mitre each row through the bend. Offsetting the segments separately
  // leaves a triangular hole in the middle of the bed.
  const fringe = (s: number, d: number) =>
    offset(
      bank.map((_, i) => side(i, d)),
      s,
      0
    )
  const litter = { ...dryGrass, width: 0.66, blade: 0.014, count: 4, tints: ['#96744e', '#cbaa78', '#75563b'] }
  // Dense clumps at the margin give way to broken straw in the shallows.
  // The eastern end thins out in front of the boards.
  for (let i = 0; i < 283; i++) {
    const s = (i + r()) * 0.11,
      depth = 1.97 + 0.52 * Math.sin(s * 0.95) + 0.32 * Math.sin(s * 2.76),
      d = r(depth),
      point = fringe(s, d + 0.25),
      scale = (s > 28 ? 0.27 : 0.72) + r(0.46) + 0.13 * Math.sin(s * 1.54)
    clump(k, point, { ...straw, height: straw.height * scale }, r)
    if (scale > 0.41 && r() < 0.46 + 0.18 * scale) rush(k, point, (0.83 + r(0.53)) * Math.min(1.08, scale), r)
    if (r() < 0.76) clump(k, fringe(s, depth + r(0.65)), { ...litter, height: 0.13 + r(0.28) }, r)
    if (i % 32 === 31) yield
  }
  yield
  // The short brown weeds and the taller, paler rushes grow in separate
  // patches. The densest stand is at the eastern end, towards the landing.
  for (let s = 0.16; s < 12.9; s += 0.06 + r(0.32)) {
    const n = 1 + Math.floor(r(s > 8.2 ? 5 : 3))
    for (let i = 0; i < n; i++) seedStalk(k, offset(near, s + r(0.19), -0.1 - r(0.39)), r)
  }
  yield
  for (const s of [0.4, 1.5, 1.86, 2.91, 3.2, 4.6, 6.91, 7.91, 8.47, 8.89, 9.18, 9.42, 10.3, 11.65, 12.5]) {
    const stalks = 1 + Math.floor(r(3))
    for (let j = 0; j < stalks; j++) rush(k, offset(near, s + r(0.21), -0.17 - r(0.33)), 0.65 + r(0.57), r)
  }
}

// A young willow leans out over the south bank. The budded twigs in the
// photograph are still very open. Keep the whole stool beyond the path.
function willow(k: Kit) {
  const [x, z] = offset(near, 3.7, -0.14),
    r = rng(116446479),
    bark = '#604933'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      const fork: P3 = [0.22, 1.24, -0.31]
      k.rod(0, -0.12, 0, ...fork, 0.105, bark, 7)
      for (const tip of [
        [2.58, 3.74, -1.4],
        [2.51, 2.26, -1.28],
        [1.59, 4.61, -0.72],
        [0.35, 3.42, -2.09],
        [-1.87, 3.12, -1.44],
        [-1.23, 4.24, -0.88],
      ] as P3[]) {
        const elbow: P3 = [tip[0] * 0.48, tip[1] * 0.82 + 0.35, tip[2] * 0.66]
        k.rod(...fork, ...elbow, 0.044, bark, 6)
        k.rod(...elbow, ...tip, 0.021, bark, 5)
        for (let i = 0; i < 8; i++) {
          const f = 0.27 + i * 0.1,
            root = elbow.map((v, j) => v + f * (tip[j] - v)) as P3,
            dx = Math.sign(tip[0]) * (0.31 + r(0.22)),
            dz = r(0.81) - 0.47,
            drop = 0.92 + r(1.42)
          let last = root
          for (let j = 1; j <= 6; j++) {
            const t = j / 6,
              out = Math.sin(t * 2.13) + r(0.08),
              p: P3 = [root[0] + out * dx, root[1] + t * (0.61 - drop * t), root[2] + out * dz]
            k.rod(...last, ...p, j < 3 ? 0.005 : 0.0028, '#806044', 3)
            const n = Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) * 19)
            for (let m = 0; m < n; m++) {
              const t = (m + r()) / n,
                base = last.map((v, j) => v + t * (p[j] - v)) as P3,
                a = m * 2.4 + r(),
                u = Math.cos(a),
                v = Math.sin(a)
              k.tri(
                base,
                [base[0] + 0.014 * v, base[1] - 0.012, base[2] - 0.014 * u],
                [base[0] + 0.044 * u, base[1] - r(0.062), base[2] + 0.044 * v],
                m % 2 ? '#9aa348' : '#b4ba5c'
              )
            }
            last = p
          }
        }
      }
    })
  )
}

function landing(k: Kit) {
  // At walking level on the dry side of the mapped edge. The board tops
  // follow the same terrain triangles as the path, with grain along the run.
  const width = 7.2,
    depth = 2.7
  pave(k, [boards(0, 0), boards(width, 0), boards(width, depth), boards(0, depth)], -0.015, '#514b43')
  const top = (s: number, back: number): P3 => {
    const [x, z] = boards(s, back)
    return [x, 0, z]
  }
  terrain(k, () => {
    for (let i = 0; i < 18; i++) {
      const a = i * 0.15,
        b = a + 0.142,
        left = top(0, a),
        right = top(width, a),
        far = top(width, b),
        end = top(0, b),
        oak = i % 3 ? 'weatheredOak:#797163' : 'weatheredOak:#8e867a'
      k.tri(left, right, far, oak, [
        [a, 0],
        [a, width],
        [b, width],
      ])
      k.tri(left, far, end, oak, [
        [a, 0],
        [b, width],
        [b, 0],
      ])
    }
    const [x, z] = boards(width / 2, 0.06)
    k.at(x, 0, z, deckYaw, () => {
      k.box(0, 0.022, 0, width, 0.118, 0.12, '#514638')
      k.box(0, 0.086, 0, width, 0.022, 0.13, '#a39686')
    })
  })
  for (const [x, z] of benches)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, deckYaw, () => {
        for (const s of [-0.64, 0.64]) k.box(s, 0.16, 0, 0.14, 0.48, 0.39, '#706358')
        for (let i = -1; i <= 1; i++) k.box(0, 0.42, i * 0.154, 1.88, 0.06, 0.143, i ? '#a59986' : '#978b78')
      })
    )
}

export default {
  *paint(k) {
    pave(k, [lawn(0, 0), lawn(52.7, 0), [-2042, -555], ...bank.slice().reverse()], -0.044, 'grass:#629447')
    pave(k, [lawn(37.7, 0), lawn(52.7, 0), lawn(52.7, 2), lawn(37.7, 2)], -0.018, 'flags:#ddcfb5')
    for (const [x, z] of tables)
      rigid(k, k.ground(x, z) - 0.044, () => k.at(x, 0, z, tableYaw, () => table(k, '#55392b')))
    yield
    landing(k)
    yield
    yield* reeds(k)
    yield
    willow(k)
    yield
    for (const [i, at] of saplings.entries())
      broadTree(k, {
        at,
        h: i ? 4.28 : 5.35,
        r: 1.18,
        clear: 1.55,
        girth: 0.075,
        bark: '#746551',
        tints: ['#b7b485', '#a8ae69', '#a4a577'],
        limbs: 13,
        sprays: 7,
        size: 0.24,
        tight: 0.62,
      })
  },
} satisfies Place
