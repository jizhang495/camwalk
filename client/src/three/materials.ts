import * as T from 'three'
import { paintedPanels } from './KingStreetArt'
import { xuMosaic } from './XuPaths'
import { releaseSurfaceWear, shelter, useStreetLevel, wallWear } from './surfaceWear'
import { releaseWeatheredOak, weatheredOak } from './weatheredOak'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import {
  applyPhotoCrop,
  photoCrops,
  photoFallbackURL,
  photoSizes,
  roomExposures,
  skyline,
  textureURL,
} from './textureURL'
import { loadScan } from './scanPreview'
import { aggregateGain, asphaltMean, binder } from './asphalt'
import { applyPointing, bonds, type Bond } from './masonry'
import { blockFinish, mineralFinish } from './mineralFinish'
import { roughRubble } from './roughRubble'
import { streetReflection } from './streetReflection'
import { isTiledRoof, tileMaterial, type TiledRoof } from './regional/roofFinish'
import { firstUpload } from './firstUpload'
import { clearDormantPhotos, progressiveTextures, setPhotoActive, startPreview } from './textureDetail'

// Shared maps stay resident when moving between the two scenes. The renderer
// recreates GPU resources on a context change without downloading them again.
const maps = new Map<string, T.Texture>()

// A loader can upload a projection before its first mesh mounts. Track
// only live uploads, including new ones after a context restore. Texture
// promotion and eviction both dispose the previous allocation.
const uploaded = new Set<T.Texture>()

export function loaderTexture(map: T.Texture) {
  map.onUpdate = () => {
    if (progressiveTextures) uploaded.add(map)
  }
  map.addEventListener('dispose', () => uploaded.delete(map))
  return map
}

// LocalCity waits for these two maps before it paints the first street.
// A hand-shaped tree can borrow the same textures as the instanced grove.
export const barkFiles = ['/vegetation/bark_willow_diff_1k.jpg', '/vegetation/bark_willow_nor_gl_1k.jpg']
export function woodTexture(file: string, map: T.Texture) {
  if (!barkFiles.includes(file)) return loaderTexture(map)
  if (file === barkFiles[0]) map.colorSpace = T.SRGBColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.anisotropy = 4
  map.userData.shared = true
  maps.set(file, map)
  return map
}

// The shadow pass otherwise switches a single depth material between
// plain meshes and coloured instances many times on each street.
export const instanceDepth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })

export function releaseSharedTextures() {
  // Three borrows the last caster’s map, which can outlive its district.
  instanceDepth.map = null
  instanceDepth.dispose()
  clearDormantPhotos()
  releaseSurfaceWear()
  releaseWeatheredOak()
  for (const map of uploaded) map.dispose()
  for (const map of maps.values()) map.dispose()
}

const spans: Record<string, number> = {
  courtBrick: 2,
  libraryBrick: 2,
  stock: 2,
  plaster: 1,
  flint: 1.22,
  rubble: 2.5,
  stone: 3,
  slate: 3,
  pavement: 1.74,
  cobble: 2.15,
  flags: 1,
  setts: 3.45,
  herringbone: 2,
  brick: 3,
  asphalt: 4.04,
  grass: 2,
  pavers: 1.82,
  foliage: 1.2,
  pantile: 3.2,
}
// Only a few districts use these scans, so they load with the first of them.
const late = new Set(['foliage', 'pantile', 'courtBrick', 'libraryBrick'])

export function texture(name: string, kind = 'diff') {
  const key = name + '-' + kind
  let tex = maps.get(key)
  if (!tex) {
    const file = '/materials/' + key + (kind === 'pointing' ? '.webp' : '.jpg')
    tex = loadScan(file, textureURL(file))
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.anisotropy = 8
    if (kind === 'diff') tex.colorSpace = T.SRGBColorSpace
    // All roughness scans are grayscale. Keep just one channel at every mip.
    if (kind === 'rough' || kind === 'pointing') tex.format = T.RedFormat
    if (kind === 'normal') tex.format = T.RGFormat
    tex.userData.shared = true
    tex.repeat.setScalar(1 / spans[name])
    maps.set(key, tex)
  }
  return tex
}

export function gradeMasonry(mat: T.Material, finish: string, instanced: boolean) {
  const mask = texture(finish === 'mixedStock' ? 'stock' : finish, 'pointing')
  applyPointing(mat, finish as Bond, mask, instanced)
}

// Start the opening colours and the smaller distant scans while loading
// sky and trees, before Kit builds the streets.
export function preloadSurfaceColours() {
  // On a constrained connection put the road at the player's feet ahead
  // of distant roofs. The normal and roughness JPEGs can start now too.
  for (const name of ['asphalt', 'flags', 'cobble']) {
    texture(name)
    texture(name, 'normal')
    texture(name, 'rough')
  }
  for (const name of Object.keys(spans)) if (!late.has(name)) texture(name)
  if (progressiveTextures) {
    for (const file of Object.values(skyline)) photo(file)
    // A busy Parade can also start facing south towards Bene’t Street.
    // Warm the two small plates at the corner before the district mounts.
    photo('/benet/corner.jpg')
    photo('/benet/library.jpg')
  }
}

export function configurePhoto(map: T.Texture, file: string, url = textureURL(file)) {
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  const crop = photoCrops[file]
  if (crop && url !== file) applyPhotoCrop(map, crop)
  return map
}

type Usage = 'district' | 'opening' | 'interior'
const local = new WeakMap<T.Texture, Set<T.Texture>>()

// Some elevations can have many priority previews queued long after a
// teleport. One group can serve several components, including reflections.
export function districtPhotos() {
  const photos = new Set<T.Texture>()
  let owners = 0
  return {
    get: (file: string) => cachedPhoto(file, 'district', photos),
    mount() {
      if (++owners === 1) for (const map of photos) setPhotoActive(map, true)
      return () => {
        if (--owners === 0) for (const map of photos) setPhotoActive(map, false)
      }
    },
  }
}

// Share one decode per source across the whole city.
export function photo(file: string, usage: Usage = 'district') {
  return cachedPhoto(file, usage)
}

function cachedPhoto(file: string, usage: Usage, district?: Set<T.Texture>) {
  const cached = maps.get(file)
  if (cached) {
    // A second district or a permanent material also uses this image.
    // It must stay available independently of either component's lifetime.
    const owner = local.get(cached)
    if (owner && owner !== district) {
      owner.delete(cached)
      local.delete(cached)
      setPhotoActive(cached, true)
    }
    return cached
  }
  const map = loadPhoto(file, usage)
  if (district) {
    district.add(map)
    local.set(map, district)
  }
  if (usage === 'interior') map.wrapS = T.RepeatWrapping
  configurePhoto(map, file)
  map.userData.shared = true
  maps.set(file, map)
  return map
}

function loadPhoto(file: string, usage: Usage) {
  let map = new T.Texture()
  if (startPreview(map, file)) return map
  const url = textureURL(file)
  const size = photoSizes[file]
  if (url === file && size && typeof createImageBitmap === 'function') {
    // Standalone tools without Vite's prepared assets still cap GPU usage.
    const loader = new T.ImageBitmapLoader()
    loader.setOptions({
      imageOrientation: 'flipY',
      resizeWidth: size[0],
      resizeHeight: size[1],
      resizeQuality: 'high',
    })
    loader.load(
      file,
      (img) => {
        map.image = img
        map.needsUpdate = true
      },
      undefined,
      () => {
        new T.ImageLoader().load(file, (img) => {
          map.image = img
          map.needsUpdate = true
        })
      }
    )
  } else if (url !== file || file.endsWith('.webp')) {
    // Memorials and north Sidney Street share this texture among several
    // meshes. On a WebP miss, repair the same texture for every user.
    const recover = () => {
      const forget = () => {
        local.get(map)?.delete(map)
        maps.delete(file)
      }
      const fallback = photoFallbackURL(file)
      if (!fallback) return forget()
      new T.ImageLoader().load(
        fallback,
        (image) => {
          map.offset.set(0, 0)
          map.repeat.set(1, 1)
          map.image = image
          map.needsUpdate = true
        },
        undefined,
        forget
      )
    }
    // Nearby streets can be mounted behind the camera. Leave those
    // textures on the CPU until Three actually draws their elevations.
    const prepared = usage === 'district' && url !== file ? undefined : firstUpload(map, url)
    if (prepared) void prepared.catch(recover)
    else map = new T.TextureLoader().load(url, undefined, undefined, recover)
  } else map = new T.TextureLoader().load(url)
  return map
}

// A complete opening occupies one Kit box. Work in metres on its front
// and back, with a solid painted edge on the narrow returns. Keep the
// glazing pattern fixed for a whole bay, varying only the room behind it.
function sash(casement: boolean) {
  const mat = new T.MeshStandardMaterial({ roughness: 0.38, metalness: 0.11, envMapIntensity: 1.15 })
  mat.onBeforeCompile = (shader) => {
    useStreetLevel(shader)
    shader.uniforms.casement = { value: casement }
    shader.uniforms.nightGlow = nightGlow
    const opening = `
      uniform bool casement;
      varying vec2 sashUv, sashSize, sashGrid;
      varying float bulb;
    `
    shader.vertexShader =
      opening +
      shader.vertexShader.replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
        #ifdef USE_INSTANCING
          sashSize=max(vec2(.01),vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz)));
          bulb=fract(52.982*fract(dot(instanceMatrix[3].xyz,vec3(.06711,.00583,.0147))));
        #else
          sashSize=vec2(1.2,1.8);
          bulb=.5;
        #endif
        sashUv=position.xy+.5;
        // Wide college lights have two physical mullions at the thirds.
        // Narrow sashes need only a meeting rail. Retain the short cellar
        // lights and dormers without squeezing four rows into them.
        if (casement) {
          float bays=sashSize.x>=1.4 ? 3. : 2.;
          sashGrid=vec2(bays*max(1.,floor(sashSize.x/(bays*.224)+.5)),max(2.,floor(sashSize.y/.308+.5)));
        } else {
          float columns=sashSize.x<.9 ? 1. : (sashSize.x<1.18 ? 2. : 3.);
          float rows=sashSize.y<.91 ? 1. : (sashSize.y<1.48 || columns<2. ? 2. : 4.);
          sashGrid=vec2(columns,rows);
        }`
      )
    shader.fragmentShader =
      opening +
      'uniform float nightGlow;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        vec2 pitch=sashSize/sashGrid;
        vec2 pixel=max(vec2(.0001),fwidth(sashUv)*sashSize);
        vec2 frame=min(sashUv,1.-sashUv)*sashSize;
        vec2 paneUv=sashUv*sashGrid;
        vec2 distanceToBar=abs(fract(paneUv+.5)-.5)*pitch;
        // Box-filter even very fine bars, then blend to their mean coverage
        // as each pane approaches a pixel. A dark room stays dark at range.
        float bar=casement ? .012 : .021;
        vec2 bars=min(clamp((.5*bar-distanceToBar)/pixel+.5,0.,1.),bar/pixel);
        vec2 blur=smoothstep(.24,.76,pixel/pitch);
        bars=mix(bars,bar/pitch,blur);
        float stile=casement ? .038 : .046;
        vec2 wood=max(bars,clamp((stile-frame)/pixel+.5,0.,1.));
        if (!casement && sashGrid.y>1.) {
          float rail=abs(sashUv.y-.5)*sashSize.y;
          wood.y=max(wood.y,clamp((.028-rail)/pixel.y+.5,0.,min(1.,.056/pixel.y)));
        }
        float pane=(1.-wood.x)*(1.-wood.y);
        float detail=1.-max(blur.x,blur.y);
        float light=fract(bulb+dot(floor(paneUv),vec2(.371,.613)));
        vec3 room=vec3(.067,.073,.079)*(.5+.65*bulb+.48*sashUv.y);
        // A pair of curtains drawn back by different amounts. Fade the
        // folds before they flicker in the long view down the terrace.
        float draw=.09+.46*fract(bulb*17.);
        float shift=.18*(fract(bulb*7.)-.5);
        float curtain=smoothstep(draw-.02,draw+.04,abs(sashUv.x-.5+shift));
        float fold=1.+.21*sin(69.*sashUv.x*sashSize.x)*(1.-smoothstep(.014,.049,pixel.x));
        room=mix(room,vec3(.39,.356,.304)*fold,curtain*(casement ? .16 : .78));
        room*=.66+.34*smoothstep(stile,stile+.073,min(frame.x,frame.y));
        vec3 joinery=casement ? vec3(.32,.302,.267) : vec3(.65,.628,.582);
        diffuseColor.rgb*=mix(joinery,room,pane);
        roughnessFactor=mix(.7,roughnessFactor,pane);
        metalnessFactor*=pane;
        ${windowReflection}
        // At a grazing angle the opposite terrace dominates dark interiors.
        // Modulate the same probe sample gently across individual panes.
        float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
        float reflection=(.74+1.14*grazing*grazing)*(1.+.23*detail*(light-.5));
        totalEmissiveRadiance+=pane*skyReflection*reflection;
        float glow=step(.63,fract(bulb*13.))*pane*(1.-.68*curtain)*(.39+.61*sashUv.y)*(.39+.53*bulb);
        totalEmissiveRadiance+=nightGlow*vec3(1.,.36+bulb*.23,.145)*glow;`
      )
  }
  return mat
}

// Look through a shared plate-glass shopfront into a photographed interior.
// Project from the viewer through the pane to a plane behind it, so the
// furniture shifts behind the physical mullions as the player walks past.
export const rooms: ReadonlyMap<string, string> = new Map([
  ['cafeWindow', '/materials/comfy_cafe.jpg'],
  ['shopWindow', '/materials/decor_shop.jpg'],
  ['phoneWindow', '/materials/phone_shop.jpg'],
  ['restaurantWindow', '/materials/warm_restaurant.hdr'],
  ['retailWindow', '/materials/gear_store.hdr'],
])
function hdrInterior(file: string) {
  const cached = maps.get(file)
  if (cached) return cached
  const tex = new RGBELoader().load(file)
  tex.wrapS = T.RepeatWrapping
  tex.generateMipmaps = true
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.anisotropy = 4
  tex.userData.shared = true
  maps.set(file, tex)
  return tex
}
function shopInterior(file: string) {
  // Prepared backdrops already include the fixed exposure. Keep the glass
  // reflection, parallax and day/night tint live in both paths.
  const exposure = textureURL(file) === file ? (roomExposures[file] ?? 0) : 0
  const map = exposure ? hdrInterior(file) : photo(file, 'interior')
  const mat = new T.MeshStandardMaterial({ map, roughness: 0.26, metalness: 0.13, envMapIntensity: 1.08 })
  mat.onBeforeCompile = (shader) => {
    useStreetLevel(shader)
    shader.uniforms.nightGlow = nightGlow
    shader.uniforms.roomExposure = { value: exposure }
    shader.vertexShader =
      'varying vec3 roomRay;varying float section;\n' +
      shader.vertexShader.replace(
        '#include <uv_vertex>',
        `
      #include <uv_vertex>
      vec3 center=instanceMatrix[3].xyz;
      vec3 lateral=normalize(instanceMatrix[0].xyz);
      vec3 front=normalize(instanceMatrix[2].xyz);
      vec3 pos=(instanceMatrix*vec4(position,1.)).xyz;
      vec3 through=normalize(pos-cameraPosition);
      vec2 panel=vec2(dot(pos-center,lateral),pos.y-center.y);
      vec2 ray=vec2(dot(through,lateral),through.y);
      roomRay=vec3(panel+1.36*ray,2.75);
      section=fract(dot(center.xz,vec2(8.568,3.561)));
    `
      )
    shader.fragmentShader =
      'varying vec3 roomRay; varying float section; uniform float nightGlow,roomExposure;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      vec3 dir=normalize(roomRay);
      vec2 st=vec2(section+atan(dir.x,dir.z)/6.283185,.48+asin(dir.y)/3.14159);
      // Previews inherit the symmetric crop. Original 2:1 panoramas
      // keep the same coordinates on retry and in standalone tools.
      vec2 roomSize=vec2(textureSize(map,0));
      st.y=.5+(st.y-.5)*(.5*roomSize.x/roomSize.y);
      vec4 room=texture2D(map,st);
      if(roomExposure>0.) {
        vec3 radiance=room.rgb*roomExposure;
        room.rgb=radiance/(.82+radiance);
      }
      // The recessed display is lit separately from the street. Preserve
      // each shop's individual glazing tint, even on the emissive pass.
      totalEmissiveRadiance+=room.rgb*mix(diffuseColor.rgb,vec3(1.),.22)*(.58+nightGlow*.94);
      diffuseColor*=room*.43;
    `
      )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
       ${windowReflection}
       totalEmissiveRadiance+=skyReflection*(.52+.6*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.));`
    )
  }
  return mat
}
export const riverTime = { value: 0 }
export const nightGlow = { value: 0 }
export const wetness = { value: 0 }
export const probeScale = { value: 1 }
// The dark interior colour should not tint the reflection from the outside
// surface. Reuse the Cambridge HDR probe and soften its brightest highlights.
const windowReflection = `
  #ifdef ENVMAP_TYPE_CUBE_UV
    // The probe was shot in a wide court. Remap its skyline to the taller
    // elevation angle of the opposite terraces in the narrow shopping lanes.
    vec3 trueRay=inverseTransformDirection(reflect(-normalize(vViewPosition), normal),viewMatrix);
    vec3 glassPos=cameraPosition-vViewPosition*mat3(viewMatrix);
    float lane=1.-smoothstep(5.,11.,aboveStreet);
    vec3 glassRay=trueRay;
    glassRay.y*=mix(.86,.49,lane);
    vec3 reflected=textureCubeUV(envMap,envMapRotation*normalize(glassRay),.045).rgb*envMapIntensity;
    vec3 skyReflection=.275*reflected/(1.+.57*reflected);
  #else
    vec3 skyReflection=vec3(0.);
  #endif
`
function exteriorGlass(street = false) {
  const mat = new T.MeshStandardMaterial({ metalness: 0.24, roughness: 0.155, envMapIntensity: 1.13 })
  mat.onBeforeCompile = (shader) => {
    useStreetLevel(shader)
    // Choose the blind once per pane. A world-space cell edge must
    // never cut a blind in half when looking through a window at zoom.
    const choice = 'varying float blind;\nvarying vec2 vStreetWindow;\n'
    shader.vertexShader =
      choice +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
      vStreetWindow=uv;
      #ifdef USE_INSTANCING
        vec3 paneOrigin=(modelMatrix*instanceMatrix[3]).xyz;
        blind=step(.48,fract(floor(paneOrigin.y*.302)*.723+
                       floor((paneOrigin.x+paneOrigin.z)*.12)*.614));
      #else
        blind=0.;
      #endif`
      )
    shader.uniforms.probeScale = probeScale
    // The same program serves ordinary glass and lights with a measured facing wall.
    shader.uniforms.streetWindow = { value: street }
    shader.fragmentShader =
      choice + 'uniform float probeScale;\nuniform bool streetWindow;\n' + shader.fragmentShader
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      ${windowReflection}
      #ifdef ENVMAP_TYPE_CUBE_UV
        if (streetWindow) {
          ${streetReflection}
        }
        float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        float wall=1.-smoothstep(.1,.42,abs(inverseTransformDirection(normal,viewMatrix).y));
        float lintel=fract(glassPos.y*.302);
        float stop=1.-smoothstep(.004,.009,fwidth(glassPos.y)*.22);
        // Keep repeated slats horizontal across a sloping frontage.
        float upperPane=wall*blind*smoothstep(3.66,4.44,aboveStreet);
        float slat=.49+.51*smoothstep(.19,.67,fract(glassPos.y*18.));
        // Recessed Venetian blinds, fading out before they alias.
        float curtain=upperPane*(.23+.57*smoothstep(.16,.66,lintel));
        diffuseColor.rgb*=1.-.49*curtain;
        // The blinds follow the weather. Only sampled reflections need HDR decoding.
        totalEmissiveRadiance+=curtain*vec3(.115,.098,.079)*mix(.71,slat,stop)*(envMapIntensity/probeScale);
        totalEmissiveRadiance+=skyReflection*(.87+edge*1.7);
      #endif`
    )
  }
  return mat
}
// Occupied rooms use the ordinary glass shader, including the sky reflection.
// The standard emissive uniform follows the sky even for already loaded panes.
function lamplitGlass() {
  const mat = exteriorGlass()
  mat.emissive.setRGB(0.34, 0.16, 0.055)
  mat.emissiveIntensity = 0
  mat.onBeforeRender = () => {
    mat.emissiveIntensity = nightGlow.value
  }
  return mat
}
function leadedGlass() {
  const mat = new T.MeshStandardMaterial({ metalness: 0.54, roughness: 0.23, envMapIntensity: 1.47 })
  mat.onBeforeCompile = (shader) => {
    useStreetLevel(shader)
    shader.uniforms.nightGlow = nightGlow
    shader.fragmentShader =
      'uniform float nightGlow;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
      #include <emissivemap_fragment>
      vec3 world=(vec4(-vViewPosition,1.)*viewMatrix).xyz+cameraPosition;
      vec2 p=vec2((world.x+world.z)*5.15,world.y*3.84);
      vec2 diagonal=vec2(p.x+p.y,p.x-p.y);
      vec2 grid=abs(fract(diagonal)-.5);
      vec2 fw=fwidth(diagonal);
      vec2 lead=1.-smoothstep(.42-.5*fw,.51+.5*fw,grid);
      float pattern=mix(lead.x*lead.y,.84,smoothstep(.18,1.,fw.x+fw.y));
      float grain=fract(52.982*fract(dot(floor(diagonal),vec2(.06711,.00583))));
      vec3 jewel=mix(vec3(.22,.40,.81),vec3(.94,.32,.105),smoothstep(.2,.8,grain));
      vec3 glass=mix(vec3(.68,.53,.26),jewel,abs(sin(p.y*.25)*cos(p.x*.46)));
      ${windowReflection}
      totalEmissiveRadiance+=skyReflection*pattern*(.41+.42*grain);
      totalEmissiveRadiance+=nightGlow*glass*(.12+.53*grain)*pattern;
      diffuseColor.rgb*=pattern*(.78+grain*.48);
    `
      )
  }
  return mat
}
// A shallow drift at the foot of the timber rail on the Backs. Draw a
// single cutout for the whole strip so individual leaves cost no draws.
function leafLitter() {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = 192
  const ctx = canvas.getContext('2d')!
  let seed = 44127
  const next = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const ochre = ['#665035', '#9b702d', '#ab863d', '#bca25c', '#948449', '#897746', '#574a2f']
  for (let i = 0; i < 1170; i++) {
    const u = next() * canvas.width
    const drift = Math.sin(u * 0.017) + Math.sin(u * 0.039)
    if (next() > 0.66 + 0.25 * drift) continue
    const size = 3 + next() * 9
    ctx.save()
    ctx.translate(u, 7 + Math.pow(next(), 2.55) * (142 + 18 * drift))
    ctx.rotate(next() * 6.283)
    ctx.scale(size, size * (0.42 + 0.45 * next()))
    ctx.beginPath()
    ctx.moveTo(-1, 0)
    ctx.lineTo(-0.67, -0.41)
    ctx.lineTo(-0.13, -0.39)
    ctx.lineTo(0.4, -0.72)
    ctx.lineTo(0.34, -0.26)
    ctx.lineTo(0.99, 0.05)
    ctx.lineTo(0.17, 0.23)
    ctx.lineTo(-0.14, 0.62)
    ctx.lineTo(-0.64, 0.35)
    ctx.closePath()
    ctx.fillStyle = ochre[Math.floor(next() * ochre.length)]
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(-1.42, 0)
    ctx.lineTo(0.65, 0.01)
    ctx.strokeStyle = '#503b24'
    ctx.lineWidth = 0.109
    ctx.stroke()
    ctx.restore()
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = T.RepeatWrapping
  map.anisotropy = 4
  return new T.MeshStandardMaterial({ map, roughness: 0.99, alphaTest: 0.37 })
}
// A garden fence has some twelve thousand boards in one street. Draw them on
// one sheet to each side: upright boards which weather in three shades, with
// the dark board behind the joints between them.
export const fenceBoards = 12
function boardedFence() {
  const cached = maps.get('fence')
  if (cached) return cached
  const wide = 32,
    data = new Uint8Array(fenceBoards * wide * 4).fill(255)
  for (let i = 0; i < fenceBoards; i++) {
    const shade = i % 2 ? [1, 0.94, 1.04][(i * 5 + (i >> 2)) % 3] : 0.82
    // A board overlaps the joint after it by a finger's width.
    const from = i * wide + (i % 2 ? 0 : 2)
    for (let u = from; u < (i + 1) * wide + (i % 2 ? 2 : 0); u++) {
      const at = (u % (fenceBoards * wide)) * 4
      data.fill(Math.round((255 * shade) / fenceLight), at, at + 3)
    }
  }
  const map = new T.DataTexture(data, fenceBoards * wide, 1)
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 8
  map.userData.shared = true
  map.needsUpdate = true
  maps.set('fence', map)
  return map
}
/** The tint of a fence is that of its lightest boards. */
export const fenceLight = 1.04
// Two fans of blades side by side: fine grass, then stems with flower spikes.
// Plain pixels are enough for a small clump, and the tint gives the colour.
function bladeFans() {
  const cached = maps.get('blades')
  if (cached) return cached
  const size = 256,
    data = new Uint8Array(size * size * 4).fill(205)
  for (let i = 3; i < data.length; i += 4) data[i] = 0
  for (let i = 0; i < 48; i++) {
    const spike = i >= 28,
      n = spike ? i - 28 : i,
      // Steps of the golden section keep the blades from bunching.
      turn = ((n * 0.618) % 1) - 0.5,
      tall = size * (0.62 + 0.36 * ((n * 0.377) % 1)),
      foot = (spike ? 192 : 64) + turn * 14
    for (let y = 0; y < tall; y++) {
      const t = y / tall,
        head = spike && t > 0.7,
        x = foot + turn * (spike ? 78 : 104) * t ** 1.4,
        half = head ? 2.1 + 0.7 * Math.sin(y * 0.8) : spike ? 0.8 : 2 * (1 - t) ** 0.6,
        bright = spike && !head ? 130 : 175 + 80 * ((n * 0.71) % 1)
      for (let u = Math.round(x - half); u <= x + half; u++) {
        const at = (y * size + u) * 4
        data.fill(bright, at, at + 3)
        data[at + 3] = 255
      }
    }
  }
  const map = new T.DataTexture(data, size, size)
  map.colorSpace = T.SRGBColorSpace
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  map.userData.shared = true
  map.needsUpdate = true
  maps.set('blades', map)
  return map
}
// Three reads green for packed ORM textures. These individual scans use R8.
// Leave Three's shared chunks and all other materials unchanged.
const scanRoughness = T.ShaderChunk.roughnessmap_fragment.replace('texelRoughness.g', 'texelRoughness.r')
// Tangent normals point out of the surface. Keep XY in RG8 and recover
// positive Z from the filtered pair before applying the finish's strength.
const scanNormals = T.ShaderChunk.normal_fragment_maps.replace(
  'mapN.xy *= normalScale;',
  'mapN.z = sqrt(max(0., 1. - dot(mapN.xy, mapN.xy))); mapN.xy *= normalScale;'
)
function useScanChannels(shader: { fragmentShader: string }) {
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <roughnessmap_fragment>', scanRoughness)
    .replace('#include <normal_fragment_maps>', scanNormals)
}

class ScanMaterial extends T.MeshStandardMaterial {
  override onBeforeCompile: T.Material['onBeforeCompile'] = useScanChannels

  // Three normally drops shader hooks on clone, which would read a zero
  // green channel. Keep the matching surface program along with these maps.
  override copy(source: T.MeshStandardMaterial) {
    super.copy(source)
    this.onBeforeCompile = source.onBeforeCompile
    this.customProgramCacheKey = source.customProgramCacheKey
    return this
  }
}

function tiledRoof(name: TiledRoof, placeholder?: T.Texture) {
  return tileMaterial(
    name,
    new ScanMaterial({
      map: placeholder ?? texture('asphalt'),
      normalMap: placeholder ?? texture('asphalt', 'normal'),
      roughnessMap: placeholder ?? texture('asphalt', 'rough'),
    })
  )
}

// Track the compatible hook itself. A custom finish or a second lighting
// pass replaces it, while an unmodified clone keeps the same behaviour.
const vertexLightHooks = new WeakSet([T.MeshStandardMaterial.prototype.onBeforeCompile])
export function acceptsVertexLight(mat: T.MeshStandardMaterial) {
  return vertexLightHooks.has(mat.onBeforeCompile)
}

export function surface(name: string, instanced = false): T.Material {
  if (isTiledRoof(name)) return tiledRoof(name)
  if (name === 'weatheredOak' && !instanced) return weatheredOak()
  if (name === 'bark') {
    const colour = maps.get(barkFiles[0])
    // The loader's single brown fallback texel is for the instanced trees.
    const map = colour?.image?.width === 1 ? null : colour
    const normalMap = maps.get(barkFiles[1])
    const material = new T.MeshStandardMaterial({
      map: map ?? null,
      normalMap: normalMap ?? null,
      normalScale: new T.Vector2(0.7, 0.7),
      roughness: 0.91,
    })
    // The tint describes the finished bark. Divide out the scan's linear
    // mean. An offline export without the grove keeps the painted colour.
    if (map) material.color.setRGB(17.83, 26.52, 40.4)
    return material
  }
  if (name === 'pitt')
    return new T.MeshStandardMaterial({ map: photo('/memorials/pitt.jpg'), roughness: 0.68, metalness: 0.16 })
  if (name === 'marlowe' || name === 'hitcham')
    return new T.MeshStandardMaterial({ map: photo('/memorials/' + name + '.jpg'), roughness: 0.83 })
  if (name === 'xuLeaves')
    return new T.MeshStandardMaterial({
      map: photo('/vegetation/vegetation_tree_branch_30.png'),
      alphaTest: 0.44,
      roughness: 0.87,
    })
  if (name === 'blades')
    return new T.MeshStandardMaterial({ map: bladeFans(), roughness: 0.94, alphaTest: 0.32 })
  if (name === 'fence')
    return new T.MeshStandardMaterial({ map: boardedFence(), roughness: 0.86, metalness: 0.025 })
  if (name === 'xuMosaic') return xuMosaic()
  if (name === 'xuGravel') {
    const grit = surface('aggregate') as T.MeshStandardMaterial
    grit.color.setRGB(2.38, 2.12, 1.94)
    return grit
  }
  if (name === 'kingArt') return paintedPanels()
  if (name === 'litter') return leafLitter()
  if (name === 'graniteFan') {
    // Segmental arcs on Senate House Hill. Lay the sett scan on a single
    // grid through both bends and the triangular forecourt. Use the same
    // curved coordinates for joints, relief and reflected light.
    const m = surface('setts') as T.MeshStandardMaterial
    m.color.setRGB(1.04, 1.14, 1.46)
    m.normalScale.setScalar(0.85)
    const finish = m.onBeforeCompile
    m.onBeforeCompile = (shader, gl) => {
      finish(shader, gl)
      shader.uniforms.grit = { value: texture('asphalt') }
      shader.fragmentShader =
        'uniform sampler2D grit;\n' +
        shader.fragmentShader.replace(
          '#include <map_fragment>',
          `
        vec2 plaza=(vec4(-vViewPosition,1.)*viewMatrix).xz+cameraPosition.xz;
        vec2 run=mat2(.994,.106,-.106,.994)*plaza;
        float offset=mod(run.x+.91,1.82)-.91;
        float curve=sqrt(1.94-offset*offset)-1.394;
        float chips=texture2D(grit,plaza*.55).g;
        vec2 fanUV=(run+vec2(0.,curve)+vec2(.013,-.016)*(chips-.24))/2.98;
        #define vMapUv fanUV
        #define vRoughnessMapUv fanUV
        #define vNormalMapUv fanUV
        #include <map_fragment>
        diffuseColor.rgb*=clamp(.61+1.45*chips,.51,1.43);
      `
        )
    }
    m.customProgramCacheKey = () => name
    return m
  }
  // Brindle blocks in the traffic lane get a darker wheel track either side
  // of the crown. The pale sawn / riven York stone is laid across the paths.
  // Use the shared PBR maps with a second, independent scale of surface dirt.
  if (name === 'brindle' || name === 'york' || name === 'wornFlags') {
    const traffic = name === 'brindle'
    const m = surface(traffic ? 'herringbone' : 'flags') as T.MeshStandardMaterial
    const finish = m.onBeforeCompile
    m.normalScale.setScalar(traffic ? 0.43 : 0.34)
    m.onBeforeCompile = (shader, gl) => {
      finish(shader, gl)
      shader.uniforms.fines = { value: texture('asphalt') }
      if (!traffic) shader.fragmentShader = '#define YORKSTONE\n' + shader.fragmentShader
      if (name === 'wornFlags') shader.fragmentShader = '#define WORN_FLAGS\n' + shader.fragmentShader
      shader.fragmentShader =
        'uniform sampler2D fines;\n' +
        shader.fragmentShader.replace(
          '#include <metalnessmap_fragment>',
          `#include <metalnessmap_fragment>
        float rub=texture2D(fines,spot*.29).g;
        float wash=texture2D(fines,spot*.064).g;
        diffuseColor.rgb*=clamp(.59+rub*1.1+wash*.65,.69,1.3);
        ${
          traffic
            ? `
        float track = 1.-smoothstep(.05,.37,abs(abs(vMapUv.x*2.)-.86+wash*.13));
        diffuseColor.rgb*=vec3(1.03,1.,1.02)*(1.-track*.22);
        roughnessFactor=mix(roughnessFactor,.72,.57*(1.-wetness));`
            : `
        diffuseColor.rgb*=mix(vec3(.85,.87,.94),vec3(1.12,1.05,.91),smoothstep(.08,.32,wash));`
        }
        `
        )
    }
    m.customProgramCacheKey = () => name
    return m
  }
  if (name === 'caius')
    return new T.MeshStandardMaterial({
      map: photo(skyline.caius),
      roughness: 0.81,
      color: new T.Color().setScalar(0.86),
    })
  if (name === 'senate')
    return new T.MeshStandardMaterial({
      map: photo(skyline.senate),
      roughness: 0.78,
      color: new T.Color().setScalar(0.91),
    })
  const room = rooms.get(name)
  if (room) return shopInterior(room)
  // A thin outer pane over physical displays. Reflect the environment
  // more strongly at grazing angles without writing over the opaque room.
  if (name === 'plateGlass') {
    const pane = new T.MeshStandardMaterial({
      transparent: true,
      depthWrite: false,
      roughness: 0.109,
      metalness: 0.27,
      envMapIntensity: 1.42,
    })
    pane.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `float edgeReflection = pow(1.0-abs(dot(normal,normalize(vViewPosition))),3.);
         diffuseColor.a = .115 + .52*edgeReflection;
         #include <opaque_fragment>`
      )
    }
    return pane
  }
  if (name === 'leaded') return leadedGlass()
  if (name === 'sash' || name === 'lattice') return sash(name === 'lattice')
  if (name === 'water') {
    const mat = new T.MeshStandardMaterial({ metalness: 0.68, roughness: 0.19, envMapIntensity: 1.4 })
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.riverTime = riverTime
      shader.fragmentShader =
        'uniform float riverTime;\n' +
        shader.fragmentShader.replace(
          '#include <normal_fragment_maps>',
          `
       vec2 pt=(vec4(-vViewPosition,1.)*viewMatrix).xz+cameraPosition.xz;
       float chop=sin(13.*pt.x+2.*sin(pt.y*4.+riverTime)+riverTime*1.4);
       float ripples=sin(6.*pt.x-18.*pt.y+chop*.66+riverTime);
       normal=normalize(normal+mat3(viewMatrix)*vec3(.012*chop,.0,.014*ripples));
      `
        )
    }
    return mat
  }
  if (name === 'grate' || name === 'perforated') {
    const m = new T.MeshStandardMaterial({ metalness: 0.55, roughness: 0.66 })
    m.customProgramCacheKey = () => name
    m.onBeforeCompile = (s) => {
      s.vertexShader =
        'varying vec2 channel;\n' +
        s.vertexShader.replace(
          '#include <uv_vertex>',
          `#include <uv_vertex>
        channel=uv;`
        )
      s.fragmentShader =
        'varying vec2 channel;\n' +
        s.fragmentShader.replace(
          '#include <color_fragment>',
          name === 'perforated'
            ? `#include <color_fragment>
        vec2 cell=channel*vec2(19.,23.);
        float blur=clamp(length(fwidth(cell))*.45,.01,.45);
        float aperture=smoothstep(.228-blur,.228+blur,length(fract(cell)-.5));
        diffuseColor.rgb*=mix(.064,1.,aperture);
        `
            : `#include <color_fragment>
        float run=channel.y*19.+channel.x*7.;
        float pitch=fwidth(run);
        float blur=clamp(pitch*.53,.01,.55);
        float slots=smoothstep(.208-blur,.208+blur,abs(fract(run)-.5));
        // As the slots become subpixel, retain the mean lit fraction 1 - 2 * .208.
        slots=mix(slots,.584,smoothstep(.34,.65,pitch));
        diffuseColor.rgb*=mix(.155,1.,slots);`
        )
    }
    return m
  }
  if (name === 'light') return new T.MeshBasicMaterial({ toneMapped: false })
  if (name === 'glass' || name === 'streetWindow') return exteriorGlass(name === 'streetWindow')
  if (name === 'lamplitGlass') return lamplitGlass()
  if (name === 'metal') return new T.MeshStandardMaterial({ metalness: 0.66, roughness: 0.46 })
  if (name === 'enamel') {
    // Reflected sky over red paint, with a little of the cast texture
    // showing through the finish. Reuse the fine grain of a resident scan.
    return new ScanMaterial({
      metalness: 0.095,
      roughness: 0.46,
      roughnessMap: texture('stone', 'rough'),
      normalMap: texture('stone', 'normal'),
      normalScale: new T.Vector2(0.11, 0.11),
      envMapIntensity: 1.05,
    })
  }
  if (name === 'marking' || name === 'aggregate' || name === 'looseGravel' || name === 'tactile') {
    const mat = surface('asphalt') as T.MeshStandardMaterial
    const paint = name === 'marking'
    mat.color.setScalar(paint ? 1.08 : aggregateGain)
    if (name === 'looseGravel') mat.normalScale.setScalar(1)
    const compile = mat.onBeforeCompile
    mat.onBeforeCompile = (s, gl) => {
      compile(s, gl)
      s.fragmentShader = s.fragmentShader.replace(
        '#include <map_fragment>',
        paint
          ? `
        // Treat the paired lines independently. Tiny exposed grains sit
        // inside larger scars along the road, in continuous world metres.
        vec2 markPos=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;
        vec3 chips=texture2D(map, markPos*2.43).rgb;
        vec3 wornPaint=texture2D(map,mat2(.343,.18,-.18,.343)*markPos).rgb;
        float paintCover=smoothstep(.132,.29,chips.r*.59+wornPaint.g*.41);
        diffuseColor.rgb=mix(wornPaint*.42,diffuseColor.rgb,.2+.78*paintCover);
      `
          : `
        vec3 grain=texture2D(map,vMapUv*1.63).rgb;
        vec3 variation=texture2D(map,mat2(.263,-.138,.138,.263)*vMapUv).rgb;
        // Loose chips have stronger edges than compacted aggregate. Keep
        // the broad wear and let the filtered grain settle to its mean.
        if (looseGravel) {
          const vec3 mean=vec3(${asphaltMean.join(',')});
          grain=clamp(mean+1.95*(grain-mean),.045,.58);
        }
        diffuseColor.rgb*=mix(grain,variation,.285);
      `
      )
      if (!paint) {
        // Use the warm aggregate program at crossings. A separate shader
        // used to block the walk on the first visible tactile slab.
        s.uniforms.tactilePaving = { value: name === 'tactile' }
        s.uniforms.looseGravel = { value: name === 'looseGravel' }
        s.fragmentShader =
          'uniform bool tactilePaving, looseGravel;\n' +
          s.fragmentShader.replace(
            '#include <metalnessmap_fragment>',
            `
          #include <metalnessmap_fragment>
          if (tactilePaving) {
            vec2 tile=vMapUv*4.04*6.;
            vec2 bump=fract(tile)-.5;
            float blister=1.-smoothstep(.135,.202,length(bump));
            float resolved=1.-smoothstep(.07,.57,fwidth(tile.x)+fwidth(tile.y));
            diffuseColor.rgb*=1.+blister*resolved*(.22-3.26*(bump.x+bump.y));
          }
          `
          )
      }
    }
    mat.customProgramCacheKey = () => (paint ? 'marking' : 'aggregate')
    return mat
  }
  return scanSurface(name, instanced)
}

// The glazing on Bene’t Street joins the first view from Silver Street.
// Keep one compiled variant available without reserving any real image.
export function shopGlass(map: T.Texture) {
  const mat = new T.MeshStandardMaterial({ map })
  mat.onBeforeCompile = (s) => {
    s.uniforms.nightGlow = nightGlow
    s.vertexShader =
      'attribute float localY; varying float elevation;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nelevation=localY;')
    s.fragmentShader =
      'varying float elevation; uniform float nightGlow;\n' +
      s.fragmentShader
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
 float glass=(1.-smoothstep(.05,.23,sampledDiffuseColor.g))*smoothstep(.35,.8,elevation)*(1.-smoothstep(2.9,3.7,elevation));
 roughnessFactor=mix(roughnessFactor,.23,glass);`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
 totalEmissiveRadiance+=nightGlow*glass*(diffuseColor.rgb+.054)*vec3(.95,.568,.264);`
        )
  }
  return mat
}

// Shader preparation happens before uploads start. Match the real scan's
// slots and shader hooks without issuing or caching any texture request.
export function flintProgram(placeholder: T.Texture) {
  return scanSurface('flint', true, placeholder)
}

// A wall assembled from instanced boxes uses metre UVs and street-level
// shading. Its program differs from a merged gable with the same mortar.
export function pointedWallProgram(placeholder: T.Texture, instanced: boolean) {
  const wall = scanSurface('stock', instanced, placeholder)
  applyPointing(wall, 'stock', placeholder, instanced)
  return wall
}

// A roof or a pointed gable can be the first non-instanced use of these
// programs several seconds into a walk. Match Kit's merged face batches.
export function streetFacePrograms(placeholder: T.Texture) {
  const faces = [pointedWallProgram(placeholder, false), tiledRoof('plainClay', placeholder)]
  for (const mat of faces) {
    mat.vertexColors = true
    mat.side = T.DoubleSide
  }
  return faces
}

const reliefOnly: Record<string, { family: string; strength: number }> = {
  paintedStock: { family: 'stock', strength: 0.64 },
  render: { family: 'plaster', strength: 0.32 },
  honedStone: { family: 'plaster', strength: 0.19 },
  tooledStone: { family: 'plaster', strength: 0.5 },
  castConcrete: { family: 'asphalt', strength: 0.45 },
  concreteBlock: { family: 'asphalt', strength: 0.45 },
  ribbedMetal: { family: 'asphalt', strength: 0.074 },
}

function scanSurface(name: string, instanced: boolean, placeholder?: T.Texture) {
  // The firing differences are applied with the pointing. All four maps
  // and their physical repeat are identical to ordinary Flemish stock.
  if (name === 'mixedStock') name = 'stock'
  const broken = name === 'roughRubble'
  if (broken) name = 'rubble'
  const greenSetts = name === 'greenSetts'
  if (greenSetts) name = 'setts'
  // Painted finishes take their whole colour from the painter. Keep
  // the physical scale of the borrowed relief and its roughness map.
  // The source family must not select the road or stained plaster shader.
  const relief = reliefOnly[name]
  const family = name === 'portland' ? 'stone' : (relief?.family ?? name)
  if (!spans[family]) return new T.MeshStandardMaterial({ roughness: 0.86, metalness: 0.025 })
  const mat = new ScanMaterial({
    map: relief ? null : (placeholder ?? texture(family)),
    normalMap: placeholder ?? texture(family, 'normal'),
    roughnessMap: placeholder ?? texture(family, 'rough'),
    roughness: name === 'paintedStock' ? 0.94 : 0.96,
    normalScale: new T.Vector2().setScalar(relief?.strength ?? 0.72),
    envMapIntensity: 0.84,
  })
  if (name === 'pavers') mat.color.setRGB(2.04, 2.44, 2.89)
  if (name === 'portland') mat.color.setRGB(1.65, 1.92, 2.42)
  if (name === 'ribbedMetal') {
    mat.roughness = 0.63
    mat.metalness = 0.085
  }
  if (name === 'herringbone') {
    mat.color.setRGB(1.38, 1.32, 1.45)
    mat.normalScale.setScalar(0.62)
  }
  if (name === 'flags') {
    mat.color.setRGB(2.24, 2.21, 2.26)
    mat.normalScale.setScalar(0.57)
  }
  if (name === 'stock') mat.color.setRGB(0.92, 1.03, 1.19)
  if (name === 'asphalt') mat.color.fromArray(binder)
  if (name === 'honedStone') mat.roughness = 0.84
  if (name === 'foliage') mat.normalScale.setScalar(0.6)
  // The painters shape the larger rolls of a pantiled roof.
  if (name === 'pantile') mat.normalScale.setScalar(0.45)
  if (name === 'rubble') mat.color.setRGB(2.27, 2.45, 2.81)
  if (name === 'plaster') {
    mat.color.setRGB(1.84, 1.96, 2.1)
    mat.normalScale.setScalar(0.34)
  }
  if (name === 'flint') {
    // Dark, rough nodules set into lighter lime mortar. Preserve relief
    // while reducing the strong orange cast of the source wall.
    mat.normalScale.setScalar(0.56)
    mat.color.setRGB(1.45, 1.59, 1.71)
  }
  if (['pavement', 'cobble', 'asphalt', 'pavers', 'herringbone', 'setts', 'flags'].includes(name)) {
    // Other stones differ only in maps and material uniforms. Reuse the
    // same program for their wear, shelter and rain calculations.
    mat.customProgramCacheKey = () =>
      greenSetts ? 'green-street-granite' : name === 'asphalt' || name === 'flags' ? 'paving-' + name : 'paving'
    mat.onBeforeCompile = (shader) => {
      useStreetLevel(shader, mat.userData.draped)
      shader.uniforms.wetness = wetness
      shader.uniforms.shelter = shelter
      shader.fragmentShader =
        'uniform float wetness; uniform sampler2D shelter;\n' +
        shader.fragmentShader.replace(
          '#include <roughnessmap_fragment>',
          `
        #include <roughnessmap_fragment>
        // Dirt accumulates unevenly in the sheltered and exposed parts of a street.
        vec3 place=cameraPosition-vViewPosition*mat3(viewMatrix);
        vec2 spot=place.xz;
        float worn=texture2D(roughnessMap,spot*.063).r;
        diffuseColor.rgb*=.82+.24*worn;
        float dust=texture2D(roughnessMap,spot*.791).r;
        // The shelter atlas covers just the original core. Fade at its
        // bounds so clamped edge texels don't streak into the countryside.
        vec2 shelterUv=(spot+450.)/840.;
        float rim=max(abs(shelterUv.x-.5),abs(shelterUv.y-.5));
        float edge=texture2D(shelter,shelterUv).r*(1.-smoothstep(.497,.5,rim))*(1.-smoothstep(.19,.49,abs(aboveStreet)));
        float dirt=edge*clamp(.81+.94*(dust-.6)+.47*(worn-.6),.38,1.42);
        diffuseColor.rgb*=1.-vec3(.51,.56,.62)*dirt;
        roughnessFactor=mix(roughnessFactor,.9,edge*.52);
        ${
          name === 'asphalt'
            ? `
        // Rolled aggregate is finer than the broad patches in the scan.
        // Keep the metre-scale wear faint and resolve individual chips
        // only at walking distance. Both layers converge to unit gain.
        const vec3 mineral = vec3(${asphaltMean.join(',')});
        vec3 mottling = texture2D(map,mat2(.18,-.104,.104,.18)*spot).rgb - mineral;
        vec3 fines = texture2D(map,spot*1.56).rgb - mineral;
        vec2 pixel = fwidth(spot);
        float grit = 1. - smoothstep(.003, .019, max(pixel.x, pixel.y));
        diffuseColor.rgb *= clamp(1. + .43*mottling + (1.35*grit)*fines, .76, 1.38);
        // The binder wears off exposed aggregate. The same grains that
        // catch the light lose a little relief, away from sheltered edges.
        float polish = (1. - edge) * clamp(.28 + 2.8*mottling.g + 3.2*grit*fines.g, 0., 1.);
        roughnessFactor -= .145 * polish;
        `
            : name === 'flags'
              ? ''
              : `
        // The pale high spots of the cobbles and block paving wear
        // first. Keep the joints, sheltered edges and polished setts.
        float polish = (1. - edge) * smoothstep(.04, .19, sampledDiffuseColor.g)
                     * smoothstep(.74, .91, roughnessFactor);
        roughnessFactor -= .115 * polish;
        `
        }
        float damp=wetness*(.49+.51*smoothstep(.37,.72,roughnessFactor+.38*(worn-.6)));
        diffuseColor.rgb *= 1.0-.39*damp;
        roughnessFactor=mix(roughnessFactor,.17,damp);
      `
        )
      if (name === 'flags') dressFlags(shader)
      else {
        useScanChannels(shader)
        shader.fragmentShader = shader.fragmentShader.replace(
          'mapN.xy *= normalScale;',
          name === 'asphalt'
            ? 'mapN.xy *= normalScale * (1.14 - .46 * polish);'
            : 'mapN.xy *= normalScale * (1. - .31 * polish);'
        )
      }
      if (greenSetts) {
        // Colour and rounded edges follow the same stone boundaries in
        // the bake. Use the road's mineral grain only at close range.
        shader.uniforms.grit = { value: texture('asphalt') }
        shader.fragmentShader =
          'uniform sampler2D grit;\n' +
          shader.fragmentShader.replace(
            '#include <metalnessmap_fragment>',
            `
            #include <metalnessmap_fragment>
            float track=1.-smoothstep(.025,.124,abs(abs(vMapUv.x)-.228));
            float visible=1.-smoothstep(.0015,.006,length(fwidth(spot)));
            float flecks=clamp(1.65*(texture2D(grit,spot*.96).g-.23),-.25,.31);
            diffuseColor.rgb*=vec3(.93,1.01,1.13)*(1.+.12*track+visible*flecks);
          `
          )
      }
    }
  } else if (name === 'grass' && !instanced) {
    mat.onBeforeCompile = (shader) => {
      useScanChannels(shader)
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        vec2 lawn=vMapUv;
        vec3 field=texture2D(map,lawn).rgb;
        vec3 shade=texture2D(map,mat2(.084,.16,-.16,.084)*lawn).rgb;
        vec3 broad=texture2D(map,vec2(lawn.y,-lawn.x)*.051).rgb;
        float stripe=abs(fract(dot(lawn,vec2(.367,.037)))-.5);
        float value=dot(mix(mix(field,shade,.31),broad,.22),vec3(.24,.67,.09));
        diffuseColor.rgb*=vec3(.68,.57,.48)*value*(1.+.135*smoothstep(.17,.31,stripe));
      `
      )
    }
  } else if (instanced) {
    // Each instance uses unit geometry. Scale the UVs by its actual edge
    // lengths so the brickwork has one physical size across the entire street.
    mat.onBeforeCompile = (shader) => {
      useStreetLevel(shader)
      useScanChannels(shader)
      shader.vertexShader = shader.vertexShader.replace(
        '#include <uv_vertex>',
        `
        #include <uv_vertex>
        vec3 edge=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec3 n=abs(normal);
        vec2 size=n.y>0.8 ? edge.xz : n.x>n.z ? edge.zy : edge.xy;
        vec2 uvMetres=(uv-0.5)*size+vec2(instanceMatrix[3].x+instanceMatrix[3].z,instanceMatrix[3].y);
        #ifdef USE_MAP
          vMapUv=(mapTransform*vec3(uvMetres,1.)).xy;
          vNormalMapUv=vMapUv;
        #else
          vNormalMapUv=(normalMapTransform*vec3(uvMetres,1.)).xy;
        #endif
        vRoughnessMapUv=vNormalMapUv;
      `
      )
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        #ifdef USE_MAP
          diffuseColor.rgb*=mix(.48,1.,smoothstep(-.05,.95,aboveStreet+diffuseColor.r*.18));
          // The fired clay is more saturated than aged Cambridge stock.
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.23,.67,.1))),.23);
        #else
          // A shallower splash zone on painted walls and exposed concrete.
          diffuseColor.rgb*=mix(.8,1.,smoothstep(0.,.35,aboveStreet));
        #endif
      `
      )
    }
    // Additional finishes can wrap this shader and supply their own cache
    // key. Keep the projection available to the offline building exporter.
    mat.userData.metreUV = true
    mat.customProgramCacheKey = () => 'cambridge-metre-uv'
  }
  if (Object.hasOwn(bonds, name) || relief || name === 'plaster' || name === 'rubble')
    wallWear(mat, instanced, name === 'tooledStone')
  if (broken) roughRubble(mat, instanced)
  if (name === 'concreteBlock') blockFinish(mat, instanced, spans[family])
  if (name === 'ribbedMetal') {
    // Shallow folded, painted steel. One 200 mm pitch across U. Resolve
    // the light and dark shoulders together or the skin shimmers on a turn.
    const compile = mat.onBeforeCompile
    mat.customProgramCacheKey = () => (instanced ? 'ribbed-instances' : 'ribbed-faces')
    mat.onBeforeCompile = function (s, gl) {
      compile.call(this, s, gl)
      s.fragmentShader = s.fragmentShader.replace(
        'mapN.xy *= normalScale;',
        `mapN.xy *= normalScale;
        float pitch = vNormalMapUv.x * (4.04 / .2);
        float detail = 1. - smoothstep(.17, .48, fwidth(pitch));
        float fold = fract(pitch + .5) - .5;
        float crown = 1. - smoothstep(.065, .235, abs(fold));
        float bevel = 4. * crown * (1. - crown) * detail;
        mapN.x += .36 * sign(fold) * bevel;
        roughnessFactor += .075 * bevel;
        // The foot is dirtier. Adjacent metre-wide sheets catch
        // slightly different amounts of light even after the folds fade.
        float panel = pitch * .2;
        float sheetFade = 1. - smoothstep(.18, .55, fwidth(panel));
        float wash = fract(floor(panel) * .618034) - .5;
        float stain = 1. - smoothstep(.2, 3.8, aboveStreet);
        diffuseColor.rgb *= 1. + .115 * detail * (crown - .3) + .067 * sheetFade * wash - .20 * stain;`
      )
    }
  }
  if (name === 'stone' || name === 'portland' || name === 'slate') mineralFinish(mat, name, instanced)
  if (name === 'flint') {
    const compile = mat.onBeforeCompile
    mat.onBeforeCompile = (s, gl) => {
      compile(s, gl)
      s.fragmentShader = s.fragmentShader.replace(
        '#include <map_fragment>',
        `
        vec3 stones = texture2D(map, vMapUv).rgb;
        float bed = 1.0 - smoothstep(.008, .046, stones.g);
        vec3 grey = vec3(.115) + .79 * stones.g + .18 * stones;
        diffuseColor.rgb *= mix(grey, vec3(.36,.333,.307),bed);
      `
      )
    }
    mat.customProgramCacheKey = () => 'flint-' + instanced
  }
  if (mat.userData.metreUV && !broken && name !== 'flint' && name !== 'portland' && name !== 'ribbedMetal')
    vertexLightHooks.add(mat.onBeforeCompile)
  return mat
}

// Set out three different lengths of sawn flag in staggered 450 mm courses.
// Sample the stone away from the scan's square tile seams. Derivatives are
// taken before cutting the UVs, so neighbouring courses keep a stable mip.
function dressFlags(shader: { fragmentShader: string }) {
  shader.fragmentShader = shader.fragmentShader
    .replace(
      '#include <map_fragment>',
      `
    vec2 pavement=vMapUv;
    float halfJoint=.0015;
    #ifdef WORN_FLAGS
      // The aggregate bends a whole edge. Filter out individual grains
      // before moving the joints, especially on approach at a grazing angle.
      float wearGrain=texture2D(fines,vMapUv*.39,2.5).g;
      pavement+=vec2(.038,-.025)*(wearGrain-.23);
      halfJoint=.0025;
    #endif
    float course=floor(pavement.y/.45);
    float shift=fract(sin(mod(course,241.)*17.23)*1481.26);
    float across=pavement.x+shift*1.8;
    float slab=mod(across,1.8);
    float start=slab<.61?0.:slab<1.06?.61:1.06;
    float span=slab<.61?.61:slab<1.06?.45:.74;
    float indexSeed=floor(across/1.8)+start+course*13.579;
    float grain=fract(sin(mod(indexSeed,437.)*2.337)*1737.4);
    vec2 size=vec2(span,.45);
    vec2 localStone=vec2(slab-start,mod(pavement.y,.45));
    vec2 tileSize=vec2(3.,2.);
    vec2 tile=floor(vec2(grain,fract(grain*7.61))*tileSize);
    vec2 extent=vec2(.914);
    #ifdef YORKSTONE
      // Riven bedding runs across the flag. Use an elongated part of
      // the same stone for colour, relief and roughness.
      extent.x*=.36+.28*grain;
    #endif
    vec2 stoneUV=(tile+.5+extent*(localStone/size-.5))/tileSize;
    vec2 dxStone=dFdx(vMapUv)*extent/(size*tileSize);
    vec2 dyStone=dFdy(vMapUv)*extent/(size*tileSize);
    vec3 chips=textureGrad(map,stoneUV,dxStone,dyStone).rgb;
    vec2 edgeDist=min(localStone,size-localStone);
    // Keep the joint filter narrow, but fade the tint of entire slabs
    // as the footprint approaches a course, even at grazing angles.
    vec2 footprint=fwidth(vMapUv)*.52;
    vec2 aa=clamp(footprint,.0003,.11);
    vec2 edgeTone=smoothstep(-aa,aa+.004,edgeDist-halfJoint+(.11-chips.g)*.023);
    #ifdef YORKSTONE
      // Subdue the coarse granite grain of the shared scan on sandstone.
      // Keep the unfiltered joint profile and vary the tone of whole flags.
      chips=mix(vec3(.132,.107,.089),chips,.31+.12*grain);
    #endif
    float detailFade=1.-smoothstep(.011,.073,max(aa.x,aa.y));
    float seam=mix(1.,edgeTone.x*edgeTone.y,detailFade);
    float slabFade=1.-smoothstep(.08,.46,max(footprint.x,footprint.y));
    float variation=mix(1.,.8+.36*grain,slabFade);
    // The high part of each flag wears smooth first. Break up its
    // shoulder with the same filtered grain as the diffuse stone. Keep
    // the unpolished joint and lose the pattern before a grazing view.
    float margin=min(edgeDist.x,edgeDist.y);
    float traffic=smoothstep(.006,.093,margin+.16*(chips.g-.107));
    float wornFace=slabFade*(traffic*(.65+.32*grain)-.34);
    float polish=.34+wornFace;
    diffuseColor.rgb*=1.+.069*wornFace-.055*detailFade*(1.-traffic);
    #ifdef YORKSTONE
      // Keep the bed of grit in the joints visible without a black outline.
      diffuseColor.rgb*=mix(.41,1.,seam)*mix(vec3(.93,.94,.97),vec3(1.09,1.03,.92),mix(.5,grain,slabFade));
    #else
      diffuseColor.rgb*=mix(.22,1.,seam);
    #endif
    diffuseColor.rgb*=mix(chips,vec3(dot(chips,vec3(.25,.64,.11))),.58)*variation;
  `
    )
    .replace(
      '#include <roughnessmap_fragment>',
      `
    float tooth=textureGrad(roughnessMap,stoneUV,dxStone,dyStone).r;
    float roughnessFactor=roughness*clamp(.958+1.85*(tooth-.9)-.185*polish,.61,1.);
  `
    )
    .replace(
      '#include <normal_fragment_maps>',
      `
    vec3 relief=textureGrad(normalMap,stoneUV,dxStone,dyStone).xyz*2.-1.;
    relief.z=sqrt(max(0.,1.-dot(relief.xy,relief.xy)));
    relief.xy*=normalScale*(1.17-.51*polish);
    #ifdef YORKSTONE
      relief.xy*=vec2(extent.x,.84);
    #endif
    relief.xy+=sign(localStone-.5*size)*(.32*detailFade)*(1.-edgeTone);
    #ifdef WORN_FLAGS
      float dish=1.-smoothstep(.09,.61,abs(vMapUv.x)+.21*(wash-.25));
      diffuseColor.rgb*=1.-(.22+.25*wetness)*dish;
      roughnessFactor=mix(roughnessFactor,.105,dish*wetness);
      relief.xy*=1.-dish*wetness*.86;
    #endif
    normal=normalize(tbn*relief);
  `
    )
}
