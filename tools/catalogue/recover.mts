import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { promisify } from 'node:util'

type Source = { id: string; url: string; sha256?: string; download?: string; repoPath?: string }
const maxBytes = 16 * 1024 * 1024

async function sourceBytes({ repoPath, download }: Source) {
  if (repoPath) {
    if (!repoPath.startsWith('client/public/') || /[\\:]/.test(repoPath) || repoPath.split('/').includes('..'))
      throw Error('Expected a tracked client/public image')
    // Read the committed blob even when the working copy has a replacement or a symlink.
    const { stdout } = await promisify(execFile)('git', ['cat-file', 'blob', 'HEAD:' + repoPath], {
      cwd: import.meta.dirname,
      encoding: 'buffer',
      maxBuffer: maxBytes,
    })
    return stdout
  }
  if (!download) throw Error('Only a source link was preserved')
  const url = new URL(download)
  const commons =
    /^https:\/\/(upload|thumb)\.wikimedia\.org$/.test(url.origin) &&
    /^\/wikipedia\/commons\/.+\.(?:jpe?g|png|webp)$/i.test(url.pathname)
  const geograph =
    /^https:\/\/s[0-9]\.geograph\.org\.uk$/.test(url.origin) &&
    /^\/geophotos\/\d{2}\/\d{2}\/\d{2}\/\d+_[a-f0-9]+\.jpg$/.test(url.pathname)
  if (url.username || url.password || !(commons || geograph))
    throw Error('Expected a direct Commons or Geograph image')
  const response = await fetch(url, {
    headers: { 'User-Agent': 'CamWalkPhotoReview/1.0 (https://github.com/jizhang495/camwalk)' },
    redirect: 'error',
    signal: AbortSignal.timeout(30_000),
  })
  if (!response.ok || !response.body) throw Error('HTTP ' + response.status)
  const stream = response.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { done, value } = await stream.read()
    if (done) return Buffer.concat(chunks, total)
    total += value.byteLength
    if (total > maxBytes) {
      await stream.cancel()
      throw Error('Image exceeds 16 MiB')
    }
    chunks.push(value)
  }
}

// Explicit, one-photo recovery. Never retrieve the citation page or trust an old cache.
export async function recoverPhoto(photo: Source, folder: string): Promise<string> {
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(photo.id)) throw Error('Invalid photo ID')
  let bytes: Buffer
  try {
    if (!photo.sha256 || !/^[0-9a-f]{64}$/i.test(photo.sha256)) throw Error('Missing archived SHA-256')
    bytes = await sourceBytes(photo)
    if (createHash('sha256').update(bytes).digest('hex') !== photo.sha256.toLowerCase())
      throw Error('Archived SHA-256 mismatch')
  } catch (error) {
    throw Error(`${photo.id} — ${(error as Error).message}. Check the original manually at ${photo.url}`)
  }
  const type = bytes.toString('hex', 0, 12)
  let ext: string
  if (type.startsWith('ffd8ff')) ext = 'jpg'
  else if (type.startsWith('89504e470d0a1a0a')) ext = 'png'
  else if (/^52494646.{8}57454250$/.test(type)) ext = 'webp'
  else throw Error('Unsupported source image at ' + photo.url)
  const file = path.resolve(folder, photo.id + '.' + ext)
  await mkdir(folder, { recursive: true })
  await writeFile(file, bytes, { flag: 'wx' })
  return file
}
