import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// The small polychrome relief is read from Geograph 6433827. The two
// halves, gold edge, helmet, folded mantling and scroll are distinct.
// Fine charges and the lettering on the ribbon are indistinct.
// On Newnham Road and Silver Street the same arms are larger, with a single metal finish.
// The College’s entrance photographs give the outline and relief only.
export function collegeArms(k: Kit, site: 'bridge' | 'hall' | 'rayne' = 'bridge') {
  const metal = site !== 'bridge'
  const scale = site === 'rayne' ? 1.9 : metal ? 2.14 : 1
  const at = (x: number, y: number, z: number): [number, number, number] => [x * scale, y * scale, z * scale]
  const gilt = metal ? 'metal:#b3b4b0' : '#dbb360'
  const red = metal ? 'metal:#626571' : '#ae3940'
  const blue = metal ? 'metal:#50515f' : '#3266ac'
  const silver = metal ? 'metal:#9497a2' : '#cdced2'
  const edge = metal ? 'metal:#6d6d73' : '#ad915e'
  function face(z: number, finish: string, ...p: Vec2[]) {
    for (let i = 2; i < p.length; i++) {
      const a = p[0],
        b = p[i - 1],
        c = p[i]
      k.tri(at(...a, z), at(...b, z), at(...c, z), finish)
    }
  }
  for (const s of [-1, 1]) {
    // Curl each mantle out around the helmet and down behind the rim.
    for (let i = 0; i < 3; i++) {
      const x = s * (0.24 + 0.02 * i),
        y = 0.31 - 0.18 * i
      k.rod(...at(0, y - 0.115, 0.019), ...at(x, y, 0.019), 0.034 * scale, blue, 5)
      k.rod(...at(x, y, 0.019), ...at(x + s * 0.035, y - 0.111, 0.017), 0.025 * scale, gilt, 5)
      k.rod(...at(x * 0.69, y - 0.018, 0.046), ...at(x, y + 0.023, 0.034), 0.019 * scale, i ? silver : red, 4)
    }
    k.box(...at(s * 0.101, -0.396, 0.014), ...at(0.22, 0.079, 0.03), edge, 0, 0, s * 0.242)
    k.box(...at(s * 0.101, -0.39, 0.032), ...at(0.21, 0.056, 0.017), gilt, 0, 0, s * 0.242)
  }
  k.cyl(...at(0, 0.26, 0.006), ...at(0.089, 0.116, 0.24), '#828486', 8)
  for (let i = -2; i <= 2; i++)
    k.box(...at(i * 0.033, 0.29, 0.104 - i * i * 0.006), ...at(0.014, 0.086, 0.025), silver)
  k.rod(...at(-0.084, 0.393, 0.031), ...at(0.084, 0.393, 0.031), 0.026 * scale, gilt, 6)
  const outline: Vec2[] = [
    [-0.195, 0.121],
    [-0.181, -0.182],
    [-0.12, -0.282],
    [0, -0.369],
    [0.12, -0.282],
    [0.181, -0.182],
    [0.195, 0.121],
  ]
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i],
      b = outline[(i + 1) % outline.length]
    k.tri(at(...a, 0), at(...b, 0), at(...b, 0.052), edge)
    k.tri(at(...a, 0), at(...b, 0.052), at(...a, 0.052), edge)
  }
  face(0.052, gilt, ...outline)
  face(0.057, silver, [-0.171, 0.095], [-0.158, -0.171], [-0.104, -0.26], [0, -0.334], [0, 0.095])
  face(0.061, red, [-0.17, 0.087], [-0.168, 0.015], [0, -0.195], [0, -0.12])
  for (let i = 0; i < 3; i++)
    k.cyl(...at(-0.134 + i * 0.051, 0.003 - i * 0.062, 0.065), ...at(0.014, 0.014, 0.009), gilt, 6, Math.PI / 2)
  face(0.057, blue, [0, 0.095], [0, -0.334], [0.104, -0.26], [0.158, -0.171], [0.171, 0.095])
  face(0.061, red, [0, -0.112], [0, -0.334], [0.104, -0.26], [0.158, -0.171], [0.162, -0.083])
  k.rod(...at(0.075, -0.272, 0.068), ...at(0.075, 0.07, 0.068), 0.015 * scale, gilt, 5)
  for (const side of [-1, 1])
    k.rod(...at(0.075, -0.047, 0.068), ...at(0.075 + side * 0.056, 0.044, 0.068), 0.014 * scale, gilt, 5)
}
