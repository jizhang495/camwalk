import type { Kit } from '../kit'
import { board, lights, onEdge, opening, type Site } from '../regional/gwydirParts'
import { coat, panel, sheet } from '../regional/homeFinish'
import { aluminium } from './aruCampus'
import { clearPane } from './norfolkJoinery'

const louvre = 'metal:#2c3031'
const apron = coat('brick:#8a513a')

// Annie Cattrell's Transformation. Two fixed fields of small anodised
// facets approximate the suspended plates, with a lighter shared corner.
// https://otherfabrications.com/annie-cattrell-transformation/
function facets(k: Kit, x: number, w: number, out: number, west: boolean) {
  const low = 4.693,
    high = 13.164
  k.box(x, (high + low) / 2, out / 2 - 0.028, w, high - low + 0.049, out - 0.031, louvre)
  const shade = west
    ? ['#daca99', '#ede0b9', '#b99b47', '#c78f28', '#d6b65c']
    : ['#afc5d0', '#85b5cb', '#618ea6', '#3f8bb2', '#4d819c']
  const plain = ['#c6c3b8', '#dcdcd6', '#bebfbc', '#e5e4da', '#adb8bf']
  board(
    k,
    x,
    (high + low) / 2,
    out,
    w,
    high - low,
    (c, width, height) => {
      c.fillStyle = '#3e464a'
      c.fillRect(0, 0, width, height)
      const nx = Math.round(w / 0.094),
        ny = Math.round((high - low) / 0.093)
      let seed = 4922
      const roll = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      for (let i = 0; i < nx; i++) {
        const sat = west ? 1 - i / nx : i / nx
        for (let j = 0; j < ny; j++) {
          const tints = roll() < sat * Math.sqrt(sat) ? shade : plain
          c.fillStyle = tints[Math.floor(roll() * tints.length)]
          c.fillRect((i * width) / nx, (j * height) / ny, width / nx - 0.36, height / ny - 0.38)
        }
      }
    },
    { scale: 53 }
  )
  for (const dx of [-1, 1])
    k.box(x + (w / 2) * dx, (high + low) / 2, out - 0.018, 0.057, high - low + 0.063, 0.092, aluminium)
  k.box(x, high + 0.036, out / 2, w + 0.049, 0.116, out + 0.127, aluminium)
  for (const s of [-1, 1]) k.box(x + w * s * 0.31, low - 0.065, out / 2, 0.274, 0.055, 0.254, 'light:#f3e8c9')
}

function louvers(k: Kit, left: number, right: number, low: number, top: number) {
  const x = (left + right) / 2,
    w = right - left
  const n = Math.round((top - low) / 0.271)
  for (let i = 0; i <= n; i++) k.box(x, low + (i * (top - low)) / n, 0.283, w, 0.051, 0.374, louvre, -0.077)
  const count = Math.ceil(w / 2.65)
  for (let i = 0; i <= count; i++)
    k.box(left + (i * w) / count, (top + low) / 2, 0.308, 0.041, top - low, 0.382, louvre)
}

// Low benches, shelving for supplies and the suspended service runs
// behind the laboratory glass. The teaching rooms remain closed.
function benches(k: Kit) {
  const pale = '#dbd8cc'
  k.box(9.446, 0.416, -6.194, 18.733, 0.151, 12.388, '#8f8f83')
  k.box(9.446, 4.588, -6.194, 18.733, 0.185, 12.388, '#a8aaa1')
  k.box(9.447, 2.49, -12.298, 18.782, 4.298, 0.192, '#777771')
  k.box(18.653, 2.49, -6.17, 0.19, 4.262, 12.348, pale)
  for (const x of [1.281, 7.82, 14.45]) {
    k.cyl(x, 2.52, -0.668, 0.148, 0.148, 4.17, pale, 8)
    for (const z of [-2.541, -6.28, -9.963]) {
      const cx = x + 1.406
      k.box(cx, 0.887, z, 3.721, 0.82, 1.124, '#d0d0c6')
      k.box(cx, 1.34, z, 3.864, 0.086, 1.198, '#847f73')
      k.box(cx, 1.863, z, 3.777, 0.125, 0.297, pale)
      k.box(cx, 3.871, z, 4.327, 0.096, 0.293, 'light:#fff2c9')
      for (const dx of [-1.45, 1.45]) {
        k.box(cx + dx, 2.928, z, 0.06, 3.123, 0.058, aluminium)
        k.box(cx + dx * 0.712, 1.49, z + 0.25, 0.38, 0.204, 0.258, '#6d8c99')
        k.box(cx + dx * 0.463, 1.035, z + 0.817, 0.479, 0.085, 0.437, louvre)
        k.box(cx + dx * 0.463, 0.737, z + 0.817, 0.042, 0.598, 0.045, aluminium)
      }
    }
  }
}

export function laboratory(k: Kit, s: Site) {
  benches(k)
  for (const edge of [0, 1]) {
    const p = s.ring[edge],
      q = s.ring[edge + 1],
      west = edge === 0
    onEdge(k, p, q, (w) => {
      const end = west ? w : 18.672
      panel(k, 0, end, s.foot(p, q), 0.586, 0, apron)
      lights(k, opening(end / 2, end, 0.57, 4.562, 0.026), {
        frame: aluminium,
        parts: west ? 6 : 9,
        glass: clearPane,
      })
      if (!west) {
        panel(k, end - 0.04, w, s.foot(p, q), 13.22, 0, coat('brick:#a16351'))
        panel(k, 12.64, end, 0.553, 1.048, 0.025, apron)
      }
      sheet(k, 0, end, 4.537, 13.22, 0, 'glass:#485360')
      k.box(w / 2, 13.22, -0.025, w + 0.057, 0.133, 0.426, aluminium)
      louvers(k, 0, end, 1.88, 4.443)
      if (west) {
        facets(k, (6.157 + w + 0.423) / 2, w + 0.423 - 6.157, 0.685, true)
        louvers(k, 0, 6.155, 4.48, 10.964)
        for (let i = 0; i < 38; i++) k.box(i * 0.163, 12.057, 0.209, 0.058, 2.136, 0.283, louvre)
      } else {
        facets(k, 3.167, 7.723, 0.433, false)
        louvers(k, 7.03, end, 4.488, 11.72)
        sheet(k, 7.037, end, 11.638, 13.14, 0.12, 'metal:#b6b7ae')
        for (let x = 7.1; x < end; x += 0.126) sheet(k, x, x + 0.038, 11.68, 13.14, 0.144, '#545752')
      }
    })
  }
}
