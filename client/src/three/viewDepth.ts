import { Frustum, Mesh, type Camera, type Group } from 'three'

// Haze and the projection can extend in daylight. Point-and-walk, Blink,
// photograph demand and costly street surfaces keep the original reach.
export const streetDepth = 310
export const horizonDepth = 1560
export const streetHaze = 308

// The permanent King's and Great St Mary's models have no district ID.
// Switch their whole groups, including attached photo faces, together.
export function nearLandmark(key: 'kings' | 'mary', x: number, z: number) {
  return key === 'kings' ? (x + 47) ** 2 + (z + 69) ** 2 < 388 ** 2 : (x - 50) ** 2 + (z + 141) ** 2 < 382 ** 2
}

export function streetFrustumDepth(view: Frustum, camera: Camera) {
  if (!('far' in camera) || camera.far !== horizonDepth) return
  const e = camera.matrixWorldInverse.elements
  view.planes[4].setComponents(e[2], e[6], e[10], e[14] + streetDepth)
}

// Permanent central models include hundreds of independent instanced
// fittings. Let Three test their original far plane before it uploads them.
// Their nested terrain LOD and dynamic signs have their own visibility rules.
export function streetDetails(group: Group) {
  const clip = new Frustum()
  for (const plane of clip.planes) plane.constant = Infinity
  let sources: Mesh[] | undefined
  return (camera: Camera) => {
    if (!('far' in camera) || camera.far !== horizonDepth) {
      if (sources) for (const item of sources) item.visible = true
      sources = undefined
      return
    }
    sources ??= group.children.filter(
      (c): c is Mesh => c instanceof Mesh && c.frustumCulled && c.visible && !c.userData.sign
    )
    streetFrustumDepth(clip, camera)
    for (const item of sources) item.visible = clip.intersectsObject(item)
  }
}

// Tree replacement is by the plot centre, including branches crossing the
// edge of the plot. The same threshold must be used on both detail levels.
export const treeCell = 72
export const treeRadius = 300
