import type { Kit } from '../kit'
import { silver } from './scienceParkOfficeParts'

const zinc = 'metal:#969a9c'

// Spiral UK gives 29 rises with an intermediate landing at 436. The
// two stairs at 418 share the same swept outer screen and centre post.
export function spiralEscape(k: Kit, height: number, radius: number, levels = 1, landing = 2.877) {
  const rise = height / 29,
    step = Math.PI / 8,
    top = height * levels + 1.098
  k.cyl(0, top / 2 - 0.069, 0, 0.093, 0.093, top + 0.138, silver, 8)
  for (let floor = 1; floor <= levels; floor++) {
    let a = -Math.PI / 2
    for (let i = 29; i > 0; i--) {
      const y = (floor - 1) * height + i * rise,
        b = a + (i === 15 ? 3 : 1) * step
      const x = radius * Math.cos(a),
        z = radius * Math.sin(a),
        u = radius * Math.cos(b),
        v = radius * Math.sin(b)
      k.tri([0, y, 0], [u, y, v], [x, y, z], zinc)
      k.rod(x, y, z, u, y, v, 0.028, silver, 5)
      k.rod(x, y + 1.051, z, u, y + 1.051 - rise, v, 0.023, silver, 5)
      if (i % 3 === 0 || i === 29 || i === 1) k.rod(x, y - 0.058, z, x, y + 1.106, z, 0.024, zinc, 5)
      k.tri([x, y + 0.123, z], [x, y + 0.956, z], [u, y + 0.123 - rise, v], 'metal:#bcc3c5')
      k.tri([x, y + 0.956, z], [u, y + 0.956 - rise, v], [u, y + 0.123 - rise, v], 'metal:#cad0d2')
      a = b
    }
    // A straight bridge joins the last tread to the building.
    const y = floor * height
    k.box((0.375 - landing) / 2, y - 0.055, -radius + 0.381, landing + 0.375, 0.131, 1.124, zinc)
    for (const z of [-radius - 0.122, -radius + 0.894]) {
      for (const dy of [0.313, 0.621, 1.012]) k.box(-landing / 2, y + dy, z, landing, 0.042, 0.049, silver)
      for (const x of [-landing, -landing / 2, 0]) k.box(x, y + 0.488, z, 0.052, 1.103, 0.052, zinc)
    }
  }
}
