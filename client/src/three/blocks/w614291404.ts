import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, panel as strip } from '../regional/homeFinish'
import { walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Eric Parry Architects, The Triangle. The OSM outline is the ground
// floor. Above it two open courts cut into the north block and a third
// runs down the inside of the prow. The link is lower and set between
// the two ground-level courts. See the 2019 plans in the site record.
const buff = 'stock:#e3c59f'
const concrete = 'portland:#e9e3d5'
const frame = 'metal:#454f52'
const glass = 'glass:#475c62'
const deck = 4.6
const level = 3.89

function slab(k: Kit, ring: Vec2[], y: number, finish: string) {
  const points = ring.map(([x, z]) => new Vector2(x, z))
  const p = (i: number): [number, number, number] => [ring[i][0], y, ring[i][1]]
  for (const [a, b, c] of ShapeUtils.triangulateShape(points, [])) k.tri(p(a), p(c), p(b), finish)
}

// Stone piers at roughly nine metres on the outer walls. The courtyards
// have a closer screen of fins in front of the glass. Use flat strips
// inside the recess for the fine aluminium divisions.
function ribbon(k: Kit, w: number, bottom: number, rows: number, court = false) {
  const n = Math.max(1, Math.round(w / (court ? 3.2 : 9)))
  const span = w / n
  const h = rows * level
  k.box(0, bottom + h / 2, -0.11, w + 0.035, h, 0.22, court ? 'render:#c5c2b7' : buff)
  for (let row = 0; row < rows; row++) {
    const low = bottom + row * level
    panel(k, 0, low + 2.08, 0.033, w - 0.14, 2.29, row % 2 ? glass : 'glass:#50616a')
    k.box(0, low + 3.41, 0.14, w + 0.04, 0.36, 0.39, concrete)
    k.box(0, low + 3.13, 0.26, w, 0.072, court ? 0.76 : 0.48, frame)
    k.box(0, low + 0.88, 0.064, w, 0.102, 0.21, concrete)
    const lights = court ? 2 : Math.max(2, Math.round(span / 1.55))
    for (let i = 0; i < n; i++) {
      for (let m = 1; m < lights; m++) {
        const x = (i + m / lights) * span - w / 2
        panel(k, x, low + 2.08, 0.049, m % 3 === 0 ? 0.43 : 0.064, 2.31, frame)
      }
    }
  }
  for (let i = 0; i <= n; i++) {
    const x = (w - 0.36) * (i / n - 0.5)
    k.box(x, bottom + h / 2, court ? 0.38 : 0.146, court ? 0.21 : 0.33, h, court ? 0.61 : 0.37, concrete)
  }
  k.box(0, bottom + h, 0.04, w + 0.04, 0.16, 0.39, 'metal:#98978d')
}

// The long range beside the Press drive. In Mr Ignavy's April 2022 view
// the brick runs across the columns. The pale uprights stop at each sill
// and the projecting shades sit below a second, narrow band of glass.
function pressFront(k: Kit, w: number, base: number) {
  const bays = 9,
    span = 9,
    top = deck + 4 * level,
    buffBrick = coat('brick:#e3cfa9:#c6b9a2:0.42'),
    pale = 'castConcrete:#edf1ec',
    trim = 'enamel:#272e32'
  const edge = w / 2
  // Keep the nine-metre column grid. The end returns absorb the extra
  // width of the mapped outline instead of stretching the glazed bays.
  function pier(j: number, width: number) {
    const x = (j - bays / 2) * span
    return { x, l: j === 0 ? -edge : x - width / 2, r: j === bays ? edge : x + width / 2 }
  }
  // A continuous recess behind the piers, with vents below the ground
  // windows and a second, finer grille immediately beneath the head.
  k.box(0, (base + top) / 2, -0.46, w, top - base, 0.16, trim)
  for (let y = 0.44; y > base; y -= 0.125) k.box(0, y, -0.219, w - 0.28, 0.071, 0.116, 'enamel:#98a9a6')
  k.box(0, 0.54, -0.205, w - 0.28, 0.081, 0.32, trim)
  for (let i = 0; i < 6; i++) k.box(0, 3.39 + i * 0.069, -0.255, w - 0.28, 0.042, 0.125, 'metal:#626866')
  // Green reflections low down, with clearer sky above the line of
  // planting. Keep the shared moving HDR reflection over both tones.
  const panes = ['glass:#76a799', 'glass:#8cb1ae', 'glass:#a4bfcd', 'glass:#73948e'].map((t) => flat(t))
  for (let j = 0; j <= bays; j++) {
    const { x, l, r } = pier(j, 1.08)
    k.box((l + r) / 2, (base + 3.8) / 2, -0.2, r - l, 3.8 - base, 0.4, 'castConcrete:#c0b3a5')
    strip(k, l, r, base, 3.8, 0.012, buffBrick)
    for (let y = 3.34; y > base; y -= 0.45) panel(k, (l + r) / 2, y, 0.021, r - l, 0.022, '#998978')
    if (j === bays) break
    const light = span / 4
    for (let m = 0; m < 4; m++) {
      const u = x + m * light,
        pane = panes[(j + m) % panes.length]
      strip(k, u, u + light, 0.57, 2.07, -0.313, pane, 0, 0.14, 0.33)
      strip(k, u, u + light, 2.07, 3.35, -0.313, pane, 0, 0.65, 1.46)
      if (m) k.box(u, 1.96, -0.269, 0.055, 2.8, 0.11, trim)
    }
  }
  const lights = ['glass:#485457', 'glass:#394648', 'glass:#717e8a', 'glass:#47565c', 'glass:#5a7079']
  for (let row = 0; row <= 4; row++) {
    const head = 3.8 + row * level,
      sill = row === 4 ? top : head + 1.67
    k.box(0, head + 0.064, -0.17, w, 0.128, 0.42, pale)
    k.box(0, (head + sill) / 2, -0.19, w, sill - head, 0.38, 'castConcrete:#c2b29d')
    strip(k, -edge, edge, head + 0.128, sill, 0.014, buffBrick)
    if (row === 4) break
    k.box(0, sill, -0.135, w, 0.05, 0.37, trim)
    for (let j = 0; j <= bays; j++) {
      const { x, l, r } = pier(j, 0.84)
      k.box((l + r) / 2, sill + 1.11, -0.18, r - l, 2.22, 0.386, pale)
      if (j === bays) break
      const centre = x + span / 2,
        light = span / 6
      panel(k, centre, sill + 1.94, -0.244, span, 0.56, 'glass:#d1e1ed')
      k.box(centre, sill + 1.65, -0.065, span - 0.84, 0.065, 0.48, frame)
      for (let m = 0; m < 6; m++) {
        const u = x + m * light,
          seed = 2 * row + 3 * j + m
        panel(k, u + light / 2, sill + 0.83, -0.314, light, 1.66, lights[seed % lights.length])
        if (!m) continue
        // Slender mullions above the shade, broader vent edges below.
        // Some sit back in the shade of the projecting fin.
        k.box(u, sill + 1.11, -0.237, 0.06, 2.22, 0.18, trim)
        const setback = seed % 4 === 0 ? 0.095 : 0
        k.box(u - 0.093, sill + 0.83, -0.098 - setback / 2, 0.157, 1.66, 0.37 - setback, frame)
        const lip = setback ? 'enamel:#88959c' : 'enamel:#d6dedf'
        panel(k, u - 0.093, sill + 0.78, 0.097 - setback, 0.153, 1.41, lip)
      }
    }
  }
  k.box(0, top + 0.025, -0.16, w, 0.085, 0.43, frame)
}

function reception(k: Kit, w: number, west: boolean) {
  const h = deck + level
  k.box(0, h / 2, -0.11, w, h, 0.23, west ? 'glass:#364965' : glass)
  const count = 16
  const step = w / count
  for (let i = 0; i <= count; i++) {
    const x = (w - 0.39) * (i / count - 0.5)
    if (west && i === 8) continue
    k.box(x, h / 2, 0.18, west ? 0.34 : 0.16, h, 0.44, west ? 'brick:#414663' : frame)
    if (west) {
      // Indigo below, cream above. Tint the masonry only, without the
      // artists' enamelled lettering on the glazing.
      for (const [j, tint] of ['#5a607c', '#848491', '#b3aca6', '#dcd5c7'].entries())
        k.box(x, 2.8 + j * 1.6, 0.213, 0.343, 1.58, 0.4, 'brick:' + tint)
    }
  }
  for (const y of [2.84, 5.72, h - 0.18]) k.box(0, y, 0.07, w, 0.17, 0.19, west ? 'brick:#77778b' : frame)
  if (!west) return
  k.box(0, 3.06, 0.88, step * 3.9, 0.24, 1.96, concrete)
  k.box(0, 1.39, 0.049, step * 1.78, 2.78, 0.064, frame)
  for (const side of [-1, 1]) {
    panel(k, side * step * 0.436, 1.38, 0.092, step * 0.834, 2.56, 'glass:#293744')
    k.box(side * 0.14, 1.08, 0.14, 0.052, 0.63, 0.094, 'metal:#d3b889')
  }
}

function belvedere(k: Kit, site: Feature) {
  // The tower stands on the eastern end of the south block, facing the
  // railway and busway. Its crown has a pale glass screen around plant.
  const ring: Vec2[] = [[1012.1, 1803.7], [1028.3, 1803.5], site.points[12], [1018.7, 1787.66]]
  const base = deck + 4 * level
  walls(
    k,
    site,
    39,
    ({ w }) => {
      ribbon(k, w, base, 2)
      const low = base + 2 * level
      k.box(0, (39 + low) / 2, -0.14, w + 0.05, 39 - low, 0.28, buff)
      panel(k, 0, 30.66, 0.045, w - 1.2, 3.42, glass)
      panel(k, 0, 35.92, 0.045, w - 0.38, 5.74, 'glass:#bbab8c')
      for (let i = 0; i < 11; i++) {
        const x = (w - 0.56) * (i / 10 - 0.5)
        k.box(x, 33.85, 0.115, 0.091, 9.79, 0.26, 'metal:#d7c7a5')
      }
      for (const y of [28.69, 32.73, 38.87]) k.box(0, y, 0.055, w + 0.1, 0.31, 0.45, concrete)
    },
    ring
  )
  slab(k, ring, 39, 'metal:#898881')
}

const model: BuildingDetail = {
  id: 'w614291404',
  name: 'The Triangle Building',
  view: [948.7, 1782.7, 987, 1777, 6.5],
  eaves: deck + 4 * level,
  roofRise: 0,
  wall: buff,
  mass(k, site) {
    const p = site.points
    walls(k, site, deck, ({ w }, base, i) => {
      if (i === 5) return pressFront(k, w, base)
      if (i === 3 || i === 13) {
        reception(k, w, i === 3)
        ribbon(k, w, deck + level, 1)
        return
      }
      k.box(0, (deck + base) / 2, -0.1, w + 0.061, deck - base, 0.2, buff)
      const n = Math.max(1, Math.round(w / 9))
      const span = w / n
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5) * span - w / 2
        panel(k, x, 2.23, 0.025, span - 0.81, 3.04, glass)
        for (let m = -2; m <= 2; m++) panel(k, x + (m * (span - 0.81)) / 6, 2.23, 0.042, 0.078, 3.05, frame)
        const pier = x - span / 2 + 0.31
        k.box(pier, 2.27, 0.11, 0.64, 4.52, 0.29, buff)
        for (let r = 0; r < 8; r++) panel(k, pier, 0.45 + r * 0.46, 0.26, 0.64, 0.075, 'brick:#a47f58')
      }
      k.box(0, deck - 0.3, 0.09, w + 0.035, 0.54, 0.35, concrete)
    })
    slab(k, p, deck, 'matte:#7f8b67')
    slab(k, [p[3], p[4], p[13], p[14]], deck + 2 * level, 'metal:#8f8d85')
    // The south side of the link looks over a podium garden. The
    // opposite side meets the solid back of the northern range.
    walls(
      k,
      site,
      deck + 2 * level,
      ({ w }, _, i) => {
        if (i === 0) ribbon(k, w, deck, 2, true)
      },
      [p[4], p[13], p[14], p[3]]
    )
    // Split the exterior along the OSM corners where the gardens
    // start. The upper courtyards stop short of the southern spine.
    const north: Vec2[] = [
      ...p.slice(0, 3),
      ...p.slice(15, 19),
      [1036.6, 1732.3],
      [1024.5, 1734.2],
      ...p.slice(19, 23),
      [1003.9, 1737.4],
      [975.4, 1741.9],
      ...p.slice(23),
    ]
    const south: Vec2[] = [
      ...p.slice(5, 13),
      [1018.7, 1787.66],
      [992.5, 1854.7],
      [983.1, 1855.8],
      [974.2, 1794.8],
    ]
    for (const ring of [north, south]) {
      const rows = ring === north ? 3 : 4
      walls(
        k,
        site,
        deck + rows * level,
        ({ w }, _, i) => {
          if (ring === south && i === 0) return // Included in pressFront.
          const court = ring === north ? (i >= 6 && i <= 8) || (i >= 12 && i <= 14) : i >= 8 && i <= 10
          ribbon(k, w, deck, rows, court)
        },
        ring
      )
      slab(k, ring, deck + rows * level, 'metal:#979992')
    }
    belvedere(k, site)
    return true
  },
}
export default model
