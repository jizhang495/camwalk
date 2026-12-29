import { rigid, type Kit } from './kit'
import { kettleTerrace, paradeStands } from './ParadeTerracePlan'
import { lightBicycle } from './regional/stEdmundsCycles'

// Whn64, 30 September 2023, and The wub, 14 March 2024. The narrow black
// pedestals, dark seats, timber backs and stands persist across both views.
// https://commons.wikimedia.org/wiki/File:Cambridge_-_4,_4A_And_5,_King%27s_Parade_-_20230930072832.jpg
// https://commons.wikimedia.org/wiki/File:4,_4A_And_5,_King%27s_Parade.jpg
const black = 'enamel:#252427'

function table(k: Kit) {
  for (const yaw of [0, Math.PI / 2]) k.box(0, 0.012, 0, 0.406, 0.035, 0.044, black, 0, yaw)
  k.cyl(0, 0.366, 0, 0.033, 0.033, 0.692, black, 8)
  k.box(0, 0.714, 0, 0.498, 0.022, 0.47, black)
  k.box(0, 0.733, 0, 0.496, 0.016, 0.468, 'wood:#c3afa0')
}

function chair(k: Kit, side: number) {
  const oak = side < 0 ? 'wood:#d69a5d' : 'wood:#ce8d4d'
  k.box(0, 0.389, 0, 0.344, 0.058, 0.379, oak)
  k.box(-0.02 * side, 0.438, 0, 0.35, 0.044, 0.389, '#26242b')
  for (const z of [-0.164, 0.164]) {
    k.box(-side * 0.154, 0.193, z, 0.031, 0.408, 0.031, oak)
    k.box(0, 0.263, z, 0.332, 0.027, 0.024, oak)
    k.box(side * 0.175, 0.415, z, 0.033, 0.85, 0.03, oak, 0, 0, -side * 0.054)
  }
  for (const y of [0.553, 0.804])
    k.box(side * (0.175 + (y - 0.415) * 0.054), y, 0, 0.032, 0.052, 0.33, oak, 0, 0, -side * 0.054)
  for (const z of [-0.081, 0, 0.081])
    k.box(side * 0.189, 0.681, z, 0.019, 0.208, 0.024, oak, 0, 0, -side * 0.054)
}

function stand(k: Kit, seed: number, pair: boolean) {
  for (const s of [-1, 1]) {
    k.rod(s * 0.36, -0.035, 0, s * 0.36, 0.695, 0, 0.023, black, 6)
    k.rod(s * 0.36, 0.688, 0, s * 0.292, 0.756, 0, 0.023, black, 6)
  }
  k.rod(-0.3, 0.75, 0, 0.3, 0.75, 0, 0.023, black, 6)

  // Offset the frames to opposite sides of the hoop. Rest both ends on
  // the granite strip, 3 mm below grade in ParadePaving.
  function park(u: number, v: number, yaw: number, style: number) {
    k.at(u, 0, v, yaw, () => {
      const bed = (k.ground(-0.52, 0) + k.ground(0.53, 0)) / 2
      rigid(k, bed - 0.006, () => lightBicycle(k, style))
    })
  }
  park(seed % 2 ? 0.034 : -0.052, 0.15, seed % 2 ? Math.PI + 0.067 : -0.081, seed)
  if (pair) park(-0.06, -0.15, 0.023, 1)
}

export function paradeTerrace(k: Kit) {
  for (const {
    pos: [x, z],
    yaw,
    side,
  } of kettleTerrace) {
    // Sample each chair separately on the falling York flags.
    rigid(k, k.ground(x, z) + 0.035, () => k.at(x, 0, z, yaw, () => (side ? chair(k, side) : table(k))))
  }
  for (const {
    pos: [x, z],
    yaw,
    seed,
    pair,
  } of paradeStands)
    rigid(k, k.ground(x, z) - 0.003, () => k.at(x, 0, z, yaw, () => stand(k, seed, pair)))
}
