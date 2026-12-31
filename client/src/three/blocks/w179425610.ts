import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, stack } from '../regional/placeParts'
import { entrance, run } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// The small front porch fits against the black garden gate immediately
// south of Ivy Dene. The footway continues along the front of the house.
// https://www.cheffins.co.uk/property-auctions/lot-view%2Corchard-house-grantchester_4474.htm
const render = 'render:#e1d9cf'
const slate = 'slate:#474341'
const trim = '#2e2c2d'
const eaves = 5.287
const ridge = 6.996

function porch(k: Kit) {
  const x = 0.824
  k.box(x, 1.103, -0.521, 1.584, 2.519, 0.919, render)
  k.at(x, 0, -0.523, Math.PI / 2, () =>
    pitched(k, {
      w: 0.466,
      d: 0.794,
      eaves: 2.364,
      ridge: 2.977,
      over: 0.116,
      verge: 0.092,
      finish: slate,
      trim,
      wall: render,
    })
  )
  k.box(x, 1.222, -0.034, 1.287, 2.19, 0.062, '#383841')
  k.at(x, 0, -0.013, 0, () => entrance(k, 0, 0.155, '#476d7d'))
  k.box(x, 2.228, 0.053, 1.112, 0.211, 0.051, 'glass:#383e40')
  for (let i = -1; i <= 1; i++) k.box(x + i * 0.265, 2.228, 0.087, 0.024, 0.197, 0.023, '#a8a79b')
  k.box(x, 2.322, 0.06, 1.763, 0.084, 0.103, trim)
  k.sign(x, 2.486, 0.088, 0.752, 0.102, 'Orchard House', trim, '#ece3ce')
  k.sign(x, 1.535, 0.126, 0.178, 0.116, '45', '#547987', '#251e19')
  k.ball(x + 0.033, 1.239, 0.132, 0.058, 0.051, 0.031, '#393a3a')
}

function longSide(k: Kit, w: number, d: number) {
  for (const s of [-1, 1])
    k.at(s < 0 ? 0 : w, 0, -d / 2, (s * Math.PI) / 2, () => {
      for (let i = 0; i < 23; i++) k.box((i - 11) * 1.062, 5.056, 0.103, 0.066, 0.082, 0.327, '#4b3e37', 0.456)
      for (const x of [-8.625, -4.647, 0.181, 3.984, 8.01]) {
        for (const y of [1.598, 3.846]) plainSash(k, x, y, 0.027, 1.049, 1.348)
      }
      k.cyl(6.087, 2.322, 0.091, 0.045, 0.045, 5.327, trim, 8)
    })
}

export default {
  id: 'w179425610',
  name: 'Orchard House, Mill Way',
  view: [-1501.006, 2998.616, -1493.62, 3001.475, 2.916],
  wall: render,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1492.666, 3003.079) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[2], p[3], (w) => {
        const d = 25.341
        k.box(w / 2, (eaves - 0.587) / 2, -(d + 0.791) / 2, w, eaves + 0.587, d - 0.791, render)
        k.at(w / 2, 0, -(d + 0.791) / 2, Math.PI / 2, () =>
          pitched(k, {
            w: (d - 0.791) / 2,
            d: w / 2,
            eaves,
            ridge,
            over: 0.265,
            verge: 0.197,
            wall: render,
            finish: slate,
            trim,
          })
        )
        longSide(k, w, d)
        stack(k, w / 2, -9.361, 6.227, 7.86, 'gault:#a48e69', 2)
        porch(k)
        k.at(0, 0, -0.791, 0, () => {
          k.cyl(1.087, 3.907, 0.079, 0.222, 0.222, 0.049, '#324956', 12, Math.PI / 2)
          for (const y of [1.612, 3.892]) plainSash(k, 3.682, y, 0.014, 1.221, 1.627)
        })
        k.at(w, 0, -d, Math.PI, () => {
          for (const y of [1.547, 3.857])
            for (const x of [1.478, 3.848]) plainSash(k, x, y, 0.016, 1.078, 1.337)
        })
      })
    )
    return true
  },
} satisfies BuildingDetail
