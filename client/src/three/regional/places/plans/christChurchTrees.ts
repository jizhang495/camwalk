import type { PlacePlan } from '../../places'

// Trees in the churchyard of Christ Church. Heights and crowns are estimates from the
// Environment Agency height survey of 11 December 2019 and these photographs:
// https://www.geograph.org.uk/photo/3842911 (the old beech at the north-west, 9 February 2014)
// https://www.geograph.org.uk/photo/3165835 (the limes along Napier Street, 6 October 2012)
// https://www.geograph.org.uk/photo/5659202 (the rowan and lime to the west, 1 October 2017)
export default {
  trees: [
    [1069.6, -449.6, 12.5, 11, 'Fagus'],
    [1103.2, -449.8, 13.5, 9.5],
    [1104.4, -437.6, 8.5, 6, 'Tilia'],
    [1105.6, -428.4, 7, 4.8, 'Tilia'],
    [1107, -419.4, 7, 4.8, 'Tilia'],
    [1068.6, -434.4, 7.2, 5, 'Tilia'],
    [1070, -424.6, 6.8, 4.6, 'Sorbus'],
  ],
} satisfies PlacePlan
