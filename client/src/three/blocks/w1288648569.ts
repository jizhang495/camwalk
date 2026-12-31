import type { BuildingDetail } from './types'
import { koreanRestaurant } from './greenSouthDisplays'
import { front, upper, display, fascia, door, blade, sans } from '../GreenSouth'

// https://www.geograph.org.uk/photo/7414764
// https://images.unsplash.com/photo-1751280429397-4c294843f8dc
// Green Street frontage with red timber window surrounds and pale first floor.
export default {
  id: 'w1288648569',
  name: 'Yori',
  aliases: [
    'Yori Korean BBQ',
    'Yori BBQ',
    'Yori Cambridge',
    '38 Green Street',
    '39 Green Street',
    '38–39 Green Street',
  ],
  view: [145.04, -318.78, 148.04, -313.85, 3.2],
  wall: 'stock:#e1d8c7',

  shopOpenings: [{ from: [153.23, -316.94], to: [142.85, -310.76], span: [0.033, 0.978], head: 2.672 }],
  facade(k, face) {
    const { w } = face
    if (!front(face)) return false
    upper(k, face, [-0.391, -0.133, 0.133, 0.391], 'stock:#e1d8c7')
    const ink = '#222625',
      frame = '#683928',
      room = 'plateGlass:#a8a6a1'
    k.at(-0.024, 0.154, 0.017, 0, () => koreanRestaurant(k))
    fascia(k, 0, w, ink, 'YORI')
    k.sign(w / 2 - 1.682, 3.005, 0.273, 2.539, 0.231, 'KOREAN RESTAURANT', 'transparent', '#f9f6ea', 0, sans)
    const pitch = (w - 3.094) / 3
    k.box(0, -0.068, -0.019, w, 0.244, 0.202, ink)
    k.box(-w / 2 + 0.237, 1.37, 0.03, 0.474, 2.732, 0.071, ink)
    for (const i of [1, 2]) k.box(-w / 2 + 0.355 + i * pitch, 1.37, 0.03, 0.237, 2.732, 0.071, ink)
    k.box(w / 2 - 2.616, 1.37, 0.03, 0.483, 2.732, 0.071, ink)
    k.box(w / 2 - 0.18, 1.37, 0.03, 0.36, 2.732, 0.071, ink)
    door(k, w / 2 - 1.372, 2.045, frame, room)
    k.sign(w / 2 - 1.372, 2.517, 0.159, 1.784, 0.239, '어서오세요', '#232021', '#f9eee1', 0, sans)
    for (let j = 0; j < 3; j++) {
      const x = -w / 2 + 0.355 + (j + 0.5) * pitch
      display(k, x, pitch - 0.228, frame, room, 0.617)
      k.box(x, 1.617, 0.15, 0.067, 2.036, 0.102, frame)
      if (j === 2) {
        const u = x + 0.644
        k.box(u, 1.52, 0.121, 0.608, 0.846, 0.044, ink)
        k.sign(u, 1.815, 0.146, 0.494, 0.145, 'YORI', 'transparent', '#eed5b8', 0, sans)
        for (let i = 0; i < 10; i++)
          k.box(u, 1.202 + i * 0.051, 0.146, 0.47 - (i % 3) * 0.041, 0.012, 0.012, '#e1d6b8')
      }
    }
    blade(k, w / 2 - 0.319, 3.722, '#f7f3ea', 'YORI', ink)
    return true
  },
} satisfies BuildingDetail
