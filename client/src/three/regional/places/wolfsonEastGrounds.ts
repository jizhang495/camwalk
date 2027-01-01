import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { lee } from './plans/wolfsonEastGrounds'

// The narrow beds between the four porches. Leave the private walks to
// both courts and their link to the library clear. The tree at staircase
// O is already in the main Wolfson plan.
export default {
  *paint(k) {
    const at = lee.at
    for (const [l, r, d] of [
      [0.23, 4.08, 1.16],
      [6.6, 12.17, 1.27],
      [14.9, 26.5, 1.36],
      [29.53, 33.97, 1.23],
      [36.96, 39.28, 1.12],
    ]) {
      pave(k, [at(l, 0), at(r, 0), at(r, d), at(l, d)], -0.014, 'soil:#615346')
    }
    // Pale gravel and low cushions at M in the photograph facing Bredon House.
    for (const [l, r] of [
      [28.97, 34.78],
      [36.5, 39.28],
    ]) {
      pave(k, [at(l, -9.88), at(r, -9.88), at(r, -10.55), at(l, -10.55)], -0.018, 'aggregate:#bdaa8a')
    }
    yield
    for (const [x, d, h] of [
      [1.28, 0.61, 0.68],
      [3.43, 0.59, 0.58],
      [7.52, 0.63, 0.82],
      [8.1, 0.73, 0.56],
      [10.58, 0.51, 0.48],
      [11.39, 0.58, 0.65],
      [15.4, 0.61, 0.85],
      [16.23, 0.71, 0.88],
      [17.07, 0.72, 0.73],
      [17.88, 0.7, 0.54],
      [18.84, 0.65, 0.46],
      [19.56, 0.7, 0.66],
      [21.82, 0.72, 1.42],
      [22.89, 0.76, 1.84],
      [23.73, 0.78, 1.51],
      [25.05, 0.8, 1.15],
      [25.87, 0.73, 0.95],
      [30.78, 0.7, 0.53],
      [31.48, 0.7, 0.68],
      [32.12, 0.72, 0.85],
      [33.05, 0.67, 0.76],
      [37.56, 0.51, 0.63],
      [38.65, 0.61, 0.4],
      [30.22, -10.26, 0.49],
      [33.19, -10.25, 0.54],
      [37.34, -10.23, 0.49],
    ]) {
      shrub(k, ...at(x, d), h, d < 0 ? '#817957' : h > 1 ? '#485a36' : '#71864b')
    }
  },
} satisfies Place
