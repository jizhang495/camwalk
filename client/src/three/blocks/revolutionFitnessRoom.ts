import type { Kit } from '../kit'
import { wall } from '../regional/eddingtonElevations'

// The operator's Strength Floor and Cardio Area photographs show the
// same matte black equipment, steel pin rails and rectangular lights.
// https://www.revolutionhealthfitness.co.uk/
const black = '#26272b',
  iron = 'enamel:#33353a',
  steel = 'metal:#b8bab6',
  led = 'light:#fff2d8',
  oak = '#ae8d68'

function cardio(k: Kit, crossTrainer: boolean) {
  if (crossTrainer) {
    k.box(0, 0.104, 0, 0.56, 0.208, 1.84, iron)
    k.box(0, 0.692, -0.799, 0.081, 1.124, 0.088, iron)
    k.box(0, 1.048, -0.641, 0.072, 0.066, 0.341, iron)
    k.box(0, 1.048, -0.489, 0.586, 0.065, 0.068, iron)
    k.cyl(0, 0.338, 0.62, 0.286, 0.286, 0.425, black, 10, 0, 0, Math.PI / 2)
  } else {
    k.box(0, 0.132, 0, 0.863, 0.264, 2.11, iron)
    k.box(0, 0.263, 0, 0.651, 0.025, 2.088, '#575756')
  }
  for (const s of [-1, 1]) {
    if (crossTrainer) {
      k.box(s * 0.234, 0.338 + s * 0.112, 0, 0.117, 0.073, 1.293, steel, s * 0.13)
      k.box(s * 0.234, 0.395 + s * 0.112, 0.133, 0.154, 0.068, 0.466, black, s * 0.13)
      k.box(s * 0.273, 1.048 + s * 0.067, -0.489, 0.059, 1.586, 0.063, iron, s * 0.126)
      k.box(s * 0.273, 1.793 + s * 0.067, -0.49 + s * 0.092, 0.063, 0.079, 0.216, black)
    } else {
      k.box(s * 0.39, 0.697, -0.776, 0.077, 1.09, 0.118, iron, -0.102)
      k.box(s * 0.39, 1.245, -0.54, 0.078, 0.083, 0.64, black)
      k.box(s * 0.39, 1.222, -0.215, 0.061, 0.023, 0.012, 'light:#3fa375')
    }
  }
  k.box(0, 1.233, -0.8, 0.818, 0.097, 0.179, iron)
  k.box(0, 1.452, -0.831, 0.522, 0.422, 0.084, black, -0.384)
  k.box(0, 1.47, -0.786, 0.452, 0.303, 0.017, '#778588', -0.384)
  k.box(0, 1.368, -0.863, 0.267, 0.139, 0.04, '#4a4b4b', -0.384)
}

function bench(k: Kit) {
  for (const z of [-0.47, 0.42]) k.box(0, 0.047, z, 0.574, 0.094, 0.102, steel)
  k.box(0, 0.114, 0, 0.101, 0.114, 1.12, steel)
  k.box(0, 0.28, 0.229, 0.112, 0.392, 0.098, steel)
  k.box(0, 0.492, 0.364, 0.321, 0.091, 0.371, black, 0.115)
  k.box(0, 0.439, -0.304, 0.072, 0.738, 0.071, steel, 0.53)
  k.box(0, 0.808, -0.151, 0.32, 0.111, 0.898, black, 0.776)
}

function press(k: Kit) {
  k.box(0, 0.086, 0, 1.117, 0.172, 1.891, iron)
  k.box(0, 0.223, 0.167, 0.208, 0.287, 0.296, iron)
  k.box(0, 0.392, 0.145, 0.573, 0.137, 0.566, black, 0.174)
  k.box(0, 0.748, 0.53, 0.602, 0.107, 0.981, black, -1.101)
  for (const s of [-1, 1]) {
    k.box(s * 0.438, 0.827, -0.139, 0.106, 0.124, 2.089, steel, 0.735)
    k.box(s * 0.438, 0.823, -0.714, 0.114, 1.662, 0.096, iron, -0.27)
    k.cyl(s * 0.577, 1.039, -0.385, 0.218, 0.218, 0.169, black, 10, 0, 0, Math.PI / 2)
    k.cyl(s * 0.681, 1.039, -0.385, 0.038, 0.038, 0.115, steel, 6, 0, 0, Math.PI / 2)
  }
  k.box(0, 1.06, -0.379, 1.17, 0.084, 0.087, iron)
  k.box(0, 1.096, -0.337, 0.706, 0.482, 0.087, '#3b3d40', -0.726)
}

// Rack dimensions and the route between the entrance and the gym are
// estimates. All furniture is behind the closed glass.
function squatRack(k: Kit) {
  for (const s of [-1, 1]) {
    k.box(s * 0.597, 0.064, 0, 0.084, 0.119, 1.248, iron)
    k.box(s * 0.597, 1.139, 0.189, 0.077, 2.278, 0.078, steel)
    k.box(s * 0.597, 1.139, -0.479, 0.078, 2.278, 0.079, iron)
    k.box(s * 0.597, 2.245, -0.133, 0.08, 0.085, 0.718, iron)
    for (const y of [0.468, 1.344]) {
      k.cyl(s * 0.732, y, -0.479, 0.214, 0.214, 0.145, black, 9, 0, 0, Math.PI / 2)
      k.cyl(s * 0.735, y, -0.479, 0.039, 0.039, 0.262, steel, 6, 0, 0, Math.PI / 2)
    }
  }
  k.box(0, 2.245, 0.189, 1.194, 0.065, 0.065, iron)
  k.cyl(0, 1.253, 0.24, 0.025, 0.025, 2.133, steel, 6, 0, 0, Math.PI / 2)
}

function lighting(k: Kit) {
  for (const z of [-7.29, -14.14]) k.box(19.02, 2.797, z, 35.61, 0.032, 0.054, led)
  for (let i = 0; i < 6; i++) {
    const x = 3.79 + 6.1 * i
    for (const s of [-1, 1]) {
      k.box(x, 2.796, -10.75 + s * 1.29, 3.52, 0.034, 0.054, led)
      k.box(x + s * 1.74, 2.796, -10.75, 0.055, 0.034, 2.526, led)
    }
    k.box(x, 2.798, -10.75, 0.85, 0.041, 0.84, '#454448')
    k.box(x, 2.776, -10.75, 0.662, 0.019, 0.653, black)
  }
}

function reception(k: Kit) {
  k.box(14.38, 0.54, -4.34, 2.11, 0.97, 0.629, oak)
  k.box(14.38, 1.061, -4.34, 2.243, 0.087, 0.759, black)
  k.box(14.38, 0.167, -4.012, 2.107, 0.21, 0.039, iron)
  for (let i = 0; i < 19; i++) k.box(13.412 + i * 0.108, 0.646, -4.008, 0.039, 0.737, 0.042, '#856849')
  k.box(14.423, 1.208, -4.234, 0.081, 0.241, 0.096, iron)
  k.box(14.423, 1.411, -4.26, 0.57, 0.329, 0.057, '#303239', -0.13)
  k.box(14.423, 1.371, -4.221, 0.201, 0.183, 0.043, '#44474b', -0.13)
  for (const x of [14.246, 14.601]) {
    for (let i = 0; i < 3; i++)
      k.box(x, 1.35 + i * 0.018, -4.215 - i * 0.0024, 0.104, 0.007, 0.024, black, -0.13)
  }
  k.box(15.164, 1.164, -4.097, 0.14, 0.103, 0.164, black, 0.34)
  k.box(15.164, 1.212, -4.082, 0.101, 0.017, 0.102, '#8eb8b5', 0.34)
  k.box(14.997, 0.064, -2.723, 2.322, 0.017, 1.542, '#282826')
  for (const x of [13.04, 17.508]) k.box(x, 2.797, -4.068, 0.048, 0.035, 3.88, led)
  for (const z of [-2.147, -5.986]) k.box(15.274, 2.797, z, 4.44, 0.035, 0.051, led)
}

export function gym(k: Kit) {
  // The long window looks across the lawn. A gap in the screen wall
  // gives a second view from reception towards the presses.
  wall(k, 15.51, -6.52, 0.07, -6.52, 0.055, 2.826, black)
  wall(k, 37.57, -6.52, 17.49, -6.52, 0.055, 2.826, black)
  wall(k, 10.91, -6.51, 15.51, -6.51, 0.055, 2.826, '#5b5a58')
  wall(k, 17.49, -6.51, 20.22, -6.51, 0.055, 2.826, '#454448')
  wall(k, 10.91, -1.464, 10.91, -6.514, 0.055, 2.826, oak)
  wall(k, 20.22, -6.514, 20.22, -1.52, 0.055, 2.826, black)
  wall(k, 0.078, -6.51, 0.078, -14.997, 0.055, 2.826, black)
  wall(k, 37.518, -15.097, 37.518, -6.51, 0.055, 2.826, '#494845')
  for (const [low, high] of [
    [0.055, 0.889],
    [2.515, 2.812],
  ])
    wall(k, 0.078, -14.917, 37.518, -15.017, low, high, black)
  k.box(8.247, 1.385, -6.541, 9.819, 2.46, 0.044, 'glass:#717b77')
  k.box(33.44, 1.421, -6.541, 6.917, 2.474, 0.044, 'glass:#59696a')
  lighting(k)
  reception(k)
  for (let i = 0; i < 8; i++) k.at(18.054 + i * 1.093, 0.056, -13.59, 0, () => cardio(k, i > 5))
  for (const x of [12.43, 14.99, 27.21]) k.at(x, 0.056, -12.91, Math.PI / 2, () => press(k))
  for (const x of [6.94, 9.6, 30.94, 33.2]) k.at(x, 0.056, -9.35, Math.PI + 0.38, () => bench(k))
  for (const x of [3.73, 12.86, 22.67, 26.22, 35.52]) k.at(x, 0.056, -7.72, Math.PI, () => squatRack(k))
}
