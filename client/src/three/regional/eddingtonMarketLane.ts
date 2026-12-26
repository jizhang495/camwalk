import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'

// Stanton Williams, Key Worker Housing, RIBA East 2021 ground floor plan.
// https://www.riba.org/explore/awards/uk-awards/regional-awards/2021/east/key-worker-housing-eddington-cambridge/
// https://www.riba.org/media/dekfrvv5/east_2021_keyworker_groundfloor.jpg?autoorient=true&format=webp
// The dashed line above the square continues north to Eddington Place.
// The lower shop wall is about 3.15 m east of the upper outline (24 px
// against a 76 px scale bar for 10 m). The southern 7.7 m is also open
// towards the square on the west, up to the corner of w1265651365.
export const soffit = 4.04 // estimated below the 4.4 m first floor
export const eaves = 17.7

function lane(site: Feature) {
  const [sw, se, ne, nw] = site.points
  const inset = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => {
    const t = 3.15 / Math.hypot(u - x, v - z)
    return [x + t * (u - x), z + t * (v - z)]
  }
  const south = inset(sw, se)
  const north = inset(nw, ne)
  const datum = foundationLevel(site)
  return {
    id: site.id,
    solid: [south, se, ne, north],
    ceiling: { roof: [sw, south, north, nw], low: datum + soffit, high: datum + eaves },
  }
}

const site = region.buildings.find((b) => b.id === 'w501347103')
// A resurvey of the ground floor may already show the recess.
export const marketLane =
  site?.points.length === 4 && site.points[0][0] === -2051.6 && site.points[3][0] === -2052.4
    ? lane(site)
    : undefined
