import { Box3, Vector3 } from 'three'
import { maxTileBytes } from './horizonTile'

export type HorizonFile = { hash: string; memory: number; error: number }
export type HorizonCell = { bounds: Box3; coarse: HorizonFile; fine: HorizonFile }

function file(data: unknown, error: number): HorizonFile {
  if (Array.isArray(data)) {
    const [hash, memory] = data
    if (
      typeof hash === 'string' &&
      /^[0-9a-f]{16}$/.test(hash) &&
      Number.isSafeInteger(memory) &&
      memory > 0 &&
      memory <= 3 * maxTileBytes
    )
      return { hash, memory, error }
  }
  throw new Error('Invalid horizon file')
}

export function parseHorizon(index: unknown): HorizonCell[] {
  if (
    index &&
    typeof index === 'object' &&
    'version' in index &&
    index.version === 1 &&
    'errors' in index &&
    Array.isArray(index.errors) &&
    'tiles' in index &&
    Array.isArray(index.tiles) &&
    index.tiles.length <= 4096
  ) {
    const [coarse, fine] = index.errors
    if (Number.isFinite(coarse) && Number.isFinite(fine) && coarse >= fine && fine > 0)
      return index.tiles.map(([b, low, high]) => {
        if (!Array.isArray(b) || b.length !== 6 || !b.every((n) => Number.isFinite(n) && Math.abs(n) < 10000))
          throw new Error('Invalid horizon bounds')
        const bounds = new Box3(new Vector3().fromArray(b), new Vector3().fromArray(b, 3))
        if (bounds.isEmpty()) throw new Error('Empty horizon bounds')
        return { bounds, coarse: file(low, coarse), fine: file(high, fine) }
      })
  }
  throw new Error('Unknown horizon index')
}

// .bin carries one gzip member. A CDN may additionally compress the HTTP
// transport. Limit *inflated* size before allocating geometry, including on
// origins that omit Content-Length or serve the SPA fallback for misses.
async function fetchData(name: string, signal: AbortSignal) {
  const result = await fetch('/assets/horizon/' + name, {
    signal,
    priority: 'low',
    cache: name.endsWith('.bin') ? 'force-cache' : 'no-cache',
  })
  if (!result.ok || !result.body || /text\/html/i.test(result.headers.get('Content-Type') ?? ''))
    throw new Error('No horizon data')
  return result
}

export async function fetchIndex(signal: AbortSignal) {
  const response = await fetchData('index.json', signal)
  return parseHorizon(await response.json())
}

export async function fetchTile(file: HorizonFile, signal: AbortSignal) {
  const response = await fetchData(file.hash + '.bin', signal)
  let length = 0
  const limited = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      length += chunk.byteLength
      if (length > maxTileBytes) throw new Error('Oversize horizon tile')
      controller.enqueue(chunk)
    },
  })
  return new Response(
    response.body!.pipeThrough(new DecompressionStream('gzip')).pipeThrough(limited)
  ).arrayBuffer()
}
