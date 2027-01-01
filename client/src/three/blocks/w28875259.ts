import type { Kit } from '../kit'
import { beam, slope } from '../regional/conduitShell'
import { chair, table } from '../regional/girtonReading'
import { research } from '../regional/places/plans/bardTerrace'
import { curtain, deck, eaves, range, seal, shadeFrame, shell, sky } from './bardRibs'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// D09 B005, 191 Cambridge Science Park. RCC Cambridge's 2016 aerial
// and the 2022 returns resolve a break on both sides of the west block.
// The narrower glass link there overlooks the reflecting pool.
const width = 35.478
function spine(k: Kit) {
  k.box(17.764, 5.346, -27.436, 14.386, 10.527, 7.47, '#41494c')
  k.box(17.764, 10.724, -27.436, 14.704, 0.227, 7.894, shell)
  for (const x of [10.519, 25.012]) {
    k.at(x, deck, -27.436, x < 15 ? -Math.PI / 2 : Math.PI / 2, () => {
      k.at(-3.47, 0, 0, 0, () => glazing(k, 6.94, 9.263, 5, sky, seal))
      for (const y of [3.128, 6.337]) k.box(0, y, 0.061, 6.94, 0.264, 0.127, silver)
    })
  }
  k.box(width / 2, 0.134, -27.436, width, 1.94, 8.223, shell)
  for (const x of [15.534, 17.36]) k.box(x, 11.262, -27.436, 0.191, 0.899, 8.44, silver)
}

// The roofed plant well joins the two ranges. The count and layout
// of the plant are indicative. No 2025 consented extension is assumed.
function plant(k: Kit) {
  const duct = 'metal:#909fa7'
  k.box(39.341, 2.709, -64.27, 14.22, 7.713, 60.317, '#797878')
  k.at(33.152, deck, -34.075, 0, () => glazing(k, 12.621, 5.452, 8, sky, seal))
  k.box(39.331, 3.864, -34.044, 12.65, 0.231, 0.243, silver)
  for (const x of [36.42, 42.15]) {
    for (let i = 0; i < 12; i++) {
      const z = -38.422 - 4.322 * i
      k.box(x, 7.201, z, 2.052, 1.282, 3.066, duct)
      k.box(x, 7.858, z, 1.683, 0.097, 2.757, 'ribbedMetal:#4b5659')
    }
    k.box(x, 7.102, -92.86, 0.58, 1.174, 7.016, duct)
  }
  k.box(39.427, 7.032, -67.363, 0.994, 1.011, 59.394, silver)
  for (let i = 0; i < 6; i++) {
    const z = -43.372 - 8.997 * i
    k.cyl(39.439, 7.984, z, 0.295, 0.359, 3.707, silver, 8)
    k.cyl(39.439, 9.881, z, 0.343, 0.346, 0.166, charcoal, 8)
  }
  k.box(88.078, 2.711, -57.297, 19.975, 7.257, 30.446, 'ribbedMetal:#c4c7bf')
  k.box(88.078, 6.348, -57.297, 20.15, 0.16, 30.686, '#a1a69f')
  k.box(102.362, 5.339, -131.071, 49.456, 12.108, 33.984, 'ribbedMetal:#cdd4d7')
  k.box(102.362, 11.438, -131.071, 49.614, 0.158, 34.132, '#c4c9c7')
  for (let i = 0; i < 11; i++) k.box(82.194 + i * 4.346, 5.499, -114.031, 0.073, 11.55, 0.071, duct)
  for (let j = 1; j < 9; j++) k.box(102.36, j * 1.3, -114.036, 49.55, 0.043, 0.084, duct)
}

// R H Partnership's steel frame stands clear of the glass restaurant.
// The retractable blinds are shown extended as in the close view.
function shade(k: Kit) {
  const centre = 17.98
  for (const z of [-0.438, -1.288]) shadeFrame(k, centre, z)
  k.box(centre, 4.349, -0.832, 19.976, 0.087, 0.791, seal)
  const x0 = 10.134,
    pitch = 3.552
  for (let i = 0; i <= 5; i++) {
    const x = x0 + i * pitch
    beam(k, [x, 4.124, -4.498], [x, 5.697, 3.127], 0.172, 0.119, silver)
    k.box(x, 4.737, -0.468, 0.23, 0.303, 0.391, seal)
    if (!i) continue
    const a = x - pitch + 0.044,
      b = x - 0.044
    slope(
      k,
      [
        [a, 4.756, -0.882],
        [b, 4.756, -0.882],
        [b, 5.504, 2.652],
        [a, 5.504, 2.652],
      ],
      'enamel:#9b3346',
      '#ba5266'
    )
    k.box(x - pitch / 2, 5.51, 2.694, pitch - 0.128, 0.083, 0.079, silver)
  }
}
function dining(k: Kit) {
  const l = 9.171,
    r = 22.376,
    w = r - l,
    front = 0.843,
    back = -4.235,
    h = 3.424
  const frame = 'metal:#1d3539'
  k.box((l + r) / 2, h, (front + back) / 2, w + 0.314, 0.161, front - back + 0.245, frame)
  k.box((l + r) / 2, 1.017, (front + back) / 2, w, 0.168, front - back, 'flags:#b5b8ad')
  for (const x of [l, r])
    k.at(x, deck, x === l ? back : front, x === l ? -Math.PI / 2 : Math.PI / 2, () =>
      glazing(k, front - back, h - deck, 3, clear, frame)
    )
  k.at(l, deck, front, 0, () => glazing(k, w, h - deck, 9, clear, frame))
  const centre = (l + r) / 2
  k.box(centre, 3.029, front + 0.04, w, 0.075, 0.091, frame)
  k.box(centre, 3.011, front + 0.106, 1.633, 0.143, 0.084, silver)
  for (const s of [-1, 1]) {
    k.box(centre + s * 0.792, 2.04, front + 0.14, 0.052, 1.874, 0.063, silver)
    k.box(centre + s * 0.102, 1.942, front + 0.17, 0.026, 0.334, 0.053, silver)
  }
  for (const x of [10.641, 13.113, 18.424, 20.768]) {
    k.at(x, deck, -1.98, 0, () => {
      table(k, 1.217, 1.161, '#bebea8', seal)
      for (const s of [-1, 1]) k.at(0, 0, 0.842 * s, s > 0 ? Math.PI : 0, () => chair(k, '#bfd5ce', silver))
    })
  }
  shade(k)
}

// White-framed exits on the two south decks, visible beside the tables.
function staffDoor(k: Kit, x: number, z: number) {
  k.at(x, deck, z, 0, () => {
    k.at(-0.966, 0, 0, 0, () => glazing(k, 1.932, 2.213, 2, 'glass:#334847', silver))
    for (const s of [-1, 1]) k.box(s * 0.115, 1.108, 0.069, 0.028, 0.415, 0.051, silver)
    k.box(0, 2.244, 0.019, 2.056, 0.115, 0.105, shell)
  })
}

function south(k: Kit) {
  staffDoor(k, 7.341, -4.247)
  for (const x of [47.544, 61.414, 74.664]) staffDoor(k, x, -22.821)
  // The first rib carries a small white housing and swan-neck bracket.
  k.at(2.304, 6.481, -1.815, 0, () => {
    k.box(0, 0, 0, 0.136, 0.362, 0.109, silver)
    k.rod(0, -0.094, 0, 0, -0.094, 0.404, 0.045, seal, 6)
    k.rod(0, -0.094, 0.404, 0, 0.444, 0.404, 0.041, silver, 6)
    k.box(-0.03, 0.479, 0.408, 0.545, 0.126, 0.169, shell, 0, 0, 0.224)
    k.box(-0.26, 0.433, 0.408, 0.101, 0.094, 0.131, seal, 0, 0, 0.224)
  })
}

// Each section has a glazed end recessed between the two raking legs.
function wing(k: Kit, x: number, z: number, d: number, n: number) {
  k.at(x, 0, z, 0, () => {
    range(k, width, d, n)
    k.at(0, 0, -2.519, 0, () => curtain(k, width))
    k.at(width, 0, -d + 2.519, Math.PI, () => curtain(k, width))
  })
}
const model: BuildingDetail = {
  id: 'w28875259',
  name: 'Bard Pharmaceuticals, 191 Cambridge Science Park',
  aliases: ['Napp Research Centre', '191 Cambridge Science Park'],
  view: [2160.84, -3444.68, 2151.8, -3475.9, 5.6],
  wall: shell,
  roof: '#c4c8c8',
  eaves,
  roofRise: 0,
  mass(k) {
    k.at(...research, () => {
      wing(k, 0, -1.824, 22.193, 6)
      wing(k, 0, -30.905, 79.068, 23)
      wing(k, 43.361, -20.414, 126.338, 37)
      spine(k)
      plant(k)
      k.box(width / 2, 0.101, -0.911, width, 2.006, 1.896, shell)
      k.box(62.976, 0.104, -18.006, 39.856, 2.0, 4.828, shell)
      k.box(39.49, -0.08, -26.221, 7.992, 2.368, 16.383, shell)
      dining(k)
      south(k)
    })
    return true
  },
}
export default model
