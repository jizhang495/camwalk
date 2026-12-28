// Run from the repo root. One isolated scene per batch, with no game server.
import { mkdir, readFile, realpath, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const client = fileURLToPath(new URL('../../client/', import.meta.url))
const folder = fileURLToPath(new URL('../../test-results/building-previews/', import.meta.url))
const usage = `npm run preview:building -- w5094872 [other IDs] [--zoom 1,4] [--size 960x640]
  [--pose x,z,headingDeg,pitchRadians,vfovDeg[,eyeYAbsoluteMetres]] [--plan path.json]
A plan is a list of {id, name?, pos?, heading?, pitch?, vfov?, eyeY?, zoom?, viewSize?}.`

function numbers(text) {
  const values = text.split(',')
  if (values.some((v) => !v.trim() || !Number.isFinite(Number(v)))) throw Error('Invalid numbers: ' + text)
  return values.map(Number)
}

async function requests(args) {
  const views = []
  let zooms = [1],
    size = [960, 640],
    defaults = {}
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (!arg.startsWith('--')) {
      views.push({ id: arg })
      continue
    }
    const value = args[++i]
    if (!value) throw Error(usage)
    if (arg === '--plan') {
      const plan = JSON.parse((await readFile(value, 'utf8')).replace(/^\uFEFF/, ''))
      const rows = Array.isArray(plan) ? plan : plan?.sites
      if (!Array.isArray(rows)) throw Error('Expected a list of preview views in ' + value)
      views.push(...rows)
    } else if (arg === '--zoom') zooms = numbers(value)
    else if (arg === '--size' && /^\d+x\d+$/i.test(value)) size = value.split(/x/i).map(Number)
    else if (arg === '--pose') {
      const values = numbers(value)
      if (values.length !== 5 && values.length !== 6) throw Error(usage)
      const [x, z, heading, pitch, vfov, eyeY] = values
      defaults = { pos: [x, z], heading, pitch, vfov, eyeY }
    } else throw Error(usage)
  }
  if (!views.length) throw Error(usage)
  const used = new Set()
  return views.flatMap((view) => {
    const { id, name = id, viewSize = size } = view ?? {}
    if (typeof id !== 'string' || !/^[wr]\d+(?:\.\d+)?$/.test(id)) throw Error('Invalid building ID: ' + id)
    if (
      typeof name !== 'string' ||
      !name.trim() ||
      /[<>:"/\\|?*\x00-\x1f]|[. ]$/.test(name) ||
      /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(name)
    )
      throw Error('Unsafe preview name for ' + id)
    if (
      !Array.isArray(viewSize) ||
      viewSize.length !== 2 ||
      !viewSize.every((v) => Number.isSafeInteger(v) && v > 0)
    )
      throw Error('Invalid image size for ' + id)
    const [width, height] = viewSize
    let pose
    const camera = { ...defaults, ...view }
    if (['pos', 'heading', 'pitch', 'vfov', 'eyeY'].some((k) => k in camera)) {
      const { pos, heading, pitch = 0, vfov = 50, eyeY } = camera
      if (
        !Array.isArray(pos) ||
        pos.length !== 2 ||
        ![...pos, heading, pitch, vfov].every(Number.isFinite) ||
        (eyeY !== undefined && !Number.isFinite(eyeY)) ||
        vfov <= 0 ||
        vfov >= 180
      )
        throw Error('Invalid camera for ' + id + '. Supply pos [x,z] and heading.')
      pose = { pos, heading, pitch, vfov, eyeY }
    }
    return (view.zoom === undefined ? zooms : [view.zoom]).map((zoom) => {
      if (!Number.isFinite(zoom) || zoom <= 0) throw Error('Invalid zoom for ' + id)
      const stem = zoom === 1 ? name : name + '-' + zoom + 'x'
      let file = stem + '.webp'
      for (let n = 2; used.has(file.toLowerCase()); n++) file = stem + '-' + n + '.webp'
      used.add(file.toLowerCase())
      return { file, request: { id, width, height, zoom, pose } }
    })
  })
}

// Replace old captures only after a complete write. Never follow an existing output file link.
async function save(file, data) {
  const target = path.join(folder, file)
  const pending = target + '.' + process.pid + '.tmp'
  await writeFile(pending, data, { flag: 'wx' })
  await rename(pending, target)
}

async function capture(page, url, jobs, start) {
  const elapsed = (since) => Math.round(performance.now() - since)
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Performance.enable')
  await page.goto(url + 'preview-building.html', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof window.previewBuilding === 'function')
  const report = { launchMs: elapsed(start), complete: false, captures: [] }
  const publish = () => save('manifest.json', JSON.stringify(report, null, 2) + '\n')
  // An interrupted batch must not leave a previous manifest beside new images.
  await publish()
  console.log('Chrome and preview ready in', report.launchMs, 'ms')
  for (const { file, request } of jobs) {
    const begin = performance.now()
    // Playwright's default timeout does not apply to evaluate().
    let timer
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => reject(Error('Preview timed out for ' + file)), 90000)
    })
    const render = page.evaluate((input) => window.previewBuilding(input), request)
    const { image, ...stats } = await Promise.race([render, deadline]).finally(() => clearTimeout(timer))
    const prefix = 'data:image/webp;base64,'
    if (!image.startsWith(prefix) || !stats.calls) throw Error('Missing render for ' + file)
    const data = Buffer.from(image.slice(prefix.length), 'base64')
    await save(file, data)
    const wallMs = elapsed(begin)
    if (!report.captures.length) {
      report.firstMs = elapsed(start)
      console.log('First file ready in', report.firstMs, 'ms')
    }
    const { metrics } = await cdp.send('Performance.getMetrics')
    const jsHeapUsedBytes = metrics.find((m) => m.name === 'JSHeapUsedSize')?.value
    report.captures.push({ file, ...request, ...stats, wallMs, bytes: data.length, jsHeapUsedBytes })
    await publish()
    const { calls, triangles, textures } = stats
    console.log(`${file} ${wallMs} ms, ${calls} calls, ${triangles} triangles, ${textures} textures`)
  }
  report.totalMs = elapsed(start)
  report.complete = true
  await publish()
  console.log('Saved', jobs.length, 'previews to', folder)
}

async function run(jobs) {
  await mkdir(folder, { recursive: true })
  if (path.relative(folder, await realpath(folder))) throw Error('Preview folder must be inside test-results')
  const start = performance.now()
  const app = await createServer({
    root: client,
    mode: 'building-preview',
    envFile: false,
    appType: 'mpa',
    cacheDir: path.join(client, 'node_modules/.vite-building-preview'),
    server: {
      host: '127.0.0.1',
      port: 5198,
      // One writer owns the shared manifest and images until the batch ends.
      strictPort: true,
      hmr: false,
      ws: false,
      watch: null,
      open: false,
    },
  })
  try {
    await app.listen()
    const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome', headless: true })
    try {
      const page = await browser.newPage()
      page.setDefaultTimeout(90000)
      const failed = new Promise((_, reject) => page.once('pageerror', reject))
      await Promise.race([failed, capture(page, app.resolvedUrls.local[0], jobs, start)])
    } finally {
      await browser.close()
    }
  } finally {
    await app.close()
  }
}

const args = process.argv.slice(2)
try {
  if (args.includes('--help')) console.log(usage)
  else await run(await requests(args))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
