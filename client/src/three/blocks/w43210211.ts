import type { BuildingDetail } from './types'
import { panel as masonry } from '../regional/homeFinish'
import { glazed, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { teachingBrick, teachingHeight, teachingRoof, teachingWall } from './mcIntyreTeaching'

// Donald McIntyre Building. The map gives the actual sweep of the library,
// including the little drum above the east approach. The teaching wing on
// Harrison Drive has its own masonry rhythm either side of the entrance.
const metal = 'metal:#424e50'
const wood = '#a47550'
const pale = '#c69b68'
const h = 12.14
const model: BuildingDetail = {
  id: 'w43210211',
  name: 'Faculty of Education',
  aliases: ['Donald McIntyre Building'],
  view: [1338.2, 1931.3, 1321, 1931.6, 5.3],
  wall: teachingBrick.tint,
  eaves: teachingHeight,
  roofRise: 0,
  mass(k, site) {
    walls(k, site, h, ({ w }, base, i) => {
      if (i <= 3 || i >= 25) {
        k.at(-w / 2, 0, 0, 0, () => teachingWall(k, i, w, base))
        return
      }
      const library = i >= 5 && i <= 22
      const door = i === 4 || i === 24
      const count = Math.max(1, Math.round(w / (library ? 1.83 : 3.03)))
      const pitch = w / count
      const left = -w / 2
      if (library) {
        k.box(0, (h + base) / 2, -0.09, w + 0.025, h - base, 0.18, 'glass:#4c656e')
        // Three banks of tall glazing behind glulam fins and boarded spandrels.
        const drum = i >= 6 && i <= 13
        for (let j = 0; j < count; j++) {
          const x = left + j * pitch
          k.box(x, h / 2, 0.08, 0.083, h, 0.2, metal)
          panel(k, x + pitch / 2, h / 2, 0.028, 0.055, h, metal)
          if (!drum) {
            k.box(x, 5.97, 0.24, 0.19, 12.15, 0.45, pale)
            k.box(x, 11.08, 0.72, 0.18, 2.13, 0.22, pale, -0.55)
          }
        }
        for (const y of [3.67, 7.69, 11.63]) {
          const high = drum && y > 6 ? 1.25 : 0.58
          k.box(0, y, 0.06, w + 0.04, high, 0.16, wood)
          k.box(0, y - high / 2, 0.099, w + 0.06, 0.08, 0.22, metal)
          k.box(0, y + high / 2, 0.099, w + 0.06, 0.08, 0.22, pale)
        }
        k.box(0, h, 0.34, w + (drum ? 0.41 : 0.17), 0.24, drum ? 1.05 : 1.97, metal)
        return
      }
      masonry(k, left, w / 2, base, h, 0, teachingBrick)
      if (i !== 24) k.box(0, h, 0.03, w + 0.12, 0.22, 0.56, metal)
      for (let j = 0; j < count; j++) {
        const x = left + (j + 0.5) * pitch
        for (let floor = 0; floor < 3; floor++) {
          const y = floor * 4
          const entry = door && j === Math.floor(count / 2) && floor === 0
          if (!entry) {
            // Keep the projecting sill and the reveal of the outer frame.
            // The interior glazing bars sit flush on the glass.
            const width = Math.min(2.12, pitch - 0.45)
            k.box(x, y + 2, 0.021, width, 2.27, 0.079, metal)
            panel(k, x, y + 2, 0.065, width - 0.15, 2.12, 'glass:#465565')
            for (const s of [-1, 1]) panel(k, x + (s * width) / 6, y + 2, 0.073, 0.06, 2.12, metal)
            panel(k, x, y + 2.59, 0.075, width - 0.15, 0.06, metal)
            k.box(x, y + 0.825, 0.06, width + 0.14, 0.08, 0.19, 'stone:#d5cbb9')
            continue
          }
          glazed(k, x, 0.04, 2.06, 3.36, { frame: metal, transom: 0.76 })
          k.box(x, 3.49, 0.69, 3.49, 0.14, 1.58, metal)
          for (const s of [-1, 1]) k.box(x + 0.155 * s, 1.18, 0.122, 0.042, 0.65, 0.12, 'metal:#c0c5b8')
        }
      }
    })
    teachingRoof(k, site.points, h)
    // Raised glazed ridge following the central circulation street.
    k.at(1298.6, h, 1929, Math.atan2(11.2, 36.1), () => {
      k.box(0, 0.62, 0, 41.3, 1.24, 3.41, 'glass:#58737c')
      k.box(0, 1.31, 0, 41.6, 0.14, 3.74, metal)
      for (let i = -10; i <= 10; i++) k.box(2 * i, 0.61, 0, 0.09, 1.29, 3.55, metal)
    })
    return true
  },
}
export default model
