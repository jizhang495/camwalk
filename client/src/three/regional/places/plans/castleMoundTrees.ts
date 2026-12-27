import type { PlacePlan } from '../../places'

// South slope of Castle Mound, in w30230421 above the Castle House cycle
// shelter w139269917. The Environment Agency 1 m first-return composite
// (2022) puts the crown at about Y 26.8 above river datum. The stem is
// estimated on the uphill side, with the upper boughs leaning south
// over the roof. Gaps in the leaf sprays leave roughly 5.5 m of visible
// reach from the trunk. Use the holm oak preset
// for the dense, dark silhouette in the leaf-on view. Species unconfirmed.
// https://commons.wikimedia.org/wiki/File:Cambridge_skyline_from_Castle_Mound.jpg
export default {
  trees: [[-191.9, -860.8, 13.65, 13.3, 'Quercus ilex']],
} satisfies PlacePlan
