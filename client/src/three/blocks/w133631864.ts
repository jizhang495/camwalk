import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, ground, onLine, side, soldiers, type Item } from '../regional/catharineParts'
import { door, type Bands, type Site } from '../regional/gwydirParts'
import { shopfront } from '../regional/gwydirShopParts'
import { coat, flat } from '../regional/homeFinish'
import { boxAlong, lid } from '../regional/sturtonParts'
import { flats as plan, flatsFront } from '../regional/thodayCornersPlan'
import { casement, shopGap, white } from '../regional/thodayCornerParts'
import type { BuildingDetail } from './types'

// 2A and 4A to 4C Thoday Street, flats over a shop behind the corner of Mill Road. No picture
// of them was found. The height survey of 2019 has a block 8.5 m high with a flat roof, 7 to
// 8 m deep, which runs 16 m along the street to the back of 191 Mill Road. The map draws
// only its north end, with a lower part 5.4 m high behind it. Three storeys follow from the height.
// The brick, the windows, the doors and the place of the shop are estimates. The shop has no name.
const brick = coat('gault:#b39b6f'),
  heads = coat('gault:#a5875c'),
  felt = flat('#5a5d61'),
  bands: Bands = [[99, brick]]
const top = 8.5,
  rear = 5.4,
  link = 3.3,
  storey = 2.75
const { end, deep } = plan

const light = (at: number, w: number, low: number, high = 1.3): Item => {
  const item = casement(at, w, low, low + high)
  return {
    ...item,
    paint: (k, o, c) => {
      item.paint(k, o, c)
      soldiers(k, at - w / 2 - 0.1, at + w / 2 + 0.1, low + high, heads)
    },
  }
}
const entry = (at: number, w: number, tint: string): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top: 2.2,
  deep: 0.14,
  paint: (k, o) => {
    door(k, o, { paint: tint, frame: white, kind: 'glazed', step: '' })
    // The step lies a finger over the bricks of the opening.
    k.box(o.x, o.low - 0.068, 0.02 - o.deep / 2, o.w + 0.12, 0.16, o.deep + 0.22, '#a29c90')
  },
})
/** Coping of the flat roofs. */
const coping = (k: Kit, p: Vec2, q: Vec2, y: number) => {
  boxAlong(k, p, q, y - 0.22, 0.24, 0.12, 0.02, '#d5d2c8')
  boxAlong(k, p, q, y + 0.02, 0.05, 0.34, -0.09, '#8b9094')
}

function range(k: Kit, s: Site, n: Vec2) {
  const bays = [1.75, 4.95, 8.15, 11.35, 14.55],
    shop: Vec2 = [9.9, 15.9]
  const above = bays.flatMap((x, i) => [1, 2].map((f) => light(x, i === 2 ? 0.9 : 1.55, 0.95 + f * storey)))
  const street = [
    light(1.75, 1.55, 0.95),
    light(4.95, 1.55, 0.95),
    entry(8.15, 1.05, '#2f4650'),
    shopGap(shop[0] + 0.02, shop[1] - 0.02, s.foot([0, 0], [end, 0]), storey + 0.1),
  ]
  side(k, s, [0, 0], [end, 0], { tops: top, bands, items: [...street, ...above] }, (w) => {
    k.box(8.15, 2.44, 0.4, 1.7, 0.1, 0.8, '#d5d2c8')
    k.box(9.05, 1.5, 0.02, 0.16, 0.28, 0.04, '#9da2a4')
    downpipe(k, 6.55, s.grade(6.55, 0.1), top - 0.2, 0.08, '#24272a', 0.045)
    coping(k, [0, 0], [w, 0], top)
  })
  shopfront(k, {
    span: shop,
    floor: s.grade(13, 0.3) + 0.05,
    foot: s.foot([0, 0], [end, 0]),
    top: 2.45,
    board: 0.42,
    paint: '#3b4145',
    shade: '#2b3033',
    fascia: '#59636a',
    consoles: false,
    seed: 4,
    transom: 2.05,
    back: '#a29c90',
    bays: [
      { at: [10.25, 11.2], door: 1, recess: 0.15 },
      { at: [11.35, 15.55], sill: 0.5, cols: 3, stock: 'blind' },
    ],
  })
  side(k, s, [end, 0], [end, -deep], { tops: top, bands }, (w) => coping(k, [0, 0], [w, 0], top))
  // Yard side: small windows of kitchens and stairs.
  side(
    k,
    s,
    [end, -deep],
    n,
    {
      tops: top,
      bands,
      items: [
        ...[2, 5.4, 8.8, 12.6].flatMap((x) => [1, 2].map((f) => light(x, 1.1, 1.1 + f * storey, 1.1))),
        light(2, 1.1, 1.1, 1.1),
        light(5.4, 1.1, 1.1, 1.1),
        entry(8.4, 0.95, '#4b5658'),
      ],
    },
    (w) => {
      downpipe(k, 7, s.grade(9.3, -deep - 0.2), top - 0.2, 0.08, '#24272a', 0.045)
      coping(k, [0, 0], [w, 0], top)
    }
  )
  side(
    k,
    s,
    n,
    [0, 0],
    { tops: top, bands, items: [0, 1, 2].map((f) => light(4.2, 0.7, 1.1 + f * storey, 1)) },
    (w) => coping(k, [0, 0], [w, 0], top)
  )
  lid(k, [[0, 0], [end, 0], [end, -deep], n], top - 0.02, felt)
}

function behind(k: Kit, s: Site, n: Vec2) {
  const [p0, p1, p2, p3] = s.ring,
    m: Vec2 = [-0.29, -11.9],
    c: Vec2 = [5.2, -deep]
  // Low link between the two parts.
  side(k, s, m, n, { tops: link, bands, items: [entry(1.4, 0.95, '#4b5658')] }, (w) =>
    coping(k, [0, 0], [w, 0], link)
  )
  side(k, s, c, p0, { tops: link, bands, items: [light(2.4, 1.2, 1.1, 1.1)] }, (w) =>
    coping(k, [0, 0], [w, 0], link)
  )
  lid(k, [n, c, p0, m], link - 0.02, felt)
  // Two storeys at the back.
  side(k, s, m, p0, { tops: rear, bands, base: link - 0.1, items: [light(2.7, 1.1, 3.8, 1)] }, (w) =>
    coping(k, [0, 0], [w, 0], rear)
  )
  side(
    k,
    s,
    p0,
    p1,
    {
      tops: rear,
      bands,
      items: [
        light(1.5, 1.2, 1),
        light(4.9, 1.2, 1),
        light(1.5, 1.2, 3.65),
        light(4.9, 1.2, 3.65),
        entry(3.2, 0.95, '#2f4650'),
      ],
    },
    (w) => coping(k, [0, 0], [w, 0], rear)
  )
  side(k, s, p1, p2, { tops: rear, bands }, (w) => coping(k, [0, 0], [w, 0], rear))
  side(k, s, p2, p3, { tops: rear, bands, items: [light(3, 0.8, 3.8, 1), light(8.8, 0.8, 3.8, 1)] }, (w) =>
    coping(k, [0, 0], [w, 0], rear)
  )
  side(k, s, p3, m, { tops: rear, bands, items: [light(2.9, 1.2, 1), light(2.9, 1.2, 3.65)] }, (w) => {
    coping(k, [0, 0], [w, 0], rear)
    downpipe(k, 5.6, s.grade(-0.4, -12), rear - 0.2, 0.08, '#24272a', 0.045)
  })
  lid(k, [m, p0, p1, p2, p3], rear - 0.02, felt)
  // Paving of the yard between the parts, behind the wing of 191.
  ground(k, 0.012, 'asphalt:#a5a29d', [5.2, -deep], [17.2, -deep], [17.2, -12.3], [5.1, -11.95])
  ground(k, 0.012, 'pavement:#bfbab0', [-0.1, 0], [21.1, 0], [21.1, 0.7], [-0.1, 0.7])
}

export default {
  id: 'w133631864',
  name: '4A to 4C Thoday Street',
  view: [1953.6, 710.3, 1962.4, 711.9, 4],
  mass(k, b) {
    onLine(k, b, ...(flatsFront as [Vec2, Vec2]), (s) => {
      const n: Vec2 = [-0.18, -deep]
      range(k, s, n)
      behind(k, s, n)
    })
    return true
  },
} satisfies BuildingDetail
