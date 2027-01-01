import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { panel } from '../../wallPanel'
import { broadTree } from '../castleEndTrees'
import { nozzle } from '../fuelNozzle'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import { strip } from '../ruralParts'
import { fan, font, gold, red, white } from '../shellTrumpington'
import {
  advert,
  bollards,
  cup,
  forecourt,
  hurdles,
  islandLength,
  islandWidth,
  planter,
  pump,
  racks,
  rows,
  shop,
  stem,
  verge,
} from './plans/shellTrumpington'

const p = forecourt.at
const dark = 'enamel:#303136',
  steel = 'metal:#939599'

// One barrier at the near end of each island. The yellow cards moved
// from the columns onto the rails between the 2012 and 2023 photographs.
function rail(k: Kit) {
  for (const s of [-1, 1]) {
    const end = s * 0.356
    k.box(end, 0.133, 0, 0.106, 0.277, 0.102, dark)
    k.cyl(end, 0.432, 0, 0.051, 0.051, 0.343, white, 8)
    const arc = (a: number): [number, number, number] => [
      s * (0.179 + 0.177 * Math.cos(a)),
      0.597 + 0.177 * Math.sin(a),
      0,
    ]
    for (let i = 0; i < 3; i++)
      k.rod(...arc((i * Math.PI) / 6), ...arc(((i + 1) * Math.PI) / 6), 0.051, white, 6)
  }
  k.rod(-0.182, 0.774, 0, 0.182, 0.774, 0, 0.051, white, 6)
  k.box(0, 0.562, 0.069, 0.554, 0.849, 0.078, white)
  panel(k, 0, 0.562, 0.112, 0.487, 0.789, gold)
  for (let j = 0; j < 3; j++) {
    panel(k, 0, 0.39 + j * 0.178, 0.116, 0.483, 0.013, '#fce6bb')
    panel(k, -0.087, 0.482 + j * 0.178, 0.117, 0.247, 0.044, '#a05b1e')
  }
}

// Four visible odd numbers face the entrance. No transient prices.
function dispenser(k: Kit, i: number) {
  k.box(0, 0.421, 0, 1.592, 0.593, 0.641, white)
  k.box(0, 0.261, 0, 1.608, 0.182, 0.657, gold)
  k.box(0, 1.261, 0, 1.556, 1.108, 0.592, white)
  k.box(0, 1.845, 0, 1.666, 0.13, 0.717, white)
  k.box(0, 2.988, 0, 1.842, 0.718, 0.706, white)
  for (const side of [-1, 1]) {
    k.at(0, 0, 0, side > 0 ? 0 : Math.PI, () => {
      k.box(0, 1.463, 0.306, 1.382, 0.411, 0.018, dark)
      panel(k, -0.149, 1.481, 0.324, 0.758, 0.228, 'glass:#919e99')
      panel(k, 0.429, 1.469, 0.327, 0.237, 0.253, steel)
      for (const s of [-1, 1]) nozzle(k, s)
      k.sign(0, 3.041, 0.362, 1.741, 0.494, 'V-Power', '#ad2027', '#f7f3ec', 0, { ...font, height: 0.526 })
      k.box(-0.665, 2.663, 0.203, 0.573, 0.195, 0.403, white)
      k.at(-0.934, 2.663, 0.369, -Math.PI / 2, () => {
        k.box(0, 0, 0, 0.181, 0.21, 0.108, gold)
        k.sign(
          0,
          0,
          0.059,
          0.141,
          0.176,
          String(7 - i * 2 + (side > 0 ? 0 : 1)),
          'transparent',
          '#6c2718',
          0,
          font
        )
      })
    })
  }
  k.at(-islandLength / 2, 0, 0, -Math.PI / 2, () => rail(k))
}

function island(k: Kit, z: number, i: number) {
  const [x, y] = p(pump, z)
  terrain(k, () =>
    k.at(x, 0, y, forecourt.yaw, () => {
      k.box(0, 0.044, 0, islandLength, 0.172, islandWidth, 'castConcrete:#b5a999')
      k.box(0, 0.134, 0, islandLength - 0.063, 0.018, islandWidth - 0.059, 'aggregate:#a79e91')
    })
  )
  rigid(k, k.ground(x, y), () => k.at(x, 0, y, forecourt.yaw, () => dispenser(k, i)))
}

function papers(k: Kit) {
  const colours = ['#bf3628', '#d9ceae', '#7c8792', '#414858', '#525e46']
  k.box(0, 0.562, -0.139, 1.06, 1.131, 0.239, dark)
  for (const s of [-1, 1]) k.box(s * 0.528, 0.572, 0.031, 0.043, 1.143, 0.42, dark)
  for (let j = 0; j < 3; j++) {
    const low = 0.119 + j * 0.337
    k.box(0, low, 0.049, 1.051, 0.047, 0.404, dark)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.249
      k.box(x, low + 0.154, 0.083, 0.238, 0.253, 0.127, 'matte:#d3cfc4', -0.123)
      panel(k, x, low + 0.184, 0.164, 0.209, 0.126, colours[(j * 2 + i) % 5])
      panel(k, x, low + 0.209, 0.169, 0.176, 0.022, '#f3f0df')
    }
  }
}

function kiosk(k: Kit) {
  for (const z of racks) {
    const [x, y] = p(shop[0] - 0.389, z)
    rigid(k, k.ground(x, y), () => k.at(x, 0, y, forecourt.yaw - Math.PI / 2, () => papers(k)))
  }
  terrain(k, () => {
    for (const z of bollards) {
      const [x, y] = p(shop[0] - 0.963, z)
      k.cyl(x, 0.419, y, 0.081, 0.084, 1.004, red, 8)
      for (const h of [0.201, 0.73]) k.cyl(x, h, y, 0.088, 0.088, 0.122, white, 8)
      k.cyl(x, 0.93, y, 0.053, 0.085, 0.048, steel, 8)
    }
  })
}

function board(k: Kit) {
  k.box(0, 2.772, 0, 1.386, 5.556, 0.357, white)
  for (const s of [-1, 1])
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      fan(k, 0, 4.862, 0.189, 0.932)
      panel(k, 0, 3.616, 0.184, 1.117, 0.595, '#472920')
      k.sign(0, 3.699, 0.19, 0.844, 0.383, 'deli', 'transparent', '#f5f3e9', 0, font)
      k.sign(0, 3.495, 0.19, 0.775, 0.152, 'by Shell', 'transparent', '#f5f3e9', 0, font)
      for (const y of [2.925, 2.548]) {
        panel(k, 0, y, 0.184, 1.097, 0.283, '#25292c')
        panel(k, -0.361, y, 0.19, 0.228, 0.034, '#9f443e')
      }
      k.sign(0, 2.111, 0.189, 1.121, 0.39, 'COSTA', '#672131', '#f6efe6', 0, font)
    })
}

function vergeSigns(k: Kit) {
  const { yaw } = forecourt
  const [l, r, b, f] = planter
  const c = p((l + r) / 2, (b + f) / 2)
  terrain(k, () =>
    k.at(c[0], 0, c[1], yaw, () => {
      k.box(0, 0.138, 0, r - l, 0.438, f - b, 'render:#dfdbd1')
      k.box(0, 0.366, 0, r - l + 0.053, 0.064, f - b + 0.044, 'stone:#999286')
      k.box(0, 0.399, 0, r - l - 0.247, 0.033, f - b - 0.291, '#675446')
      for (const [i, x] of [-3.407, -2.489, -1.583, -0.691, 0.032, 1.866, 2.895, 3.671].entries())
        rigid(k, k.ground(x, 0), () =>
          leafyShrub(k, [x, 0.413, 0.091 * Math.sin(i)], 0.853, 0.492 + 0.103 * (i % 3), foliage('#74793e'), {
            seed: 819 + i,
            cards: 32,
          })
        )
    })
  )
  rigid(k, k.ground(...advert), () => k.at(advert[0], 0, advert[1], yaw - Math.PI / 2, () => board(k)))
  rigid(k, k.ground(...cup), () =>
    k.at(cup[0], 0, cup[1], yaw - 1.477, () => {
      k.cyl(0, 0.464, 0, 0.357, 0.387, 0.134, dark, 12)
      k.cyl(0, 1.033, 0, 0.421, 0.336, 1.079, 'enamel:#721f39', 16)
      k.cyl(0, 1.603, 0, 0.448, 0.448, 0.082, white, 16)
      k.cyl(0, 1.698, 0, 0.368, 0.408, 0.116, white, 16)
      const upward = { ...font, vertical: 'up' as const }
      k.sign(-0.061, 1.056, 0.416, 0.968, 0.318, 'COSTA', 'transparent', '#f3eee7', 0, upward)
      k.sign(0.128, 0.881, 0.384, 0.566, 0.089, 'EXPRESS', 'transparent', '#f3eee7', 0.312, upward)
    })
  )
}

// The woven screen rises as the wall turns towards the end of the drive.
function approach(k: Kit) {
  gardenWall(k, verge, 0.347, 'render:#e0dbd5', 'stone:#a39b8f', 0.353)
  gardenWall(k, hurdles, 0.596, 'brick:#746457:#928477:0.85', 'brick:#8a7861:#a58d7c:0.77', 0.331)
  along(k, hurdles, 1.023, (w, i, last) => {
    const count = Math.min(14, 7 + Math.max(0, i - 1) * 2)
    const h = 0.052 * count
    k.box(0, 0.654 + h / 2, 0, w, h, 0.115, 'weatheredOak:#746148')
    for (let j = 0; j < count; j++) {
      const y = 0.672 + j * 0.052,
        s = j % 2 ? 1 : -1
      const colour = j % 3 === 0 ? '#ae9d80' : '#9e8769'
      const edge = 0.069 - s * 0.009,
        mid = 0.069 + s * 0.009
      for (const t of [-1, 1]) {
        const l = t < 0 ? -w / 2 : 0,
          r = t > 0 ? w / 2 : 0,
          a = t < 0 ? edge : mid,
          b = t > 0 ? edge : mid
        k.tri([l, y - 0.017, a], [r, y - 0.017, b], [r, y + 0.021, b], colour)
        k.tri([l, y - 0.017, a], [r, y + 0.021, b], [l, y + 0.021, a], colour)
      }
    }
    for (const x of last ? [-w / 2, w / 2] : [-w / 2])
      k.box(x, 0.666 + h / 2, 0, 0.064, h + 0.057, 0.14, 'weatheredOak:#796b59')
  })
  // The crown visible above the hurdles also appears in the EA first returns.
  broadTree(k, {
    at: stem,
    h: 10.78,
    r: 5.242,
    girth: 0.272,
    clear: 2.108,
    bark: 'bark:#4a4034',
    tints: ['#567a40', '#728a51', '#486c34', '#738342'],
    limbs: 19,
    sprays: 65,
    size: 1.015,
    tight: 0.92,
    weep: 0.633,
    stems: 2,
  })
}

function apron(k: Kit) {
  // The drive meets the Bidwells car park on the north side of the kiosk.
  pave(
    k,
    [
      hurdles[0],
      hurdles[1],
      hurdles[2],
      p(-15.174, -7.484),
      p(-12.748, -21.319),
      p(13.623, -23.524),
      p(26, -20.708),
      p(25.26, -6.063),
      p(25.993, 1.299),
      p(-1.728, 1.707),
      // The entrance swings across the full paved strip from High Street.
      // Retain the service path and stop at the back of the flags.
      p(-18.214, 1.968),
      p(-26.883, 2.147),
      p(-33.042, 2.331),
      p(-37.443, 2.922),
      p(-37.423, -5.596),
    ],
    -0.008,
    'asphalt:#a29385'
  )
  const slab = (l: number, r: number, b: number, f: number, y: number, finish: string) =>
    pave(k, [p(l, b), p(r, b), p(r, f), p(l, f)], y, finish)
  // Flush access cover across the mouth of the drive.
  slab(-32.418, -31.264, -0.722, 0.433, 0.004, 'castConcrete:#b2a28b')
  slab(-32.342, -31.344, -0.643, 0.349, 0.01, 'metal:#4b453e')
  slab(-32.292, -31.395, -0.594, 0.298, 0.014, 'asphalt:#776e63')
  slab(-14.395, 16.672, -19.568, -0.155, 0.007, 'castConcrete:#bcb2a5')
  for (const x of [-9.588, -4.135, 0.166, 8.566, 12.814]) slab(x, x + 0.028, -19.489, -0.201, 0.014, '#928776')
  slab(-14.546, -14.367, -19.627, -0.151, 0.012, 'grate:#655c50')
  for (const z of [-14.687, -11.478, -8.275, -5.058]) {
    slab(-4.076, -3.412, z - 0.278, z + 0.278, 0.016, 'metal:#69625e')
    slab(-4.042, -3.445, z - 0.239, z + 0.239, 0.024, 'grate:#585451')
  }
}

export default {
  ribbon(k, _way, _index, section) {
    strip(k, section, -section.half, section.half, 'asphalt:#938a80', -0.018)
  },
  *paint(k) {
    apron(k)
    yield
    for (const [i, z] of rows.entries()) {
      island(k, z, i)
      yield
    }
    kiosk(k)
    yield
    vergeSigns(k)
    yield
    approach(k)
  },
} satisfies Place
