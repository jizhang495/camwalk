import { Suspense, useMemo } from 'react'
import { usePhoto, useProjectionCleanup, useProjectionRange } from './usePhoto'
import * as T from 'three'
import type { Vec2 } from '../geo'
import { length, yawOf } from './streetPlan'
import { Panels } from './MarketPhoto'
import { nightGlow } from './materials'
import { Model } from './Model'
import { buildingLevel } from './foundations'
import { paradeBalcony as balcony, paradeBlade, paradeDrain, paradeJoinery, paradeStack } from './ParadeShops'
import { campkins } from './Campkins'
import { paradeShoppe } from './ParadeShoppe'
import { wilfredsFront } from './Wilfreds'
import { type Kit, rigid } from './kit'

// West-facing edges from the local OSM extract, north to south.
type Wall = [Vec2, Vec2]
type Crop = Parameters<Panels['patch']>[5]
type Photo = {
  no: number
  site: string
  wall: Wall
  crop: Crop
  base: number
  top: number
  width?: number
  height?: number
  glass?: Crop
  aperture?: [number, number]
  shopTop?: number
  exposure?: number
}
const innerspace: Vec2 = [15.36, -26.66],
  bend: Vec2 = [10.33, -16.1],
  copper: Vec2 = [9.51, -7.5]
const news: Vec2 = [17.75, -50.81],
  lane: Vec2 = [19.23, -61.04]
const between = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, z + (v - z) * t]
const elbow = between(innerspace, bend, 0.665)
const split = between(lane, news, 0.59)
// Both shops share a shell and foundation, with one party line at the door.
export const campkinsFront: Pick<Photo, 'site' | 'wall'> = {
  site: 'w134519873',
  wall: [lane, split],
}
export const shoppeFront: Pick<Photo, 'site' | 'wall'> = {
  site: campkinsFront.site,
  wall: [split, news],
}
const wine: Vec2 = [9.17, -0.5],
  chopHouse: Vec2 = [8.82, 6.61]
const [, sweets] = wilfredsFront.wall
// Pixel coordinates in reference previews at 499 x 750, except No. 5.
// Where the storefront projects forward of the brickwork, survey the
// two planes separately to keep the windows and fascia aligned.
export const paradePhotos: Photo[] = [
  {
    no: 4,
    site: 'w134519868',
    wall: [bend, copper],
    base: 0.53,
    top: 12.5,
    crop: [68, 82, 421, 89, 464, 620, 41, 620],
    exposure: 0.85,
  },
  {
    no: 5,
    site: 'w134519870',
    wall: [elbow, bend],
    base: 0.49,
    top: 10.4,
    width: 960,
    height: 1276,
    crop: [197, 310, 318, 259, 304, 771, 143, 788],
    glass: [128, 792, 305, 774, 293, 998, 118, 1000],
    aperture: [0.04, 0.96],
    shopTop: 3.54,
    exposure: 0.74,
  },
  {
    no: 6,
    site: 'w134519870',
    wall: [innerspace, elbow],
    base: 0,
    top: 10.4,
    crop: [98, 109, 397, 104, 447, 713, 64, 711],
    exposure: 0.84,
  },
  {
    no: 3,
    site: 'w134519859',
    wall: [copper, wine],
    base: 3.76,
    top: 12.1,
    crop: [105, 60, 407, 61, 434, 469, 77, 469],
    glass: [80, 469, 435, 469, 457, 686, 61, 691],
    shopTop: 3.76,
    exposure: 0.675,
  },
  {
    no: 2,
    site: 'w134519864',
    wall: [wine, chopHouse],
    base: 3.77,
    top: 9.6,
    crop: [47, 89, 456, 96, 473, 460, 31, 457],
    glass: [30, 457, 473, 460, 488, 707, 20, 710],
    shopTop: 3.77,
    exposure: 0.632,
  },
  {
    no: 7,
    site: 'w134519861',
    wall: [sweets, innerspace],
    base: 3.91,
    top: 11,
    crop: [1, 96, 375, 93, 408, 468, 1, 470],
    glass: [1, 471, 416, 469, 430, 724, 1, 724],
    shopTop: 3.91,
    exposure: 0.9,
  },
]

const paradeBuildings = new Set([campkinsFront.site, ...paradePhotos.map(({ site }) => site)])
export function hasParadeFront(id: string) {
  return paradeBuildings.has(id)
}

const pale = '#d6cabc',
  metal = 'metal:#383535'
function masonry(k: Kit, no: number, w: number, top: number, base: number) {
  const ivory = '#e4dfd1'
  function band(y: number, h: number, tint: string, d = 0.26) {
    k.box(w / 2, y, d / 2 - 0.004, w, h, d, tint)
  }
  function posts(xs: number[], tint: string, width: number) {
    for (const x of xs) {
      k.box(x * w, base * 0.5, 0.132, width, base, 0.188, tint)
      k.box(x * w, 0.163, 0.147, width + 0.043, 0.326, 0.241, tint)
      k.box(x * w, base - 0.172, 0.142, width + 0.071, 0.116, 0.25, tint)
    }
  }
  function sill(u: number, y: number, width: number, tint = ivory) {
    k.box(w * u, y, 0.115, width, 0.066, 0.245, tint)
  }
  const ashlar = 'stone:#b8a999'
  band(top, 0.118, no === 2 || no === 3 ? ivory : ashlar, 0.28)
  band(top - 0.137, 0.099, no === 2 || no === 3 ? '#d1c6b5' : '#94795b', 0.178)
  if (no === 2) {
    // No. 2, shallow shutters on the six sashes and a fanlight pediment.
    paradeDrain(k, w - 0.104, top)
    paradeStack(k, w * 0.85, top)
    for (const x of [0.195, 0.49, 0.785]) {
      for (const [y, h] of [
        [3.882, 2.214],
        [7.134, 1.68],
      ]) {
        sill(x, y, 1.19)
        for (const s of [-1, 1]) {
          const u = x * w + s * 0.822
          k.box(u, y + h / 2, 0.092, 0.477, h, 0.058, '#9baf89')
          for (let i = 1; i < 20; i++) k.box(u, y + (h * i) / 20, 0.121, 0.429, 0.018, 0.018, '#778969')
          for (const side of [-1, 1]) k.box(u + side * 0.221, y + h / 2, 0.129, 0.03, h, 0.03, '#afbf9e')
        }
      }
    }
    // A stone plinth under the sill and a narrow pier between the bays.
    k.box(0.655 * w, 0.287, 0.093, 0.67 * w, 0.575, 0.134, '#d7cbc0')
    k.box(0.621 * w, 0.538, 0.079, 0.114 * w, 1.093, 0.086, '#d9cdbf')
    for (const x of [0.078, 0.325]) {
      k.box(x * w, 1.373, 0.151, 0.187, 2.705, 0.21, ivory)
      k.box(x * w, 2.712, 0.162, 0.263, 0.106, 0.292, ivory)
    }
    const centre = w * 0.2
    k.box(centre, 2.657, 0.18, 2.146, 0.074, 0.307, '#b9ae9e')
    for (const side of [-1, 1]) {
      k.box(centre + side * 0.505, 2.926, 0.171, 1.195, 0.12, 0.321, ivory, 0, 0, -side * 0.49)
      k.box(centre + side * 0.505, 3.009, 0.189, 1.222, 0.037, 0.389, metal, 0, 0, -side * 0.49)
      k.ball(centre + side * 0.13, 1.286, 0.151, 0.039, 0.039, 0.051, 'metal:#a99161')
    }
    for (const x of [0.477, 0.765]) sill(x, 0.741, 1.28)
  } else if (no === 3) {
    // Three levels of ironwork, including the continuous high parapet.
    const dark = '#172024'
    band(9.737, 0.183, ivory, 0.334)
    band(9.55, 0.113, ivory, 0.266)
    for (let u = 0.183; u < w; u += 0.318) k.box(u, 9.624, 0.192, 0.086, 0.124, 0.147, '#d4c7b0')
    for (const u of [0.202, 0.505, 0.802]) {
      balcony(k, u * w, base + 0.032, 1.43)
      balcony(k, u * w, 6.618, 1.37)
      for (const s of [-1, 1])
        k.box(u * w + s * 0.425, 6.024, 0.093, 1.004, 0.118, 0.261, ivory, 0, 0, -s * 0.393)
      k.box(u * w, 5.839, 0.096, 1.862, 0.129, 0.284, ivory)
    }
    for (const h of [9.952, 10.124]) k.box(w / 2, h, 0.267, w, 0.024, 0.02, metal)
    for (let u = 0.082; u < w; u += 0.106) k.box(u, 9.956, 0.267, 0.013, 0.336, 0.015, metal)
    band(3.756, 0.112, dark, 0.366)
    paradeDrain(k, 0.063, top)
  } else if (no === 7) {
    const black = '#242021'
    posts([0.018, 0.407, 0.962], black, 0.173)
    band(3.905, 0.11, black, 0.329)
    band(3.579, 0.543, black, 0.239)
    k.sign(0.234 * w, 3.606, 0.257, w * 0.391, 0.317, 'INDELIBLY CAMBRIDGE', black, '#ead5a4')
    for (const u of [0.018, 0.407, 0.962]) {
      for (const y of [3.297, 3.386, 3.472]) k.box(u * w, y, 0.206, 0.146, 0.027, 0.083, 'metal:#b29861')
    }
    for (const u of [0.265, 0.713]) for (const y of [6.745, 9.222]) sill(u, y, 1.306, '#97836e')
    paradeBlade(k, 0.478 * w, 6.206, 'IC', black, '#e2bd83')
  }
}

function onFacade(k: Kit, { wall: [a, b], site }: Pick<Photo, 'site' | 'wall'>, paint: () => void) {
  rigid(k, buildingLevel(site), () => k.at(a[0], 0, a[1], yawOf(a, b), paint))
}

function details(k: Kit) {
  onFacade(k, campkinsFront, () => campkins(k, length(...campkinsFront.wall)))
  onFacade(k, shoppeFront, () => paradeShoppe(k, length(...shoppeFront.wall)))
  for (const photo of paradePhotos) {
    const { no, top, base, wall } = photo
    const w = length(...wall)
    onFacade(k, photo, () => {
      paradeJoinery(k, no, w)
      const small = no === 4 || no === 5 || no === 6
      if (!small) return masonry(k, no, w, top, base)
      {
        k.box(w / 2, top, 0.04, w + 0.02, 0.118, 0.29, 'stone:#a2998b')
        k.box(w / 2, top - 0.135, 0.016, w, 0.115, 0.17, metal)
        const u = no === 6 ? w - 0.35 : 0.055
        k.cyl(u, top / 2, 0.122, 0.047, 0.053, top, metal, 9)
        for (let y = 0.3; y < top; y += 2.72) k.cyl(u, y, 0.122, 0.069, 0.069, 0.093, metal)
      }
      if (no === 4) {
        // The tall first-floor sashes sit beneath recessed brick lintels.
        // The upper, narrower bays step slightly east in the projection.
        for (const [v, width] of [
          [0.148, 1.155],
          [0.414, 1.18],
          [0.749, 1.267],
        ]) {
          const x = v * w
          k.box(x, 3.89, 0.095, width + 0.095, 0.072, 0.246, pale)
          k.box(x, 6.238, 0.075, width, 0.049, 0.126, '#aa9b88')
          k.box(x, 5.015, 0.073, width, 0.038, 0.093, '#dbd8ce')
          for (const side of [-1, 1]) k.box(x + side * width * 0.5, 5.072, 0.071, 0.034, 2.31, 0.088, pale)
        }
        for (const v of [0.161, 0.419, 0.754]) k.box(w * v, 7.413, 0.079, 1.23, 0.084, 0.23, pale)
        for (const v of [0.175, 0.431, 0.756]) k.box(w * v, 10.607, 0.086, 1.159, 0.079, 0.238, pale)
        k.box(w - 0.08, top / 2, 0.049, 0.16, top, 0.17, metal)
        k.box(w / 2, 10.53, 0.079, w, 0.115, 0.235, metal)
        k.box(w / 2, 3.826, 0.116, w, 0.112, 0.339, metal)
        const post = w * 0.39
        k.rod(post, 4.63, 0.03, post, 4.63, 1.17, 0.024, metal)
        k.rod(post, 5.1, 0.03, post, 4.63, 0.9, 0.021, metal)
        for (const d of [0.48, 1.026]) k.rod(post, 4.64, d, post, 4.38, d, 0.019, metal)
        k.at(post, 4.044, 0.752, Math.PI / 2, () => {
          k.box(0, 0, 0, 0.793, 0.702, 0.064, metal)
          for (const s of [-1, 1])
            k.sign(0, 0, s * 0.035, 0.762, 0.628, 'TEA', '#152130', '#f8d59d', s === 1 ? 0 : Math.PI)
        })
      }
      if (no === 6) {
        for (const v of [0.295, 0.683]) balcony(k, v * w, 3.736, 1.49)
      }
    })
  }
}

export function paradeGeometry(photo: Photo) {
  const { wall, base, top, crop, width = 499, height = 750, glass, aperture, shopTop } = photo
  const p = new Panels(width, height)
  const fringe = photo.no === 7 ? 0.165 : 0
  p.patch(wall, fringe, 1, photo.no === 5 ? 3.55 : base, top, crop, 0.045)
  if (glass && shopTop) {
    const [left, right] = aperture ?? [fringe, 1]
    p.patch(wall, left, right, photo.no === 5 ? 0.46 : 0, shopTop, glass, 0.064)
    if (photo.no === 7) {
      // The left margin is outside the source frame. Carry the same
      // brick courses and displays around to the adjoining party wall.
      p.patch(wall, 0, fringe, base, top, [310, 94, 374, 94, 407, 469, 330, 470], 0.045)
      p.patch(wall, 0, fringe, 0, base, [289, 471, 369, 470, 384, 724, 298, 724], 0.064)
    }
  }
  return p.geometry()
}

function Facade({ photo }: { photo: Photo }) {
  const map = usePhoto('/parade-photo/' + photo.no + '.jpg')
  const geom = useMemo(() => paradeGeometry(photo), [photo])
  const level = buildingLevel(photo.site)
  useProjectionRange(map, geom, level)
  const material = useMemo(() => {
    const mat = new T.MeshStandardMaterial({
      map,
      roughness: 0.77,
      color: new T.Color().setScalar((photo.exposure ?? 0.9) * 1.16),
    })
    mat.onBeforeCompile = (s) => {
      s.uniforms.nightGlow = nightGlow
      s.vertexShader =
        'varying float shopLevel;\n' +
        s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nshopLevel=position.y;')
      s.fragmentShader =
        'varying float shopLevel; uniform float nightGlow;\n' +
        s.fragmentShader
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
        float glassBand = (1.0-smoothstep(2.8,3.2,shopLevel))*smoothstep(.5,.9,shopLevel);
        roughnessFactor=mix(roughnessFactor,.25,glassBand*(1.-smoothstep(.065,.28,diffuseColor.g)));
        `
          )
          .replace(
            '#include <emissivemap_fragment>',
            `
 #include <emissivemap_fragment>
 float shop=(1.-smoothstep(3.4,4.,shopLevel))*smoothstep(.15,.62,shopLevel);
 totalEmissiveRadiance+=nightGlow*shop*(diffuseColor.rgb+.048)*vec3(.88,.581,.34);
 `
          )
    }
    return mat
  }, [map, photo])
  useProjectionCleanup(geom, material)
  if (!map.image) return null
  return <mesh geometry={geom} material={material} position-y={level} receiveShadow />
}

export function ParadePhoto() {
  return (
    <>
      <Model paint={details} />
      {paradePhotos.map((photo) => (
        <Suspense key={photo.no} fallback={null}>
          <Facade photo={photo} />
        </Suspense>
      ))}
    </>
  )
}
