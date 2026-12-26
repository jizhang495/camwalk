import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { downpipe } from '../regional/ironworksParts'
import { stack, threshold, walls } from '../regional/placeParts'
import { face, type Opening } from '../regional/stationVillaParts'
import { pubRoof } from '../regional/newmarketPubRoofs'

// The Seven Stars, 249 Newmarket Road. Keep the retained pub front next
// to No.247 distinct from the later accommodation behind it. East Area
// Committee, 19 June 2014, and CAMRA (reopening December 2019).
// https://democracy.cambridge.gov.uk/documents/g2652/Public%20reports%20pack%2019th-Jun-2014%2019.00%20East%20Area%20Committee.pdf?T=10#page=44
// https://camra.org.uk/pubs/seven-stars-cambridge-131276
// https://www.opentable.co.uk/r/the-seven-stars-cambridge
// EA composite 6.3 / 8.9 m. Arched lights and black and gold fascia after
// the restaurant photograph. Divisions, side, yard and glass decoration
// approximated. Keep the party gable against No.247 blind.
const eaves = 6.3,
  ridge = 8.9,
  slate = 'slate:#83858b',
  gault = 'stock:#d1c4a3',
  cream = 'plaster:#ece6d3',
  ink = '#242326',
  gold = '#d8b875',
  stone = 'stone:#d7cdb8'

// Small gilt stars cut from five points, repeated across the frosted band.
function star(k: Kit, x: number, y: number, z: number, r: number) {
  const point = (i: number): [number, number, number] => {
    const a = (Math.PI * i) / 5,
      d = i % 2 === 0 ? r : r * 0.42
    return [x + d * Math.sin(a), y + d * Math.cos(a), z]
  }
  for (let i = 0; i < 10; i++) k.tri([x, y, z], point(i + 1), point(i), gold)
}

function bar(k: Kit, w: number, base: number, foot: number) {
  const bays = [-4.72, -2.31, 2.31, 4.72]
  const holes: Opening[] = bays.map((x) => ({
    x: x + w / 2,
    y: 0.64,
    w: 1.91,
    h: 2.24,
    head: 'segment',
    rise: 0.36,
    lights: 3,
    blind: 0,
    arch: [0.14, 'stone:#c4b897', stone],
    sill: stone,
  }))
  holes.push({
    x: w / 2,
    y: foot,
    w: 1.63,
    h: 2.84 - foot,
    door: ink,
    head: 'segment',
    rise: 0.24,
    arch: [0.15, stone],
  })
  face(k, [-w / 2, 0], [w / 2, 0], {
    base,
    top: 3.4,
    finish: cream,
    holes,
    bands: [[0.03, 0.36, 'matte:#464039']],
  })
  for (const x of bays) {
    panel(k, x, 1.13, -0.084, 1.76, 0.54, 'glass:#b2b5ac')
    for (const s of [-1, 1]) {
      panel(k, x, 1.13 + s * 0.228, -0.076, 1.76, 0.025, gold)
      k.box(x + s * 1.02, 1.55, 0.035, 0.11, 2.08, 0.105, 'matte:#3a3632')
    }
    star(k, x, 1.12, -0.068, 0.16)
  }
  for (const s of [-1, 1]) {
    panel(k, s * 0.36, 1.54, -0.131, 0.43, 0.73, 'glass:#585553')
    k.box(s * 0.11, 1.14, -0.094, 0.036, 0.43, 0.065, 'metal:#be9958')
    k.box(s * 1.075, 2.21, 0.131, 0.145, 0.344, 0.251, 'glass:#ead3a4')
    k.box(s * 1.075, 2.41, 0.131, 0.232, 0.072, 0.286, ink)
  }
  k.box(0, 3.42, 0.069, w, 0.66, 0.176, ink)
  for (const y of [3.12, 3.72]) k.box(0, y, 0.16, w, 0.052, 0.088, gold)
  k.sign(0, 3.42, 0.166, 6.84, 0.52, 'THE SEVEN STARS', ink, gold, 0, {
    font: 'Georgia',
    weight: 600,
    height: 0.77,
    tracking: 0.13,
    border: false,
  })
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) star(k, s * (4.12 + i * 0.57), 3.42, 0.168, 0.108)
}

const model: BuildingDetail = {
  id: 'w137326140',
  name: 'The Seven Stars',
  view: [1824.56, -617.87, 1811.3, -634.9, 3.83],
  wall: gault,
  roof: slate,
  eaves,
  roofRise: 2.6,
  mass(k, site) {
    if (site.points.length !== 4) return false
    pubRoof(k, site, eaves, ridge, slate, gault)
    walls(k, site, eaves, (f, base, i) => {
      const { w } = f,
        half = w / 2
      const front = i === 0,
        rear = i === 2
      const bays = front
        ? [-4.72, -2.31, 0, 2.31, 4.72]
        : rear
          ? [-4.65, -1.55, 1.55, 4.65]
          : i === 1
            ? [-1.76, 1.76]
            : []
      const openings: Opening[] = bays.map((x) => ({
        x: x + half,
        y: 4.17,
        w: 1.13,
        h: 1.57,
        lights: 2,
        sill: stone,
        plain: !front,
        lintel: front ? stone : undefined,
      }))
      if (front) bar(k, w, base, Math.max(-0.05, threshold(k, site, f, 0) + 0.043))
      if (rear) {
        const foot = Math.max(-0.05, threshold(k, site, f, 1.55) + 0.05)
        openings.push({ x: half + 1.55, y: foot, w: 1.11, h: 2.38 - foot, door: ink })
        for (const x of [-4.65, -1.55, 4.65])
          openings.push({ x: x + half, y: 1.03, w: 1.39, h: 1.47, lights: 2, plain: true })
      }
      if (i === 1)
        for (const x of bays) openings.push({ x: x + half, y: 1.41, w: 1.21, h: 1.09, lights: 2, plain: true })
      face(k, [-half, 0], [half, 0], {
        base: front ? 3.4 : base,
        top: eaves,
        holes: openings,
        finish: gault,
        bands: front
          ? [
              [3.86, 0.13, stone],
              [6.05, 0.1, stone],
            ]
          : [],
      })
      if (front || rear) {
        k.box(0, eaves - 0.02, 0.11, w + 0.15, 0.16, 0.27, stone)
        k.box(0, eaves + 0.04, 0.25, w + 0.19, 0.088, 0.122, 'metal:#3f3b37')
        downpipe(k, -half + 0.16, base, 6.16, 'metal:#3c3939')
      }
      if (front) stack(k, 5.55, -3.84, 8.14, 9.48, gault, 3)
    })
    return true
  },
}
export default model
