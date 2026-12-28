import { Color } from 'three'
import { coat } from './regional/homeFinish'

/**
 * Kit tint for dressed limestone. Give the clean, unlit stone colour and
 * a local stain from 0 to 1, e.g. under a projecting course. Portland
 * keeps the same 3 m scan, relief and roughness on clean and worn faces.
 * Targets paler than the scan (about #cfc4ae) retain hue at lower gain.
 */
export function limestone(target: string, stain = 0): string {
  const clean = coat('portland:' + target).tint
  if (stain <= 0) return clean

  // Apply deposits to the achievable tint in linear light. The darker
  // masonry on the Round Church is a little less buff than fresh stone.
  const amount = Math.min(1, stain)
  const tint = new Color(clean.split(':')[1])
  tint.r *= 1 - 0.56 * amount
  tint.g *= 1 - 0.54 * amount
  tint.b *= 1 - 0.5 * amount
  return 'portland:#' + tint.getHexString()
}
