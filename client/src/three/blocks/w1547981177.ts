import type { Kit } from '../kit'
import { walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// On the north side of the bend in Five Acres. The new road and service
// building postdate the roof survey. Estimated from the M4/M5 materials
// schedule and one mapped storey, pending a photograph of this elevation.
// https://democracy.cambridge.gov.uk/documents/s62301/22.04989.REM_JDCC_Report_Eddington_M4M5.pdf
const buff = 'stock:#d6bd98'
const course = 'brick:#806954'
const frame = 'enamel:#363738'
const flashing = 'metal:#595959'
const eaves = 3.06

function grille(k: Kit, x: number, y: number, z: number, w: number, rows: number) {
  const h = rows * 0.093
  k.box(x, y, z, w, h + 0.05, 0.036, 'matte:#252728')
  for (let i = 0; i < rows; i++)
    k.box(x, y + (i - (rows - 1) / 2) * 0.093, z + 0.034, w - 0.057, 0.038, 0.068, flashing, 0.42)
}

function opening(k: Kit, x: number, w: number, step: number, pair: boolean) {
  const head = 2.46
  const h = head - step
  const leaves = pair ? 2 : 1
  const span = (w - 0.1) / leaves
  k.box(x, step - 0.16, -0.025, w, 0.32, 0.405, 'stone:#aaa598')
  k.box(x, head + 0.032, 0.003, w + 0.18, 0.104, 0.105, 'stone:#c6b9a4')
  k.box(x, step + h / 2, -0.17, w, h, 0.095, frame)
  for (let j = 0; j < leaves; j++) {
    const centre = x + (j - (leaves - 1) / 2) * span
    k.box(
      centre,
      step + h / 2,
      -0.109,
      span - 0.019,
      h - 0.09,
      0.058,
      pair ? 'enamel:#4d4a47' : 'enamel:#414143'
    )
    for (const y of [step + 0.29, head - 0.29])
      k.box(centre + (j ? 1 : -1) * (span / 2 - 0.05), y, -0.055, 0.046, 0.14, 0.062, flashing)
    k.box(centre, step + 0.12, -0.067, span - 0.061, 0.12, 0.03, flashing)
    if (pair) {
      grille(k, centre, head - 0.58, -0.067, span - 0.21, 9)
      grille(k, centre, step + 0.58, -0.067, span - 0.21, 6)
    }
  }
  for (const side of [-1, 1]) k.box(x + side * (w / 2 - 0.029), step + h / 2, -0.061, 0.058, h, 0.163, frame)
  const pull = pair ? x + 0.08 : x + w / 2 - 0.19
  k.box(pull, step + 1.07, -0.064, 0.095, 0.3, 0.045, frame)
  k.box(pull, step + 1.08, -0.028, 0.03, 0.17, 0.048, 'metal:#bebbb4')
}

export default {
  id: 'w1547981177',
  name: 'Five Acres service building',
  view: [-1738.09, -1788.032, -1739.258, -1796.209, 1.57],
  eaves,
  roofRise: 0,
  mass(k, site) {
    walls(k, site, eaves, ({ w, h }, base, i) => {
      const pier = (left: number, right: number) => {
        const x = (left + right) / 2
        k.box(x, (base + 0.235) / 2, -0.12, right - left, 0.235 - base, 0.24, course)
        k.box(x, 1.3475, -0.13, right - left, 2.225, 0.22, buff)
      }
      // Equipment doors face the footway. The street falls 15 cm from
      // left to right, so the smaller leaf has its own lower threshold.
      if (i === 0) {
        pier(-w / 2, -1.91)
        opening(k, -0.77, 2.28, 0.114, true)
        pier(0.37, 0.83)
        opening(k, 1.37, 1.08, 0.035, false)
        pier(1.91, w / 2)
        k.box(0, h - 0.113, -w / 2, w - 0.44, 0.092, w - 0.44, 'matte:#656566')
      } else {
        pier(-w / 2, w / 2)
        if (i === 2) {
          for (const x of [0.42, 1.32]) grille(k, x, 2.07, -0.007, 0.82, 5)
          k.box(-2.1, 1.385, 0.048, 0.097, 3.11, 0.11, flashing)
        } else grille(k, i === 1 ? 1.24 : 0.87, 0.62, -0.007, 0.93, 4)
      }
      k.box(0, (h + 2.46) / 2, -0.13, w, h - 2.46, 0.22, buff)
      k.box(0, h - 0.15, 0, w, 0.085, 0.058, course)
      k.box(0, h, -0.103, i % 2 ? w - 0.51 : w + 0.098, 0.08, 0.304, flashing)
    })
    return true
  },
} satisfies BuildingDetail
