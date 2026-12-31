import type { Kit } from '../kit'
import { hipped, on } from '../regional/groveParts'
import { deck, flat, rect, wall } from '../regional/hillsVillas'
import { crates, grocery } from './brookfieldsGroceries'
import { counter, shelves } from './displayJoinery'
import { hairStation } from './luisBarbershop'
import { backDoor, iron, storefront, white } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// Three shops, four upper bays. The shop on the left in the May 2017
// photograph has since moved to 127 Milton Road. Use the current
// beauty salon and the September 2026 name of the middle hairdresser.
// https://www.geograph.org.uk/photo/4834532
// https://www.geograph.org.uk/photo/5415668
// https://the-barn-owl.book.app/
// https://ratings.food.gov.uk/business/1472762/al-noor-grocers-cambridge
const brick = 'stock:#ead69f:#9c8566:0.592',
  band = 'brick:#733f33',
  tile = 'slate:#474548'
const pale = '#e6ded0',
  ink = '#333835',
  green = '#3b5648'
const head = 3.552,
  top = 6.134,
  ridge = 8.172

// Keep the treatment room screened. Only the reception end is visible.
// https://www.uktherapyrooms.co.uk/united-kingdom/cambridge/therapy-room/salon-floor-space
function beauty(k: Kit) {
  k.at(-1.163, 0, -1.626, 0, () => counter(k, 2.342, '#cfb594', white))
  k.at(-1.299, 0, -3.314, 0, () =>
    shelves(k, 2.406, '#cfae8f', ['#d7b49f', white, '#788876', '#a18d79', '#cda394'], 3)
  )
  k.box(1.235, 1.337, -3.135, 2.938, 2.673, 0.073, '#b9aaa2')
  for (let j = 0; j < 12; j++) k.box(-0.082 + 0.239 * j, 1.337, -3.091, 0.043, 2.673, 0.043, '#e5d8ca')
  for (const s of [-1, 1]) {
    const x = 1.497 + s * 0.481
    k.box(x, 0.207, -1.839, 0.716, 0.396, 0.648, '#976e59')
    k.box(x, 0.446, -1.839, 0.802, 0.174, 0.718, '#af8d80')
    k.box(x, 0.721, -2.169, 0.802, 0.576, 0.149, '#af8d80', -0.106)
  }
  k.cyl(0.112, 0.156, -1.336, 0.173, 0.161, 0.312, '#b1a08f', 9)
  for (let j = 0; j < 8; j++) {
    const x = 0.112 + Math.cos(j * 2.13) * 0.187,
      z = -1.336 + Math.sin(j * 2.13) * 0.172
    k.rod(0.112, 0.221, -1.336, x, 0.655 + j * 0.063, z, 0.014, green, 5)
    k.ball(x, 0.777 + j * 0.063, z, 0.083, 0.177, 0.084, j % 2 ? '#5d814f' : '#415c3c')
  }
}

function hair(k: Kit) {
  for (const x of [-1.847, 0.075, 1.957]) k.at(x, 0, -3.473, 0, () => hairStation(k, x * 0.114))
  k.at(1.787, 0, -0.918, 0, () => counter(k, 1.689, ink, '#dcb798'))
  k.at(-2.568, 0, -1.194, Math.PI / 2, () =>
    shelves(k, 1.838, '#846454', [white, '#bc9475', '#447e85', '#719382', '#bb6971'], 3)
  )
}

function grocer(k: Kit) {
  for (let j = 0; j < 4; j++) k.at((j - 1.5) * 2.778, 0, -3.41, 0, () => grocery(k, 2.661, green))
  k.at(3.296, 0, -1.916, 0, () => counter(k, 2.347, green, '#b6a483'))
  k.at(-3.981, 0, -1.038, 0, () => crates(k, 2.763, 0.977))
  for (const x of [-1.669, 4.831])
    k.at(x, 0, -0.854, 0, () =>
      shelves(k, 1.351, '#90714d', ['#a6663d', '#795844', white, '#749e50', '#a3895a'], 3)
    )
}

function parade(k: Kit, w: number, base: number) {
  const span = w / 4
  flat(k, 0, w, base, -0.014, 0, brick)
  storefront(k, span, head, 1.341, { name: 'The Barn Owl', paint: '#504d48', ink: white, frame: pale }, () =>
    beauty(k)
  )
  k.at(span, 0, 0, 0, () =>
    storefront(k, span, head, 1.847, { name: 'Cherry’s Corner', paint: '#893e46', ink: white }, () => hair(k))
  )
  k.at(2 * span, 0, 0, 0, () => {
    storefront(
      k,
      2 * span,
      head,
      span + 0.154,
      { name: 'Al Noor Grocers', paint: '#f0eedd', ink: green, frame: ink },
      () => grocer(k)
    )
    k.box(span, 2.832, 0.773, span * 2 - 0.118, 0.073, 1.517, '#364d42', 0.095)
    k.box(span, 2.691, 1.531, span * 2 - 0.118, 0.201, 0.059, green)
    for (const x of [0.277, span, 2 * span - 0.277]) k.rod(x, 2.328, 0.08, x, 2.725, 1.491, 0.023, iron, 6)
  })
  for (const x of [0.155, span, 2 * span, w - 0.13]) {
    k.box(x, 1.705, 0.059, 0.283, 3.732, 0.245, white)
    k.box(x, head - 0.081, 0.111, 0.368, 0.121, 0.279, pale)
  }
  const lights = Array.from({ length: 8 }, (_, i) => ({
    ring: rect((Math.floor(i / 2) + (i % 2 ? 0.719 : 0.283)) * span, 3.839, 1.278, 1.943),
    rows: [0.796],
    cols: [0.472],
    sill: 'stone:#d2c2a9',
    frame: white,
    glass: i % 3 ? 'glass:#50616c' : 'glass:#5f6667',
    blind: [0.12, 0.283, 0.779, 0.239, 0.052, 0.64, 0.755, 0.322][i],
  }))
  wall(k, [0, w, head, top], brick, lights)
  for (const y of [head + 0.073, top - 0.197]) k.box(w / 2, y, 0.019, w, 0.123, 0.059, band)
  for (const x of [0.103, span * 2, w - 0.122]) k.cyl(x, 4.808, 0.086, 0.052, 0.054, 2.634, iron, 7)
  for (const x of [0.113, w - 0.117]) k.box(x, 4.813, 0.023, 0.221, 2.606, 0.063, band)
}

const model: BuildingDetail = {
  id: 'w176646706',
  name: '1A–1E Arbury Road',
  aliases: ['The Barn Owl Beauty Salon', 'Cherry’s Corner', 'Al Noor Grocers'],
  view: [1116.814, -1906.366, 1110.131, -1902.243, 3.488],
  wall: brick,
  roof: tile,
  eaves: top,
  roofRise: ridge - top,
  mass(k, { points }) {
    if (points.length !== 6) return false
    const base = k.scope === 'building' ? -0.103 : -0.462
    points.forEach((a, i) =>
      on(k, a, points[(i + 1) % points.length], (w) => {
        if (i === 1) {
          parade(k, w, base)
          hipped(k, [0, -9.198, w, 0], [top, ridge], tile, {
            over: 0.144,
            trim: '#383232',
            gutter: iron,
            ends: [3.737, 3.574],
          })
        } else if (i === 5) {
          const n = 7
          wall(
            k,
            [0, w, base, top],
            brick,
            Array.from({ length: n }, (_, j) => ({
              ring: rect(((j + 0.491) * w) / n, 4.048, 1.234, 1.483),
              frame: white,
              glass: 'glass:#495861',
              cols: [0.525],
              blind: j % 2 ? 0.62 : 0.159,
            }))
          )
          for (const u of [0.146, 0.449, 0.71, 0.919]) backDoor(k, w * u)
          k.box(w / 2, top - 0.068, 0.044, w, 0.143, 0.148, iron)
        } else {
          flat(k, 0, w, base, top, 0, brick)
          k.box(w / 2, top - 0.068, 0.042, w, 0.137, 0.142, iron)
        }
      })
    )
    deck(k, points, top - 0.042, tile)
    return true
  },
}
export default model
