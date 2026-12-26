import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { deck, opening } from '../accordiaParts'
import { door, pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { sheet, stack, threshold, walls, type P3 } from '../placeParts'
import { hip, mix, sash } from '../shaftesburyVillas'

// East side of Newnham Road. The Croft appraisal, 2013, pp.55–56,
// describes the three bowed timber shopfronts at 45–49, separate doors
// to the upstairs accommodation, canvas blinds and mansard roof.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf
// The matched spans of about 9.8 m suggest two units in the northern
// outline and a third in the next. This division is an estimate, as are
// finishes, display stock and rear openings. No current tenants assumed.
// EA 2022 gives a common ridge of 9.9 m but varying eaves (7.2–8 m).
const red = 'brick:#b77155',
  stock = 'stock:#dbc5a7',
  slates = 'slate:#5c626c'
const cream = 'matte:#eee6d5',
  bronze = 'metal:#957455',
  glass = 'plateGlass:#93acb2'
const colours = ['matte:#325253', 'matte:#583737', 'matte:#394658']

// The two lights turn back towards the recessed door, on a continuous
// curved stall riser. UVs follow each segment so the fascia stays level.
function shop(index: number): NonNullable<Opening['fill']> {
  return (k, w, h, d) => {
    const paint = colours[index],
      half = w / 2
    panel(k, 0, h / 2, 0.009, w, h, 'matte:#403938')
    k.at(0, 0, 0.058, 0, () => door(paint, cream)(k, 1.24, h - 0.23, d - 0.15))
    for (const sign of [-1, 1]) {
      const centre = ((half + 1.11) / 2) * sign,
        span = half - 1.11
      // Small framed panels, boxes and upright books on the backing.
      k.box(centre, 0.91, 0.195, span, 0.058, 0.31, 'matte:#927756')
      for (let j = 0; j < 3; j++) {
        const x = centre + (span * (j - 1)) / 3
        const ink = ['#c28c55', '#808769', '#817983'][(index + j) % 3]
        k.box(x, 1.51, 0.086, 0.56, 0.8, 0.079, 'matte:#a68258')
        panel(k, x, 1.51, 0.13, 0.49, 0.72, cream)
        panel(k, x, 1.51, 0.137, 0.385, 0.58, ink)
        panel(k, x, 1.37, 0.145, 0.385, 0.22, '#485a5f')
        k.box(x, 0.66, 0.18, 0.36, 0.31, 0.24, ink)
        panel(k, x, 0.7, 0.305, 0.26, 0.108, cream)
      }
      for (let j = 0; j < 5; j++)
        k.box(centre + 0.36 + j * 0.073, 1.1, 0.266, 0.068, 0.33 - j * 0.014, 0.14, j % 2 ? paint : cream)
      const point = (i: number, y: number): P3 => {
        if (i === 6) return [sign * half, y, d - 0.078]
        const a = ((i / 5) * Math.PI) / 2
        return [sign * (1.28 - 0.64 * Math.cos(a)), y, 0.12 + (d - 0.198) * Math.sin(a)]
      }
      for (let i = 0; i < 6; i++) {
        const cut = (b: number, t: number, colour: string) => {
          const a = point(i, b),
            f = point(i + 1, b),
            g = point(i + 1, t),
            m = point(i, t)
          sheet(k, sign > 0 ? [a, f, g, m] : [f, a, m, g], colour)
        }
        cut(0, 0.435, paint)
        cut(0.435, 0.488, cream)
        cut(0.488, h - 0.09, glass)
        cut(h - 0.09, h, cream)
        if (i === 0 || i === 5) {
          const [x, , z] = point(i, 0)
          k.box(x, h / 2, z, 0.061, h, 0.064, cream)
        }
      }
      k.box(centre, h * 0.59, d - 0.07, 0.052, h * 0.81, 0.055, cream)
      for (const s of [-1, 1]) {
        const x = centre + (s * span) / 4
        panel(k, x, 0.217, d - 0.058, span * 0.39, 0.279, cream)
        panel(k, x, 0.217, d - 0.046, span * 0.36, 0.233, paint)
      }
    }
  }
}

// The wall at the party line includes a narrow entrance to the flat.
function upstairs(k: Kit, x: number, y: number, gothic: boolean) {
  const paint = gothic ? 'matte:#4c423e' : 'matte:#46554a'
  const h = 2.27 - y
  if (gothic) {
    k.tri([x - 0.55, 2.26, 0.023], [x + 0.55, 2.26, 0.023], [x, 2.95, 0.023], 'glass:#7a856c')
    for (const s of [-1, 1]) {
      k.rod(x + s * 0.595, 2.26, 0.063, x, 3, 0.063, 0.065, stock, 5)
      k.rod(x + s * 0.27, 2.26, 0.05, x, 2.93, 0.05, 0.029, bronze, 4)
    }
  } else {
    k.box(x, 2.49, 0.18, 1.49, 0.139, 0.57, stock)
    for (const s of [-1, 1]) k.box(x + s * 0.545, 2.325, 0.083, 0.16, 0.25, 0.27, stock)
  }
  return opening(x, y, 1.06, h, door(paint, cream), 0.27, stock)
}

function range(n: number, front: number) {
  return (k: Kit, site: Feature) => {
    const p = site.points,
      h = 7.46
    const side = p[front]
    const end: Vec2 = n === 2 ? [-271.98, 566.03] : p[1]
    deck(k, p, h - 0.031, slates)
    const left = mix(side, end, 0.126),
      right = mix(p[front + 1], p[0], 0.126)
    const rearL = mix(end, side, 0.126),
      rearR = mix(p[0], p[front + 1], 0.126)
    const at = (v: Vec2, y: number): P3 => [v[0], y, v[1]]
    const bend = 9.12
    sheet(k, [at(side, h), at(p[front + 1], h), at(right, bend), at(left, bend)], slates)
    sheet(k, [at(p[0], h), at(end, h), at(rearL, bend), at(rearR, bend)], slates)
    for (const [a, b, c, d] of [
      [end, side, left, rearL],
      [p[front + 1], p[0], rearR, right],
    ])
      sheet(k, [at(a, h), at(b, h), at(c, bend), at(d, bend)], red)
    hip(k, [left, right, rearR, rearL], bend, 9.9, slates, 0, 0, red)
    if (n === 2) hip(k, [p[1], p[2], p[3], end], h, 8.96, slates, 0, 0.27, red)
    walls(k, site, h, (face, base, i) => {
      const { w } = face,
        cuts: Opening[] = []
      if (i === front) {
        const unit = w / n
        for (let j = 0; j < n; j++) {
          const index = n === 2 ? j : 2,
            x = unit * (j + (1 - n) / 2),
            span = unit - 3.04
          const y = threshold(k, site, face, x) + 0.026,
            tint = colours[index]
          cuts.push(opening(x, y, span, 2.86 - y, shop(index), 0.87, cream))
          k.box(x, 3.106, 0.065, span + 0.34, 0.496, 0.19, tint)
          k.box(x, 3.393, 0.145, span + 0.59, 0.098, 0.38, cream)
          k.box(x, 2.909, 0.324, span, 0.125, 0.631, tint, 0.21)
          k.box(x, 2.77, 0.642, span, 0.193, 0.068, tint)
          for (const s of [-1, 1]) {
            const u = x + s * (span / 2 + 0.101)
            k.box(u, 1.392, 0.042, 0.203, 2.973, 0.154, cream)
            for (const t of [-1, 0, 1]) panel(k, u + t * 0.05, 1.474, 0.127, 0.019, 2.42, 'matte:#cabfae')
            k.box(u, 2.745, 0.102, 0.291, 0.194, 0.22, cream)
            const pos = x + s * (unit / 2 - 0.722)
            if (index !== 0 || s !== -1)
              cuts.push(
                upstairs(
                  k,
                  pos,
                  threshold(k, site, face, pos) + 0.032,
                  (index === 1 && s === 1) || (index === 2 && s === -1)
                )
              )
          }
          for (const offset of [-2.76, 0, 2.76]) cuts.push(sash(k, x + offset, 4.51, 1.42, 1.85, true, 2))
          for (const offset of [-1.83, 1.83]) {
            k.at(x + offset, 7.65, -0.145, 0, () => {
              k.box(0, 0.697, -0.49, 1.45, 1.405, 0.99, 'metal:#687078')
              panel(k, 0, 0.677, 0.013, 1.27, 1.197, cream)
              for (const s of [-1, 1]) panel(k, s * 0.298, 0.677, 0.019, 0.535, 1.092, 'glass:#44535b')
              k.box(0, 1.444, -0.516, 1.62, 0.088, 1.37, slates)
            })
          }
          stack(k, x - unit / 2 + 0.61, -3.84, 9.4, 10.95, red, 3)
        }
        k.box(0, 3.647, 0.062, w, 0.172, 0.24, stock)
        k.box(0, h - 0.124, 0.068, w, 0.194, 0.265, stock)
      } else if (i === 0 || (n === 2 && (i === 1 || i === 2))) {
        const bays = Math.max(1, Math.round(w / 3.13))
        for (let j = 0; j < bays; j++) {
          const x = (w / bays) * (j + (1 - bays) / 2)
          cuts.push(sash(k, x, 4.48, 1.14, 1.67))
          if (j === 0 && i === 0) {
            const y = threshold(k, site, face, x) + 0.026
            cuts.push(opening(x, y, 1.09, 2.31 - y, door(colours[n], cream)))
          } else cuts.push(sash(k, x, 1.05, 1.18, 1.47))
        }
      }
      pierced(k, [-w / 2, w / 2], [base, h], red, cuts)
    })
  }
}

export default { homes: { w143469325: range(2, 4), w143469317: range(1, 2) } } satisfies Place
