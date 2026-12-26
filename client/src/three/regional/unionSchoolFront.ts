import type { Feature, Vec2 } from '../../geo'

// The strip in the map is the former corridor along Union Road. In the
// 2019 survey the street wall stands behind its north edge, and two
// deeper ranges fill the gap beside w172029697 and w172029695.
export const schoolWing = 'w172029686'

// Along edge 2 towards Panton Street, then inwards from the old frontage.
// The painter and the walking outline share the same returns.
export const frontage = {
  inset: 1.75,
  stair: 7.65,
  link: 13.2,
  end: 17.27,
  linkDepth: 7.35,
  notch: 0.54,
  turn: 8.29,
  rear: 16.98,
}

export function schoolOutline(site: Feature): Vec2[] {
  if (site.points.length !== 4) return site.points
  const [, , [x, z], [u, v]] = site.points
  const length = Math.hypot(u - x, v - z)
  if (Math.abs(length - 17.33) > 0.1) return site.points
  const c = (u - x) / length,
    s = (v - z) / length
  const at = (along: number, back: number): Vec2 => [x + c * along + s * back, z + s * along - c * back]
  const { inset, end, link, linkDepth, rear, turn, notch } = frontage
  return [
    at(0, inset),
    at(end, inset),
    at(end, linkDepth),
    at(link, linkDepth),
    at(link, rear),
    at(notch, rear),
    at(notch, turn),
    at(0, turn),
  ]
}
