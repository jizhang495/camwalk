import type { Kit } from '../kit'
import { door, downpipe, light, pierced, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// B6 on ECO2, the security hut on the island just inside the roundabout.
// The 2021 and 2022 site study specifies a 3 m timber hut with a flat cap.
// https://www.greatercambridgeplanning.org/media/rw4dvrk1/cd204-ecological-assessment.pdf §3.5.3
// https://www.geograph.org.uk/photo/3158815 (distant view north, 30 Sep 2012)
// The 9 m return in this wooded patch is implausible for the hut.
const height = 3
const trim = 'enamel:#354448'
const copper = 'metal:#88aaa6'
const wood = ['#713f32', '#6a3a2e', '#7e4934', '#764533', '#784032']

// Individual vertical boards stop at the reveals. Their heads disappear
// under the pale roof edging visible above the cars in the older view.
function boarding(k: Kit, w: number, cuts: Opening[]) {
  const n = Math.round(w / 0.157),
    step = w / n
  for (let i = 0; i < n; i++) {
    const l = -w / 2 + i * step
    const r = l + step - 0.009
    const board = (left: number, right: number, b: number, t: number) => {
      if (right - left > 0.005 && t > b)
        panel(
          k,
          (left + right) / 2,
          (b + t) / 2,
          0.016,
          right - left,
          t - b,
          wood[(i + Math.floor(i / 6)) % wood.length]
        )
    }
    const cut = cuts.find((o) => l < o.x + o.w / 2 && r > o.x - o.w / 2)
    if (!cut) board(l, r, 0.118, 2.85)
    else {
      board(l, r, 0.118, cut.y)
      board(l, r, cut.y + cut.h, 2.85)
      board(l, cut.x - cut.w / 2, Math.max(0.118, cut.y), cut.y + cut.h)
      board(cut.x + cut.w / 2, r, Math.max(0.118, cut.y), cut.y + cut.h)
    }
  }
}

export default {
  id: 'w511774164',
  name: 'Beehive Centre entrance lodge',
  view: [1900.405, -365.056, 1893.252, -370.386, 1.73],
  eaves: height,
  roofRise: 0,
  mass(k, site) {
    sheet(
      k,
      site.points.map(([x, z]) => [x, height - 0.055, z]),
      'matte:#717679'
    )
    walls(k, site, height, (face, base, i) => {
      const w = face.w
      const openings: Opening[] = []
      // Estimated joinery on the long car park side and short return.
      if (i === 0) {
        const x = -1.95
        openings.push({
          x,
          y: threshold(k, site, face, x) + 0.068,
          w: 1.02,
          h: 2.16,
          deep: 0.14,
          plain: true,
          lining: trim,
          fill: door('#3a4945', trim),
        })
        k.box(x, 2.45, 0.18, 1.37, 0.094, 0.46, trim)
        k.box(x, 2.374, 0.192, 0.54, 0.064, 0.095, '#f1e8c8')
      }
      if (i <= 1)
        openings.push({
          x: i === 0 ? 0.89 : 0.27,
          y: 1.037,
          w: i === 0 ? 2.73 : 1.38,
          h: 1.142,
          plain: true,
          deep: 0.137,
          lining: '#574135',
          fill: light({
            frame: trim,
            cols: i === 0 ? 3 : 2,
            rail: 0.825,
            tint: 'glass:#3f555d',
            shade: i === 1 ? 0.56 : 0.19,
          }),
        })
      pierced(k, [-w / 2, w / 2], [base, height - 0.055], '#3f2e29', openings)
      boarding(k, w, openings)
      k.box(0, (base + 0.121) / 2, -0.029, w, 0.121 - base, 0.119, trim)
      k.box(0, 2.895, -0.005, w + 0.134, 0.183, 0.225, copper)
      k.box(0, 2.997, 0.01, w + 0.181, 0.035, 0.235, 'metal:#c4d5cc')
      k.box(0, 2.797, 0.043, w + 0.104, 0.028, 0.112, trim)
      k.box(-w / 2 + 0.031, 1.46, 0.029, 0.08, 2.706, 0.067, '#523328')
      if (i === 2) downpipe(k, w / 2 - 0.193, base, 2.673, trim)
      if (i === 3) {
        panel(k, 0.48, 1.68, 0.039, 0.544, 0.711, 'enamel:#ab4c39')
        panel(k, 0.48, 1.818, 0.051, 0.416, 0.244, '#ecd8b0')
      }
    })
    return true
  },
} satisfies BuildingDetail
