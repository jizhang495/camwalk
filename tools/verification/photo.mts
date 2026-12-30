import assert from 'node:assert/strict'
import type { Vec2 } from '../../client/src/geo'

// A photo can be upright or cropped. Keep the vertical lens and image
// shape independent so that a portrait frame has the right horizontal FOV.
// For historical --photos replays, set eyeY to the original world-space Y
// in metres (capture.elevation + capture.eyeHeight). Omit to follow the floor.
export function photoSites(input: unknown) {
  assert(Array.isArray(input) && input.length, 'Supply an array of matched photo views')
  const ids = new Set<string>()
  return input.map((site) => {
    const { id, name, pos, eyeY, heading, pitch, rollDeg, vfov, viewSize, source, date, credit } = site
    assert(
      typeof id === 'string' &&
        /^[a-z0-9][a-z0-9_-]*$/.test(id) &&
        !/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(id) &&
        !ids.has(id),
      'Invalid or repeated photo ID'
    )
    ids.add(id)
    assert(typeof name === 'string' && name.trim(), id + ' needs a name')
    assert(
      typeof source === 'string' && new URL(source).protocol === 'https:',
      id + ' needs an HTTPS reference'
    )
    assert(
      typeof date === 'string' && date.trim() && typeof credit === 'string' && credit.trim(),
      id + ' needs a date and credit'
    )
    assert(Array.isArray(pos) && pos.length === 2 && pos.every(Number.isFinite), id + ' needs a local [x, z]')
    assert(eyeY === undefined || Number.isFinite(eyeY), id + ' needs a finite eyeY in metres')
    assert(
      Number.isFinite(heading) && heading >= 0 && heading < 360,
      id + ' needs a compass bearing in degrees'
    )
    assert(Number.isFinite(pitch) && Math.abs(pitch) < Math.PI / 2, id + ' needs a pitch in radians')
    assert(rollDeg === undefined || Number.isFinite(rollDeg), id + ' needs a finite roll in degrees')
    assert(Number.isFinite(vfov) && vfov > 0 && vfov < 180, id + ' needs a vertical field of view in degrees')
    assert(
      Array.isArray(viewSize) &&
        viewSize.length === 2 &&
        viewSize.every((n) => Number.isInteger(n) && n >= 256 && n <= 2048),
      id + ' needs a [width, height] in pixels from 256 to 2048'
    )
    const a = (heading * Math.PI) / 180
    const view: Vec2 = [pos[0] + 11 * Math.sin(a), pos[1] - 11 * Math.cos(a)]
    const zoom = Math.tan((75 * Math.PI) / 360) / Math.tan((vfov * Math.PI) / 360)
    return {
      id,
      name,
      pos: pos as Vec2,
      ...(eyeY === undefined ? {} : { eyeY: eyeY as number }),
      view,
      heading,
      pitch,
      ...(rollDeg === undefined ? {} : { rollDeg: rollDeg as number }),
      vfov,
      zoom,
      viewport: { width: viewSize[0], height: viewSize[1] },
      source,
      date,
      credit,
    }
  })
}
