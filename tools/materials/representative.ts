import type { Color } from 'three'
import { aggregateGain, asphaltMean, binder } from '../../client/src/three/asphalt'
import { bonds, type Bond, type Pointing } from '../../client/src/three/masonry'
import { ashlarMeans, flintMean } from '../../client/src/three/mineralFinish'
import { roofMeans } from '../../client/src/three/regional/roofFinish'
import { rubbleMean } from '../../client/src/three/roughRubble'

// Mean, linear, diffuse reflectance before lighting. The measured scan means
// (tools/materials/measure.mts) include material multipliers and rounding.
// No image decoding, Three loader or district lookup required for a tile.
const means: Record<string, readonly [number, number, number]> = {
  ...ashlarMeans,
  ...roofMeans,
  plaster: [0.5004, 0.4836, 0.4165],
  rubble: rubbleMean,
  roughRubble: rubbleMean,
  foliage: [0.17995, 0.19185, 0.13696],
  asphalt: [asphaltMean[0] * binder[0], asphaltMean[1] * binder[1], asphaltMean[2] * binder[2]],
  aggregate: [asphaltMean[0] * aggregateGain, asphaltMean[1] * aggregateGain, asphaltMean[2] * aggregateGain],
  // Neutral grass swatch after the lawn shader's blended grain and stripes.
  grass: [0.17186, 0.14406, 0.12132],
  pavement: [0.24064, 0.22037, 0.18094],
  flags: [0.2948, 0.2368, 0.1974],
  setts: [0.19812, 0.15234, 0.10809],
  cobble: [0.15176, 0.12709, 0.09971],
  herringbone: [0.1528, 0.1099, 0.0828],
  pavers: [0.1664, 0.113, 0.0748],
  // Linear means over the façade UV crops in StMary, Senate, SenateHill
  // and Guildhall, including their material colour gains. The originals
  // contain sky and grass outside the projection.
  stmary: [0.25276, 0.22138, 0.18721],
  senate: [0.40768, 0.39075, 0.35175],
  schools: [0.19366, 0.21648, 0.20488],
  caius: [0.25591, 0.20427, 0.1486],
  guild: [0.14012, 0.13654, 0.12929],
  // Average the exposed strip of each room behind a 2.4 m pane across
  // all viewing sections. Include shopInterior's 0.43 diffuse factor.
  cafeWindow: [0.07797, 0.07582, 0.07159],
  shopWindow: [0.10115, 0.08505, 0.07088],
  phoneWindow: [0.10459, 0.10296, 0.0905],
  restaurantWindow: [0.14085, 0.11659, 0.1003],
  retailWindow: [0.10692, 0.08898, 0.05257],
  flint: flintMean,
  // Approximate glazing over a whole pane.
  sash: [0.136, 0.154, 0.172],
  lattice: [0.163, 0.177, 0.188],
  plateGlass: [0.22, 0.24, 0.26],
}
const white = [1, 1, 1] as const

// Match scanSurface's instanced walls. Home-plan triangle colours already
// include the painter's shading under projecting sills and near the ground.
const masonry = new Set(['stone', 'portland', 'slate', 'pantile', 'plaster', 'rubble', 'roughRubble', 'flint', 'foliage'])
const painted = new Set([
  'paintedStock',
  'render',
  'honedStone',
  'castConcrete',
  'concreteBlock',
  'ribbedMetal',
])
export function weathers(finish: string) {
  return Object.hasOwn(bonds, finish) || masonry.has(finish) || painted.has(finish)
}

// Kit supplies its shaded vertex multiplier, including home-plan gain.
// Authored plinth and reveal gradients have already been averaged per
// triangle. Use a height above grade for the broad stain on instanced walls.
export function representative(
  finish: string,
  colour: Color,
  pointing?: Pointing,
  instanced = false,
  height = 1
): [number, number, number] {
  const bond = bonds[finish as Bond]
  const mean = bond?.mean ?? means[finish] ?? white
  let [r, g, b] = mean
  if (instanced && !pointing && (bond || masonry.has(finish))) {
    const grey = (r * 0.23 + g * 0.67 + b * 0.1) * 0.23
    r = r * 0.77 + grey
    g = g * 0.77 + grey
    b = b * 0.77 + grey
  }
  r *= colour.r
  g *= colour.g
  b *= colour.b
  if (bond && pointing) {
    r += bond.coverage * (pointing.joint.r - r)
    g += bond.coverage * (pointing.joint.g - g)
    b += bond.coverage * (pointing.joint.b - b)
  }
  if (instanced && height < 1 && weathers(finish)) {
    const paint = painted.has(finish)
    const depth = paint ? height / 0.35 : height + 0.05 + 0.18 * (pointing ? r : mean[0])
    const t = Math.max(0, Math.min(1, depth))
    const light = 1 - (paint ? 0.2 : 0.52) * (1 - t * t * (3 - 2 * t))
    return [r * light, g * light, b * light]
  }
  return [r, g, b]
}
