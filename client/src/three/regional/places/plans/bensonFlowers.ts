import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// What the Fleur's shallow trestles on the street side of both windows.
// Leave the door at s=15.55 clear, with over two metres to the kerb.
// https://www.whatthefleur.co.uk/about
const windows = ruler([
  [-111.1, -684.9],
  [-135.1, -706.9],
])
export const tables = [
  { s: 17.292, w: 1.928 },
  { s: 19.242, w: 1.683 },
].map(({ s, w }) => ({ at: windows.at(s, 0.393), yaw: windows.yaw(s), w }))

export default {
  bounds: [-128, -701, -120, -693],
  solids: tables.map(({ at, yaw, w }, i) => ['trestle-' + i, boxAt(at, yaw, w, 0.484), 0.911]),
} satisfies PlacePlan
