// Individual stone slates modelled in relief, as on the Round Church.
// The blue-biased multipliers cool the warm rubble scan to a charcoal
// grey. Keep the same scan for pale mineral flecks and olive lichen.
const stone = ['rubble:#7b8eab', 'rubble:#8594b0', 'rubble:#889bb4', 'rubble:#92a0b7']
const lichen = ['rubble:#8999ab', 'rubble:#909fa9', 'rubble:#99a4a0', 'rubble:#a0aa99']

/** Metres around and up a roof, one stable 0..1 sample per slate and
 * the fraction of the pitch from the eaves to the crown. */
export function agedStoneSlate(u: number, v: number, pick: number, rise: number) {
  // Patchy growth across neighbouring courses, thinning towards the top.
  const patch =
    0.22 * Math.sin(2.35 * u + 1.59 * v) +
    0.16 * Math.sin(3.15 * v - 1.87 * u) +
    0.12 * Math.sin(4.77 * u + 6.34 * v)
  const growth = patch + 0.46 * pick - 0.32 * rise
  const tint =
    growth > 0.33
      ? lichen[Math.min(lichen.length - 1, Math.floor((growth - 0.33) * 12))]
      : pick > 0.955
        ? 'rubble:#a4b0c0'
        : stone[Math.floor(pick * stone.length)]
  return { tint, grain: 1, light: 0.83 + 0.34 * pick + 0.35 * patch }
}
