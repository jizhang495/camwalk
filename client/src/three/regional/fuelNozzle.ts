import type { Kit } from '../kit'

const steel = 'metal:#86888a',
  black = '#252529'

// Flexible line from a grip up to the header. Round the bend at the
// bottom and let the two hoses hang slightly differently.
export function nozzle(k: Kit, s: number) {
  const u = s * 0.445,
    grip = s > 0 ? 'enamel:#337856' : 'enamel:#434243'
  k.box(u, 1.066, 0.317, 0.178, 0.34, 0.05, '#181a19')
  k.box(u, 1.057, 0.382, 0.081, 0.218, 0.073, grip, -0.32)
  k.box(u, 1.186, 0.36, 0.108, 0.085, 0.079, grip)
  k.rod(u, 1.219, 0.351, u, 1.265, 0.306, 0.024, steel, 5)
  const y = 0.512 + s * 0.034
  k.rod(u, 0.968, 0.41, u, y, 0.459, 0.02, black, 5)
  const bend = (a: number): [number, number, number] => [
    u + s * 0.117 * (1 - Math.cos(a)),
    y - 0.117 * Math.sin(a),
    0.459,
  ]
  for (let i = 0; i < 5; i++)
    k.rod(...bend((i * Math.PI) / 5), ...bend(((i + 1) * Math.PI) / 5), 0.02, black, 5)
  k.rod(...bend(Math.PI), u + s * 0.22, 2.94, 0.328, 0.02, black, 5)
}
