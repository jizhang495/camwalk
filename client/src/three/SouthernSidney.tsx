import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { usePhoto } from './usePhoto'
import * as T from 'three'
import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import type { ShopOpening } from './blocks/shopBacking'
import { SidneyBoots, bootsFront } from './SidneyBoots'
import { WasabiCorner } from './WasabiCorner'
import { TrinityChambers } from './TrinityChambers'
import { MarketPassage } from './MarketPassage'
import { opticianReturnLength } from './marketPassageLane'
import { Model } from './Model'
import { usePrepareShader } from './Optics'
import { sidneyDisplayDelay } from './districtPlan'
import { progressiveTextures } from './textureDetail'
import { terrainHeight } from '@camwalk/shared'
import { buildingLevel, wallFooting } from './foundations'
import { frontageLevels, Panels } from './MarketPhoto'
import { nightGlow } from './materials'
import { sidneyPhotos } from './sidneyPhotos'
import { bicycle } from './furniture'
import { sidneyNext } from './sidneyNext'
import { sidney16, sidney16Brick } from './sidney16'
import { sidney18 } from './sidney18'
import { unitMarket, unitSidney } from './sidneyCorner'
import { market2 } from './market2'
import { sidneyMarks } from './sidneyMarks'
import { sidneyFostersFront } from './sidneyFostersFront'
import { chancelButtress, holyTrinityChancel } from './holyTrinityChancel'

// Street-facing OSM way segments in walking order. Keep the measured turns
// at Foster's Bank and around the chancel: the photos end at these corners.
type Wall = [Vec2, Vec2]
const next: Wall = [
  [226.08, -234.69],
  [237.7, -210.63],
]
const no16: Wall = [
  [222.51, -243.64],
  [226.08, -234.69],
]
const no18: Wall = [
  [217.18, -253.39],
  [222.51, -243.64],
]
const marks: Wall = [
  [237.7, -210.63],
  [251.33, -179.19],
]
const bank: Wall = [
  [251.33, -179.19],
  [265.39, -163.52],
]
const annexe: Wall = [
  [265.39, -163.52],
  [273.37, -158.77],
]
const returnWall: Wall = [
  [273.37, -158.77],
  [279.79, -157.67],
]
const modo: Wall = [
  [225.3, -196],
  [223.79, -200.98],
]
const chambers: Wall = [
  [223.79, -200.98],
  [206.04, -196.37],
]
const taylor: Wall = [
  [209.38, -246.77],
  [200.3, -276.66],
]
const lane: Wall = [taylor[1], [179.55, -266.92]]
const unitEnd = 0.294 // Unit A ends where the Market Passage frontage begins.
const market: Wall = [
  [199.85, -243.49],
  [209.38, -246.77],
]
const scribbler: Wall = [
  [194.73, -241.39],
  [199.85, -243.49],
]
const trinity: Vec2[] = [
  [187.46, -223.05],
  [196.43, -225.14],
  [198.33, -217.01],
  [208.07, -219.28],
  [210.13, -210.46],
  [199.22, -207.91],
  [201.02, -200.22],
  [189.8, -198.04],
  [189.3, -200.78],
  [180.5, -199.13],
  [176.55, -217.26],
  [188.19, -219.96],
]
const nave: Wall[] = trinity.map(([x, z], i) => [trinity[(i + 1) % trinity.length], [x, z]])
// The previously surveyed rear of Next and flat shop canopy at No. 16
// differ considerably from the retained historic facades at the pavement.
export const southSidneyHeight: Record<string, number> = {
  w1047150807: 8.61,
  w1047150808: 10.28,
  w229676053: 11.5,
}
const walls: Record<string, Wall[]> = {
  w1047150807: [next],
  w1047150808: [no16],
  w1047150809: [no18],
  w229676052: [marks],
  w229676053: [bank, annexe, returnWall],
  w229676051: [bootsFront],
  w1211951045: [modo, chambers],
  w1099846442: [taylor, market, lane],
  w1288730363: [scribbler],
  w26269190: nave,
}
// The street district supplies these closed shopfronts and their rooms.
// Retain the survey wall when the building is exported on its own.
export const southSidneyOpenings: Record<string, ShopOpening[]> = {
  w1047150807: [
    { from: next[0], to: next[1], span: [0.105, 0.312], head: 3.47, districtOnly: true },
    { from: next[0], to: next[1], span: [0.335, 0.517], head: 3.12, districtOnly: true },
    { from: next[0], to: next[1], span: [0.54, 0.789], head: 3.47, districtOnly: true },
    { from: next[0], to: next[1], span: [0.797, 0.996], head: 3.47, districtOnly: true },
  ],
  w1047150808: [{ from: no16[0], to: no16[1], span: [0.069, 0.936], head: 3.2, districtOnly: true }],
  w1211951045: [{ from: modo[0], to: modo[1], span: [0.087, 0.913], head: 3.13, districtOnly: true }],
  w229676052: [
    { from: marks[0], to: marks[1], span: [0.009, 0.294], head: 3.045, districtOnly: true },
    { from: marks[0], to: marks[1], span: [0.36, 0.839], head: 3.045, districtOnly: true },
  ],
  w229676053: [{ from: bank[0], to: bank[1], span: [0.063, 0.74], head: 3.59, districtOnly: true }],
  w1099846442: [
    { from: market[0], to: market[1], span: [0.016, 0.984], head: 3.38, districtOnly: true },
    { from: taylor[0], to: taylor[1], span: [0.005, unitEnd - 0.005], head: 3.38, districtOnly: true },
    { from: taylor[0], to: taylor[1], span: [unitEnd, 0.997], head: 2.986, districtOnly: true },
    {
      from: lane[0],
      to: lane[1],
      span: [0.004, opticianReturnLength / w(lane)],
      head: 2.986,
      districtOnly: true,
    },
  ],
}
const railing: Wall = [
  [206.203, -231.44],
  [214.004, -207.754],
]
const base = frontageLevels(walls)

export function southSidneyFront(id: string, x: number, z: number, yaw: number) {
  // Both street elevations of No. 23 and the short chamfer between them.
  // Collinear wall simplification may merge the two Sidney Street segments.
  if (id === 'w1211951052' && x > 243.34 && Math.sin(yaw) > 0.27) return true
  return (
    walls[id]?.some(
      ([[u, v], [a, b]]) =>
        Math.hypot((u + a) * 0.5 - x, (v + b) * 0.5 - z) < 0.75 &&
        Math.cos(Math.atan2(v - b, a - u) - yaw) > 0.85
    ) ?? false
  )
}
function w([[x, z], [a, b]]: Wall) {
  return Math.hypot(a - x, b - z)
}
function point(edge: Wall, u: number, d = 0): Vec2 {
  const [[x, z], [a, b]] = edge
  return [x + (a - x) * u + ((z - b) * d) / w(edge), z + (b - z) * u + ((a - x) * d) / w(edge)]
}
const span = (wall: Wall, a: number, b: number, d = 0): Wall => [point(wall, a, d), point(wall, b, d)]
function local(k: Kit, edge: Wall, f: (width: number) => void) {
  const [[x, z], [a, b]] = edge
  k.at(x, base(edge), z, Math.atan2(z - b, a - x), () => f(w(edge)))
}

type Layout = (p: Panels) => void
const photo = (
  id: number,
  width: number,
  height: number,
  exposure: number,
  wall: Wall | null,
  layout: Layout
) => ({
  id,
  exposure,
  build: () => {
    const p = new Panels(width, height, true)
    if (wall) p.level = base(wall)
    layout(p)
    return p.geometry()
  },
})
const k6 = [
  [212.5, -215.9],
  [212.75, -214.7],
] as const
const images = [
  photo(205, 960, 718, 0.89, annexe, (p) => {
    p.patch(annexe, 0, 0.509, 1.15, 11.504, [560, 314, 692, 295, 715, 619, 569, 616], 0.121)
    p.patch(annexe, 0.506, 1, 1.151, 11.503, [700, 298, 849, 307, 870, 620, 720, 618], 0.118)
    for (const wall of [span(annexe, 0.119, 0.45), span(annexe, 0.601, 0.956), span(returnWall, 0.332, 0.76)]) {
      p.gable(
        wall,
        11.416,
        13.969,
        [
          [593, 285],
          [638, 219],
          [680, 281],
        ],
        0.143
      )
    }
    p.patch(returnWall, 0, 1, 1.148, 11.5, [561, 310, 683, 299, 705, 617, 573, 614], 0.118)
  }),
  photo(41, 960, 640, 1.24, nave[0], (p) => {
    for (const [i, edge] of nave.entries()) {
      if (i === 3) continue
      const count = w(edge) > 12 ? 3 : w(edge) > 9 ? 2 : 1
      for (let j = 0; j < count; j++) {
        p.patch(edge, j / count, (j + 1) / count, 1.472, 10.47, [458, 119, 773, 168, 841, 455, 446, 466], 0.132)
        p.patch(edge, j / count, (j + 1) / count, 0.018, 1.496, [466, 135, 547, 143, 545, 173, 471, 169], 0.129)
      }
    }
    p.level = base(railing)
    p.patch(
      [
        [213.745, -208.791],
        [212.591, -212.187],
      ],
      0,
      1,
      0.132,
      1.302,
      [611, 551, 785, 531, 796, 621, 615, 636],
      0.018
    )
  }),
  photo(482, 960, 643, 2.31, nave[0], (p) => {
    for (const wall of [nave[9], nave[10], nave[11], nave[0], nave[1], nave[5]]) {
      for (let i = 0; i < 3; i++) {
        p.patch(wall, i / 3, (i + 1) / 3, 6.97, 10.41, [454, 367, 480, 361, 479, 395, 453, 398], 0.173)
        p.patch(wall, i / 3, (i + 1) / 3, 1.044, 6.98, [391, 435, 433, 433, 420, 514, 378, 526], 0.166)
      }
    }
  }),
  photo(129, 500, 583, 1.49, null, (p) => {
    for (const [x, z] of k6) {
      p.level = terrainHeight(x, z)
      const wall: Wall = [
        [x - 0.108, z - 0.469],
        [x + 0.108, z + 0.469],
      ]
      const front = span(wall, 1, 0, -0.46)
      const back = span(wall, 0, 1, 0.46)
      for (const side of [front, back, [front[1], back[0]], [back[1], front[0]]] as Wall[]) {
        p.patch(side, 0, 1, 0.112, 2.49, [221, 169, 295, 172, 293, 438, 218, 437], 0.029)
      }
    }
  }),
]

const limestone = 'stone:#cebfa9',
  shadow = 'stone:#94816d',
  coping = 'stone:#e4d5ba',
  iron = 'metal:#272729'
// Three-dimensional gable cheeks run into the existing roof surface.
function gable(k: Kit, x: number, y: number, w: number, h: number, finish: string, d: number, roof: string) {
  k.tri([x - w / 2, y, d], [x + w / 2, y, d], [x, y + h, d], finish)
  k.tri([x, y + h, d], [x + w / 2, y, d], [x - w / 2, y, d], finish)
  for (const s of [-1, 1]) {
    k.box(
      x + s * w * 0.25,
      y + h * 0.5,
      d - 1.109,
      Math.hypot(w * 0.5, h),
      0.139,
      2.33,
      roof,
      0,
      0,
      -s * Math.atan2(h, w * 0.5)
    )
    k.box(
      x + s * w * 0.25,
      y + h * 0.5,
      d + 0.059,
      Math.hypot(w * 0.5, h) + 0.16,
      0.141,
      0.216,
      coping,
      0,
      0,
      -s * Math.atan2(h, w * 0.5)
    )
  }
}
function fosters(k: Kit) {
  local(k, bank, (W) => {
    sidneyFostersFront(k, W)
    for (let i = 0; i < 5; i++) {
      const x = 2.44 + i * 2.476
      const y = terrainHeight(...point(bank, x / W, 1.148)) - base(bank)
      k.at(x, y, 1.148, 0.937, () =>
        bicycle(k, ['#272524', '#434154', '#834735', '#445955', '#7e6d58'][i], i === 1)
      )
    }
  })
  for (const edge of [annexe, returnWall])
    local(k, edge, (W) => {
      k.box(W / 2, 0.724, 0.153, W, 1.448, 0.126, limestone)
      for (const y of [1.166, 4.295, 7.659, 11.5]) k.box(W / 2, y, 0.128, W, 0.118, 0.21, limestone)
      for (const t of edge === annexe ? [0.285, 0.778] : [0.546])
        gable(k, W * t, 11.42, W * 0.351, 2.56, limestone, 0.081, 'slate:#645854')
      k.cyl(0.055, 5.731, 0.166, 0.066, 0.066, 11.43, iron, 7)
    })
}
function church(k: Kit) {
  for (const [i, edge] of nave.entries())
    local(k, edge, (W) => {
      if (i === 3) return k.at(W / 2, 0, 0, 0, () => holyTrinityChancel(k, W / 2, base(edge)))
      k.box(W / 2, 10.363, 0.084, W, 0.233, 0.469, limestone)
      k.box(W / 2, 0.292, 0.091, W, 0.483, 0.375, shadow)
      const n = Math.ceil(W / 1.245)
      for (let j = 0; j < n; j++)
        k.box(((j + 0.5) * W) / n, 10.701, 0.054, (W / n) * 0.527, 0.589, 0.496, limestone)
      if (W > 4)
        for (const x of [0.2, W - 0.2]) {
          if ((i === 2 && x < 1) || (i === 4 && x > W - 1)) {
            chancelButtress(k, x, true)
            continue
          }
          k.box(x, 4.316, 0.128, 0.256, 8.48, 0.468, limestone)
          for (const y of [1.45, 4.511, 8.473]) k.box(x, y, 0.161, 0.372, 0.246, 0.555, shadow)
        }
    })
  const x = 180.65,
    z = -208.537
  k.at(x, base(nave[0]), z, -0.209, () => {
    k.box(0, 13.669, 0, 5.488, 8.8, 5.488, limestone)
    for (const y of [12.557, 16.888, 17.961]) k.box(0, y, 0, 5.714, 0.201, 5.714, shadow)
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.box(0, 15.093, 2.781, 1.27, 2.585, 0.13, 'leaded:#352d29')
        k.box(0, 15.091, 2.861, 0.088, 2.59, 0.119, limestone)
        for (let l = 0; l < 4; l++) k.box(0, 14.097 + l * 0.408, 2.883, 1.28, 0.091, 0.068, shadow)
        for (const u of [-2.44, 2.44]) k.box(u, 14.372, 2.718, 0.285, 7.402, 0.352, coping)
      })
    k.cyl(0, 24.396, 0, 0.094, 2.639, 12.892, 'stone:#c2b4a3', 8)
    k.cyl(0, 31, 0, 0.022, 0.064, 1.217, iron, 6)
  })
  // The two K6 telephone kiosks stand at the chancel railing.
  for (const [x, z] of k6)
    k.at(x, terrainHeight(x, z), z, 1.797, () => {
      k.box(0, 1.252, 0, 0.903, 2.496, 0.904, 'metal:#7d1e17')
      k.box(0, 0.072, 0, 1.022, 0.145, 1.022, iron)
      for (let i = 0; i < 5; i++)
        k.box(0, 2.492 + 0.03 * i, 0, 1.023 - 0.118 * i, 0.067, 1.023 - 0.118 * i, 'metal:#aa2721')
      for (const u of [-0.475, 0.475])
        for (const v of [-0.474, 0.474]) k.box(u, 1.289, v, 0.057, 2.397, 0.057, 'metal:#96201e')
    })
  local(k, railing, (W) => {
    const low = wallFooting(...railing, base(railing), 0)
    k.box(W * 0.5, (0.309 + low) / 2, 0.004, W, 0.309 - low, 0.328, shadow)
    for (const y of [0.37, 1.237]) k.box(W * 0.5, y, 0, W, 0.045, 0.069, iron)
    for (let u = 0; u < W; u += 0.184) {
      k.box(u, 0.801, 0, 0.025, 1.067, 0.025, iron)
      k.cyl(u, 1.337, 0, 0.003, 0.052, 0.164, iron, 4)
    }
  })
}
function shops(k: Kit) {
  local(k, no16, (width) => {
    gable(k, width * 0.584, 10.235, width * 0.53, 3.412, sidney16Brick, 0.142, 'plainClay:#84665a')
    sidney16(k, width)
  })
  local(k, no18, (width) => sidney18(k, width))
  local(k, scribbler, (width) => market2(k, width))
  local(k, market, (width) => unitMarket(k, width, w(taylor) * unitEnd))
  local(k, taylor, (width) => unitSidney(k, width * unitEnd))
  local(k, next, (W) => sidneyNext(k, W))
  local(k, marks, (W) => sidneyMarks(k, W))
}
function Projection({ id, exposure, build }: (typeof images)[number]) {
  // Use the same texture that the detail scheduler observes and upgrades.
  const map = usePhoto('/sidney-south/' + id + '.jpg')
  const ref = usePrepareShader()
  const geometry = useMemo(build, [build])
  const material = useMemo(() => {
    const m = new T.MeshStandardMaterial({ map, color: new T.Color().setScalar(exposure), roughness: 0.82 })
    m.onBeforeCompile = (shader) => {
      shader.uniforms.nightGlow = nightGlow
      shader.vertexShader =
        'attribute float localY; varying float elevation;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nelevation=localY;')
      shader.fragmentShader =
        'varying float elevation; uniform float nightGlow;\n' +
        shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `
      #include <emissivemap_fragment>
      float glass=smoothstep(.03,.18,diffuseColor.b-diffuseColor.r);
      float display=smoothstep(.22,.8,elevation)*(1.-smoothstep(2.84,3.47,elevation));
      totalEmissiveRadiance+=.17*display*diffuseColor.rgb+nightGlow*(glass*vec3(.21,.105,.034)+display*(diffuseColor.rgb+.029)*vec3(.623,.376,.211));
    `
        )
    }
    return m
  }, [map, exposure])
  useEffect(
    () => () => {
      material.map?.dispose()
      material.dispose()
      geometry.dispose()
    },
    [geometry, material]
  )
  if (!map.image) return null
  return <mesh ref={ref} geometry={geometry} material={material} receiveShadow />
}
function Shopfront({ site, children }: { site: string; children: ReactNode }) {
  const ref = usePrepareShader<T.Group>()
  return (
    <group ref={ref} position-y={buildingLevel(site)}>
      {children}
    </group>
  )
}

const shopfronts = [
  {
    at: bootsFront[0],
    view: (
      <Shopfront key="wasabi" site="w1211951052">
        <WasabiCorner />
      </Shopfront>
    ),
  },
  {
    at: point(bootsFront, 0.5),
    view: (
      <Shopfront key="boots" site="w229676051">
        <SidneyBoots />
      </Shopfront>
    ),
  },
  {
    at: bootsFront[1],
    view: (
      <Shopfront key="trinity" site="w1211951045">
        <TrinityChambers />
      </Shopfront>
    ),
  },
  {
    at: taylor[1],
    view: (
      <Shopfront key="market" site="w1099846442">
        <MarketPassage start={point(taylor, unitEnd)} corner={taylor[1]} />
      </Shopfront>
    ),
  },
]

type Point = { x: number; z: number }
type Landing = { target?: Point }

function closest(visible: typeof shopfronts, { x, z }: Point) {
  const distance = ({ at }: (typeof shopfronts)[number]) => Math.hypot(at[0] - x, at[1] - z)
  const next = shopfronts.filter((shop) => !visible.includes(shop)).sort((a, b) => distance(a) - distance(b))[0]
  return { next, distance: distance(next) }
}

// These interiors build large canvas atlases and custom materials. Start
// with the destination, then build one per frame. Leaving cancels the rest.
function Shopfronts({ target }: Landing) {
  const camera = useThree((s) => s.camera)
  const [visible, show] = useState(() => {
    if (!progressiveTextures) return shopfronts
    const { next, distance } = closest([], camera.position)
    return distance < 30 ? [next] : []
  })
  const waited = useRef(0)
  useFrame(({ gl, camera }, delta) => {
    if (visible.length === shopfronts.length || gl.getContext().isContextLost()) return
    // During a lift this entire layer is still hidden. Use the intended
    // street to stagger its interiors before the first visible frame.
    const { next, distance } = closest(visible, target ?? camera.position)
    waited.current += delta
    if (waited.current < sidneyDisplayDelay(distance, delta, camera.zoom, gl.xr.isPresenting)) return
    waited.current = 0
    show([...visible, next])
  })
  return <>{visible.map((shop) => shop.view)}</>
}

export function SouthernSidney({ target }: Landing) {
  useLayoutEffect(sidneyPhotos.mount, [])
  return (
    <>
      <Model paint={fosters} />
      <Model paint={church} />
      <Model paint={shops} />
      <Shopfronts target={target} />
      {images.map((props) => (
        <Suspense key={props.id} fallback={null}>
          <Projection {...props} />
        </Suspense>
      ))}
    </>
  )
}
