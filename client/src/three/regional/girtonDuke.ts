import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { leafCard } from '../plants'
import { chair, table } from './girtonReading'
import { sheet, walls } from './placeParts'
import { climber, glass, hole, level, pierced, quad } from './wychfieldParts'

// Duke Building, Girton College, w155223738. Dennis Gilbert/VIEW shows
// the high lead edge on the lawn, with one screened reading-room window.
// https://www.alliesandmorrison.com/projects/girton-library-and-archive
// https://www.girton.cam.ac.uk/sites/default/files/2025-09/FloorPlanWholeLibrarySep2019.pdf
const lead = 'metal:#686c71'
const frame = 'metal:#49464a'
const brick = 'brick:#e5c8b6:#b4997f:0.73'
const link = 3.3
const lawn = 4.84

function swivel(k: Kit, seat: string) {
  const chrome = 'metal:#a89d8c'
  k.box(0, 0.45, 0, 0.45, 0.056, 0.431, seat)
  k.box(0, 0.68, -0.227, 0.45, 0.452, 0.053, seat, -0.128)
  k.box(0, 0.26, 0, 0.063, 0.39, 0.063, chrome)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (Math.PI * i) / 2, () => k.box(0, 0.084, 0.135, 0.029, 0.034, 0.306, chrome, 0.35))
}

// Apricots trained on the brick piers. The limbs spread flat on the
// support with short sprays reaching up and out towards the open lawn.
function apricot(k: Kit, base: number, height: number) {
  const bark = 'matte:#654737'
  k.rod(0, base, 0, 0, height, 0, 0.042, bark, 5)
  for (let j = 0; j < 4; j++)
    for (const s of [-1, 1]) {
      const y = height * (0.21 + 0.21 * j) + s * 0.058
      const span = s * (1.64 - j * j * 0.073)
      k.rod(0, y, 0, span, y + 0.39, 0.038, 0.024, bark, 4)
      for (let i = 0; i < 15; i++) {
        const t = i / 15,
          a = Math.sin(i * 4.72 + j + height)
        leafCard(
          k,
          (u, v) => [
            span * t + s * (0.19 * u + 0.31 * a * v),
            y + 0.39 * t + v * (0.46 + a * 0.18),
            0.05 + (0.14 - 0.11 * a) * v,
          ],
          i % 3 ? '#aec681' : '#92aa61',
          [0.69, 1.14]
        )
      }
    }
}

function readingWindow(k: Kit, w: number, base: number) {
  const l = -w / 2,
    r = w / 2
  const x = l + 23.65
  const pane = hole(x, 5.26, 0.09, 4.14, 0.42)
  const slit = hole(l + 0.86, 0.84, 1.66, 2.65, 0.52)
  pierced(k, [l, r], [base, lawn], [pane, slit], brick)
  quad(k, slit.l, slit.r, slit.y, 2.43, -0.52, 'matte:#b88f6f')
  quad(k, slit.l, slit.r, 2.43, slit.Y, -0.52, 'matte:#debca2')
  glass(k, pane, -0.42, { lights: 3, bars: [0.35], frame, tint: 'plateGlass:#a4b4bb', bar: 0.094 })
  // Three frames of vertical terracotta blades. The lower third is clear.
  for (let j = 0; j < 3; j++) {
    const u = x + (j - 1) * 1.75
    for (let i = 0; i < 4; i++)
      k.box(u + (i - 1.5) * 0.39, 2.93, -0.183, 0.23, 2.32, 0.161, 'matte:#ce8a64', 0, -0.58)
    for (let i = 0; i < 4; i++) k.box(u, 1.742 + 0.79 * i, -0.19, 1.69, 0.038, 0.32, frame)
  }
  k.box(x, 4.137, 0.03, 5.34, 0.073, 0.75, frame)
  // The College garden guide identifies the fruit trained here as apricot.
  for (let i = 0; i < 13; i++) k.box(l + 3.62 + 0.86 * i, 1.23, 0.087, 0.15, 2.4, 0.22, brick)
  for (const [u, h] of [
    [6.74, 2.04],
    [10.21, 2.42],
    [13.54, 2.13],
    [17.28, 1.91],
  ]) {
    k.box(l + u, 0.8, 0.15, 0.31, 1.72, 0.32, brick)
    k.at(l + u, 0, 0.33, 0, () => apricot(k, base, h))
  }
  k.box(l + 15.28, 0.425, 0.49, 2.39, 0.12, 0.49, 'matte:#8c5e44')
  for (const u of [14.32, 16.24]) k.box(l + u, 0.18, 0.49, 0.14, 0.4, 0.42, brick)
  // Littler Reading Room. The long table runs back from the garden.
  k.at(x, 0.11, -4.48, 0, () => {
    for (const s of [-1, 1]) k.box(s * 2.96, 1.79, 0, 0.14, 3.74, 8.7, 'matte:#e3d9bf')
    k.box(0, 1.64, -4.16, 5.9, 3.42, 0.157, 'matte:#b9a28a')
    k.box(0, 0.01, 0, 3.58, 0.028, 6.97, 'matte:#993c32')
    table(k, 1.21, 5.42, 'matte:#d2a176', frame)
    for (const s of [-1, 1])
      for (let i = -2; i <= 2; i++) k.at(s * 0.89, 0, i * 1.11, (-s * Math.PI) / 2, () => swivel(k, '#80332d'))
  })
}

function itSuite(k: Kit, w: number, base: number) {
  const l = -w / 2,
    r = w / 2
  const pitch = w / 5
  quad(k, l, r, base, 0.142, 0, brick)
  quad(k, l, r, 0.142, 3.13, -0.13, 'plateGlass:#9eafb4')
  k.box(0, 3.204, 0.156, w + 0.14, 0.192, 0.71, lead)
  for (const y of [0.17, 2.13, 2.98]) k.box(0, y, -0.049, w, 0.089, 0.155, frame)
  k.box(0, 1.67, -5.55, w, 3.32, 0.159, 'matte:#ded6c4')
  k.box(0, 3.12, -2.88, w, 0.11, 5.65, 'matte:#f5eee0')
  k.box(0, 1.23, -5.39, 1.28, 2.24, 0.089, 'matte:#b3805d')
  k.box(0.4, 1.25, -5.321, 0.041, 0.42, 0.071, frame)
  for (const i of [-2, -1, 1, 2]) {
    const x = i * pitch
    quad(k, x - pitch * 0.42, x + pitch * 0.42, 1.12, 2.39, -5.35, 'glass:#848984')
    k.box(x, 1.74, -5.29, 0.085, 1.26, 0.076, frame)
  }
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * pitch
    k.box(x, 1.61, -0.042, 0.072, 3.02, 0.161, frame)
    for (const s of [-1, 1]) k.box(x + s * 0.27, 1.55, 0.316, 0.081, 3.15, 0.153, frame)
    k.at(x, 0.125, -2.31, 0, () => {
      table(k, 1.54, 1.42, 'matte:#dfc8a8', frame)
      k.box(0, 2.87, 0, 2.16, 0.03, 0.24, 'enamel:#fff6dc')
      for (const s of [-1, 1]) {
        const u = s * 0.389
        k.box(u, 0.922, 0, 0.079, 0.355, 0.067, frame)
        k.box(u, 1.12, 0, 0.585, 0.39, 0.052, '#302d2e')
        k.box(u, 1.12, 0.03, 0.54, 0.34, 0.014, j % 2 ? '#54728d' : '#525e60')
        k.box(u, 0.752, s * 0.44, 0.44, 0.023, 0.139, '#504949')
        k.at(u, 0, s * 0.99, s > 0 ? Math.PI : 0, () => chair(k, '#456071', frame))
      }
    })
  }
}

export function archive(k: Kit, site: Feature) {
  walls(k, site, link, ({ w }, base, i) => {
    const l = -w / 2,
      r = w / 2
    if (i === 11) return readingWindow(k, w, base)
    if (i === 8) return itSuite(k, w, base)
    if (i === 0 || i === 2 || i === 9) {
      const pane =
        i === 9
          ? hole(l + 1.88, 2.61, 0.16, 2.73, 0.29)
          : hole(i === 0 ? -1.1 : 0, i === 0 ? 3.72 : w - 0.42, 0.31, 2.66, 0.24)
      pierced(k, [l, r], [base, link], [pane], brick)
      glass(k, pane, -pane.deep!, { lights: i === 9 ? 1 : 3, frame, tint: 'glass:#526064' })
      if (i === 9) climber(k, [l + 4.19, l + 7.27], [base, 2.61], { seed: 10, rooted: true })
    } else if (i === 10) {
      const vent = hole(0, 1.31, 0.19, 2.08, 0.22)
      pierced(k, [l, r], [base, link], [vent], brick)
      quad(k, vent.l, vent.r, vent.y, vent.Y, -0.22, '#373335')
      for (let y = 0.25; y < vent.Y; y += 0.09) quad(k, vent.l, vent.r, y, y + 0.044, -0.17, frame)
    } else quad(k, l, r, base, link, 0, brick)
  })
  level(k, site.points, 0.117, 'matte:#a58c75')
  level(k, site.points.slice(1, 10), link, 'matte:#787d56')
  const [x, z] = site.points[11],
    [u, v] = site.points[0]
  const w = Math.hypot(u - x, v - z),
    d = 8.97
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
    sheet(
      k,
      [
        [0, lawn, 0],
        [w, lawn, 0],
        [w, link, -d],
        [0, link, -d],
      ],
      lead
    )
    for (const a of [0, w])
      sheet(
        k,
        [
          [a, link, 0],
          [a, link, -d],
          [a, lawn, 0],
        ],
        brick
      )
    k.box(w / 2, lawn, 0.014, w + 0.17, 0.12, 0.21, lead)
    for (let j = 0; j < 34; j++)
      k.box(
        ((j + 0.5) * w) / 34,
        (link + lawn) / 2 + 0.035,
        -d / 2,
        0.041,
        0.068,
        Math.hypot(d, lawn - link),
        lead,
        -Math.atan2(lawn - link, d)
      )
  })
}
