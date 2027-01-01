import type { Kit } from '../kit'
import { carPanels, driver, front, glass, panelTools, rear, type Face } from '../life/vehiclePanels'
import { deckYaw } from '../regional/places/plans/orchardPremier'
import { panel, sheet } from './botolphMasonry'
import type { BuildingDetail } from './types'

// EA TL4060 shows the approach rising alongside w490876678, then a
// single deck about 2.7 m high. Retain the customer-only building solid.
// The views across w262264248 show vertical timber with gaps, not brick.
const steel = 'metal:#808380'
const grey = 'castConcrete:#978e7d'
const oak = 'weatheredOak:#95714c'
const shade = '#45484b'
const h = 2.657
function screen(k: Kit, w: number, base: number, top: number) {
  const n = Math.ceil(w / 0.169)
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5)
    k.box(x, (base + top) / 2, 0.029, 0.096, top - base, 0.067, j % 7 === 3 ? 'weatheredOak:#805e40' : oak)
  }
  for (const y of [base + 0.187, top - 0.201]) k.box(0, y, -0.054, w, 0.094, 0.077, steel)
  for (const y of [0.469, 1.824, 2.756, top - 0.192])
    k.box(0, y, 0.092, w, 0.104, 0.068, 'weatheredOak:#ab855a')
  k.box(0, 0.026, -0.014, w, 0.249, 0.223, grey)
  for (let j = 0; j <= Math.ceil(w / 2.53); j++)
    k.box((j / Math.ceil(w / 2.53) - 0.5) * w, (base + top) / 2, -0.073, 0.076, top - base, 0.083, steel)
}

// Use the city car panels in deck space. Street-parked cars follow the
// terrain instead. Leave a clear centre aisle and landing for the ramp.
function car(k: Kit, paint: string) {
  const skin: Face = (a, b, c, d) => sheet(k, a, b, c, d, paint)
  const trim: Face = (a, b, c, d, t, patch) => {
    const tint =
      patch === glass || patch === driver
        ? 'glass:#35414f'
        : patch === front
          ? '#e9e8dd'
          : patch === rear
            ? '#d9bb45'
            : '#' + t.toString(16).padStart(6, '0')
    sheet(k, a, b, c, d, tint)
  }
  carPanels(panelTools(skin), panelTools(trim))
  for (const s of [-1, 1])
    for (const z of [1.343, -1.379]) {
      k.cyl(s * 0.834, 0.304, z, 0.304, 0.304, 0.18, '#242326', 10, 0, 0, Math.PI / 2)
      k.cyl(s * 0.928, 0.304, z, 0.194, 0.194, 0.013, steel, 8, 0, 0, Math.PI / 2)
    }
}

function deck(k: Kit) {
  k.box(24.591, h - 0.13, -11.378, 16.863, 0.26, 22.699, grey)
  k.box(24.589, h - 0.007, -11.376, 16.79, 0.023, 22.629, 'asphalt:#8c877a')
  k.box(24.589, -0.199, -11.376, 16.88, 0.466, 22.692, 'asphalt:#6d6760')
  for (const z of [-0.225, -5.303, -10.525, -15.896, -21.449]) {
    k.box(24.592, h - 0.314, z, 16.819, 0.197, 0.217, steel)
    for (const x of [16.428, 22.071, 27.399, 32.714]) {
      k.box(x, 1.183, z, 0.144, 2.788, 0.184, steel)
      k.box(x, 0.174, z, 0.342, 0.538, 0.336, grey)
    }
  }
  k.at(24.599, 0, 0.006, 0, () => screen(k, 16.913, -0.316, 3.618))
  k.at(33.026, 0, -11.347, Math.PI / 2, () => screen(k, 22.792, -0.223, 3.684))
  k.at(16.127, 0, -13.814, -Math.PI / 2, () => screen(k, 17.664, -0.147, 3.711))
  for (const y of [0.054, h + 0.017])
    for (let j = 0; j < 8; j++)
      for (const x of [18.836, 30.287]) k.box(x, y, -5.25 - j * 2.419, 4.721, 0.008, 0.073, 'marking:#cabfa7')
  for (const [i, x, z, y] of [
    [0, 18.876, -9.067, h],
    [1, 30.242, -13.797, h],
    [2, 30.21, -18.59, h],
    [3, 18.818, -13.66, 0.04],
    [4, 30.19, -8.924, 0.04],
  ]) {
    const tint = ['#657483', '#485472', '#bfbfbc', '#89514a', '#4e5251'][i]
    k.at(x, y, z, x < 25 ? Math.PI / 2 : -Math.PI / 2, () => car(k, 'metal:' + tint))
  }
}

function ramp(k: Kit) {
  const foot = 2.697,
    top = 16.157,
    up = Math.atan2(h - 0.067, top - foot)
  k.box(foot / 2, -0.186, -2.416, foot, 0.5, 4.871, 'castConcrete:#968f82')
  k.box(
    (top + foot) / 2,
    (h + 0.067) / 2 - 0.094,
    -2.418,
    Math.hypot(top - foot, h - 0.067),
    0.197,
    4.878,
    grey,
    0,
    0,
    up
  )
  for (const s of [-1, 1]) {
    const z = -2.414 + s * 2.427
    k.at((top + foot) / 2, 0, z, s > 0 ? 0 : Math.PI, () => {
      const half = (top - foot) / 2
      sheet(
        k,
        [-half, -0.426, 0],
        [half, -0.426, 0],
        [half, s > 0 ? h : 0.056, 0],
        [-half, s > 0 ? 0.056 : h, 0],
        grey
      )
    })
    k.box((top + foot) / 2, h / 2 + 0.82, z, Math.hypot(top - foot, h - 0.067), 0.112, 0.126, steel, 0, 0, up)
    for (let i = 0; i < 88; i++) {
      const x = (top * i) / 88,
        y = 0.96 + (h - 0.067) * Math.max(0, (x - foot) / (top - foot))
      k.box(x, y / 2 - 0.147, z + s * 0.091, 0.098, y + 0.451, 0.062, oak)
    }
  }
  // A lowered arm marks the start of the customer ramp. Its position is
  // inferred from the mapped deck edge. No new route onto the raised floor.
  k.box(0.168, 0.504, -0.313, 0.266, 1.148, 0.361, shade)
  k.box(0.18, 0.881, -2.441, 0.075, 0.097, 4.24, '#e7e2d6')
  for (let i = 0; i < 6; i++) k.box(0.18, 0.882, -0.647 - i * 0.671, 0.082, 0.105, 0.341, '#a34337')
  k.at(0.011, 0, -0.317, -Math.PI / 2, () => {
    panel(k, 0, 0.804, 0.021, 0.238, 0.216, shade)
    panel(k, 0, 0.808, 0.025, 0.121, 0.074, '#779585')
  })
}

export default {
  id: 'w262226526',
  partOf: 'w41272790',
  name: 'Premier Inn customer car park',
  view: [-59.666, -3423.99, -54.328, -3421.799, 1.431],
  eaves: h,
  roofRise: 1.054,
  mass(k) {
    k.at(-54.01, 0, -3419.42, deckYaw, () => {
      deck(k)
      ramp(k)
    })
    return true
  },
} satisfies BuildingDetail
