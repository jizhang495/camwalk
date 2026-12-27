import { readdirSync } from 'node:fs'
import { registerHooks } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import * as T from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'

// Vite collects the models and places. Here they load one at a time, as they are asked for.
const three = path.resolve('client/src/three')
const files = (folder: string, names: RegExp) =>
  readdirSync(path.join(three, folder)).filter((name) => names.test(name))
const open = async (folder: string, name: string) =>
  (await import(pathToFileURL(path.join(three, folder, name)).href)).default
const shared = globalThis as unknown as { faultModels: unknown; faultPlaces: unknown }
shared.faultModels = files('blocks', /^[wr]\d+(\.\d+)?\.ts$/).map((name) => ({
  ids: [name.slice(0, -3)],
  load: async () => [await open('blocks', name)],
}))
shared.faultPlaces = Object.fromEntries(
  files('regional/places', /\.ts$/).map((name) => ['./places/' + name, () => open('regional/places', name)])
)
registerHooks({
  load(url, context, next) {
    if (url.includes('/three/blocks/discovery.ts'))
      return {
        format: 'module',
        shortCircuit: true,
        source: 'export const eager = {}; export const deferred = globalThis.faultModels',
      }
    const result = next(url, context)
    const own = /\/(placePainters|districtRoster)\.ts/.exec(url)?.[1]
    if (!own || !result.source) return result
    const files = own === 'placePainters' ? 'globalThis.faultPlaces' : '({})'
    return {
      ...result,
      source: String(result.source).replace(/import\.meta\.glob(?:<[^(]*>)?\([^)]*\)/g, files),
    }
  },
})
T.TextureLoader.prototype.load = () => new T.Texture()
RGBELoader.prototype.load = () => new T.DataTexture()
