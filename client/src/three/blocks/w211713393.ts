import { terrainHeight } from '@camwalk/shared'
import { rigid, type Kit } from '../kit'
import { arch, at, centre, datum, inside, origin, rear, yaw } from '../regional/fenGalleryPlan'
import { exhibition } from '../regional/fenGalleryRooms'
import { glazedLeaf, kiteGlass } from '../regional/kiteJoinery'
import { glazed, pitched } from '../regional/placeParts'
import { downpipe } from '../regional/quaysideParts'
import { masonry, opening, panel, sheet, type Opening } from './botolphMasonry'
import type { BuildingDetail } from './types'

// No. 23 High Street, Fen Ditton. The former National School still has
// domestic rooms beside and above the public exhibition space.
// https://www.fendittongallery.com/the-gallery
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=9
const stock = 'stock:#d8c9a8:#b79d84:0.38'
const lime = '#f6f4ed'
const white = '#eeeae0'
const lamp = 'metal:#373633'
const roof = 'slate:#717474'
const turn = Math.PI / 2
const low = [1.854, 4.168, 8.526, 10.846]
const upper = [4.168, centre, 8.526]

function window(k: Kit, o: Opening, room: boolean) {
  const { x, w, sill, head, depth } = o,
    y = (head + sill) / 2,
    h = head - sill
  panel(k, x, y, -depth, w, h, room ? kiteGlass : 'glass:#4a5758', 1, room ? 1 : 0.66)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.043), y, -depth + 0.021, 0.086, h, 0.118, white)
    k.box(x, y + s * (h / 2 - 0.041), -depth + 0.021, w - 0.11, 0.082, 0.112, white)
    k.box(x, y + s * h * 0.25, -depth + 0.026 + s * 0.018, 0.037, h * 0.5, 0.052, white)
  }
  k.box(x, y, -depth + 0.027, w - 0.122, 0.072, 0.119, white)
  k.box(x, sill - 0.049, -0.027, w + 0.145, 0.099, 0.316, 'stone:#d5ceba')
  // A shallow segmental head with the header ends showing in the face.
  for (let i = -5; i <= 5; i++) {
    const u = (i * (w + 0.096)) / 11
    k.box(
      x + u,
      head + 0.153 - 0.128 * u * u,
      -0.043,
      0.108,
      0.249,
      0.104,
      i % 3 ? '#bda885' : '#ad9874',
      0,
      0,
      -0.273 * u
    )
  }
}

function entry(k: Kit, floor: number) {
  const green = '#78a5ae'
  for (const s of [-1, 1]) {
    const x = s * 0.666
    k.box(x, 1.207, 0.039, 0.126, 2.503, 0.198, white)
    k.box(x, 1.198, 0.131, 0.093, 2.273, 0.048, lime)
    k.box(x, 0.166, 0.152, 0.226, 0.312, 0.176, white)
    k.box(x, 2.375, 0.141, 0.244, 0.117, 0.19, lime)
  }
  k.box(0, 2.488, 0.072, 1.562, 0.15, 0.293, white)
  k.box(0, 2.589, 0.093, 1.659, 0.058, 0.367, lime)
  k.box(0, 2.634, 0.096, 1.676, 0.034, 0.372, 'metal:#878378')
  k.box(0, floor - 0.041, 0.175, 1.962, 0.099, 0.895, 'stone:#a99f8c')
  for (const y of [2.199, 2.397]) k.box(0, y, -0.096, 1.365, 0.047, 0.143, green)
  panel(k, 0, 2.298, -0.075, 1.365, 0.155, kiteGlass)
  for (const s of [-1, 1]) {
    // The painted panels return into the deep reveals.
    k.box(s * 0.637, 1.121, -0.107, 0.076, 2.191, 0.404, white)
    for (let i = 0; i < 3; i++) {
      const y = 0.427 + 0.691 * i
      k.box(s * 0.591, y, -0.119, 0.019, 0.573, 0.244, '#d4d4cd')
      k.box(s * 0.578, y, -0.119, 0.018, 0.543, 0.212, white)
    }
  }
  k.at(-0.568, floor, -0.852, turn, () => {
    glazedLeaf(k, 0, 0, 0, 1.164, 2.182 - floor, green, 0.935, 0.722, 1.235)
    for (const s of [-1, 1]) k.box(s * 0.156, 1.339, 0.019, 0.031, 1.235, 0.049, green)
    for (let j = 1; j < 4; j++) k.box(0, 0.722 + j * 0.309, 0.021, 0.934, 0.033, 0.054, green)
    k.cyl(0.423, 0.593, 0.084, 0.039, 0.039, 0.094, 'metal:#4a3528', 8, turn)
  })

  k.box(0.737, 1.148, 0.122, 0.062, 0.115, 0.047, lamp)
  k.box(0.736, 1.148, 0.157, 0.034, 0.041, 0.026, 'metal:#c5a165')
  // Inscription above the moulded surround.
  k.box(0, 3.14, 0.051, 1.219, 0.524, 0.133, 'stone:#c5baa3')
  k.box(0, 3.145, 0.137, 1.113, 0.43, 0.044, '#dad0ba')
  k.sign(0, 3.198, 0.163, 1.076, 0.198, 'NATIONAL SCHOOL', '#dad0ba', '#59564c', 0, {
    font: 'Georgia',
    height: 0.62,
  })
  k.sign(0, 3.051, 0.164, 0.615, 0.129, '1844', '#dad0ba', '#59564c', 0, { font: 'Georgia', height: 0.77 })
}

function lampAndSign(k: Kit) {
  k.at(centre, 2.84, 0, 0, () => {
    k.cyl(0, 0, 0.043, 0.055, 0.055, 0.086, lamp, 9, turn)
    k.rod(0, 0, 0.041, 0, 0.051, 0.27, 0.012, lamp, 5)
    k.rod(0, 0.051, 0.27, 0, 0.031, 0.344, 0.012, lamp, 5)
    k.rod(0, 0.031, 0.344, 0, -0.071, 0.344, 0.012, lamp, 5)
    k.cyl(0, -0.113, 0.344, 0.048, 0.186, 0.064, lamp, 13)
    k.cyl(0, -0.149, 0.344, 0.17, 0.17, 0.011, 'light:#fff4d5', 13)
    k.ball(0, -0.174, 0.344, 0.039, 0.052, 0.039, 'light:#ffdfaf')
  })
  const u = 10.977,
    olive = '#707b47'
  k.box(u, 4.573, 0.021, 0.072, 0.626, 0.043, lamp)
  k.box(u, 4.422, 0.492, 0.025, 0.026, 0.985, lamp)
  for (const s of [-1, 1]) {
    k.rod(u, 4.428, 0.406 + s * 0.128, u, 4.586, 0.318 + s * 0.125, 0.013, lamp, 5)
    k.rod(u, 4.586, 0.318 + s * 0.125, u, 4.811, 0.042, 0.013, lamp, 5)
    k.rod(u, 4.321, 0.552 + s * 0.232, u, 4.421, 0.552 + s * 0.232, 0.014, lamp, 5)
  }
  k.box(u, 3.938, 0.552, 0.061, 0.773, 0.748, olive)
  for (const s of [-1, 1]) {
    k.at(u + s * 0.033, 3.938, 0.552, s * turn, () => {
      for (const [y, title] of [
        [0.138, 'Fen'],
        [-0.038, 'Ditton'],
      ] as const)
        k.sign(0, y, 0, 0.681, 0.181, title, olive, '#161e15', 0, { font: 'Arial', height: 0.93, weight: 400 })
      k.sign(0, -0.207, 0, 0.665, 0.122, 'GALLERY', olive, white, 0, { tracking: 0.095, height: 0.829 })
    })
  }
  // The small poster case beside the door stays distinct from the
  // hanging business sign. Exhibitions and ticket details change.
  k.box(7.363, 1.313, 0.03, 0.357, 0.442, 0.062, 'metal:#b3b7b5')
  panel(k, 7.363, 1.314, 0.065, 0.314, 0.391, lime)
  for (let i = 0; i < 4; i++)
    panel(k, 7.259 + 0.069 * i, 1.293, 0.068, 0.064, 0.119, i % 2 ? '#728595' : '#4f5564')
  for (const y of [1.421, 1.452, 1.183]) panel(k, 7.363, y, 0.068, 0.213, 0.014, '#879099')
  k.box(5.314, 4.932, 0.071, 0.214, 0.327, 0.144, white)
}

function street(k: Kit, floor: number) {
  const w = 2 * centre
  const holes = (xs: number[], lo: number, hi: number) =>
    xs.map((x) => opening(x - centre, 1.152, lo, hi, 0.142))
  const door = opening(0, 1.362, floor, 2.412, 0.142)
  const downstairs = holes(low, 0.963, 2.801)
  k.at(centre, 0, 0, 0, () => {
    const all = [...downstairs, ...holes(upper, 3.683, 5.032)]
    masonry(k, w, -0.331, 5.48, stock, [...all, door])
    for (const o of all) window(k, o, o.x > 0 && o.sill < 1)
    entry(k, floor)
  })
  const left = 5.513,
    mid = (left + inside) / 2
  k.at(mid, 0, -0.225, Math.PI, () => {
    const reverse = [...downstairs.slice(2), door].map((o) => ({ ...o, x: mid - o.x - centre, depth: 0.083 }))
    masonry(k, inside - left, -0.239, 2.855, lime, reverse, white)
  })
  for (const x of [0.184, 12.547]) downpipe(k, x, 0.141, 5.392, lamp)
  lampAndSign(k)
}

function ironWindow(k: Kit) {
  // The upper light is a real half circle. Close the curved reveal
  // between the plaster lining and the brick back of the house.
  const radius = 0.78,
    spring = 1.853,
    sill = 0.091
  const atAngle = (i: number, r: number): [number, number] => [
    r * Math.cos((i * Math.PI) / 16),
    spring + r * Math.sin((i * Math.PI) / 16),
  ]
  const steel = 'metal:#272827'
  const z = -0.116
  panel(k, 0, (sill + spring) / 2, z, 2 * radius, spring - sill, kiteGlass)
  for (let i = 0; i <= 6; i++) {
    const edge = i === 0 || i === 6
    const w = edge ? 0.052 : 0.019
    k.box(((i - 3) * radius) / 3, (sill + spring) / 2, z, w, spring - sill, w + 0.017, steel)
    k.box(0, sill + (i * (spring - sill)) / 6, z, 2 * radius, w, w + 0.017, steel)
  }
  for (let i = 0; i < 16; i++) {
    const [x, y] = atAngle(i, radius),
      [u, v] = atAngle(i + 1, radius)
    k.tri([0, spring, z], [x, y, z], [u, v, z], kiteGlass)
    if (i !== 7 && i !== 8) {
      sheet(k, [x, y, 0], [u, v, 0], [u, spring + radius, 0], [x, spring + radius, 0], lime)
      sheet(k, [u, v, -0.24], [x, y, -0.24], [x, spring + radius, -0.24], [u, spring + radius, -0.24], stock)
    } else {
      const edge = i === 7 ? x : u
      k.tri([x, y, 0], [u, v, 0], [edge, spring + radius, 0], lime)
      k.tri([u, v, -0.24], [x, y, -0.24], [edge, spring + radius, -0.24], stock)
    }
    sheet(k, [u, v, 0], [x, y, 0], [x, y, -0.24], [u, v, -0.24], white)
    for (const r of [radius, 0.519, 0.246]) {
      const [a, b] = atAngle(i, r),
        [c, d] = atAngle(i + 1, r)
      k.rod(a, b, z, c, d, z, r === radius ? 0.023 : 0.011, steel, 4)
    }
    if (i > 0 && i % 2 === 0) {
      const [a, b] = atAngle(i, 0.246)
      k.rod(a, b, z, x, y, z, 0.011, steel, 4)
    }
  }
  k.box(0, 0.018, -0.134, 1.64, 0.12, 0.357, 'stone:#b3ab99')
}

function school(k: Kit) {
  k.at(centre, 0, -3.716, 0, () =>
    pitched(k, {
      w: centre,
      d: 3.716,
      eaves: 5.48,
      ridge: 7.213,
      over: 0.206,
      verge: 0.127,
      wall: stock,
      finish: roof,
      trim: '#504e49',
    })
  )
  k.box(centre, 7.221, -3.716, 12.98, 0.069, 0.161, 'metal:#77756f')
  k.box(11.609, 6.354, -1.033, 0.491, 1.394, 0.77, 'stock:#ad9270')
  k.box(11.609, 6.992, -1.033, 0.574, 0.137, 0.833, stock)
  k.cyl(11.476, 7.182, -1.249, 0.116, 0.132, 0.277, '#ac6049', 8)
  // The eastern half and garden return stay private.
  k.box(2.7565, 2.551, -3.823, 5.513, 5.857, 7.211, stock)
  k.box(0.104, 2.551, -0.114, 0.208, 5.857, 0.212, stock)
  k.box(6.096, 1.303, -5.796, 1.166, 3.138, 2.792, lime)
  k.box(3.3395, 2.551, -7.312, 6.679, 5.857, 0.24, stock)
  panel(k, 6.097, 1.116, -4.391, 0.974, 2.323, '#e3dfd3')
  k.box(5.821, 1.162, -4.373, 0.115, 0.069, 0.029, 'metal:#ab945e')
  k.at(5.513, 0, -2.312, turn, () => panel(k, 0, 1.292, 0.003, 4.172, 3.112, lime))
  k.box(12.589, 2.551, -3.721, 0.25, 5.857, 7.422, stock)
  k.at(inside, 0, -3.708, -turn, () => panel(k, 0, 1.303, 0.002, 6.973, 3.122, lime))
  for (const [l, r] of [
    [6.679, arch - 0.78],
    [arch + 0.78, inside],
  ]) {
    k.box((l + r) / 2, 2.551, -7.312, r - l, 5.857, 0.24, stock)
    panel(k, (l + r) / 2, 1.311, rear + 0.002, r - l, 3.103, lime)
  }
  k.box(arch, 4.0565, -7.312, 1.56, 2.847, 0.24, stock)
  k.box(arch, -0.142, -7.312, 1.56, 0.467, 0.24, stock)
  panel(k, arch, 2.744, rear + 0.002, 1.56, 0.222, lime)
  k.at(arch, 0, rear, 0, () => ironWindow(k))
  k.at(0, 0, -7.432, Math.PI, () => {
    for (const x of [3.726, 8.526, 10.846]) glazed(k, -x, 3.683, 1.152, 1.349, { transom: 0.494 })
  })
  k.box(3.432, 1.215, -12.4, 6.844, 3.102, 9.936, stock)
  k.at(3.432, 0, -12.4, turn, () =>
    pitched(k, {
      w: 4.968,
      d: 3.422,
      eaves: 2.759,
      ridge: 4.72,
      over: 0.161,
      verge: 0.076,
      wall: stock,
      finish: roof,
    })
  )
  k.at(6.854, 0, 0, turn, () => {
    for (const u of [9.327, 12.441, 15.527]) glazed(k, u, 0.879, 1.153, 1.388, { transom: 0.502 })
  })
  k.at(0, 0, -17.368, Math.PI, () => glazed(k, -3.377, 0.841, 1.659, 1.431, { transom: 0.503, lights: 3 }))
}

export default {
  id: 'w211713393',
  name: 'Fen Ditton Gallery',
  view: [...at(1.1, 5.46), ...at(centre, 0), 2.68],
  wall: stock,
  roof,
  eaves: 5.48,
  roofRise: 1.733,
  mass(k, site) {
    if (site.points.length !== 6) return false
    rigid(k, datum, () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        const grade = (x: number, z: number) =>
          k.scope === 'building' ? 0 : terrainHeight(...at(x, z)) - datum + 0.035
        school(k)
        street(k, grade(centre, 0))
        exhibition(k, grade)
      })
    )
    return true
  },
} satisfies BuildingDetail
