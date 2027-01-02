import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { along, lights, onFront, opening, sill, wall, type Opening, type Site } from '../regional/gwydirParts'
import { coat, panel, sheet } from '../regional/homeFinish'
import { bistro, counter, lining } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// Meadows Community Centre, 299 Arbury Road. D12 B075. Geometry from the
// corners, brick courses and window positions in the four views in site
// w1186889586. The tall hall meets a lower two-storey block and the shallow
// range at the park. The latter's hidden returns and roof are estimates.
const hall = 11.55
const centre = 8.33
const park = 4.42
const buff = coat('brick:#ad9a88:#b0a18c:0.43')
const mix = coat('brick:#ae9a84:#ddd4c7:1')
const soldiers = coat('uprightGault:#b29e8b:#b9a58e:0.4')
const coping = 'metal:#48454a'
const red = 'enamel:#994635'
const black = 'metal:#302e30'
const steel = 'metal:#abb0b0'
const glass = ['glass:#738381', 'glass:#787988', 'glass:#656f71', 'glass:#73818e']
const type = { font: 'Arial,sans-serif', border: false, weight: 700, raised: true, height: 0.89 }

function windowBay(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o
  const picture = w > 1.75 && w < 3.4
  lights(k, o, {
    frame: black,
    glass: glass[Math.round(x * 2) % 4],
    parts: Math.ceil(w / 1.38),
    transom: top - low > 3.3 ? low + 0.75 : w > 4 ? top - 0.54 : undefined,
  })
  if (w < 1.6) {
    k.box(x + 0.29 * w, (low + top) / 2, 0.055 - deep, 0.042, top - low, 0.058, black)
    if (low > 3) k.box(x, top - 0.57, 0.073 - deep, w, 0.026, 0.031, steel)
  }
  if (low > 0.15) sill(k, o, black, 0.05, 0.04, 0.046)
  if (picture) {
    for (const s of [-1, 1]) {
      k.box(x + (s * w) / 2, (low + top) / 2, 0.025, 0.063, top - low + 0.081, 0.152, red)
      k.box(x, s === 1 ? top : low, 0.025, w, 0.064, 0.152, red)
    }
  }
  if (top > 3.85 || low > 0.22) {
    k.box(x, top - 0.166, 0.035 - deep, w - 0.091, 0.273, 0.071, black)
    for (let j = 0; j < 4; j++)
      sheet(
        k,
        x - w / 2 + 0.066,
        x + w / 2 - 0.066,
        top - 0.099 - j * 0.052,
        top - 0.087 - j * 0.052,
        0.073 - deep,
        '#686767'
      )
  }
}

function elevation(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  h: number,
  bays: Opening[],
  details?: () => void,
  holes: Opening[] = [],
  base?: number
) {
  const bands: [number, typeof buff][] =
    h === hall
      ? [
          [2.92, mix],
          [h - 0.34, buff],
        ]
      : [[h - 0.27, mix]]
  bands.push([h, soldiers])
  wall(k, s, p, q, { tops: h, bands, ops: [...bays, ...holes], base }, (w) => {
    k.box(w / 2, h - 0.024, -0.086, w + 0.067, 0.063, 0.24, coping)
    for (const o of bays) windowBay(k, o)
    details?.()
  })
}

// The coloured metal pieces turn the corner above the planted strip.
// The overlapping chevrons use slightly different stand-off depths.
function wings(k: Kit, x: number, y: number, colours: string) {
  const palette: Record<string, string> = {
    o: '#ff841b',
    r: '#ce4126',
    p: '#dca8c6',
    g: '#8db23d',
    y: '#ffd044',
  }
  for (let j = 0; j < colours.length; j++) {
    const u = x + j * 0.144,
      d = 0.043 + j * 0.008
    const tint = 'enamel:' + palette[colours[j]]
    k.tri([u - 0.15, y + 0.147, d + 0.04], [u - 0.071, y - 0.234, d + 0.04], [u + 0.14, y + 0.26, d], tint)
    k.tri([u - 0.071, y - 0.234, d + 0.04], [u + 0.14, y - 0.06, d], [u + 0.14, y + 0.26, d], tint)
    k.tri(
      [u - 0.071, y - 0.234, d + 0.04],
      [u + 0.017, y - 0.245, d + 0.02],
      [u + 0.038, y - 0.139, d + 0.021],
      tint
    )
  }
}

function frontage(k: Kit, s: Site, left: Vec2, right: Vec2) {
  const ground = [3.41, 6.05, 8.69, 11.33, 15.32, 19.36].map((x, i) =>
    opening(x, i === 4 ? 2.61 : 1.17, 0.31, 2.83, 0.172)
  )
  const high = [3.41, 6.05, 8.69, 14.04, 16.69, 19.36].map((x) => opening(x, 1.19, 5.01, 8.69, 0.186))
  elevation(k, s, left, right, hall, [...ground, ...high], () => {
    k.sign(6.36, 10.11, 0.044, 9.76, 0.66, 'MEADOWS COMMUNITY CENTRE', 'transparent', '#232326', 0, type)
    wings(k, 22.03, 10.47, 'pp')
    wings(k, 22.7, 10.62, 'op')
    wings(k, 21.54, 9.78, 'ryyop')
    wings(k, 21.21, 9.19, 'yy')
    wings(k, 22.11, 9.23, 'yrr')
    wings(k, 22.37, 8.28, 'go')
    wings(k, 22.94, 8.27, 'po')
    wings(k, 22.45, 7.36, 'or')
    wings(k, 23.08, 6.47, 'yo')
    for (const x of [0.81, 17.18]) k.box(x, 3.14, 0.154, 0.089, 0.086, 0.295, '#e2ded4', 0.23)
  })
}

// An estimate of the café seen through the courtyard glazing. The city's
// September 2026 launch photograph supersedes the old green counter wall.
// The four pale menu boards sit behind the till and slatted oak counter.
function social(k: Kit, bay: Opening) {
  lights(k, bay, { frame: black, parts: 4, glass: clearPane, transom: 2.47 })
  k.at(bay.x, 0.078, -bay.deep, 0, () => {
    const oak = 'weatheredOak:#aa8057'
    lining(k, 5.16, 3.05, 6.18, '#eee9df', '#968e80')
    for (const x of [-1.16, 1.18]) k.at(x, 0, -1.69, 0.22, () => bistro(k, oak, '#384e43'))
    k.at(0, 0, -4.16, 0, () => counter(k, 3.97, '#413832', '#e4ded2'))
    for (let j = 0; j < 41; j++) k.box((j - 20) * 0.095, 0.47, -3.836, 0.052, 0.75, 0.029, oak)
    k.box(-1.43, 1.19, -4.19, 1.03, 0.506, 0.46, 'glass:#67777a')
    for (const y of [0.956, 1.19, 1.446]) k.box(-1.43, y, -4.19, 1.05, 0.028, 0.48, steel)
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.68
      k.box(x, 1.98, -6.1, 0.64, 0.89, 0.041, '#799a77')
      k.box(x, 1.98, -6.07, 0.595, 0.842, 0.02, '#ebe9dc')
      for (const [i, c] of ['#384345', '#84354f', '#cb9f46'].entries())
        sheet(k, x - 0.253, x + 0.252, 2.24 - 0.23 * i, 2.285 - 0.23 * i, -6.05, c)
    }
  })
}

function entrance(k: Kit, o: Opening) {
  const { x, deep, w } = o
  lights(k, o, { frame: red, parts: 4, transom: 2.33, glass: clearPane })
  k.at(x, 0.03, -deep, 0, () => {
    lining(k, w + 1.83, 2.97, 4.23, '#746454', '#756960')
    k.box(0, 0.01, -1.2, 2.66, 0.02, 2.04, '#504e46')
    k.box(0, 1.18, -4.136, 2.28, 2.36, 0.042, 'glass:#344148')
    for (const dx of [-1.12, 0, 1.12]) k.box(dx, 1.18, -4.097, 0.067, 2.36, 0.06, red)
    for (let j = -7; j <= 7; j++) k.box(j * 0.209, 1.32, 0.03, 0.056, 0.056, 0.012, '#dfded3')
  })
  k.box(x + 1.76, 1.23, -0.25, 0.088, 0.26, 0.08, steel)
}

function court(k: Kit, s: Site, start: Vec2, corner: Vec2, step: Vec2, end: Vec2) {
  elevation(k, s, start, corner, hall, [opening(2.53, 2.61, 7.42, 9.97, 0.22)], () => {
    const words = ['MEADOWS', 'COMMUNITY', 'CENTRE']
    for (const [i, w] of [2.99, 3.66, 2.32].entries())
      k.sign(4.36 + w * 0.5, 9.47 - i * 0.68, 0.038, w, 0.634, words[i], 'transparent', '#2d2c2f', 0, type)
    k.box(6.25, 10.12, 0.306, 3.86, 0.035, 0.041, black)
    for (let j = 0; j < 4; j++) k.box(4.44 + 1.2 * j, 10.12, 0.15, 0.026, 0.026, 0.299, black)
    wings(k, 1.72, 6.35, 'ro')
    wings(k, 0.63, 5.29, 'y')
    wings(k, 1.05, 4.98, 'o')
    wings(k, 2.11, 4.27, 'g')
    wings(k, 4.52, 6.02, 'p')
    wings(k, 6.19, 4.06, 'y')
    wings(k, 7.65, 3.18, 'r')
    wings(k, 7.95, 4.97, 'pyo')
    wings(k, 8.25, 6.82, 'g')
    wings(k, 8.49, 7.52, 'p')
  })
  const entry = opening(7.62, 3.67, 0.021, 2.958, 1.23, red)
  const cafe = opening(20.13, 3.65, 0.305, 2.958, 0.184)
  const upper = [2.2, 5.11, 8.4, 14.06, 16.64, 19.16, 21.52].map((x, i) =>
    opening(x, i === 2 ? 2.24 : 1.04, 4.045, 6.37, 0.191)
  )
  elevation(
    k,
    s,
    corner,
    step,
    centre,
    [
      ...upper,
      opening(2.2, 1.155, 0.31, 2.958),
      opening(14.13, 1.09, 0.055, 2.958),
      opening(16.61, 1.09, 0.25, 2.958),
    ],
    () => {
      entrance(k, entry)
      social(k, cafe)
      // Soldier courses over the shared red door recess and service panel.
      panel(k, 4.665, 13.428, 2.961, 3.856, 0.012, soldiers)
      k.box(5.241, 1.49, 0.019, 1.104, 2.945, 0.062, red)
      for (let j = 0; j < 4; j++) k.box(9.98 + j * 0.978, 1.49, 0.022, 0.964, 2.945, 0.062, red)
      k.box(0.87, 1.03, 0.148, 0.41, 0.5, 0.287, 'enamel:#a32c24')
      k.sign(0.87, 1.03, 0.3, 0.25, 0.19, 'FB', 'transparent', '#e4e1d8', 0, type)
      wings(k, 1.31, 6.97, 'r')
      wings(k, 3.45, 6.68, 'o')
    },
    [entry, cafe]
  )
  elevation(k, s, step, end, park, [opening(2.35, 1.96, 0.33, 2.96), opening(6.39, 2.54, 0.33, 2.96)])
}

export default {
  id: 'w1186889586',
  name: 'Meadows Community Centre',
  aliases: ['The Meadows Community Centre', 'The Arbury Social'],
  view: [153.27, -2971.41, 127.8, -2971.15, 3.8],
  eaves: hall,
  roofRise: 0,
  mass(k, site) {
    onFront(k, site, 1, (s) => {
      const [a, b, c, d] = s.ring
      const e = along(b, a, 9.14),
        f = along(c, d, 9.14)
      const g = along(b, a, 27.68),
        h = along(c, d, 31.68)
      frontage(k, s, b, c)
      court(k, s, c, f, h, d)
      // The south-east return looks across the public path towards the school.
      elevation(k, s, e, b, hall, [
        opening(2.49, 2.62, 7.42, 9.97, 0.158),
        opening(4.69, 7.23, 0.43, 2.83, 0.172),
      ])
      const flank = [3.51, 8.29, 11.97, 14.94, 17.86].map((x, i) =>
        opening(x, i === 0 ? 2.64 : 1.14, 3.91, 6.42, 0.186)
      )
      elevation(k, s, g, e, centre, [
        ...flank,
        opening(11.43, 2.34, 0.036, 2.62),
        opening(16.46, 1.04, 0.283, 2.62),
      ])
      elevation(
        k,
        s,
        a,
        g,
        park,
        [1.53, 5.12, 8.67, 12.07].map((x) => opening(x, 1.96, 0.22, 2.87, 0.15))
      )
      elevation(
        k,
        s,
        d,
        a,
        park,
        [2.56, 6.73, 10.94, 15.15, 19.41, 22.48].map((x) => opening(x, 1.97, 0.31, 2.78))
      )
      elevation(k, s, f, e, hall, [], undefined, [], centre - 0.01)
      elevation(k, s, h, g, centre, [], undefined, [], park - 0.01)
      deck(k, [b, c, f, e], hall - 0.02, coping)
      deck(k, [e, f, h, g], centre - 0.02, coping)
      deck(k, [g, h, d, a], park - 0.02, coping)
    })
    return true
  },
} satisfies BuildingDetail
