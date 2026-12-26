import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Elevation } from '../../blocks/types'
import { quad } from '../churchillGlass'
import { lining, pierced, type Hole } from '../libraryParts'
import type { Place } from '../placePainters'
import { threshold, walls, type P3 } from '../placeParts'

// Sheppard Flats. Bidwells, August 2025, §2.5: twenty homes in interlocking
// two-storey brown brick ranges. The archive gives the grouped entrances.
// https://docs.planning.org.uk/20250829/179/T1CL5TDXJ9A00/yydjj5tkr6i13e9t.pdf#page=6
// https://archives.chu.cam.ac.uk/online-resources/online-exhibitions/architecture-and-art-of-churchill-college/
// No EA roof fit. The 5.85 m flat roof, paired timber doors at the heads
// of the mapped paths, window positions and colours are estimates. All 64
// original sides remain, including the short returns on the stair bays.
const height = 5.85,
  brick = 'stock:#8c705a',
  timber = 'matte:#765138',
  cap = 'metal:#5f665f'
// Along an original edge, measured as a fraction from the left. The two
// neighbours at the north-east turn meet different sides of one approach.
const entries: Record<number, number> = {
  2: 0.43,
  6: 0.48,
  9: 0.31,
  17: 0.5,
  22: 0.85,
  36: 0.22,
  38: 0.5,
  47: 0.78,
  54: 0.78,
  58: 0.36,
}

function doorway(k: Kit, site: Feature, face: Elevation, x: number): Hole {
  const y = threshold(k, site, face, x),
    head = y + 2.19
  const hole: Hole = [x - 1.08, x + 1.08, y, head]
  lining(k, hole, 0, -0.28, brick)
  for (const d of [-1, 1]) {
    const u = x + d * 0.54
    k.box(u, y + 1.095, -0.25, 1.08, 2.19, 0.08, timber)
    quad(k, u - 0.46, u + 0.46, y + 0.09, head - 0.08, -0.2, d > 0 ? 'matte:#49584d' : 'matte:#5d4531')
    quad(k, u - 0.36, u + 0.36, y + 1.45, head - 0.19, -0.18, 'glass:#435057')
    k.box(u - d * 0.34, y + 1, -0.15, 0.055, 0.27, 0.06, 'metal:#cab17f')
  }
  k.box(x, head + 0.075, 0.31, 2.44, 0.15, 0.85, 'portland:#bdb5a6')
  return hole
}

function wall(k: Kit, site: Feature, face: Elevation, base: number, i: number) {
  const half = face.w / 2,
    holes: Hole[] = []
  const at = entries[i]
  const door = at === undefined ? undefined : Math.min(half - 1.13, Math.max(1.13 - half, (at - 0.5) * face.w))
  if (door !== undefined) holes.push(doorway(k, site, face, door))
  // Long living-room windows and smaller service lights set back in the
  // masonry. Slim transoms carry across the lights above the lower casements.
  const count = Math.round(face.w / 3.9)
  for (let floor = 0; floor < 2; floor++) {
    for (let bay = 0; bay < count; bay++) {
      const pitch = face.w / count,
        x = (bay + 0.5) * pitch - half,
        narrow = (i + bay + floor * 3) % 5 === 1
      const r = Math.min(pitch * 0.34, narrow ? 0.52 : 1.21)
      if (!floor && door !== undefined && Math.abs(x - door) < r + 1.23) continue
      const l = x - r,
        h = x + r,
        sill = 2.84 * floor + (narrow ? 1.27 : 0.76),
        head = 2.84 * floor + 2.31
      const hole: Hole = [l, h, sill, head]
      holes.push(hole)
      lining(k, hole, 0, -0.14, brick)
      quad(k, l, h, sill, head, -0.14, (i + floor + bay) % 3 ? 'glass:#3c494b' : 'glass:#5b5d57')
      for (const v of narrow ? [l + 0.04, h - 0.04] : [l + 0.04, x - r * 0.36, h - 0.04])
        quad(k, v - 0.04, v + 0.04, sill, head, -0.09, timber)
      for (const v of [sill + 0.04, head - 0.4, head - 0.04]) quad(k, l, h, v - 0.04, v + 0.04, -0.075, timber)
      k.box(x, sill - 0.045, -0.005, 2 * r + 0.12, 0.09, 0.19, 'portland:#bbb5a9')
    }
  }
  pierced(k, [-half, half], [base, height], holes, brick)
  k.box(0, height - 0.04, 0, face.w + 0.036, 0.17, 0.18, cap)
}

export default {
  homes: {
    w148247875(k, site) {
      walls(k, site, height, (face, base, i) => wall(k, site, face, base, i))
      const ring = site.points.map(([x, z]) => new Vector2(x, z))
      const roof = site.points.map(([x, z]): P3 => [x, height, z])
      for (const [a, b, c] of ShapeUtils.triangulateShape(ring, []))
        k.tri(roof[a], roof[c], roof[b], 'matte:#716f68')
    },
  },
} satisfies Place
