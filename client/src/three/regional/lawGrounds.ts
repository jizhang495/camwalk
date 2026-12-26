import { rigid, terrain, type Kit } from '../kit'
import { lawAt, lawBins, lawConifer, lawGinkgos, lawRacks, lawRings, lawTurn, promenadeLine } from './lawPlan'
import { hoops } from './sidgwickFurniture'
import { ginkgo, tree, type Species } from './sidgwickPlanting'
import { settingGround } from './sidgwickSettingGround'

// Trees, stands and the lawn beside the Faculty of Law. The paving itself
// belongs to the precinct, see sidgwickPrecinct.ts. Sources stand with the model
// in blocks/w26378138.ts, places and estimates in lawPlan.ts.
/** Young wellingtonia: an even cone of dark foliage down to the grass. */
const conifer: Species = {
  height: 10.8,
  clear: 0.35,
  radius: 2.35,
  profile: (t) => Math.min(1, 0.72 + t * 3) * (1 - t) ** 0.92 + 0.02,
  leaves: 1100,
  size: 0.7,
  tints: ['#6f9068', '#5f805a', '#7f9f74', '#547450'],
  bark: 'matte:#7d5740',
  girth: 0.2,
}

/** By 2018 the ginkgos here have a fuller crown than those of 2014 to the west. */
const fuller: Species = { ...ginkgo, clear: 2.2, leaves: 620, size: 0.45, limbs: { count: 27, rise: 0.36 } }

export function lawGrounds(k: Kit) {
  if (k.scope === 'building') return
  settingGround(k, 'law')
  for (const [u, scale] of lawGinkgos) tree(k, ...lawAt(u, promenadeLine), fuller, scale)
  for (const [a, b, count, pattern] of lawRacks)
    hoops(k, lawAt(a, promenadeLine), lawAt(b, promenadeLine), count, pattern)
  const [x, z] = lawAt(...lawConifer)
  tree(k, x, z, conifer)
  // A solid heart keeps the sky out of so dense a tree.
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 1.35, z, 1.62, 1.2, 1.7, 'grass:#5a7852', 10)
    k.cyl(x, 5.8, z, 0.1, 1.62, 7.2, 'grass:#5a7852', 10)
  })
  blackRings(k)
  for (const [i, p] of lawBins.entries()) wheeledBin(k, p, i ? '#d8a51f' : '#2f5ea8')
}

/** Two hollow drums of black metal, one tall and thin and one short and stout. */
function blackRings(k: Kit) {
  const { at, turn, ring, tube, disc } = lawRings,
    black = 'metal:#2b2c2e',
    [x, z] = lawAt(...at)
  const hoop = (r: number, thick: number, deep: number, n: number) => {
    const step = (2 * Math.PI) / n,
      mid = r - thick / 2
    for (let i = 0; i < n; i++) {
      const a = i * step
      k.box(
        mid * Math.cos(a),
        r + mid * Math.sin(a),
        0,
        thick,
        2 * r * Math.tan(step / 2),
        deep,
        black,
        0,
        0,
        a
      )
    }
  }
  k.at(x, 0, z, lawTurn + turn, () => {
    terrain(k, () => {
      for (let i = 0; i < 20; i++) {
        const [a, b] = [i, i + 1].map((n) => (n * Math.PI) / 10)
        const p = (t: number): [number, number, number] => [disc * Math.cos(t), 0.012, disc * Math.sin(t)]
        k.tri([0, 0.012, 0], p(b), p(a), 'pavement:#d8cfbd')
      }
    })
    rigid(k, k.ground(0, 0), () => {
      k.at(-0.5, 0.02, 0, 0, () => hoop(ring, 0.13, 0.36, 32))
      k.at(1.45, 0.02, -0.5, -0.45, () => hoop(tube, 0.18, 1.05, 20))
    })
  })
}

/** Large bin on four wheels with a sloping lid. */
function wheeledBin(k: Kit, [u, v]: [number, number], tint: string) {
  const [x, z] = lawAt(u, v),
    body = 'enamel:' + tint
  k.at(x, 0, z, lawTurn, () =>
    rigid(k, k.ground(0, 0), () => {
      k.box(0, 0.66, 0, 1.2, 0.98, 0.94, body)
      k.box(0, 1.08, 0.02, 1.28, 0.1, 1.04, body)
      k.box(0, 1.19, -0.04, 1.24, 0.06, 0.96, body, 0.12)
      for (const s of [-1, 1]) {
        k.box(s * 0.64, 0.92, 0, 0.05, 0.08, 0.5, 'metal:#8f9698')
        for (const t of [-1, 1])
          k.cyl(s * 0.45, 0.09, t * 0.33, 0.09, 0.09, 0.05, 'matte:#26282a', 10, Math.PI / 2)
      }
    })
  )
}
