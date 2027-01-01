import { BufferGeometry, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three'
import type { Vec2 } from '../../../geo'
import { paintedSheet, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { kerb } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { frameAt } from '../solidSpans'
import { taper } from '../westminsterParts'
import { centre, yaw } from './plans/warMemorialDitton'

// Ivett & Reed's 1921 memorial. The two moulded stages, chain and stepped base
// are particularly clear from High Street in John Sutton's 19 March 2022 view:
// https://www.geograph.org.uk/photo/7122663. Dimensions below are estimates
// against the 4.5 m height in https://historicengland.org.uk/listing/the-list/list-entry/1428633.
const stone = 'portland:#d4dce4',
  stained = 'portland:#acb1af',
  iron = 'metal:#4d4940'

// Read from Peter Alhadeff's views on the War Memorials Register and
// N Chadwick's view of the north face. Rank abbreviations, initials and
// punctuation are approximate. The register records Hopkins as Edwin F. G.
// https://www.iwm.org.uk/memorials/item/memorial/46520
// https://www.geograph.org.uk/photo/5269303
const faces = [
  [
    'CAPt. KEITH LUCAS',
    'LIEUT. Ed. F. G. HOPKINS',
    'LIEUT. Wm EDWIN JENKINS',
    'STAFF SERGt. EBENEZER NEGUS',
    'CORPl. GEORGE PEDLEY',
    'Pte. JOHN BENSTEAD',
    'Pte. HERBERT C. BENSTEAD',
    'Pte. JAs. E. BRISTOWE',
    'Pte. ERNEST CLAYTON',
    'Pte. ARTHUR W. EDWARDS',
    'Pte. EBENEZER EDWARDS',
  ],
  ['IN', 'GRATEFUL MEMORY', 'OF', 'THE MEN OF THIS PARISH', 'WHO FELL IN THE GREAT WAR', '1914 – 1918'],
  [
    'Pte. HARRY HAYHOW',
    'Pte. CHARLES MALLION',
    'Pte. JOHN S. MALLION',
    'Pte. GEORGE HENRY MAYES',
    'Pte. Wm MORLEY',
    'Pte. GEORGE PAMPLING',
    'Pte. WILLIAM PAMPLING',
    'CORPl. EDWIN PIERSON',
    'Pte. WALTER REEVES',
    'Pte. ALFRED STARNELL',
    'Pte. JOHN TURNER',
  ],
  ['LEST', 'WE', 'FORGET'],
  [
    '1939 – 1945',
    'A/B JOSEPH F.T. GUNTON',
    'Pte. HENRY PEACHEY',
    'Pte. JOSEPH PRESTON',
    'Gnr. CHARLES J. SEWELL',
    'L/A IVOR WILKIN',
  ],
]

// The long shaft carries grey islands of lichen. Fit the four narrow faces
// into the last column of the print so they share the inscription's draw.
function lichen(ctx: CanvasRenderingContext2D, left: number, width: number, high: number) {
  let seed = 46520
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 154; i++) {
    const x = left + width * (0.04 + random() * 0.92),
      y = high * (0.031 + random() * 0.938),
      r = 1.2 + 5.2 * random()
    ctx.fillStyle = ['#8c8b81', '#b2b6ac', '#a19f98', '#787974'][i % 4]
    for (let j = 0; j < 6; j++) {
      ctx.beginPath()
      ctx.ellipse(
        x + (random() - 0.5) * 2 * r,
        y + (random() - 0.5) * 1.76 * r,
        r * (0.26 + 0.58 * random()),
        r * (0.23 + 0.42 * random()),
        j,
        0,
        Math.PI * 2
      )
      ctx.fill()
    }
  }
}

// The lower plinth carries the 1939–45 addition on the north side.
function inscriptions(k: Kit) {
  const cell = 320,
    high = 368,
    width = cell * (faces.length + 1)
  const { map, onBeforeRender } = paintedSheet(
    width,
    high,
    (ctx) => {
      ctx.fillStyle = '#373731'
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'
      faces.forEach((lines, i) => {
        const step = (high - 34) / lines.length
        ctx.font = 'small-caps 700 ' + [17, 18, 17, 26, 37][i] + 'px Arial,sans-serif'
        ctx.letterSpacing = '1.85px'
        lines.forEach((line, j) => {
          // Compensate for the wider, shallower stone carrying the second war's names.
          const run = i === 4 ? line.length * 10.4 : cell - 19
          ctx.fillText(line, (i + 0.5) * cell, 17 + step * (j + 0.5), run)
        })
      })
      lichen(ctx, width - cell, cell, high)
    },
    { metresPerTexel: 0.002 }
  )
  const material = new MeshStandardMaterial({ map, alphaTest: 0.39, roughness: 0.88 })
  material.onBeforeRender = onBeforeRender
  // The street renderer culls a sign by its local +Z direction. Keep one
  // mesh per compass point, all reading the same sheet and material.
  for (let i = 0; i < 4; i++) {
    const pos: number[] = [],
      uv: number[] = [],
      indices: number[] = []
    function face(column: number, bottom: number, top: number, radius: number, end = radius, span = 1) {
      const b = pos.length / 3
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]) {
        const r = v ? end : radius
        pos.push((2 * u - 1) * (r - 0.003), v ? top : bottom, r + 0.003)
        uv.push(((column + span * u) * cell) / width, v)
      }
      indices.push(b, b + 1, b + 2, b, b + 2, b + 3)
    }
    face(i, 1.098, 1.877, 0.321)
    if (i === 2) face(4, 0.748, 1.068, 0.408)
    face(5 + i / 4, 2.235, 4.49, 0.209, 0.106, 0.25)
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(pos, 3))
    geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    const mesh = new Mesh(geometry, material)
    mesh.rotation.y = (i * Math.PI) / 2
    k.mountSign(mesh)
  }
}

function enclosure(k: Kit) {
  // One corner and its run of slack chain. Turn a quarter for each side.
  for (let j = 0; j < 4; j++)
    k.at(0, 0, 0, (j * Math.PI) / 2, () => {
      const p = 0.876
      taper(k, p, p, 0.177, 0.835, 0.155, 0.126, stone)
      taper(k, p, p, 0.835, 0.959, 0.126, 0, stained)
      const sag = (x: number) => 0.592 + 0.286 * x * x
      for (let i = -9; i < 9; i++) {
        const a = i * 0.085,
          b = a + 0.085
        k.rod(a, sag(a), p, b, sag(b), p, i % 2 ? 0.009 : 0.014, i % 2 ? iron : 'metal:#6a665f', 5)
      }
      for (const sign of [-1, 1]) k.box(sign * 0.743, 0.754, p, 0.094, 0.04, 0.047, iron)
    })
}

function memorial(k: Kit) {
  const slab = (bottom: number, top: number, width: number, finish: string) =>
    k.box(0, (bottom + top) / 2, 0, width, top - bottom, width, finish)
  slab(-0.117, 0.181, 2.108, 'castConcrete:#968e79')
  slab(0.181, 0.467, 1.405, stained)
  slab(0.467, 0.726, 1.099, 'portland:#c7c1b3')
  slab(0.726, 1.089, 0.816, stone)
  slab(1.089, 1.882, 0.642, stone)
  taper(k, 0, 0, 1.882, 1.936, 0.321, 0.363, stone)
  slab(1.936, 1.965, 0.756, 'portland:#bdbba9')
  taper(k, 0, 0, 1.965, 2.045, 0.378, 0.431, stone)
  slab(2.045, 2.066, 0.862, stone)
  slab(2.066, 2.14, 0.952, stained)
  taper(k, 0, 0, 2.14, 2.216, 0.476, 0.242, stained)
  slab(2.216, 2.235, 0.484, stained)
  taper(k, 0, 0, 2.235, 4.49, 0.209, 0.106, 'portland:#c7d3dc')
  taper(k, 0, 0, 4.49, 4.581, 0.106, 0, stone)
  inscriptions(k)
  enclosure(k)
}

// The kerb is rounded on the church side. Trim the photographed south
// border against the mapped High Street so neither running lane narrows.
const island: Vec2[] = [
  [0.08, -4.411],
  [0.93, -4.4],
  [1.511, -4.145],
  [1.82, -3.78],
  [2.15, -3.32],
  [3.428, 0.133],
  [3.715, 1.111],
  [3.619, 1.662],
  [3.431, 2.001],
  [3.106, 2.228],
  [2.802, 2.287],
  [2.301, 2.152],
  [0.653, 1.645],
  [-0.48, 1.285],
  [-1.617, 0.916],
  [-2.396, 0.629],
  [-3.022, 0.21],
  [-3.315, -0.233],
  [-3.366, -0.798],
  [-3.088, -1.516],
  [-2.422, -2.354],
  [-1.221, -3.527],
  [-0.687, -3.949],
].map(([x, z]) => [centre[0] + x, centre[1] + z])

function flowers(k: Kit) {
  // Narrow border around the posts. The gardening club still tends this bed.
  // https://fenditton-pc.gov.uk/minutes-of-3rd-dec-2024-meeting/
  const at = frameAt(centre, yaw)
  const edge: Vec2[] = [
    [-1.68, -1.68],
    [1.58, -1.68],
    [1.58, 0.933],
    [1.21, 1.073],
    [-0.067, 1.262],
    [-1.68, 1.483],
  ]
  pave(
    k,
    edge.map(([x, z]) => at(x, z)),
    0.049,
    'looseGravel:#68553e'
  )
  const roses = foliage('#71833b')
  const shrubs: Vec2[] = [
    [-1.234, 0.578],
    [-1.292, -0.943],
    [-0.409, 1.19],
    [0.361, 1.163],
    [1.283, 0.494],
    [1.25, -0.868],
    [0.135, -1.21],
  ]
  for (const [i, p] of shrubs.entries()) {
    const [x, z] = at(...p)
    rigid(k, k.ground(x, z), () => {
      const h = 0.471 + 0.174 * ((i + 1) % 3)
      for (const s of [-1, 1]) k.rod(x, 0.013, z, x + s * 0.132, h, z + 0.065 * s, 0.012, '#59402a', 5)
      leafyShrub(k, [x, h * 0.31, z], 0.571, h * 0.79, roses, {
        seed: i * 16,
        sides: 4,
        cards: 25,
        size: 0.217,
      })
      clump(k, [x, 0.016, z], 0.636, 0.265, '#849945', { seed: i, cards: 7 })
    })
  }
  for (const [j, a] of edge.entries()) {
    const b = edge[(j + 1) % edge.length],
      n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 0.325)
    for (let i = 0; i < n; i++) {
      const seed = i + j * 31,
        t = (i + 0.5) / n
      const [x, z] = at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
      rigid(k, k.ground(x, z), () => {
        clump(k, [x, 0.026, z], 0.359, 0.214 + 0.067 * Math.cos(seed), '#7e9442', { seed, cards: 6 })
        if (seed % 3 !== 1)
          clump(k, [x, 0.077, z], 0.207, 0.224, seed % 4 ? '#706dd5' : '#ece6da', {
            seed: seed + 12,
            cards: 5,
            spikes: true,
            light: 1.2,
          })
      })
    }
  }
}

export default {
  *paint(k) {
    // Fill the three corners under the road surfaces of w3702238,
    // w1210612453 and w3702267. Their axes and running widths are unchanged.
    pave(
      k,
      [
        [3556, -1919.8],
        [3563.1, -1925.8],
        [3569, -1929.8],
        [3571.4, -1932.5],
        [3579.5, -1912.2],
      ],
      -0.019,
      'asphalt:#c6c1b7'
    )
    pave(k, island, 0.043, 'grass:#719545')
    terrain(k, () => kerb(k, { line: island, lift: island.map(() => 1) }, 1, true, 'pavement:#aaa696'))
    yield
    rigid(k, k.ground(...centre), () => k.at(centre[0], 0, centre[1], yaw, () => memorial(k)))
    yield
    flowers(k)
  },
} satisfies Place
