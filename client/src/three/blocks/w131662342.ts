import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { plainSash, sashWindow } from './sashWindow'
import { arch } from './studentServices'
import type { BuildingDetail } from './types'

// The University uses No. 4 for M017 at the south end of the court.
// https://www.em.admin.cam.ac.uk/what-we-do/estate-operations/workplace-services/audio-visual-services
// Grey brick, red segmental heads and the white door at the lower link.
// https://www.greatercambridgeplanning.org/media/mb3hcw3x/wheeler-street-parson-s-court.pdf
// https://www.cambridge.gov.uk/media/juqe4myw/appendix-08-draft-corn-exchange-design-and-access-statement-part-1.pdf#page=14
const gault = 'stock:#b9b09d'
const trim = 'stone:#aca08b'
const red = 'brick:#a66953'
const iron = 'enamel:#2f2d29'

function downpipe(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2, 0.124, 0.054, 0.054, h, iron, 8)
  k.box(x, h - 0.172, 0.12, 0.192, 0.234, 0.187, iron)
  for (const y of [0.38, 2.727, 5.817]) k.box(x, y, 0.109, 0.148, 0.069, 0.202, iron)
}

function courtLight(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.018, w + 0.132, h + 0.113, 0.091, '#4c3a33')
  sashWindow(k, x, y, 0.058, w, h, 1, '#eae6d9')
  arch(k, x, y + h / 2 + 0.018, 0.131, w / 2 + 0.034, 0.17, 0.187, red, '#564335')
  k.box(x, y - h / 2 - 0.064, 0.093, w + 0.193, 0.108, 0.209, trim)
}

function lane(k: Kit, w: number) {
  // The infilled opening, thin red course and single stack of sashes
  // distinguish this end from the four-bay house towards Wheeler Street.
  const step = -2.61
  k.box(step, 2.079, 0.034, 2.464, 4.267, 0.135, 'stock:#a89980')
  k.box(step, 4.295, 0.057, 2.732, 0.194, 0.201, trim)
  k.box(step, 4.434, 0.044, 2.863, 0.078, 0.261, 'stone:#897454')
  panel(k, step, 1.486, 0.113, 2.448, 0.082, red)
  panel(k, -0.607, 1.486, 0.018, 0.995, 0.082, red)
  panel(k, 1.255, 1.486, 0.018, 0.625, 0.082, red)
  for (const x of [step - 1.326, step + 1.326]) k.box(x, 2.035, 0.08, 0.225, 4.24, 0.128, gault)
  downpipe(k, -1.031, 8.94)
  courtLight(k, 0.42, 1.949, 0.859, 1.032)
  courtLight(k, 0.42, 4.725, 0.977, 1.746)
  courtLight(k, 0.42, 7.569, 0.921, 1.385)
  courtLight(k, 2.118, 2.279, 0.786, 1.568)
  const x = w / 2 - 0.774
  k.box(x, 1.196, 0.039, 1.396, 2.487, 0.132, '#625b52')
  k.box(x, 1.133, 0.089, 1.222, 2.362, 0.082, '#d8d5ca')
  for (const dx of [-0.684, 0.684]) k.box(x + dx, 1.172, 0.107, 0.113, 2.533, 0.168, '#e6e2d8')
  k.box(x, 1.151, 0.137, 0.028, 2.257, 0.026, '#acaa9f')
  k.box(x - 0.117, 1.12, 0.169, 0.031, 0.39, 0.064, 'metal:#8b8373')
  k.box(x, 2.534, 0.108, 1.682, 0.144, 0.303, iron)
  k.box(x, 2.634, 0.089, 1.672, 0.095, 0.355, 'slate:#616654', 0.173)
  k.box(x + 0.218, 2.313, 0.16, 0.12, 0.227, 0.126, '#fff1cb')
  downpipe(k, w / 2 - 1.623, 8.9)
}

function corner(k: Kit, w: number) {
  // The wall turns back beside the alley gate. Its carved roundel sits
  // above the boarding. MarketLanes supplies the independent gate.
  panel(k, 0, 1.486, 0.043, w, 0.082, red)
  k.box(-0.463, 1.132, 0.059, 1.998, 2.331, 0.125, '#62452d')
  for (let i = 0; i < 12; i++)
    k.box(-1.366 + 0.165 * i, 1.152, 0.117, 0.151, 2.376, 0.054, i % 3 ? '#876449' : '#715039')
  k.box(-0.46, 2.374, 0.088, 2.056, 0.081, 0.18, '#4e3829')
  const x = w / 2 - 0.469
  k.box(x, 2.647, 0.06, 0.835, 0.622, 0.198, 'stone:#b49d77')
  k.box(x, 3.006, 0.083, 0.942, 0.111, 0.26, trim)
  k.cyl(x, 2.661, 0.177, 0.226, 0.226, 0.073, '#60503c', 12, Math.PI / 2)
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4
    k.box(x + Math.sin(a) * 0.144, 2.661 + Math.cos(a) * 0.144, 0.194, 0.051, 0.132, 0.069, trim, 0, 0, -a)
  }
  k.cyl(x, 2.661, 0.206, 0.087, 0.087, 0.064, trim, 8, Math.PI / 2)
  courtLight(k, -0.399, 5.144, 1.104, 1.577)
  k.box(0.682, 5.667, 0.116, 0.308, 0.279, 0.226, 'enamel:#425264')
}

function rear(k: Kit, x: number, y: number, h: number) {
  plainSash(k, x, y, 0.031, 1.151, h)
  panel(k, x, y, 0.088, 0.028, h, '#e2dccf')
  k.box(x, y - h / 2 - 0.058, 0.068, 1.343, 0.099, 0.153, trim)
  panel(k, x, y + h / 2 + 0.135, 0.056, 1.372, 0.211, 'stock:#a48c74')
}

export default {
  id: 'w131662342',
  name: 'Parsons Court grey-brick return',
  // Aim through the gault return so the AV Services entrance stays selectable.
  view: [145.305, -27, 145.759, -13.113, 6.018],
  wall: gault,
  roof: 'slate:#828387',
  facade(k, { a, w, h }) {
    if (a[0] === 143 || w < 1.9) return true
    k.box(0, 0.204, 0.027, w, 0.494, 0.124, 'stock:#9f927c')
    k.box(0, h - 0.312, 0.028, w, 0.134, 0.138, 'stock:#9c8e78')
    k.box(0, h - 0.166, 0.053, w + 0.072, 0.105, 0.262, trim)
    k.box(0, h - 0.043, 0.047, w + 0.15, 0.105, 0.307, iron)
    switch (a[0]) {
      case 148.02:
        lane(k, w)
        break
      case 146.25:
        corner(k, w)
        break
      case 141.58:
        for (const y of [4.372, 7.352]) rear(k, -0.828, y, 1.486)
        downpipe(k, -2.418, h)
        break
      case 133.87:
        for (const x of [-4.137, -0.722, 3.615]) {
          rear(k, x, 1.673, 1.729)
          rear(k, x, 4.726, 1.914)
          rear(k, x, 7.57, 1.258)
        }
        for (const x of [-5.832, 5.759]) downpipe(k, x, h)
        k.box(-2.961, 9.826, -1.14, 1.133, 2.134, 0.749, gault)
        k.box(-2.961, 10.921, -1.14, 1.25, 0.152, 0.899, trim)
        for (const dx of [-0.292, 0, 0.292])
          k.cyl(-2.961 + dx, 11.223, -1.14, 0.113, 0.113, 0.537, '#a77454', 8)
        break
    }
    return true
  },
} satisfies BuildingDetail
