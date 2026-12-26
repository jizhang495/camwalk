import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { court, party } from './plans/signetLandings'

// Signet Court offices. The 2017 directions show the turn into the court. Estimate the
// flagged approaches from the office fronts to the service lanes on the 16 December
// 2026 map. Leave the lawn beside the drive intact.
// https://www.wavefx.co.uk/download/wavefx_map.pdf#page=1
const flags = 'flags:#cfc8ba'

export default {
  *paint(k) {
    // The short approach w1304923076 runs almost along the office wall.
    // Set its flags below the two service lanes where they meet it.
    pave(k, [court(1.8, -1.57), court(party, -1.47), court(party, 0), court(1.8, 0)], -0.025, flags)
    // w1304923077 turns under the building before the party wall. One
    // strip for both legs leaves no mitre projecting through either jamb.
    pave(k, [court(3.26, 0), court(13.46, 0), court(13.46, 1.75), court(3.26, 1.75)], -0.025, 'flags:#b3ac9f')
    // The last mapped node is on the face of the building. Allow a
    // small landing and a brick edge at the lawn, with no continuation
    // towards Swann's Road or through the grounds of 8–12.
    pave(k, [court(13.46, 0), court(15.24, 0), court(15.24, 1.75), court(13.46, 1.75)], -0.025, flags)
    pave(k, [court(15.24, 0), court(15.42, 0), court(15.42, 1.93), court(15.24, 1.93)], -0.025, 'setts:#98765e')
    pave(
      k,
      [court(13.46, 1.75), court(15.24, 1.75), court(15.24, 1.93), court(13.46, 1.93)],
      -0.025,
      'setts:#98765e'
    )
    yield
    // w296886729, w296886728 and w296886015 face the bend in w120447050.
    pave(
      k,
      [
        [2223.487, -1100.759],
        [2228.988, -1105.709],
        [2230.557, -1107],
        [2232.962, -1104.328],
        [2232.517, -1104.345],
        [2225.625, -1098.384],
      ],
      -0.026,
      flags
    )
    yield
    // The side entrance of w296886730 turns back to the same court.
    pave(
      k,
      [
        [2210.94, -1102.139],
        [2209.8, -1103.427],
        [2211.659, -1105.075],
        [2221.105, -1094.418],
        [2219.836, -1093.347],
        [2211.558, -1102.687],
      ],
      -0.026,
      flags
    )
    yield
    // w171931900, the office beside the arch and the two side doors on w120447022.
    pave(
      k,
      [
        [2272.433, -1111.933],
        [2273.495, -1110.605],
        [2270.992, -1108.603],
        [2272.048, -1107.283],
        [2270.685, -1106.346],
        [2268.642, -1108.9],
      ],
      -0.026,
      flags
    )
    yield
    pave(
      k,
      [
        [2277.658, -1101.66],
        [2278.496, -1100.615],
        [2277.428, -1099.757],
        [2276.659, -1100.859],
      ],
      -0.026,
      flags
    )
    yield
    pave(
      k,
      [
        [2282.547, -1095.57],
        [2283.38, -1094.533],
        [2281.851, -1093.306],
        [2281.096, -1094.405],
      ],
      -0.026,
      flags
    )
    yield
    // The two short returns to Swann’s Road w51285822.
    pave(
      k,
      [
        [2288.722, -1112.119],
        [2287.89, -1113.156],
        [2290.315, -1115.103],
        [2291.085, -1114.015],
      ],
      -0.026,
      flags
    )
    yield
    pave(
      k,
      [
        [2284.04, -1121.302],
        [2282.941, -1122.69],
        [2284.039, -1123.559],
        [2285.09, -1122.134],
      ],
      -0.026,
      flags
    )
    yield
    // Small landing on w296903515 at the turn in w120447050.
    pave(
      k,
      [
        [2213.648, -1087.614],
        [2214.624, -1088.488],
        [2215.586, -1087.308],
        [2214.661, -1086.481],
      ],
      -0.026,
      flags
    )
  },
} satisfies Place
