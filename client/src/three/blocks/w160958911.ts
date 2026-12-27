import type { Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import { elevation, masonry, opening, panel, stroke } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The street wall stands in front of the tiled Kennedy walk. The two corners
// show in the margins of Geograph 4055402 and 5525355. Keep the metalwork
// on this parapet, clear of the gutter on the walk behind.
const brick = 'brick:#cda88f'
const roof = 'matte:#636462'
const deck = 2.4
const cap = 2.52

function avenue(k: Kit, w: number) {
  // A white patch low on the west corner and a dark, damp band at the foot.
  panel(k, w / 2 - 0.056, 0.47, 0.018, 0.112, 0.43, 'paintedStock:#d6d3c1', 0.56, 1)
  const n = Math.round(w / 0.08)
  const colours = ['#725746', '#675747', '#7e6753', '#655241', '#75604a']
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    k.box(x, cap + 0.057, -0.099, w / n - 0.007, 0.114, 0.235, colours[i % colours.length])
  }
  // Crossed iron teeth against the sky, seen in the October 2018 view.
  const iron = 'metal:#464342'
  k.box(0, cap + 0.124, -0.088, w - 0.05, 0.02, 0.04, iron)
  for (let x = -w / 2 + 0.11; x < w / 2 - 0.08; x += 0.18) {
    for (const s of [-1, 1]) {
      stroke(k, x - s * 0.068, cap + 0.117, x + s * 0.079, cap + 0.241, -0.088 + s * 0.013, 0.016, iron)
    }
  }
}

// Estimated access in the short return towards Clough. Set the leaves
// back inside the reveals to keep the footway clear.
function serviceDoor(k: Kit, sill: number) {
  const paint = 'enamel:#48504e'
  const dark = '#252927'
  k.at(0, sill, -0.16, 0, () => {
    panel(k, 0, 1.035, 0, 1.48, 2.07, dark)
    for (const s of [-1, 1]) {
      const x = s * 0.36
      k.box(x, 1.035, 0.027, 0.698, 2.01, 0.05, paint)
      for (const y of [0.31, 1.73]) {
        k.box(x, y, 0.064, 0.565, 0.39, 0.036, dark)
        for (let j = -2; j <= 2; j++) k.box(x, y + j * 0.067, 0.09, 0.53, 0.032, 0.067, 'metal:#686d66', 0.47)
        k.box(s * 0.69, y, 0.078, 0.08, 0.115, 0.044, '#303434')
      }
    }
    k.box(0.064, 1.016, 0.071, 0.078, 0.21, 0.05, dark)
    k.box(0.114, 1.051, 0.12, 0.164, 0.032, 0.061, 'metal:#938d7f')
  })
}

export default {
  id: 'w160958911',
  name: 'Plant room beside the Kennedy covered walk',
  partOf: 'w628604790',
  view: [-766.5, 398.8, -771.95, 402.25, 1.5],
  eaves: deck,
  roofRise: 0,
  wall: brick,
  roof,
  mass(k, site) {
    const p = site.points
    flatRoof(k, p, deck, roof)
    p.forEach((a, i) => {
      elevation(k, site, a, p[(i + 1) % p.length], (w, base, grade) => {
        const sill = grade(0) + 0.05
        const holes = i === 0 ? [opening(0, 1.48, sill, sill + 2.07)] : []
        masonry(k, w, base, deck, brick, holes, 'brick:#ad8268')
        if (i === 0) serviceDoor(k, sill)
        // The back is within a few centimetres of the walk. Its gutter
        // and overhanging tiles already turn over the back of this roof.
        else if (i === 3) return
        else panel(k, 0, (base + 0.36) / 2, 0.01, w, 0.36 - base, 'brick:#9c8e71', 0.36, 0.96)
        const end = i === 1 ? 0 : 0.21
        const centre = i === 0 ? -end / 2 : end / 2
        k.box(centre, (deck + cap) / 2, -0.105, w - end, cap - deck, 0.21, 'brick:#998172')
        if (i === 1) avenue(k, w)
        else k.box(centre, cap + 0.054, -0.099, w - end, 0.108, 0.235, 'brick:#90735c')
      })
    })
    return true
  },
} satisfies BuildingDetail
