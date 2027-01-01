import { lining } from '../blocks/displayJoinery'
import { clothesRail, foldedTable } from '../blocks/marketStreetDisplays'
import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'

const wall = '#f2eadd',
  beam = 'weatheredOak:#564434',
  floor = 'weatheredOak:#9b7351'
const cloth = ['#2f3241', '#913946', '#c4b7a3', '#6c747c', '#efe7d9']

// The shops share pale display bases. The broad left window at No. 25
// belongs to the shop, beyond the heavy boarded doors of the college.
// https://www.bownscambridge.com/ and RGL’s 2026 view of No. 24.
export function bowns(k: Kit, step: number, bis: boolean) {
  const x = bis ? 12.1 : 6.54
  const width = bis ? 4.86 : 5.994
  const h = bis ? 2.868 : 2.544
  const print = { border: false, font: 'Georgia, serif', height: 0.769, weight: 400, pixelsPerMetre: 442 }
  k.sign(
    x,
    bis ? 3.05 : 2.7,
    0.099,
    bis ? 1.372 : 1.058,
    0.276,
    bis ? 'BOWNS BIS' : 'BOWNS',
    'transparent',
    '#382921',
    0,
    print
  )
  if (bis) {
    // Empty metal bracket below the sashes.
    k.box(x, 4.152, 0.052, 0.049, 0.593, 0.05, '#302c28')
    k.rod(x, 3.962, 0.074, x, 4.238, 0.506, 0.021, '#302c28', 6)
    for (const s of [-1, 1]) k.rod(x, 4.229, 0.506, x + s * 0.18, 4.531, 0.035, 0.009, '#302c28', 4)
    k.box(x, 4.221, 0.496, 0.115, 0.084, 0.062, '#302c28')
  }
  k.at(x, step, -0.023, 0, () => {
    lining(k, width, h - step, 4.607, wall, floor)
    const z = -2.422
    k.box(0, h - step - 0.139, z, width, 0.202, 0.219, beam)
    k.box(-1.034, (h - step) / 2, z, 0.129, h - step, 0.142, wall)
    k.box(-0.26, 1.156, -4.542, 1.064, 2.084, 0.044, beam)
    k.box(-0.26, 1.156, -4.513, 0.985, 2.011, 0.021, 'glass:#aab1ad')
    // The rail and white bench face across the floor.
    k.at(0.944, 0, -3.063, 0, () => foldedTable(k, 1.593, 0.827, beam, cloth))
    k.at(-width / 2 + 0.482, 0, -2.71, Math.PI / 2, () => clothesRail(k, 2.734, cloth))
    k.at(width / 2 - 0.398, 0, -2.596, -Math.PI / 2, () => clothesRail(k, 2.986, cloth))
    k.box(-1.622, 0.191, -1.341, 1.25, 0.36, 0.526, wall)
    k.box(-1.622, 0.454, -1.341, 1.288, 0.159, 0.56, '#f6efe1')
  })
  const base = bis ? 0.721 : 0.514
  const front = bis ? [10.66, 13.54] : [4.86, 8.42]
  for (const [i, at] of front.entries()) {
    const w = bis ? 1.49 : i ? 1.74 : 2.138
    k.box(at, (step + base) / 2, -0.442, w, base - step, 0.713, '#d3c8b8')
    k.box(at, base, -0.442, w, 0.026, 0.748, wall)
    k.at(0, 0, -0.655, 0, () => {
      mannequin(
        k,
        at + (i ? 0.104 : -0.24),
        bis ? (i ? '#9c2947' : '#bd8c6d') : i ? '#ac7334' : '#a3345c',
        true,
        base + 0.014
      )
      if (!bis && !i) mannequin(k, at + 0.497, '#bfc2b8', true, base + 0.014)
    })
  }
}
