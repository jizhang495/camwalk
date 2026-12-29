import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// East along w3997769, Bikeboy, 11 August 2024, https://www.geograph.org.uk/photo/7848835
// The north stem is missing from the map. Estimate its position along
// Selwyn's wall from the foot of the trunk and the yard entrance. Keep
// the walk at 3.88 m from the centreline clear on the kerb side.
export const selwyn: Vec2 = [-782.7, 392.61]

export default {
  bounds: [-789, 386, -766, 408],
  // 17.94 m in the bare crown, EA last returns of 11 December 2019.
  // Estimate summer spread from the lower boughs over the avenue.
  // The opposite plane at Newnham already has a stem in newnhamGarden.
  trees: [[...selwyn, 18, 15, 'Platanus']],
} satisfies PlacePlan
