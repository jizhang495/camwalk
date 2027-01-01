import type { Feature } from '../../geo'
import { collegeGlazing } from '../blocks/collegeGlazing'
import { rigid, type Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import { box, on } from './churchillCollegeGrids'
import { diaper, oxblood, pointed, russet, terra, tiles, tracery } from './girtonJoinery'
import { chair, table } from './girtonReading'
import { gravelUV, pave, sheet, walls } from './placeParts'
import { at, tower } from './places/plans/girtonAvenue'
import { pool, seat, terrace } from './places/plans/girtonCourts'
import { bench, glass, hole, level, pierced, quad } from './wychfieldParts'

// w155223781 terminates at the central opening in this gabled gateway.
// Recess the timber leaves without continuing the route through the wing.
function gate(k: Kit, base: number, w: number, front: boolean) {
  const g = hole(0, 3.42, base, 4.66 - base, 0.45)
  pierced(k, [-w / 2, w / 2], [base, 5.11], [g], russet)
  quad(k, g.l, g.r, base, g.Y, -0.45, '#34241e')
  for (let i = 0; i < 14; i++) {
    const u = (i / 14 - 0.5) * 3.32
    quad(k, u, u + 0.224, 0.017, 4.61, -0.367, i % 3 ? 'weatheredOak:#775638' : 'weatheredOak:#68482f')
  }
  k.box(0, 2.21, -0.314, 0.083, 4.43, 0.1, 'weatheredOak:#462c23')
  for (const s of [-1, 1]) {
    k.box(s * 1.74, 1.47, 0.04, 0.168, 3.11, 0.32, terra)
    k.box(s * 2.52, 2.28, 0.15, 0.53, 4.81, 0.39, diaper)
    for (const h of [0.82, 1.74, 3.17, 4.18]) k.box(s * 2.52, h, 0.15, 0.596, 0.174, 0.444, terra)
    for (const h of [0.53, 2.42]) k.box(s * 1.06, h, -0.294, 1.19, 0.091, 0.052, 'metal:#3c3731')
  }
  pointed(k, 0, 2.94, 3.43, 1.72, terra, 0.212, 0.055, russet)
  pointed(k, 0, 2.94, 3.96, 1.93, oxblood, 0.169, 0.21, false)
  sheet(
    k,
    [
      [-w / 2, 5.11, 0],
      [w / 2, 5.11, 0],
      [0, 7.41, 0],
    ],
    diaper
  )
  for (const s of [-1, 1]) {
    const x = s * 0.33
    if (front) k.box(s * (w / 2 - 0.072), 4.275, -1.51, 0.144, 1.715, 3.014, russet)
    // The two narrow buttresses rise above the corners of the main gable.
    const pier = s * 2.52
    k.box(pier, 4.756, 0.173, 0.674, 1.152, 0.481, diaper)
    k.box(pier, 5.336, 0.173, 0.768, 0.097, 0.541, terra)
    for (const d of [-1, 1]) {
      const mid = pier + d * 0.13
      quad(k, mid - 0.064, mid + 0.064, 4.773, 5.179, 0.421, '#422e25')
      pointed(k, mid, 5.101, 0.157, 0.124, terra, 0.048, 0.432, false)
      k.box(pier + d * 0.179, 5.589, 0.173, 0.684, 0.122, 0.576, terra, 0, 0, -d * 0.932)
    }
    sheet(
      k,
      [
        [pier - 0.346, 5.355, 0.423],
        [pier + 0.346, 5.355, 0.423],
        [pier, 5.793, 0.423],
      ],
      diaper
    )
    quad(k, x - 0.211, x + 0.211, 5.38, 6.16, 0.021, '#4a372d')
    pointed(k, x, 5.97, 0.48, 0.29, terra, 0.087)
    k.box(
      (s * w) / 4,
      6.26,
      -0.749,
      Math.hypot(w / 2, 2.3) + 0.42,
      0.17,
      1.83,
      tiles,
      0,
      0,
      -s * Math.atan2(2.3, w / 2)
    )
    k.box(
      (s * w) / 4,
      6.27,
      0.146,
      Math.hypot(w / 2, 2.3) + 0.43,
      0.18,
      0.132,
      terra,
      0,
      0,
      -s * Math.atan2(2.3, w / 2)
    )
  }
}

// Each merlon stands on the continuous brick course below. The shallow
// oversailing coping reads from the garden and from above the walk.
function merlon(k: Kit, x: number, pitch: number) {
  const a = pitch * 0.14,
    b = pitch * 0.149
  quad(k, x - a, x + a, 3.47, 3.803, 0.118, diaper)
  quad(k, x - b, x + b, 3.803, 3.879, 0.118, terra)
  k.at(x, 0, -0.192, Math.PI, () => quad(k, -a, a, 3.47, 3.879, 0, diaper))
  for (const s of [-1, 1])
    k.at(x + s * a, 0, -0.037, (s * Math.PI) / 2, () => quad(k, -0.155, 0.155, 3.47, 3.879, 0, diaper))
  sheet(
    k,
    [
      [x - b, 3.879, 0.118],
      [x + b, 3.879, 0.118],
      [x + b, 3.879, -0.192],
      [x - b, 3.879, -0.192],
    ],
    terra
  )
}

export function cloister(k: Kit, site: Feature) {
  const height = 3.48
  walls(k, site, height, ({ w }, base, i) => {
    if (i !== 7 && i !== 1) {
      quad(k, -w / 2, w / 2, base, height, 0, russet)
      return
    }
    const gateCentre = i === 7 ? 71.64 - w / 2 : 8.35 - w / 2
    k.at(gateCentre, 0, 0, 0, () => gate(k, base, 5.86, i === 7))
    for (const [l, r] of [
      [-w / 2, gateCentre - 2.93],
      [gateCentre + 2.93, w / 2],
    ]) {
      const n = Math.round((r - l) / 3.37),
        pitch = (r - l) / n,
        openings = []
      for (let j = 0; j < n; j++) {
        const x = l + (j + 0.5) * pitch
        // The Hall and Gym abut the back wall of this walk.
        if (i === 1 && x > 24.83 - w / 2) continue
        const pane = hole(x, pitch - 0.64, 0.713, 2.171, 0.196)
        openings.push(pane)
        tracery(k, pane, 3, 0.46, j * 5, diaper)
        if (j > 0) k.box(x - pitch / 2, (base + 2.96) / 2, 0.056, 0.322, 2.96 - base, 0.247, diaper)
      }
      pierced(k, [l, r], [base, height], openings, diaper)
      k.box((r + l) / 2, 3.16, 0.031, r - l, 0.222, 0.205, terra)
      k.box((r + l) / 2, 3.47, 0.012, r - l, 0.137, 0.247, oxblood)
      for (let j = 0; j < n * 2; j++) merlon(k, l + ((j + 0.5) * pitch) / 2, pitch)
    }
  })
  level(k, site.points, height, 'metal:#686663')
}
// The dark screen behind the formal pool remains visible above the
// cloister roof in both the 2014 view and the 2026 college aerial.
export function poolFront(k: Kit, w: number, base: number) {
  const step = w / 10,
    entry = 9.94 - w / 2
  quad(k, -w / 2, w / 2, base, 8.3, 0, 'metal:#443f3f')
  for (let i = 0; i < 10; i++) {
    const x = (i - 4.5) * step
    for (const y of [0.17, 4.95]) {
      if (y < 1 && Math.abs(x - entry) < 1.6) continue
      quad(k, x - step / 2, x + step / 2, y, y + 2.94, 0.017, i % 3 ? 'glass:#606972' : 'glass:#475058')
      k.box(x, y + 1.47, 0.052, 0.051, 2.94, 0.087, 'metal:#454543')
      k.box(x, y + 2.14, 0.054, step, 0.061, 0.087, 'metal:#393b3b')
    }
    const post = i === 5 ? 4.86 : base
    k.box(x - step / 2, (8.33 + post) / 2, 0.16, 0.13, 8.33 - post, 0.314, 'metal:#363431')
  }
  quad(k, entry - 0.96, entry + 0.96, base, 2.56, 0.041, 'weatheredOak:#62504b')
  k.box(entry, 1.23, 0.076, 0.074, 2.55, 0.075, 'metal:#302e2d')
  k.box(entry + 0.22, 1.18, 0.125, 0.052, 0.56, 0.128, 'metal:#918a76')
  k.box(0, 4.024, 0.235, w, 1.48, 0.51, 'metal:#514948')
  k.box(0, 8.151, 0.21, w, 0.31, 0.617, 'metal:#373738')
}

// Leave the existing water w155223841 exposed. The flagstone walk, its
// coping, beds and bench sit within the paths of Eliza Baker Court.
// https://commons.wikimedia.org/wiki/File:Eliza_Baker_Court_Girton_College.jpg
function* waterGarden(k: Kit) {
  for (const s of [-1, 1]) {
    pave(k, box(pool, -5.41, s * 1.19, 5.41, s * 2.74), 0.017, 'flags:#c4b69d')
    pave(k, box(pool, s * 3.88, -1.19, s * 5.41, 1.19), 0.017, 'flags:#c4b69d')
    pave(k, box(pool, -4.01, s * 1.153, 4.01, s * 1.404), 0.034, 'stone:#c6b99f')
    pave(k, box(pool, s * 3.78, -1.153, s * 4.01, 1.153), 0.034, 'stone:#c6b99f')
    pave(k, box(pool, -4.36, s * 2.74, 4.36, s * 3.55), 0.013, 'foliage:#456036')
    for (const v of [2.77, 3.55]) {
      const [x, z] = on(pool, 0, s * v)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, pool.yaw, () => {
          k.box(0, 0.021, 0, 8.81, 0.18, 0.11, 'stone:#968973')
        })
      )
    }
    for (const u of [-4.35, 4.35]) {
      const [x, z] = on(pool, u, s * 3.16)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, pool.yaw, () => k.box(0, 0.021, 0, 0.11, 0.18, 0.674, 'stone:#968973'))
      )
    }
    for (let j = -9; j <= 9; j++) {
      const [x, z] = on(pool, j * 0.46, s * (3.11 + 0.091 * (j % 3)))
      rigid(k, k.ground(x, z), () => {
        const h = 0.27 + 0.025 * (j % 3)
        clump(k, [x, 0.024, z], h, 0.64, j % 3 ? '#617838' : '#83954d', { seed: j + 55, cards: 17 })
        if (j % 3) {
          const tint = j % 2 ? '#c73548' : '#e98b7c'
          clump(k, [x, 0.036, z], h + 0.083, 0.386, tint, { seed: j + 77, cards: 9, spikes: true })
          k.cyl(x, h + 0.05, z, 0.036, 0.019, 0.029, tint, 6)
        }
      })
    }
    for (let i = 0; i < 7; i++) {
      const [x, z] = on(pool, 1.52 * s + 0.19 * Math.sin(i * 4), 0.121 * s + 0.193 * Math.cos(i * 4))
      rigid(k, k.ground(x, z), () =>
        k.cyl(x, -0.015 + i * 0.001, z, 0.099, 0.1, 0.008, i % 2 ? '#688443' : '#86a345', 7)
      )
    }
    yield
  }
  const [x, z] = at(...seat)
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, tower.yaw + Math.PI / 2, () => bench(k, 2.17, '#938475')))
}

// The college described the former car park as a restored lawn in
// December 2026. Keep the broad gravel access and planted border.
export function* cloisterGarden(k: Kit) {
  const gravel = (l: number, b: number, r: number, f: number) =>
    pave(k, box(tower, l, b, r, f), 0.019, 'looseGravel:#c8b697', gravelUV)
  gravel(-40.3, -21.56, -3.44, -7.76)
  gravel(-3.44, -21.56, 3.44, -12.43)
  gravel(3.44, -21.56, 34.18, -7.76)
  gravel(28.41, -50.61, 34.18, -21.56)
  gravel(-40.3, -49.88, -30.42, -21.56)
  pave(k, box(tower, -30.42, -47.62, 28.41, -21.56), 0.005, 'grass:#73934a')
  yield
  for (const [u, v] of terrace) {
    const [x, z] = at(u, v)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0.023, z, tower.yaw, () => {
        table(k, 1.27, 0.8, '#626b61', 'metal:#414944', 0.724)
        for (const i of [-1, 1])
          for (const j of [-1, 1])
            k.at(i * 0.364, 0, j * 0.65, j > 0 ? Math.PI : 0, () => chair(k, '#344543', 'metal:#394334'))
      })
    )
    yield
  }
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 10; j++) {
      const u = -30 + 11.57 * i + j * 1.16,
        v = -48.34 + 0.253 * (((j * 2 + i) % 4) - 2)
      const [x, z] = at(u, v)
      rigid(k, k.ground(x, z), () => {
        leafyShrub(
          k,
          [x, 0, z],
          1.38,
          0.64 + 0.172 * ((j + 3 * i) % 4),
          foliage(j % 3 ? '#55743c' : '#809753'),
          { cards: 22, seed: j * 13 + i }
        )
        clump(k, [x, 0.019, z + 0.72], 0.46, 0.84, j % 3 ? '#a7b669' : '#b8b4c6', {
          seed: j * 17 + i,
          cards: 12,
        })
      })
    }
    yield
  }
  yield* waterGarden(k)
}

// The 1962 garden face projects above a lighter brick base. The lawn
// photograph looks towards it from the far side of the playing field.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6041099.html
export const buff = 'stock:#dbbda0:#b9a891:0.79'

export function gardenFront(k: Kit, w: number, base: number) {
  const origin = -w / 2,
    metal = 'metal:#4c4441'
  const pairs = [6.53, 11.39, 15.54, 21.34].map((s) => hole(origin + s, 0.93, 1.39, 1.59, 0.173))
  pierced(k, [-w / 2, w / 2], [base, 8.3], pairs, buff)
  for (const g of pairs) glass(k, g, -0.166, { frame: '#e0d5c3', lights: 2 })
  k.box(0, 0.288, 0.016, w, 0.158, 0.117, '#af8c71')
  k.box(origin + 2.35, 1.42, 0.023, 2.24, 2.83, 0.1, 'glass:#42525b')
  for (const dx of [-1, 0, 1]) k.box(origin + 2.35 + dx * 1.04, 1.42, 0.094, 0.071, 2.82, 0.097, '#d2c9b6')
  k.box(origin + 2.34, 3.06, 0.445, 2.49, 0.082, 1.16, 'glass:#697982', 0.28)
  for (const s of [-1, 1]) k.box(origin + 2.34 + s * 1.17, 3.06, 0.437, 0.057, 0.094, 1.22, metal, 0.28)
  const start = origin + 4.78,
    span = w - 5.78,
    step = span / 13
  k.box(start + span / 2, 6.36, 0.474, span, 3.92, 1.16, 'metal:#65564a')
  for (let i = 0; i <= 13; i++) {
    const u = start + i * step
    k.box(u, 6.38, 1.08, 0.094, 4.08, 0.172, metal)
    if (i === 13) continue
    collegeGlazing(k, u + step / 2, 6.91, 1.093, step - 0.082, 2.29, {
      style: 'sash',
      seed: 14 + i * 3,
      curtain: i === 4 || i === 9 ? 'drawn' : i > 10 ? 'parted' : 'none',
      rail: 0.516,
    })
    k.box(u + step / 2, 6.93, 1.122, step, 0.069, 0.097, metal)
  }
  for (const h of [4.41, 5.72, 8.15]) k.box(start + span / 2, h, 1.087, span + 0.118, 0.152, 0.143, metal)
  // Round corner and shallow conical cap at the stair.
  k.cyl(origin - 1.78, 8.835, -4.29, 0.084, 1.892, 1.16, 'metal:#685950', 12)
  k.cyl(origin - 1.78, 9.493, -4.29, 0.036, 0.069, 0.341, 'metal:#ab9463', 8)
  k.cyl(0.316, 8.717, -2.248, 0.385, 0.409, 0.932, 'metal:#a2a8a1', 10)
}
