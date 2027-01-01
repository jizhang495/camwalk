import type { PlacePlan } from '../../places'

// Viewed from Huntingdon Road on 1 April 2025. Locate the trunks on the
// camera rays in VP33a and VP33, using the EA 1 m grid to estimate crown
// spread and height. Some bare stems give little return in the winter
// survey. The conifer types approximate their silhouettes.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ESVOL2_LVIA_SEPTEMBER-2025_part_4.pdf#page=22
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
export default {
  trees: [
    // VP33a, p.24. The two stems beside the wall frame the gravel drive.
    [-2245.9, -2492.3, 13.8, 6.8, 'Cedrus'],
    [-2234.2, -2522, 14.8, 8.8],
    [-2246.5, -2516.6, 20.8, 12.5, 'Pinus'],
    [-2239, -2525.8, 16.2, 8.4],
    [-2245.4, -2522.9, 20.3, 9.2],

    // VP33, p.22. Keep the drive through the hedge and both footways clear.
    [-2402.6, -2656.8, 18.9, 11.3],
    [-2402.8, -2669.5, 13.2, 7.2, 'Pinus'],
    [-2409.3, -2660.3, 19.3, 10.1, 'Pinus'],
    [-2410.1, -2675.2, 14.3, 8.2],
  ],
} satisfies PlacePlan
