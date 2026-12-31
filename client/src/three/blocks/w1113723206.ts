import { region } from '../../geo/region'
import type { Kit } from '../kit'
import { arcade, bronze, limestone, pane, rail, recessed } from '../regional/stationCourts'
import { courtDoors, face, jamb, soffit } from '../regional/stationSquareFacades'
import { gails } from './stationCourtRooms'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// K1, on the lost silo's footprint. The 2016 report §§8.35–42 describes
// the clear and frosted lights, stone liners and two open crown levels.
// The July 2024 approach along Station Place shows the solid vent stacks,
// red window stripe, canopy and seated counter at the rounded end.
// https://democracy.cambridge.gov.uk/documents/s36398/151759FUL%20-%20Murdoch%20House%2040-44%20Station%20Road.pdf#page=40
// https://formationarchitects.co.uk/projects/3-4-station-square
// https://www.google.com/maps/@?api=1&map_action=pano&pano=dwLY3TjjIbmKavxqh4jE7w&heading=257.57&pitch=16
// https://s3-eu-west-1.amazonaws.com/agents-society-assets-files/08c4c61a4b0723fda58cf24de8120fb8-bidwells-3-4-station-square-investment-final-brochure.pdf#page=7
// https://gails.com/pages/cambridge-station-square
const brick = 'stock:#be9574',
  depth = 0.84,
  penthouse = 1.84,
  plinth = 7.04,
  terrace = 22.34,
  top = 28.4

// Bidwells p.7 separates the stair and lift core from the bakery. The
// lift, letterboxes and oak lining are an interpretation of the hall
// glimpsed through the original doors on the lane to Four.
function residentialHall(k: Kit, x: number, w: number) {
  const wall = 'portland:#d4c6b0',
    oak = '#ab7951'
  face(k, x, 3.445, -1.712, w, 6.898, wall)
  soffit(k, x, 6.864, -0.947, w, 1.547, 'portland:#f1e5d3')
  soffit(k, x, 0.026, -1.276, w, 0.891, '#9d9689')
  for (const s of [-1, 1]) {
    jamb(k, x + s * (w / 2 - 0.009), 3.447, -0.954, 1.543, 6.891, wall)
    const post = x + s * 1.254
    face(k, post, 1.634, -0.502, 0.436, 3.27, '#825638')
    jamb(k, post - s * 0.219, 1.634, -0.703, 0.405, 3.27, oak)
    for (let i = -2; i <= 2; i++) face(k, post + i * 0.088, 1.64, -0.489, 0.053, 3.249, '#cb9567')
    const pendant = x + s * 0.553
    const y = s < 0 ? 2.871 : 3.067
    face(k, pendant, (6.866 + y) / 2, -1.138, 0.023, 6.866 - y, bronze)
    face(k, pendant, y, -1.106, 0.228, 0.271, '#d5aa6d')
    face(k, pendant, y - 0.125, -1.096, 0.216, 0.044, '#fff1cd')
  }
  const lift = x - 0.397
  face(k, lift, 1.46, -1.663, 1.784, 2.891, oak)
  face(k, lift, 1.181, -1.616, 1.406, 2.343, bronze)
  for (const s of [-1, 1]) {
    const u = lift + s * 0.303
    face(k, u, 1.131, -1.594, 0.588, 2.201, s < 0 ? 'metal:#ada99e' : 'metal:#939087')
    face(k, u + s * 0.172, 1.128, -1.578, 0.061, 2.183, 'metal:#c7c3b6')
    jamb(k, lift + s * 0.631, 1.142, -1.518, 0.219, 2.263, rail)
  }
  face(k, lift, 2.497, -1.623, 0.328, 0.145, rail)
  face(k, lift, 2.501, -1.61, 0.076, 0.047, '#ffcc78')
  face(k, lift + 0.79, 1.13, -1.626, 0.082, 0.299, bronze)
  face(k, lift + 0.79, 1.143, -1.606, 0.051, 0.048, '#efe6d6')
  const post = x + 1.14
  face(k, post, 1.283, -1.552, 0.956, 1.213, rail)
  for (let i = 0; i < 5; i++) {
    const y = 0.82 + i * 0.231
    face(k, post, y, -1.536, 0.902, 0.21, 'metal:#907863')
    face(k, post, y + 0.042, -1.519, 0.787, 0.032, bronze)
    face(k, post + 0.292, y - 0.037, -1.511, 0.133, 0.043, '#d5c9b2')
  }
  face(k, x, 3.071, -1.547, w, 0.051, '#fff2ce')
}

function plinthBay(k: Kit, x: number, w: number, shop: boolean, bakeryDoor: boolean, lobbyDoor: boolean) {
  const clear = w - (w > 3 ? 1.017 : 0.76)
  const inner = clear - 0.128
  const door = lobbyDoor || bakeryDoor
  const bronzeBand = 'metal:#71604f'
  const head = 6.931
  for (const s of [-1, 1]) {
    const reveal = x + (s * clear) / 2
    const width = (w - clear) / 2
    k.box(x + (s * (w - width)) / 2, 3.472, -0.347, width, 6.978, 0.694, brick)
    face(k, reveal, head / 2, 0.023, 0.094, head, limestone)
    jamb(k, reveal - s * 0.043, head / 2, -0.287, 0.622, head, limestone)
    face(k, reveal - s * 0.071, head / 2, -0.183, 0.069, head, bronze)
  }
  soffit(k, x, head - 0.042, -0.281, clear, 0.606, limestone)
  face(k, x, head, 0.024, clear, 0.091, limestone)
  // Deep windows turn the facets at both ends. The office above the shop
  // is separated by a continuous bronze panel and a narrow dark cap.
  k.box(x, 5.364, -0.315, clear, 3.071, 0.018, lobbyDoor ? 'plateGlass:#94b2bd' : pane)
  if (w > 3) face(k, x + clear * 0.184, 5.353, -0.27, 0.046, 2.986, rail)
  face(k, x, 3.641, -0.202, clear, 0.598, bronzeBand)
  face(k, x, 3.337, -0.2, clear, 0.048, rail)
  if (shop) {
    if (!bakeryDoor) face(k, x, 2.55, -0.213, inner, 0.178, '#cf1625')
  } else if (lobbyDoor) residentialHall(k, x, inner)
  else {
    k.box(x, 1.706, -0.702, clear, 3.347, 0.018, 'glass:#423d39')
    for (let i = 1; i < 4; i++) face(k, x + (i / 4 - 0.5) * clear, 1.66, -0.212, 0.049, 3.29, bronze)
  }
  if (door) {
    const z = lobbyDoor ? 0.062 : -0.489
    courtDoors(k, x, z, bronze)
    for (const s of [-1, 1]) {
      const panel = (inner - 1.99) / 2
      k.box(x + s * (0.995 + panel / 2), 1.682, -0.189, panel, 3.331, 0.013, 'plateGlass:#acc6cc')
      jamb(k, x + s * 0.997, 1.306, (z - 0.188) / 2, Math.abs(z + 0.188), 2.612, bronze)
    }
    k.box(x, 2.992, -0.191, 1.99, 0.735, 0.013, 'plateGlass:#bccfd0')
    const hood = clear + 0.09
    face(k, x, 3.648, 0.211, hood, 0.638, bronzeBand)
    soffit(k, x, 3.329, -0.133, hood, 0.687, bronzeBand)
    for (const s of [-1, 1]) jamb(k, x + (s * hood) / 2, 3.648, -0.133, 0.687, 0.638, bronzeBand)
    if (bakeryDoor)
      k.sign(x, 3.674, 0.226, 2.218, 0.554, 'GAIL’S', 'transparent', '#fff6e9', 0, {
        font: 'Arial',
        weight: 450,
        height: 0.91,
        tracking: 0.16,
        raised: true,
      })
    else
      k.sign(x, 3.634, 0.226, 2.39, 0.324, '3  STATION SQUARE', 'transparent', '#ffebce', 0, {
        font: 'Arial',
        tracking: 0.129,
      })
  } else {
    k.box(x, 1.693, -0.184, inner, 3.331, 0.018, 'plateGlass:#a3b3bc')
    if (w > 3) face(k, x + clear * 0.184, 1.689, -0.163, 0.035, 3.27, bronze)
  }
  if (lobbyDoor) {
    const u = x + 1.274
    face(k, u, 1.425, -0.121, 0.192, 0.394, bronze)
    face(k, u, 1.507, -0.104, 0.14, 0.116, '#bcc6ba')
    for (let i = 0; i < 3; i++) face(k, u, 1.286 + i * 0.047, -0.104, 0.129, 0.019, '#d0c1a1')
  }
  face(k, x, 0.096, -0.158, inner, 0.131, bronze)
}

function apartments(k: Kit, w: number, front: boolean, west: boolean) {
  const count = Math.max(1, Math.round(w / 2.03))
  const step = w / count,
    bottom = 7.823,
    height = 2.786
  // The opaque stack on either side of the principal bend is ventilation,
  // not a glazed loggia. The brick jambs run through all five floors.
  const clear = step * 0.524
  face(k, 0, 14.7, -0.342, w, 15.148, bronze)
  k.box(0, 22.864, -0.401, w - 0.065, 0.988, 0.018, 'glass:#777272')
  // A single run of glass and frit behind the brick piers, separated
  // at each storey by a bronze transom. The blinds vary within each run.
  for (let j = 0; j < 5; j++) {
    const y = bottom + (j + 0.5) * height
    k.box(
      0,
      y + 0.48,
      -0.198,
      w - 0.065,
      height - 1.102,
      0.018,
      (j + count) % 3 ? 'glass:#718999' : 'glass:#8fa3af'
    )
    k.box(0, y - 0.862, -0.198, w - 0.065, 0.886, 0.018, (j + count) % 3 ? 'glass:#a6b1b2' : 'glass:#778a91')
    face(k, 0, y - 0.393, -0.149, w - 0.065, 0.068, rail)
  }
  for (let i = 0; i <= count; i++) {
    const end = i === 0 || i === count
    const post = (step - clear) * (end ? 0.5 : 1)
    const x = i * step - w / 2 + (i === 0 ? post / 2 : i === count ? -post / 2 : 0)
    k.box(x, 14.662, -0.177, post, 15.026, 0.354, brick)
    // The outer piers continue up as an open brick screen. Slim metal
    // ties and perimeter guarding sit well forward of the penthouse.
    const pier = end ? 0.229 : 0.462
    const u = i * step - w / 2 + (i === 0 ? pier / 2 : i === count ? -pier / 2 : 0)
    k.box(u, 25.19, -0.315, pier, 5.86, 0.63, brick)
    if (i === count) break
    const centre = (i + 0.5) * step - w / 2
    face(k, centre, 22.893, -0.366, 0.046, 1.022, rail)
    soffit(k, centre, 27.906, -1.1, 0.073, 1.552, rail)
    const vent = count > 5 && (front ? i === count - 2 : west ? i === 2 : i === 1)
    const hash = i * 3 + count
    if (vent) {
      face(k, centre, bottom + height * 2.5, -0.128, clear + 0.008, 5 * height, 'metal:#746857')
      for (let j = 0; j < 50; j++)
        face(k, centre, bottom + ((j + 0.5) * height) / 10, -0.076, clear + 0.008, 0.034, bronze)
      continue
    }
    for (let j = 0; j < 5; j++) {
      const y = bottom + (j + 0.5) * height
      const shade = (hash + 7 * j) % 11
      if (shade < 2) k.box(centre, y + 0.48, -0.181, clear - 0.056, height - 1.114, 0.008, 'glass:#3a555e')
      if (shade < 4)
        face(
          k,
          centre,
          y + 1.153 - shade * 0.142,
          -0.167,
          clear - 0.135,
          0.291 + shade * 0.269,
          'metal:#c3bdae'
        )
    }
  }
  k.box(0, 7.378, -0.381, w + 0.008, 0.796, 0.785, brick)
  k.box(0, 22.01, -0.37, w + 0.008, 0.634, 0.78, brick)
  for (let i = 0; i <= 5; i++) {
    const y = bottom + height * i
    face(k, 0, y, 0.062, w + 0.035, 0.084, limestone)
    soffit(k, 0, y - 0.042, -0.119, w + 0.035, 0.362, limestone)
  }
  face(k, 0, 23.395, -0.299, w + 0.021, 0.066, rail)
  soffit(k, 0, 23.362, -0.353, w + 0.021, 0.107, rail)
  k.box(0, 28.142, -0.331, w + 0.035, 0.521, 0.783, brick)
  face(k, 0, 28.42, 0.089, w + 0.056, 0.081, bronze)
  soffit(k, 0, 28.38, -0.356, w + 0.056, 0.89, bronze)
  soffit(k, 0, 28.46, -0.356, w + 0.056, 0.89, bronze)
}

const id = 'w1113723206'
const ring = recessed(region.buildings.find((b) => b.id === id)!, penthouse)
const model: BuildingDetail = {
  id,
  shopOpenings: [
    ...[9, 0, 1, 2, 3, 4, 5, 6].map((i) => ({ from: ring[i], to: ring[(i + 1) % ring.length], head: 3.35 })),
    { from: ring[7], to: ring[8], span: [0, 0.38], head: 3.35 },
    { from: ring[8], to: ring[9], span: [0.62, 1], head: 3.35 },
  ],
  name: '3 Station Square',
  aliases: [
    'Three Station Square',
    'Three The Square',
    '3 The Square',
    'GAIL’s Station Square',
    'GAIL’s Bakery · Station Square',
    'Gail’s Cambridge Station Square',
  ],
  view: [1312, 1134, 1290.45, 1138.75, 9.6],
  eaves: top,
  wall: brick,
  roofRise: 0,
  roof: 'metal:#74645a',

  // Keep the original threshold and colonnade. Only the backing wall
  // of the penthouse moves inboard to leave the tall brick frame open.
  shell: (f) => ({ ...f, points: recessed(f, penthouse) }),
  facade(k, { w }) {
    k.box(0, 25.321, 0.015, w, 5.898, 0.018, 'glass:#535f67')
    for (const y of [22.492, 25.31, 28.106]) face(k, 0, y, 0.079, w, 0.243, bronze)
    const n = Math.ceil(w / 1.847)
    for (let i = 0; i < n; i++) face(k, w * (i / n - 0.5), 25.273, 0.08, 0.089, 5.966, rail)
    return true
  },
  extra(k, f) {
    // Finish the terrace across the additional setback on the roof, with
    // mitred corners on both sides of each short facet.
    const backing = recessed(f, penthouse),
      ring = recessed(f, depth)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      const point = ([x, z]: number[]): [number, number, number] => [x, terrace, z]
      k.tri(point(ring[i]), point(ring[j]), point(backing[i]), limestone)
      k.tri(point(ring[j]), point(backing[j]), point(backing[i]), limestone)
    }
    arcade(k, f, depth, plinth, terrace, (a, w) => {
      const east = near(a, 1287.4, 1144.9)
      const lobby = near(a, 1289.3, 1128.7),
        west = near(a, 1277.2, 1136.8)
      const count = Math.max(1, Math.round(w / 4.73)),
        step = w / count
      for (let i = 0; i < count; i++) {
        const shop = (!west && !lobby) || (west && i === count - 1) || (lobby && i === 0)
        plinthBay(k, (i + 0.5) * step - w / 2, step, shop, east && i === 1, lobby && i === 1)
      }
      if (east) k.at(0, 0.023, 0, 0, () => gails(k))
      apartments(k, w, east, west)
    })
  },
}
export default model
