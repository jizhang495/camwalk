import { Color } from 'three'
import { ivory } from '../../client/src/three/blocks/regionalDetails'
import { archProfile, archSegments } from '../../client/src/three/regional/stationArcade'
import { representative } from '../materials/representative'
import type { Point, RGB, TriangleSink } from './types'

type Place = (x: number, y: number, z: number) => Point
const near = (a: number, b: number) => Math.abs(a - b) < 0.001
const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

// The repetitive small elements read as continuous lines across the station.
// Keep one sheet per feature, using the painter's actual placed instances.
export function stationArcade(error: number, emit: TriangleSink) {
  const fine = error < 1
  const stone = representative('portland', new Color(ivory.split(':')[1]))
  function quad(a: Point, b: Point, c: Point, d: Point, colour: RGB) {
    emit(a, b, c, colour)
    emit(a, c, d, colour)
  }

  // stationFront in w5639400 places a timber transom across each opening.
  // Use its full width, elevation and orientation for the moulding above.
  // Collapse the two Portland stone bands onto their projecting front edge.
  function arch(w: number, h: number, d: number, place: Place) {
    const profile = archProfile(0, 4.68 - 4.548)
    const point = (i: number, extra: number) => {
      const [x, y] = profile(i, w / 2 + extra, 0)
      return place(x / w, y / h, (0.213 + 0.159) / d)
    }
    const stride = fine ? 2 : 3
    for (let i = 0; i < archSegments; i += stride) {
      const j = Math.min(archSegments, i + stride)
      quad(point(i, 0), point(i, 0.179), point(j, 0.179), point(j, 0), stone)
    }
  }

  let start: Point | undefined, previous: Point | undefined
  let sectors = 0
  return {
    // Keep the large sunlit platform openings behind the booking hall.
    // Their smaller stripes, screens and lights still disappear.
    daylight(a: Point, b: Point, c: Point) {
      return Math.abs(a[1] - c[1]) > 0.35 && Math.hypot(a[0] - b[0], a[2] - b[2]) > 3
    },
    // stationArms paints sixteen consecutive triangles in four quarters.
    // Retain the actual field colours and a stone rim in one plane.
    roundel(a: Point, b: Point, c: Point, colour: RGB) {
      if (!near(distance(a, b), 0.264) || !near(distance(a, c), 0.264) || !near(distance(b, c), 0.103))
        return false
      // Never bridge separate plaques if a painter changes a sector.
      if (!start || !previous || distance(previous, b) > 0.001) {
        start = b
        sectors = 0
      }
      previous = c
      if (++sectors === (fine ? 2 : 4)) {
        const rim = (p: Point): Point => {
          const r = 0.386 / 0.264
          return [a[0] + (p[0] - a[0]) * r, a[1] + (p[1] - a[1]) * r, a[2] + (p[2] - a[2]) * r]
        }
        emit(a, start, c, colour)
        quad(start, rim(start), rim(c), c, stone)
        start = undefined
      }
      return true
    },
    trim(shape: string, finish: string, tint: Color, w: number, h: number, d: number, place: Place) {
      if (shape === 'CylinderGeometry') return finish === 'portland' && near(w, 0.386) && near(h, 0.114)
      if (shape !== 'BoxGeometry') return false
      const transom = w > 3 && near(h, 0.312) && near(d, 0.168)
      const cornice = finish === 'portland' && w > 50 && h < 0.2
      const capital = finish === 'portland' && near(h, 0.143) && near(d, 0.256)
      const bracket = near(w, 0.152) && near(h, 0.625)
      const rail = w > 3 && near(h, 0.084) && near(d, 0.126)
      const mullion = (near(w, 0.097) && near(d, 0.121)) || (near(w, 0.084) && near(d, 0.085))
      const board = near(w, 2.12) && near(h, 0.323)
      if (!(transom || cornice || capital || (fine && (bracket || rail || mullion || board)))) return false
      if (transom) arch(w, h, d, place)
      const colour = representative(finish, tint, undefined, true)
      quad(place(-0.5, -0.5, 0.5), place(0.5, -0.5, 0.5), place(0.5, 0.5, 0.5), place(-0.5, 0.5, 0.5), colour)
      return true
    },
  }
}
