import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseHorizon } from '../../client/src/three/horizonData'

export function tileName(bytes: Uint8Array) {
  return createHash('sha256').update(bytes).digest('hex').slice(0, 16)
}

// Check the complete source graph, including additions and untracked painters.
// Never rely on Git HEAD, timestamps or a previous pilot's partial coverage.
export function sourceKey() {
  const digest = createHash('sha256')
  function include(file: string) {
    const data = readFileSync(file)
    digest.update(file + '\0' + data.length + '\0').update(data)
  }
  function scan(dir: string) {
    for (const item of readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
      a.name < b.name ? -1 : a.name > b.name ? 1 : 0
    )) {
      if (item.name.startsWith('.') || item.name === 'node_modules') continue
      const file = dir + '/' + item.name
      if (item.isDirectory()) scan(file)
      else if (/\.(?:[cm]?[tj]sx?|json)$/.test(item.name)) include(file)
    }
  }
  for (const folder of ['client/src', 'shared', 'tools/horizon']) scan(folder)
  for (const file of [
    'package-lock.json',
    'tools/region/modelSources.mts',
    'tools/materials/representative.ts',
  ])
    include(file)
  return digest.digest('hex')
}

export function upToDate(dir: string, source: string) {
  try {
    const index = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'))
    if (index.source !== source) return false
    const cells = parseHorizon(index)
    if (!cells.length) return false
    for (const { coarse, fine } of cells) {
      for (const { hash } of [coarse, fine]) {
        if (tileName(readFileSync(join(dir, hash + '.bin'))) !== hash) return false
      }
    }
    return true
  } catch {
    return false
  }
}
