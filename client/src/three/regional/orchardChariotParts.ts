import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { coat } from './homeFinish'
import { balustrade } from './homeModern'
import { casement, frame } from './orchardAsterParts'
import { at, mix } from './orchardSweetpeaBends'
import { sheet } from './placeParts'
import { slate } from './orchardFacades'
import { mullions } from './orchardFoxgloveParts'

export const buff = coat('gault:#d4b484')
export const peach = coat('render:#c97b62')
export const chalk = coat('render:#eee4d2')
export const coping = 'stone:#bbae97'

// The panes meet at a narrow aluminium corner post. Small opening
// lights share the dark frames but tilt out from the transom.
export function corner(k: Kit, width: number, depth: number, open = false) {
  for (const [i, y] of [1.462, 4.291, 7.212].entries()) {
    const h = i === 0 ? 2.173 : 2.101
    mullions(k, -width / 2, y, width, h, 2)
    k.at(0, 0, 0, Math.PI / 2, () => {
      mullions(k, depth / 2, y, depth, h, 2)
      if (open && i === 1) vent(k, depth * 0.75, y + 0.747, depth * 0.445, 0.463)
    })
    k.box(0.05, y, 0.05, 0.14, h + 0.052, 0.14, frame)
    k.box(-width * 0.75, y - 0.288, 0.145, width / 2, 0.051, 0.041, frame)
  }
}
export function vent(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.276, w, h, 0.041, frame, 0.537)
  k.box(x, y, 0.304, w - 0.064, h - 0.078, 0.016, 'glass:#82949a', 0.537)
}
export function guard(k: Kit, x: number, y: number, w: number, z: number) {
  balustrade(k, x - w / 2, x + w / 2, y, z, 'glass:#272827', 1.089)
  for (const u of [x - w / 2, x + w / 2]) {
    k.box(u, y + 0.563, z, 0.043, 1.127, 0.042, frame)
    k.box(u, y + 1.089, z / 2, 0.05, 0.047, z, frame)
  }
  k.box(x, y + 0.031, z, w + 0.135, 0.058, 0.076, frame)
}

// The lift lobby has a closed pair of dark doors below a shallow
// folded canopy. The small stair lights above swing outwards.
export function lobby(k: Kit, w: number, reach: number) {
  k.box(0, 1.206, 0.056, w, 2.464, 0.145, frame)
  for (const s of [-1, 1]) windowGlass(k, s * w * 0.245, 1.177, 0.144, w * 0.443, 2.079, s + 3)
  k.box(0.156, 1.094, 0.185, 0.041, 0.472, 0.081, 'metal:#867864')
  k.box(-w / 2 - 0.166, 1.271, 0.041, 0.151, 0.273, 0.077, 'metal:#888279')
  k.box(w / 2 + 0.153, 1.664, 0.096, 0.129, 0.237, 0.169, frame)
  k.box(w / 2 + 0.153, 1.664, 0.172, 0.088, 0.154, 0.048, 'glass:#ede8da')
  k.box(0, 2.499, reach / 2, w + 0.927, 0.158, reach + 0.105, 'enamel:#f0ebde')
  k.box(0, 2.614, reach / 2, w + 1.045, 0.071, reach + 0.198, 'metal:#595758')
}
export function stairLight(k: Kit, x: number, y: number, open = false) {
  casement(k, x, y, 0.552, 0.588, 1, 'none')
  if (open) vent(k, x, y, 0.514, 0.514)
}
export function bench(k: Kit, w = 1.72) {
  const iron = 'metal:#343436'
  for (let j = -2; j <= 2; j++)
    k.box(0, 0.47, j * 0.101, w, 0.078, 0.084, j % 2 ? 'matte:#947559' : 'matte:#a48667')
  for (const s of [-1, 1]) {
    k.box(s * w * 0.328, 0.184, 0, 0.117, 0.482, 0.39, iron)
    k.box(s * w * 0.328, 0.388, 0, 0.164, 0.064, 0.464, iron)
  }
}

// Deep soffits wrap the irregular corners. Each hip is set out from
// the corresponding end of the centre line between the two long sides.
export function hip(k: Kit, ring: Vec2[], h: number, H: number, end: number) {
  const [a, b, c, d] = ring
  const l = mix(a, b),
    r = mix(d, c)
  const first = at(mix(l, r, end), H),
    last = at(mix(l, r, 1 - end), H)
  const edge = ring.map(([x, z], i): Vec2 => {
    const [s, t] = ring[(i + 2) % 4]
    return [x + 0.076 * (x - s), z + 0.054 * (z - t)]
  })
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4,
      u = at(edge[i], h),
      v = at(edge[j], h)
    const caps = [[first], [last, first], [last], [first, last]]
    sheet(k, [u, v, ...caps[i]], slate)
    sheet(
      k,
      [at(edge[j], h - 0.078), at(edge[i], h - 0.078), at(ring[i], h - 0.078), at(ring[j], h - 0.078)],
      'enamel:#f1ede2'
    )
    k.rod(...u, ...v, 0.093, frame, 5)
    k.rod(...u, i < 2 ? first[0] : last[0], H, i < 2 ? first[2] : last[2], 0.065, slate, 5)
  }
  k.rod(...first, ...last, 0.082, slate, 5)
}
