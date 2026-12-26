import * as T from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { paintedSheet, terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { bow, bowRadius, stations } from './johnsBow'
import { casement, hood, lead, post, recess, sashIn, streetWindow, white, type Case } from './johnsRow'
import { plate } from './magdaleneRiver'

// The pink stucco front round the corner of Bridge Street and St John's Street,
// an eighteenth-century timber frame behind a nineteenth-century face.
// Heights are metres above the pavement: eaves and ridge from the lidar survey,
// everything between scaled from photographs against the mapped width.
// https://historicengland.org.uk/listing/the-list/list-entry/1068752
// https://historicengland.org.uk/listing/the-list/list-entry/1126226
// https://commons.wikimedia.org/wiki/File:63-65_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/8273979 (John Sutton, March 2026: the corner in mint green)
// https://www.cambridge2000.com/cambridge2000/html/0008/P8312297.html (31 August 2000)
export const pink = 'matte:#d8bbae',
  mint = 'enamel:#b2dac6',
  mintPale = 'enamel:#dcece2',
  slateGrey = 'enamel:#838b8f',
  tile = 'slate:#b89c86'
const seam = 'matte:#c3a194'

/** Section through the street range: metres before the wall and height. */
export const ridge: Vec2 = [-2.9, 11.35]
export const back = 5.3
export const fall = (ridge[1] - 8.62) / (back + ridge[0])

/** Work at S on the front, X along the wall and +Z facing out. */
export function on(k: Kit, s: number, paint: () => void) {
  const { p, u } = bow(s)
  k.at(p[0], 0, p[1], Math.atan2(-u[1], u[0]), paint)
}
/** The same for a flat piece between two places on the front. */
export function span(k: Kit, s0: number, s1: number, paint: (w: number) => void) {
  const a = bow(s0).p,
    b = bow(s1).p
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(Math.hypot(b[0] - a[0], b[1] - a[1])))
}

/** Carry a section along the front. It runs from the wall outwards and up. */
export function sweep(k: Kit, s0: number, s1: number, section: Vec2[], tint: string) {
  const line = stations(s0, s1)
  let up = 0
  for (let j = 1; j < section.length; j++) {
    const [[o, h], [p, g]] = [section[j - 1], section[j]],
      next = up + Math.hypot(p - o, g - h)
    for (let i = 1; i < line.length; i++) {
      const [s, t] = [line[i - 1], line[i]]
      const at = (q: number, out: number, y: number): [number, number, number] => {
        const { p } = bow(q, out)
        return [p[0], y, p[1]]
      }
      const [a, b, c, d] = [at(s, o, h), at(t, o, h), at(t, p, g), at(s, p, g)]
      k.tri(a, b, c, tint, [
        [s, up],
        [t, up],
        [t, next],
      ])
      k.tri(a, c, d, tint, [
        [s, up],
        [t, next],
        [s, next],
      ])
    }
    up = next
  }
}

/** Close the end of a moulding. SIDE is -1 towards No. 67 and 1 towards No. 15. */
function stop(k: Kit, s: number, section: Vec2[], tint: string, side: -1 | 1) {
  on(k, s, () =>
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      const ring = section.map(([o, h]): Vec2 => [-side * o, h])
      plate(k, side < 0 ? ring : ring.reverse(), [], tint)
    })
  )
}

const fascia: Vec2[] = [
  [-0.02, 2.58],
  [0.1, 2.58],
  [0.1, 2.7],
  [0.055, 2.73],
  [0.055, 3.32],
  [0.09, 3.34],
  [0.12, 3.42],
  [0.2, 3.47],
  [0.24, 3.55],
  [0.24, 3.64],
]
const flashing: Vec2[] = [
  [0.24, 3.63],
  [0.26, 3.63],
  [0.26, 3.67],
  [0, 3.75],
]
const band: Vec2[] = [
  [0, 6.42],
  [0.06, 6.42],
  [0.06, 6.75],
  [0, 6.77],
]
const cornice: Vec2[] = [
  [0, 8.05],
  [0.05, 8.05],
  [0.05, 8.38],
  [0.08, 8.4],
  [0.08, 8.55],
  [0.2, 8.55],
  [0.2, 8.61],
  [0.27, 8.66],
  [0.34, 8.74],
  [0.34, 8.82],
]
const gutter: Vec2[] = [
  [0.34, 8.81],
  [0.36, 8.81],
  [0.36, 8.97],
  [0.3, 9],
  [-0.36, 9],
]

/** Upper windows by metres along the front. The first two are sashes, the others pairs of casements. */
export const bays = [1.7, 4.4, 7.6, 11.6, 15.4, 19.1, 22.7, 26.2, 28.8]
type Shop = {
  l: number
  r: number
  kind: 'post' | 'glass' | 'door' | 'house'
  lights?: number
  grey?: boolean
  stock?: Case[]
}
/** Shopfronts under them, read from the photographs of 2000 and 2022. */
export const shops: Shop[] = [
  { l: 0, r: 0.3, kind: 'post', grey: true },
  { l: 0.3, r: 2.5, kind: 'glass', lights: 3, grey: true },
  { l: 2.5, r: 3.55, kind: 'door', grey: true },
  { l: 3.55, r: 5.8, kind: 'glass', lights: 3, grey: true },
  { l: 5.8, r: 6.13, kind: 'post', grey: true },
  { l: 6.13, r: 6.4, kind: 'post' },
  { l: 6.4, r: 7.3, kind: 'house' },
  { l: 7.3, r: 9.9, kind: 'glass', lights: 3, stock: ['shelves', 'home', 'shelves'] },
  { l: 9.9, r: 10.25, kind: 'post' },
  { l: 10.25, r: 13.6, kind: 'glass', lights: 4, stock: ['home', 'shelves', 'folds', 'home'] },
  { l: 13.6, r: 13.95, kind: 'post' },
  { l: 13.95, r: 14.9, kind: 'glass', lights: 1, stock: ['shelves'] },
  { l: 14.9, r: 16.05, kind: 'door' },
  { l: 16.05, r: 17.1, kind: 'glass', lights: 1, stock: ['home'] },
  { l: 17.1, r: 17.45, kind: 'post' },
  { l: 17.45, r: 21.3, kind: 'glass', lights: 4, stock: ['folds', 'home', 'shelves', 'home'] },
  { l: 21.3, r: 21.65, kind: 'post' },
  { l: 21.65, r: 24.3, kind: 'glass', lights: 3, stock: ['fashion', 'folds', 'fashion'] },
  { l: 24.3, r: 25.3, kind: 'door' },
  {
    l: 25.3,
    r: 30.32,
    kind: 'glass',
    lights: 6,
    stock: ['fashion', 'home', 'fashion', 'folds', 'fashion', 'home'],
  },
  { l: 30.32, r: 30.67, kind: 'post' },
]

/** Letters on the curved board. */
function gilt(k: Kit, s: number, y: number, w: number, h: number, text: string) {
  on(k, s, () => {
    const { map, onBeforeRender } = paintedSheet(Math.round(w * 300), Math.round(h * 300), (ctx) => {
      ctx.clearRect(0, 0, w * 300, h * 300)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `600 ${h * 300 * 0.86}px Georgia,serif`
      ctx.letterSpacing = '4px'
      ctx.fillStyle = '#4b3d1c'
      ctx.fillText(text, w * 150 + 4, h * 155 + 4, w * 290)
      ctx.fillStyle = '#d5b04e'
      ctx.fillText(text, w * 150, h * 155, w * 290)
    })
    const material = new T.MeshStandardMaterial({ map, roughness: 0.45, alphaTest: 0.42 })
    material.onBeforeRender = onBeforeRender
    const sheet = new T.PlaneGeometry(w, h, 14, 1),
      p = sheet.attributes.position,
      r = bowRadius + 0.062
    for (let i = 0; i < p.count; i++) {
      const t = p.getX(i) / r
      p.setXYZ(i, r * Math.sin(t), p.getY(i), r * Math.cos(t) - bowRadius)
    }
    sheet.computeVertexNormals()
    const mesh = new T.Mesh(sheet, material)
    mesh.position.set(0, y, 0)
    k.mountSign(mesh)
  })
}

/** Everything of the pink front between S0 and S1 on the street side, from the pavement to the ridge. */
export function pinkFront(k: Kit, site: Feature, s0: number, s1: number, inner = back) {
  const level = k.scope === 'building' ? 0 : foundationLevel(site),
    foot = (s: number) => (k.scope === 'building' ? 0 : walkHeight(...bow(s, 0.3).p) - level),
    base = (a: number, b: number) =>
      k.scope === 'building' ? -0.12 : wallProfile(bow(a, 0.1).p, bow(b, 0.1).p, level, -0.12).base,
    inside = (s: number) => s > s0 && s < s1
  sweep(
    k,
    s0,
    s1,
    [
      [0, 3.6],
      [0, 8.9],
    ],
    pink
  )
  // Stucco lined out as large ashlar.
  const courses = [4.14, 4.52, 4.9, 5.28, 5.66, 6.04, 7.09, 7.41, 7.73]
  courses.forEach((y, i) => {
    sweep(
      k,
      s0,
      s1,
      [
        [0.008, y],
        [0.008, y + 0.014],
      ],
      seam
    )
    const top = courses[i + 1] ?? 8.05
    if (i === 5) return
    for (let s = 0.5 + (i % 2) * 0.46; s < s1; s += 0.92)
      if (inside(s) && !bays.some((b) => Math.abs(b - s) < 0.72))
        on(k, s, () => k.box(0, (y + top) / 2, 0.003, 0.013, top - y, 0.01, seam))
  })
  sweep(k, s0, s1, band, white)
  sweep(k, s0, s1, cornice, white)
  sweep(k, s0, s1, gutter, lead)
  for (let s = 0.1; s < s1; s += 0.165)
    if (inside(s)) on(k, s, () => k.box(0, 8.475, 0.115, 0.085, 0.12, 0.075, white))
  // The party wall to No. 15 is not quite square to the front, so the slopes run on a little under its roof.
  sweep(k, s0, s0 ? s1 + 0.3 : s1, [[-0.3, 8.97], ridge, [-inner, ridge[1] - fall * (inner + ridge[0])]], tile)
  sweep(
    k,
    s0,
    s1,
    [
      [ridge[0] + 0.13, ridge[1] - 0.06],
      [ridge[0] + 0.06, ridge[1] + 0.05],
      [ridge[0] - 0.06, ridge[1] + 0.05],
      [ridge[0] - 0.13, ridge[1] - 0.06],
    ],
    'slate:#a98d77'
  )
  bays.forEach((s, i) => {
    if (!inside(s)) return
    on(k, s, () => {
      const plain = i < 2
      if (plain) {
        sashIn(k, 0, 4.68, 1.04, 1.62, 3)
        sashIn(k, 0, 7.56, 1.04, 1.5, 3, 0.1)
      } else {
        casement(k, 0, 4.66, 1.16, 1.52)
        casement(k, 0, 7.41, 1.16, 1.18)
      }
      hood(k, 0, 5.57, 1.86, 0.5)
      k.box(0, 6.79, 0.09, 1.6, 0.03, 0.2, lead)
    })
  })
  for (const b of shops) {
    if (b.r <= s0 + 0.01 || b.l >= s1 - 0.01) continue
    // The entrance of No. 66 stands across the joint. It belongs to the wing.
    if (b.l < s0 - 0.01) continue
    const paint = b.grey ? slateGrey : mint,
      frame = b.grey ? slateGrey : mintPale,
      ground = foot((b.l + b.r) / 2),
      low = base(b.l, b.r)
    if (b.kind === 'post') span(k, b.l, b.r, (w) => post(k, 0, w, low, ground, 2.6, paint))
    else if (b.kind === 'glass') {
      const n = b.lights!,
        each = (b.r - b.l) / n
      if (b.grey)
        span(k, b.l, b.r, (w) =>
          streetWindow(k, 0, w, n, {
            low,
            ground,
            sill: ground + 0.72,
            head: 2.6,
            paint,
            frame,
            inside: 'dining',
          })
        )
      else
        for (let i = 0; i < n; i++)
          span(k, b.l + i * each, b.l + (i + 1) * each, (w) =>
            streetWindow(k, 0, w, 1, {
              low,
              ground,
              sill: ground + 0.66,
              head: 2.6,
              paint,
              frame,
              inside: b.stock![i],
              seed: Math.round(b.l * 3) + i,
            })
          )
    } else
      span(k, b.l, b.r, (w) =>
        recess(k, 0, w, {
          low,
          ground,
          head: 2.6,
          paint,
          leaf: b.kind === 'house' ? mint : frame,
          solid: b.kind === 'house',
        })
      )
  }
  const grey = 6.13
  for (const [a, b, paint] of [
    [0, grey, slateGrey],
    [grey, 30.67, mint],
  ] as const) {
    const [l, r] = [Math.max(a, s0), Math.min(b, s1)]
    if (r <= l) continue
    sweep(k, l, r, fascia, paint)
    sweep(k, l, r, flashing, lead)
  }
  if (s0 === 0) {
    const close = (o: Vec2[]): Vec2[] => [...o, [-0.02, o[o.length - 1][1]]]
    stop(k, 0, close(fascia), slateGrey, -1)
    stop(k, 0, [...band], white, -1)
    stop(k, 0, close(cornice), white, -1)
    stop(k, 0, [[0, 8.81], ...gutter.slice(0, 4), [0, 9]], lead, -1)
    // Console with a rounded cap at the joint with No. 67.
    on(k, 0.16, () => {
      k.box(0, 3.2, 0.13, 0.26, 1.24, 0.24, slateGrey)
      k.cyl(0, 3.82, 0.13, 0.13, 0.13, 0.24, slateGrey, 12, Math.PI / 2)
      k.box(0, 3.24, 0.255, 0.16, 0.9, 0.02, slateGrey)
    })
  } else {
    const close = (o: Vec2[]): Vec2[] => [...o, [-0.02, o[o.length - 1][1]]]
    stop(k, s1, close(fascia), mint, 1)
    stop(k, s1, close(cornice), white, 1)
    stop(k, s1, [[0, 8.81], ...gutter.slice(0, 4), [0, 9]], lead, 1)
    // Read on the photograph of March 2026: "...MBRIDGE", a blue roundel, "DISTINCTIVE CAMBR...".
    gilt(k, 12.35, 3.03, 2.0, 0.4, 'CAMBRIDGE')
    gilt(k, 17.2, 3.03, 3.5, 0.4, 'DISTINCTIVE CAMBRIDGE')
    on(k, 14.35, () => {
      k.cyl(0, 3.03, 0.066, 0.21, 0.21, 0.02, 'enamel:#1d4f9f', 24, Math.PI / 2)
      // A small white drawing, too far away on the photograph to read.
      k.box(0, 2.99, 0.08, 0.24, 0.014, 0.008, '#e8edf2', 0, 0, 0.06)
      k.box(0.06, 3.04, 0.08, 0.016, 0.13, 0.008, '#e8edf2')
      k.box(-0.05, 3.03, 0.08, 0.11, 0.022, 0.008, '#e8edf2', 0, 0, -0.3)
    })
  }
}

/** Flags between the front and the mapped pavement. */
export function bowFlags(k: Kit, s0: number, s1: number, reach: number) {
  if (k.scope === 'building') return
  const line = stations(s0, s1, 1.05)
  terrain(k, () => {
    for (let i = 1; i < line.length; i++) {
      const cuts = Math.ceil((line[i] - line[i - 1]) / 1.6)
      for (let j = 0; j < cuts; j++) {
        const [a, b] = [j, j + 1].map((c) => line[i - 1] + ((line[i] - line[i - 1]) * c) / cuts)
        k.convexGround([bow(a).p, bow(a, reach).p, bow(b, reach).p, bow(b).p], -0.034, 'flags:#c9c5bb')
      }
    }
  })
}
