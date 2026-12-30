import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { parseArgs } from 'node:util'
import { photoIndex, replaySite } from './photos.mjs'
import { recoverPhoto } from './recover.mjs'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { download: { type: 'boolean' }, frame: { type: 'string' } },
})
const [query] = positionals
if (!query || positionals.length !== 1)
  throw Error('npm run photos -- <feature ID, block, photo ID or batch/view> [--frame version] [--download]')

const index = photoIndex()
const blockRefs = new Set<string>()
if (/^[A-Z]\d{3}/.test(query)) {
  const { loadCatalogue } = await import('./catalogue.mjs')
  const block = (await loadCatalogue(false)).blocks.find((b) => b.id === query)
  for (const ref of block?.photoViews ?? []) blockRefs.add(ref)
}

const results = [...index].filter(
  ([ref, { key, photo, view }]) =>
    ref === query ||
    key === query ||
    photo.id === query ||
    blockRefs.has(ref) ||
    view.targets.includes(query) ||
    view.context?.includes(query)
)
if (!results.length) throw Error('No recorded photo for ' + query)
for (const [ref, { view }] of results) console.log(ref, view.name, view.camera ? '' : '(context only)')

if (results.length !== 1) {
  if (values.frame || values.download) throw Error('Select one batch/view first')
  console.log('Choose a batch/view from the list to export one camera.')
} else {
  const [, match] = results[0]
  const { photo, view, key } = match
  console.log([photo.photographer, photo.date, photo.licence, photo.url].filter(Boolean).join(' · '))
  const out = path.resolve('test-results/photos')
  await mkdir(out, { recursive: true })
  const folder = await mkdtemp(path.join(out, key.replace('/', '-') + '-'))
  if (view.note) console.log(view.note)
  if (view.camera) {
    const batch = key.split('/')[0]
    const history = JSON.parse(await readFile(new URL('history/' + batch + '.json', import.meta.url), 'utf8'))
    const review = typeof view.review === 'string' ? history.reviews[view.review] : view.review
    if (review?.status === 'rejected' || view.status === 'Excluded')
      console.warn('Excluded historical attempt. Do not use as an accepted comparison.')
    if (view.role === 'support' || view.camera.mode)
      console.warn('Context view. The camera may differ from the photographed viewpoint.')
    if (review?.observation) console.log(review.observation)
    const available = [...view.captures, ...(view.integrated ?? [])]
    const frame = values.frame ? available.find((f) => f.version === values.frame) : view.captures.at(-1)
    if (!frame) throw Error('Choose a capture from ' + available.map((f) => f.version).join(', '))
    for (const capture of available) {
      const v = history.versions[capture.version]
      const source = v.status === 'exact' ? 'source match' : 'local snapshot, published fallback'
      console.log(capture === frame ? '*' : ' ', capture.version, source, v.revision ?? v.comparisonRevision)
    }
    const file = path.join(folder, 'camera.json')
    await writeFile(file, JSON.stringify([replaySite(match, frame)], null, 2) + '\n')
    console.log('npm run verify:streets -- --photos "' + path.relative(process.cwd(), file) + '"')
  } else if (values.frame) throw Error('No matched camera for ' + key)
  if (values.download) console.log('Verified source', await recoverPhoto(photo, folder))
}
