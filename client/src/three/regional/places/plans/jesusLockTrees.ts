import type { PlacePlan } from '../../places'

// Jubilee Gardens, immediately upstream of Jesus Lock. The EA 1 m
// composite shows a 7.7 m crown beside the steps and a 14 m overhang
// at the water. Estimate the stems on dry ground outside w1062480317
// and w1062480319. The photographs show the edges of the canopies.
// https://www.geograph.org.uk/photo/5893991 (26 August 2018)
// https://www.geograph.org.uk/photo/5368272 (21 April 2017)
export default {
  trees: [
    [204.1, -1007, 7.6, 5.4],
    [185.2, -987.2, 13, 9],
    // Across the lock on Jesus Green, EA returns of 23.1 and 21.6 m
    // near (236, -969) and (238, -969) line up with the tall crown
    // behind the bridge. Estimate the stem and leafy spread east of
    // the w3993002 switchback, 6.7 m from the mapped tree r1825.
    [236.4, -968.8, 22.5, 10],
  ],
} satisfies PlacePlan
