import { readFileSync, readdirSync } from 'node:fs'
import { photoSites } from '../verification/photo.mjs'

type Pair = [number, number]
type Camera = {
  pos: Pair
  view?: Pair
  heading: number
  pitch: number
  vfov: number
  zoom: number
  viewSize: Pair
  eyeHeight?: number
  eyeY: number
  rollDeg?: number
  mode?: string
}
type Frame = {
  version: string
  sha256: string
  elevation?: number
  absoluteEye?: number
  view?: Pick<Camera, 'pos' | 'view' | 'pitch' | 'zoom'>
}
type View = {
  name: string
  targets: string[]
  context?: string[]
  role?: string
  cameraBlock?: string
  camera?: Camera
  captures: Frame[]
  integrated?: Frame[]
  review?: string | { observation?: string }
  note?: string
  status?: string
}
type Photo = {
  id: string
  url: string
  photographer?: string
  date?: string
  licence?: string
  sha256?: string
  repoPath?: string
  download?: string
  views: Record<string, View>
}
export type Match = { photo: Photo; view: View; key: string }
export const viewKey = /^[a-z0-9_-]+#[a-z0-9_-]+\/[a-z0-9_-]+$/

// Developer records only. Read a single copy of a shared photograph's metadata.
export function photoIndex() {
  const folder = new URL('photos/', import.meta.url)
  const index = new Map<string, Match>()
  for (const file of readdirSync(folder).filter((f) => f.endsWith('.json'))) {
    const photo: Photo = JSON.parse(readFileSync(new URL(file, folder), 'utf8'))
    if (file !== photo.id + '.json' || new URL(photo.url).protocol !== 'https:')
      throw Error('Invalid photo record ' + file)
    for (const [key, view] of Object.entries(photo.views)) {
      const ref = photo.id + '#' + key
      if (!viewKey.test(ref) || index.has(ref)) throw Error('Invalid or duplicate view ' + ref)
      index.set(ref, { photo, view, key })
    }
  }
  return index
}

// The historical street captures used standing height plus floor elevation.
// Later records may pin a world-space eye or override the whole camera per frame.
export function replaySite({ photo, view, key }: Match, frame: Frame) {
  if (!view.camera) throw Error('No matched camera for ' + key)
  const { camera: c } = view
  const pose = frame.view ?? c
  const [x, z] = pose.pos
  const heading = pose.view
    ? ((Math.atan2(pose.view[0] - x, z - pose.view[1]) * 180) / Math.PI + 360) % 360
    : c.heading
  const eyeY =
    frame.absoluteEye ??
    (frame.elevation !== undefined && c.eyeHeight !== undefined ? frame.elevation + c.eyeHeight : c.eyeY)
  const vfov = frame.view ? (Math.atan(Math.tan((75 * Math.PI) / 360) / pose.zoom) * 360) / Math.PI : c.vfov
  const site = {
    id: key.replace('/', '-'),
    name: view.name,
    source: photo.url,
    credit: photo.photographer ?? 'Uncredited',
    date: photo.date ?? 'Undated',
    pos: pose.pos,
    heading,
    pitch: pose.pitch,
    eyeY,
    vfov,
    viewSize: c.viewSize,
    rollDeg: c.rollDeg,
  }
  photoSites([site])
  return site
}
