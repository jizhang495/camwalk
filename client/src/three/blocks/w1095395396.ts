import type { Kit } from '../kit'
import { masonry, opening } from './botolphMasonry'
import { bistro, counter, lining } from './displayJoinery'
import { both, brass, display, iron, ivory, lights, shopDoor, sill, step } from './peasHillFronts'
import type { BuildingDetail } from './types'

const id = 'w1095395396'
const green = '#355442'
const stone = 'portland:#e2d0af'
const trim = 'honedStone:#c6af8c'
const oak = 'weatheredOak:#9e6b46'
const lightsAt = [-4.48, -2.197, 2.197, 4.48]

// The former bank door is well east of the centre of the long mapped wall.
// Keep dining behind the four bays flanking it, separate from the west end.
function trattoria(k: Kit, h: number) {
  lining(k, 11.37, h, 6.303, '#e1d6c0', 'weatheredOak:#a48466')
  k.at(0, 0, -4.866, 0, () => counter(k, 6.136, green, oak))
  for (const side of both) {
    k.box(side * 5.592, 0.528, -3.134, 0.085, 1.056, 6.112, green)
    k.box(side * 5.569, 1.064, -3.134, 0.143, 0.069, 6.112, oak)
  }
  for (const x of lightsAt) {
    for (const z of [-1.369, -3.082])
      k.at(x, 0, z, 0, () => {
        bistro(k, oak, '#46675b')
        k.cyl(0.19, 0.851, -0.091, 0.037, 0.043, 0.198, '#637644', 6)
        k.cyl(0.19, 0.986, -0.091, 0.013, 0.017, 0.082, brass, 6)
        k.box(0.151, 0.77, 0.107, 0.164, 0.024, 0.105, ivory)
        k.cyl(-0.128, 0.762, -0.046, 0.167, 0.153, 0.026, ivory, 10)
        k.cyl(-0.128, 0.788, -0.046, 0.146, 0.146, 0.031, '#d9a353', 10)
        for (let i = 0; i < 5; i++) {
          const a = (2 * Math.PI * i) / 5
          k.cyl(
            -0.128 + Math.sin(a) * 0.084,
            0.806,
            -0.046 + Math.cos(a) * 0.084,
            0.033,
            0.033,
            0.007,
            i % 2 ? '#ae4830' : '#698446',
            6
          )
        }
      })
    k.cyl(x, (h + 2.161) / 2, -1.364, 0.015, 0.015, h - 2.161, iron, 6)
    k.cyl(x, 2.047, -1.364, 0.104, 0.279, 0.242, 'metal:#ba7940', 12)
    k.cyl(x, 1.922, -1.364, 0.242, 0.242, 0.02, '!#fcd888', 12)
    k.box(x, 1.662, -6.205, 1.719, 1.712, 0.086, green)
    for (const y of [1.042, 1.697]) {
      k.box(x, y, -6.032, 1.723, 0.053, 0.314, oak)
      for (let j = -3; j <= 3; j++) {
        const u = x + j * 0.214
        const bottle = j % 2 ? '#5e322b' : '#647346'
        k.cyl(u, y + 0.182, -6.027, 0.063, 0.064, 0.313, bottle, 7)
        k.cyl(u, y + 0.387, -6.027, 0.022, 0.032, 0.107, bottle, 7)
        k.box(u, y + 0.159, -5.962, 0.088, 0.114, 0.008, ivory)
      }
    }
  }
  // Rounded oven and the fire opening beyond the long counter.
  k.box(0, 0.613, -5.727, 2.432, 1.226, 0.925, trim)
  k.ball(0, 1.305, -5.773, 1.211, 0.999, 0.461, '#a04c36')
  k.cyl(0, 1.34, -5.298, 0.528, 0.514, 0.103, iron, 14, Math.PI / 2)
  k.box(0, 1.118, -5.234, 1.16, 0.264, 0.112, iron)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.156
    k.tri(
      [x - 0.126, 1.256, -5.211],
      [x + 0.112, 1.256, -5.211],
      [x + 0.075, i % 2 ? 1.618 : 1.494, -5.211],
      '!#f18838'
    )
  }
  k.cyl(0, (2.045 + h) / 2, -5.772, 0.295, 0.337, h - 2.045, 'metal:#74695e', 12)
}

export default {
  id,
  name: 'Zizzi, 16 Bene’t Street',
  view: [91.3, -15.96, 94.26, -12.97, 2.041],
  shopOpenings: [{ from: [100.98, -16.07], to: [81.77, -7.22], span: [0.092, 0.61], head: 3.07 }],
  facade(k, face) {
    if (face.a[0] !== 100.98 || face.b[0] !== 81.77) return false
    const { w, h } = face
    const x = 0.35 * w - w / 2
    const floor = step(k, id, face, x, 1.831)
    const bays = lightsAt.map((u) => opening(u, 1.651, 0.713, 3.044, 0.117))
    k.at(x, 0, 0, 0, () => {
      k.at(0, 0, 0.068, 0, () =>
        masonry(k, 11.788, -0.775, 3.721, stone, [...bays, opening(0, 1.673, floor, 2.661, 0.099)], trim)
      )
      for (const o of bays) {
        display(k, o.x, o.sill, o.w, o.head - o.sill, green, 2, true)
        k.box(o.x, 2.596, 0.193, o.w, 0.072, 0.085, green)
        k.box(o.x, 0.607, 0.128, o.w + 0.22, 0.133, 0.322, trim)
        k.box(o.x, 3.167, 0.142, o.w + 0.211, 0.142, 0.316, trim)
        for (const s of both) k.box(o.x + s * 0.91, 1.874, 0.119, 0.132, 2.462, 0.213, stone)
      }
      for (const s of both) {
        shopDoor(k, s * 0.418, 0.836, floor, 2.661, green, -s, true)
        k.box(s * 1.014, 1.425, 0.134, 0.312, 2.986, 0.371, trim)
        k.box(s * 1.014, 2.745, 0.154, 0.412, 0.208, 0.412, stone)
        k.cyl(s * 0.08, 1.179 + floor, 0.227, 0.021, 0.021, 0.36, brass, 6)
        k.box(s * 0.676, 3.425, 0.219, 1.47, 0.116, 0.441, trim, 0, 0, -s * 0.337)
      }
      k.tri([-1.332, 3.139, 0.299], [1.332, 3.139, 0.299], [0, 3.67, 0.299], stone)
      k.box(0, 2.964, 0.181, 2.637, 0.414, 0.402, green)
      k.sign(0, 2.962, 0.394, 1.428, 0.318, 'ZIZZI', 'transparent', ivory, 0, {
        font: 'Georgia',
        border: false,
        raised: true,
      })
      k.at(0, floor, 0.027, 0, () => trattoria(k, 3.443 - floor))
    })
    // Restore the upper bays, cornice and downpipe on the retained frontage.
    for (let i = 0; i < 7; i++) {
      const u = ((i - 3) * w) / 7
      for (const y of [1.936, 5.189, 8.137, 10.984]) {
        if (y < 3 && u < x + 5.894) continue
        const height = y > 10 ? 1.585 : 2.04
        lights(k, u, y, 1.417, height, 3, 4)
        sill(k, u, y - height / 2, 1.417, trim)
        k.box(u, y + height / 2 + 0.161, 0.089, 1.827, 0.159, 0.222, stone)
      }
    }
    for (const y of [3.719, h - 0.213, h - 0.071]) k.box(0, y, 0.084, w, 0.146, 0.277, stone)
    k.cyl(-w / 2 + 0.184, h / 2, 0.191, 0.055, 0.055, h, iron, 8)
    return true
  },
} satisfies BuildingDetail
