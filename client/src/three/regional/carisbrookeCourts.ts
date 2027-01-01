import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sheet, threshold, walls } from './placeParts'

// The lock-ups at the bend in Carisbrooke Road. Narrow masonry
// piers stand proud of the doors. The rib spacing, blue paint and
// bottom rail vary from one leaf to the next.
// https://street.co.uk/platform/properties/2bbb249f-b2e7-4939-8641-8eaedf6a91c3
const pale = ['#ddd9cf', '#c8c5ba', '#d5d2c2', '#dfded8']
const blue = ['#6e8490', '#7796aa', '#8b9ba7', '#6d819b']
const coping = 'metal:#494944'

export type GarageRow = [edge: number, colours: string, front: number, back: number]

function draw(k: Kit, site: Feature, [edge, colours, front, back]: GarageRow) {
  const heights = site.points.map((_, i) => (i === edge || i === (edge + 1) % 4 ? front : back))
  sheet(
    k,
    site.points.map(([x, z], i) => [x, heights[i], z]),
    'asphalt:#726e66'
  )
  walls(k, site, front, (face, base, i) => {
    const { w } = face
    const l = -w / 2,
      r = w / 2
    if (i !== edge) {
      const y = heights[i],
        h = heights[(i + 1) % 4]
      sheet(
        k,
        [
          [l, base, 0],
          [r, base, 0],
          [r, h, 0],
          [l, y, 0],
        ],
        'brick:#cf8767'
      )
      panel(k, 0, base + 0.093, 0.004, w, 0.186, 'brick:#796352')
      k.box(
        0,
        (y + h) / 2 - 0.015,
        0,
        Math.hypot(w, h - y) + 0.05,
        0.103,
        0.11,
        coping,
        0,
        0,
        Math.atan2(h - y, w)
      )
      return
    }
    const pitch = w / colours.length,
      top = front - 0.154
    k.box(0, (front + base) / 2, -0.153, w, front - base, 0.086, '#322f2e')
    k.box(0, front - 0.041, 0.016, w + 0.104, 0.114, 0.173, coping)
    for (let j = 0; j <= colours.length; j++) {
      const x = l + j * pitch
      k.box(
        x,
        (front + base - 0.067) / 2,
        -0.009,
        0.139,
        front - base - 0.067,
        0.218,
        j % 3 ? 'stock:#b29b88' : 'brick:#c48973'
      )
      if (!j || j === colours.length)
        k.cyl(x, (front + base - 0.11) / 2, 0.127, 0.039, 0.039, front - base - 0.11, coping, 6)
      if (j === colours.length) break
      const u = x + pitch / 2,
        width = pitch - 0.185
      const sill = threshold(k, site, face, u) + 0.026,
        h = top - sill
      const painted = colours[j] === 'b',
        tint = (painted ? blue : pale)[(j + edge) % 4]
      k.box(u, sill + h / 2, -0.052, width, h, 0.084, 'enamel:' + tint)
      k.box(u, top + 0.034, -0.014, pitch - 0.136, 0.068, 0.134, j % 2 ? 'metal:#c8bfae' : coping)
      const ribs = painted ? 8 : j % 4 === 1 ? 6 : 13
      for (let m = 1; m < ribs; m++)
        panel(k, u, sill + (h * m) / ribs, -0.005, width - 0.034, 0.014, painted ? '#41454c' : '#7d7b72')
      panel(k, u, sill + 0.043, -0.003, width, 0.086, painted ? 'metal:#505b63' : 'metal:#908c81')
      k.box(u, sill + 0.738, 0.013, 0.137, 0.05, 0.059, 'metal:#423c34')
    }
  })
}

export function lockups(rows: Record<string, GarageRow>) {
  return Object.fromEntries(
    Object.entries(rows).map(([id, row]) => [id, (k: Kit, site: Feature) => draw(k, site, row)])
  )
}
