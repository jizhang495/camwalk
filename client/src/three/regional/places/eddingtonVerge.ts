import { rng } from '../../../art/pixel'
import { region } from '../../../geo/region'
import type { Kit } from '../../kit'
import { face, type Section } from '../eddingtonGround'
import { raisedBack } from '../footways'
import { clump, dryGrass, reeds } from '../hauserParts'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { localFootway, roadSection } from '../roadSection'
import { roadFinish } from '../roadFinish'
import { strip } from '../ruralParts'
import { track } from '../streets/w510183125'

// Hugh Venables, 8 December 2022. The view across the avenue shows the
// block courses, paired covers, kerb marks and reeds below Rubicon E.
// https://www.geograph.org.uk/photo/7359841
// Looking along the track, the two surfaces bend away from the kerb.
// https://www.geograph.org.uk/photo/7359846
// Fine upright reeds and drain, John Sutton, 21 March 2022.
// https://www.geograph.org.uk/photo/7124308
// Estimate the width, bend, ironwork stations and summer growth.
// Omit the temporary works fence and site compound.
const avenue = roadSection(region.roads.find((f) => f.id === 'w510183125')!, 1)
const back = -avenue.half - localFootway
const path = -0.012
const turn = avenue.d - 2.15
const width = 2.37
const lane = 1.4

// Across each section, from the field to the carriageway. At first
// w510183125 carries the red surface, so the two inner points coincide.
type Row = [field: P3, seam: P3, kerb: P3]
function row(s: number, shift = 0): Row {
  const p = (r: number) => avenue.point(s / avenue.d, back - r, r ? path : 0.012)
  const kerb = p(0)
  return [p(shift + width), shift ? p(shift) : kerb, kerb]
}

function paving(k: Kit, [a, b, c]: Row, [d, e, f]: Row, start: number, stop: number) {
  // The flags recipe has 450 mm courses. Lay 100 mm courses across
  // the walk with the long axes of the small blocks towards the road.
  const across = ([x, , z]: P3, [u, , v]: P3) => Math.hypot(u - x, v - z) * 3
  const w = across(a, b),
    h = across(d, e),
    s = start * 4.5,
    t = stop * 4.5
  const blocks = 'flags:#a7aba6'
  face(k, a, b, e, blocks, [
    [0, s],
    [w, s],
    [h, t],
  ])
  face(k, a, e, d, blocks, [
    [0, s],
    [h, t],
    [0, t],
  ])
  if (b !== c) face(k, b, c, f, track)
  if (e !== f) face(k, b, f, e, track)
}

function kerb(k: Kit) {
  // Keep paint and covers on the existing crossfall, including where
  // the mitres turn. No change to the raised walking surface.
  function mark(s: number, w: number, r: number, d: number, y: number, finish: string) {
    const height = (q: number) => 0.03 + ((raisedBack - 0.03) * q) / localFootway + y
    strip(
      k,
      avenue,
      -avenue.half - r,
      -avenue.half - r - d,
      finish,
      [height(r), height(r + d)],
      (s - w / 2) / avenue.d,
      (s + w / 2) / avenue.d
    )
  }
  // The faded loading marks straddle every third joint. The drain sits
  // in the dark gutter below the kerb, beside the two access chambers.
  for (let i = 1; i < 34; i++) {
    const s = 0.11 + i * (2.06 / 3)
    mark(s, 0.011, 0, 0.17, 0.004, 'aggregate:#645b4c')
    if (i % 3 === 0)
      for (const delta of [-0.085, 0.085]) mark(s + delta, 0.094, 0.012, 0.15, 0.005, 'marking:#bb9241')
  }
  const gutter = -avenue.half
  strip(k, avenue, gutter, gutter + 0.075, 'asphalt:#716758', -0.005)
  strip(k, avenue, gutter + 0.01, gutter + 0.29, 'grate:#443d33', 0.001, 15.33 / avenue.d, 15.74 / avenue.d)
  for (const [centre, start, depth] of [
    [13.89, 0.53, 0.49],
    [18.22, 1.11, 0.36],
  ]) {
    for (const s of [centre - 0.27, centre + 0.27]) {
      mark(s, 0.525, start, depth, 0.005, 'aggregate:#8e8173')
      mark(s, 0.052, start + depth / 2 - 0.034, 0.068, 0.009, 'metal:#443c36')
    }
  }
}

function* fringe(k: Kit) {
  const rand = rng(7359841)
  const stems = { ...reeds, width: 0.66, count: 5, blade: 0.014, tints: dryGrass.tints }
  const lip = { ...dryGrass, width: 0.58, count: 4, blade: 0.015 }
  // Short grass follows the paving around the bend. The tall stand is
  // farther back, thinning out near the saplings opposite the corner.
  let n = 0
  for (let s = 3.4; s < avenue.d - 0.35; s += 0.055 + rand(0.105)) {
    const shift = Math.max(0, (s - turn) / (avenue.d - turn)) * lane
    const at = (r: number) => avenue.point(s / avenue.d, back - width - shift - r, 0)
    const [x, , z] = at(0.49 + rand(0.67))
    clump(k, [x, z], { ...lip, height: 0.27 + rand(0.39) }, rand)
    const pocket = Math.max(0, Math.min(1, (13.9 - s) / 1.8, (s - 4) / 2))
    if (pocket > 0 || rand() < 0.17) {
      const [a, , b] = at(1 + rand(1.47))
      clump(k, [a, b], { ...stems, height: 0.42 + rand(0.39) + pocket * (0.64 + rand(0.55)) }, rand)
    }
    if (++n % 32 === 0) yield
  }
}

const joint = (s: Section, t: number): Row => [
  s.point(t, -s.half, path),
  s.point(t, 0, path),
  s.point(t, s.half, path),
]

export default {
  paint: fringe,
  ribbon(k, f, i, s) {
    // Replace only the shared path here. Tie back into its unchanged
    // mitres outside the frontage and at the mapped crossing.
    if (i === 6) {
      const [a, b] = row(0)
      const p = s.point(0, -s.half, -0.017),
        q = s.point(0, s.half, -0.017)
      face(k, p, q, b, roadFinish(f))
      face(k, p, b, a, roadFinish(f))
    } else if (i === 7) {
      paving(k, row(0), row(turn), 0, turn)
      paving(k, row(turn), row(avenue.d, lane), turn, avenue.d)
      kerb(k)
    } else if (i === 8 || i === 9) {
      const bend = row(avenue.d, lane)
      const [x, , z] = bend[1]
      const [u, v] = f.points[9]
      const end = avenue.d + Math.hypot(x - u, z - v)
      if (i === 8) paving(k, bend, joint(s, 1), avenue.d, end)
      else paving(k, joint(s, 0), joint(s, 1), end, end + s.d)
    } else strip(k, s, -s.half, s.half, roadFinish(f), -0.017)
  },
} satisfies Place
