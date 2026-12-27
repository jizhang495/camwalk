import type { Kit } from '../kit'
import { door, downpipe, pierced, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { alloy, frame, louvre, skin, sliders } from './southRetailPark'
import type { BuildingDetail } from './types'

// The western pair of stacked four-light windows, the high southern board
// and the plain return are clear in January 2022. The second aerial on
// Railpen's first board shows the blue surround and roof panels.
// https://www.geograph.org.uk/photo/7346500
// https://cambridgeretailpark-future.com/wp-content/uploads/2025/05/Cambridge-Retail-Park-Banners-May-2025.pdf#page=1
// https://www.thegymgroup.com/find-a-gym/cambridge-gyms/cambridge/
// https://docs.planning.org.uk/20240913/179/SI9KCRDXFL800/f0ojkjbodutcooh7.pdf#page=2
// https://democracy.cambridge.gov.uk/documents/s46353/182025FUL%20-%20Report.pdf
// https://buildingsetc.co.uk/building/cambridge-retail-park-newmarket-road-cambridge-bb2955a4
const eaves = 9,
  blue = 'enamel:#164467',
  lime = '#c6db45'

function board(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.133, w, h, 0.32, 'enamel:#0087bc')
  const u = x - 0.313 * w,
    r = 0.255 * h
  k.cyl(u, y, 0.314, r, r, 0.065, lime, 24, Math.PI / 2)
  k.cyl(u, y, 0.361, r * 0.68, r * 0.68, 0.07, '#0087bc', 24, Math.PI / 2)
  k.box(u + 0.53 * r, y, 0.408, 0.88 * r, 0.34 * r, 0.046, lime)
  for (const [i, word] of ['the', 'gym', 'group'].entries()) {
    k.sign(
      x + w * 0.137,
      y + h * (0.28 - i * 0.264),
      0.321,
      w * 0.6,
      h * 0.316,
      word,
      'transparent',
      '#f7f8ed',
      0,
      { font: 'Arial', weight: 800, height: 0.95, border: false }
    )
  }
}

// Treadmills and angled consoles behind the two banks of glazing. The
// decal and stock positions are estimates, independent of the window bars.
function studio(upper: boolean, side: number) {
  return (k: Kit, w: number, h: number, d: number) => {
    const pitch = w / 4
    panel(k, 0, h / 2, 0, w, h, upper ? 'glass:#506984' : '#293b47')
    if (upper) {
      k.box(0, h * 0.56, 0.08, w * 0.84, 0.177, 0.045, lime, 0, 0, side * 0.43)
    } else {
      for (let i = -1; i <= 1; i++) {
        const x = i * w * 0.31
        k.box(x, 0.31, 0.295, 1.02, 0.25, 0.51, frame)
        for (const s of [-1, 1]) k.rod(x + s * 0.41, 0.37, 0.36, x + s * 0.325, 1.3, 0.25, 0.048, alloy, 6)
        k.box(x, 1.38, 0.32, 0.88, 0.44, 0.14, '#171e24', -0.28)
        panel(k, x, 1.41, 0.456, 0.48, 0.16, '#4b7888')
      }
      k.box(0, 2.4, 0.218, w - 0.59, 0.052, 0.135, '#dde9da')
    }
    panel(k, 0, h / 2, d - 0.075, w, h, 'plateGlass:#91a7ae')
    for (let j = -2; j <= 2; j++) k.box(j * pitch, h / 2, d - 0.054, 0.101, h, 0.17, frame)
    for (const y of [0.05, h - 0.05]) k.box(0, y, d - 0.027, w, 0.108, 0.149, frame)
    if (!upper) panel(k, 0, 0.37, d - 0.034, w, 0.51, '#24577b')
  }
}

export default {
  id: 'w1474280804',
  name: 'The Gym Group Cambridge',
  view: [1893.773, -485.712, 1918.756, -476.179, 4.05],
  wall: skin,
  roof: 'metal:#dadbd8',
  eaves,
  roofRise: 0,
  mass(k, site) {
    sheet(
      k,
      site.points.map(([x, z]): P3 => [x, eaves, z]),
      'metal:#dadbd8'
    )
    walls(k, site, eaves, (face, base, i) => {
      const { w, h } = face,
        l = -w / 2,
        r = w / 2
      if (i === 2) {
        panel(k, 0, (h + base) / 2, 0, w, h - base, skin)
        return
      }
      k.box(0, h - 0.037, -0.052, w, 0.158, 0.26, alloy)
      if (i === 3) {
        const grade = threshold(k, site, face, 0) + 0.03
        const holes: Opening[] = [
          { x: 0, y: grade, w: 4.12, h: 3.17 - grade, plain: true, deep: 0.235, lining: frame, fill: sliders },
        ]
        for (const s of [-1, 1]) {
          const x = s * 6.98
          holes.push({
            x,
            y: 0.167,
            w: 5.96,
            h: 3.01,
            plain: true,
            deep: 0.72,
            lining: frame,
            fill: studio(false, s),
          })
          holes.push({
            x,
            y: 4.14,
            w: 5.96,
            h: 3.21,
            plain: true,
            deep: 0.27,
            lining: frame,
            fill: studio(true, s),
          })
          k.box(x, 3.44, 0.03, 5.99, 0.078, 0.129, alloy)
          for (const t of [-1, 1]) k.box(x + t * 3.074, 4.04, 0.018, 0.147, 8.08, 0.24, blue)
        }
        pierced(k, [-11, 11], [base, 8.1], blue, holes)
        panel(k, 0, (8.1 + h) / 2, 0, 22, h - 8.1, skin)
        const exit = l + 2.99
        pierced(k, [l, -11], [base, h], skin, [
          {
            x: exit,
            y: threshold(k, site, face, exit) + 0.029,
            w: 1.11,
            h: 2.25,
            plain: true,
            fill: door('metal:#8e969f', alloy),
          },
        ])
        panel(k, (r + 11) / 2, (base + h) / 2, 0, r - 11, h - base, skin)
        for (const s of [-1, 1]) {
          for (const y of [1.35, 2.85, 4.35, 5.85, 7.35]) {
            if (s === -1 && y < 2.4) continue
            panel(k, (s * (r + 11)) / 2, y, 0.017, r - 11, 0.024, '#888e92')
          }
          k.box(s * 11, 4.04, 0.002, 0.115, 8.12, 0.181, frame)
        }
        for (let j = 1; j <= 3; j++) panel(k, 0, 3.23 + j * 0.206, 0.015, 22, 0.031, '#1b3449')
        k.box(0, 8.116, 0.046, 22.15, 0.125, 0.18, frame)
        board(k, 0, 5.73, 5.82, 3.38)

        // Three banks of shallow modules on the east part of the flat roof.
        for (let j = -1; j <= 1; j++) {
          const x = 7.29 * j
          k.box(x, h + 0.08, -26.31, 7.06, 0.148, 9.7, frame)
          for (let t = -2; t <= 2; t++)
            k.box(x, h + 0.19, -26.31 + 1.925 * t, 6.99, 0.078, 1.857, 'glass:#354c60', 0.036)
        }
        return
      }

      const south = i === 4,
        exit = r - 1.67
      const openings: Opening[] = south
        ? [
            {
              x: exit,
              y: threshold(k, site, face, exit) + 0.025,
              w: 1.19,
              h: 2.21,
              plain: true,
              fill: door('metal:#8d959b', alloy),
            },
          ]
        : []
      pierced(k, [l, r], [base, h], skin, openings)
      const end = south ? exit - 0.6 : r
      panel(k, (end + l) / 2, (base + 0.196) / 2, 0.021, end - l, 0.196 - base, 'brick:#ac7663')
      for (const y of [1.35, 2.85, 4.35, 5.85, 7.35]) {
        const x = south && y < 2.3 ? end : r
        panel(k, (l + x) / 2, y, 0.015, x - l, 0.034, 'metal:#909699')
      }
      const n = Math.round(w / 6.12)
      for (let j = 1; j < n; j++) panel(k, l + (j * w) / n, h / 2, 0.019, 0.04, h, '#92979b')
      if (south) {
        board(k, l + 6.84, 6.42, 6.15, 2.31)
        for (const x of [7.7, 9.84]) louvre(k, x, 1.67, 1.7, 0.97)
      } else if (i === 0) downpipe(k, l + 0.55, base, h - 0.18)
    })
    return true
  },
} satisfies BuildingDetail
