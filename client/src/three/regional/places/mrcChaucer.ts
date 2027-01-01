import { rigid, type Kit } from '../../kit'
import { bench } from '../downingWest'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { plot } from '../yardPlan'
import { benches, calm, deck, lids, link, posts, site, slope, yards } from './plans/mrcChaucer'
import { red } from '../mrcChaucer'

// Heavy gate caps have four sloping faces and a separate incised tablet.
function pillar(k: Kit) {
  k.box(0, 0.602, 0, 0.785, 1.771, 0.745, red)
  k.box(0, 1.479, 0, 0.861, 0.089, 0.827, 'castConcrete:#857d67')
  const l = 0.433,
    h = 0.416
  const apex: [number, number, number] = [0, 1.618, 0]
  k.tri([-l, 1.523, h], [l, 1.523, h], apex, 'castConcrete:#918972')
  k.tri([l, 1.523, h], [l, 1.523, -h], apex, 'castConcrete:#918972')
  k.tri([l, 1.523, -h], [-l, 1.523, -h], apex, 'castConcrete:#918972')
  k.tri([-l, 1.523, -h], [-l, 1.523, h], apex, 'castConcrete:#918972')
}

function tablet(k: Kit) {
  const base = '#a4987b'
  const ink = '#705337'
  k.box(0, 0.894, 0.393, 0.635, 0.615, 0.054, 'castConcrete:#948765')
  const type = { font: 'Georgia,serif', weight: 400, border: false, height: 0.865 }
  k.sign(0, 1.001, 0.424, 0.598, 0.353, '15', base, ink, 0, type)
  k.sign(0, 0.728, 0.424, 0.596, 0.196, 'MRC', base, ink, 0, { ...type, tracking: 0.065 })
}
function cover(k: Kit, w: number, d: number) {
  k.box(0, 0.019, 0, w, 0.016, d, 'metal:#6e5d51')
  for (let i = -1; i < 2; i++)
    for (let j = -2; j <= 2; j++) {
      k.box(i * w * 0.276, 0.028, j * d * 0.158, w * 0.112, 0.005, d * 0.077, 'metal:#473e36')
    }
}
function carPark(k: Kit) {
  for (let i = 0; i < posts.length; i++) {
    const post = posts[i]
    stand(k, post.origin, post.yaw, () => {
      pillar(k)
      if (i === 0) tablet(k)
    })
  }
  for (const [x, z, w, d] of lids) stand(k, site.at(x, z), site.yaw - 0.098, () => cover(k, w, d))
  for (const x of [2.316, 7.526, 12.815]) {
    pave(k, plot(site.at(x, 2.267), site.yaw, 0.069, 2.359), 0.018, '#d8d4c8')
  }
}
// Separate single-storey block on the left, behind a boarded screen.
// The photograph shows the west face. The rear is unobserved.
function annex(k: Kit) {
  const { centre, middle, width, depth, top } = calm
  const [x, z] = site.at(centre, middle)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, site.yaw, () => {
      k.box(0, (top - 0.308) / 2, 0, width, top + 0.308, depth, red)
      k.box(0, top, 0, width + 0.109, 0.084, depth + 0.109, 'metal:#5b5349')
      k.at(width / 2, 0, 0, Math.PI / 2, () => {
        for (const u of [-2.726, -1.012]) {
          k.box(u, 1.551, 0.038, 0.664, 1.28, 0.079, '#dfdfdb')
          k.box(u, 1.551, 0.084, 0.538, 1.16, 0.026, 'glass:#343937')
        }
        k.box(-1.812, 1.031, 0.042, 0.848, 2.062, 0.104, 'wood:#634737')
        k.box(-1.812, 2.123, 0.328, 1.055, 0.103, 0.767, 'metal:#414441')
        k.box(-2.306, 1.362, 0.099, 0.073, 2.709, 0.089, 'metal:#9ba09a')
        k.box(1.518, 2.582, 0.115, 0.233, 0.169, 0.253, 'matte:#e6e7e2')
        k.sign(0.023, 1.723, 0.022, 0.667, 0.259, 'CALM', '#274054', '#e4e9e6', 0, { border: false })
      })
    })
  )
}

// Rise with the approach. Keep the two rails clear of the opening.
function handrails(k: Kit) {
  const { left, right, length } = slope
  const mid = (left + right) / 2
  const tint = 'metal:#939b9b'
  stand(k, site.at(mid, link.front), site.yaw, () => {
    k.box(0, 0.029, length / 2, right - left, 0.098, length, 'castConcrete:#a39a91', 0.0119)
    for (const s of [-1, 1]) {
      const x = (s * (right - left)) / 2
      for (let i = 0; i <= 5; i++) {
        const z = (length * i) / 5
        k.box(x, 0.583 - z * 0.012, z, 0.052, 1.117, 0.051, tint)
      }
      for (const y of [0.196, 0.491, 0.771, 1.114])
        k.box(x, y - 0.033, length / 2, 0.049, 0.045, length, tint, 0.0119)
    }
  })
}

function terrace(k: Kit) {
  const p = site.at
  const [x, z] = p(deck.centre, deck.middle)
  rigid(k, k.ground(x, z), () => {
    k.at(x, deck.top / 2, z, site.yaw, () => {
      k.box(0, -0.042, 0, deck.width, deck.top + 0.074, deck.depth, 'matte:#695848')
      for (let i = 0; i < 22; i++) {
        const v = deck.depth * ((i + 0.5) / 22 - 0.5)
        k.box(
          0,
          0.067,
          v,
          deck.width,
          0.044,
          deck.depth / 22 - 0.009,
          i % 3 ? 'matte:#837664' : 'matte:#776959'
        )
      }
    })
    k.at(site.origin[0], deck.top, site.origin[1], site.yaw, () => {
      for (const [i, u] of benches.entries())
        k.at(u, 0, -17.037, i ? -Math.PI / 2 : Math.PI / 2, () => bench(k, 1.773))
      const paint = 'matte:#504a41'
      k.box(16.018, 0.746, -17.037, 1.215, 0.07, 1.089, 'matte:#776859')
      for (const dx of [-0.469, 0.469])
        for (const dz of [-0.394, 0.394]) k.box(16.018 + dx, 0.355, -17.037 + dz, 0.068, 0.711, 0.068, paint)
    })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yards)
    carPark(k)
    annex(k)
    handrails(k)
    yield
    terrace(k)
  },
} satisfies Place
