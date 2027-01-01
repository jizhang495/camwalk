import type { Kit } from '../kit'

// A timber trestle table shared by the gardens at Williams House and the Family Flats.
export function picnicTable(k: Kit) {
  const oak = 'wood:#765340',
    legs = 'wood:#5c4235'
  for (let i = -2; i <= 2; i++) k.box(0, 0.755, i * 0.141, 1.67, 0.049, 0.129, oak)
  for (const s of [-1, 1]) {
    k.box(0, 0.456, s * 0.621, 1.67, 0.049, 0.227, oak)
    k.box(s * 0.596, 0.389, 0, 0.084, 0.086, 1.435, legs)
    k.box(s * 0.304, 0.57, 0, 0.69, 0.071, 0.075, legs, 0, 0, -s * 0.483)
    for (const t of [-1, 1]) k.box(s * 0.596, 0.337, t * 0.419, 0.079, 0.917, 0.084, legs, -t * 0.518)
  }
}
