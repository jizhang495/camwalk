import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, readdir, rmdir, unlink } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { recoverPhoto } from '../../tools/catalogue/recover.mjs'

test('reference recovery verifies the pinned bytes before writing a new file', async (t) => {
  const folder = await mkdtemp(path.join(tmpdir(), 'camwalk-photo-'))
  const bytes = Buffer.from('ffd8ffe0', 'hex')
  const photo = {
    id: 'commons-1',
    url: 'https://commons.wikimedia.org/wiki/File:View.jpg',
    download: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/View.jpg/800px-View.jpg',
    sha256: createHash('sha256').update(bytes).digest('hex'),
  }
  const requests = t.mock.method(globalThis, 'fetch', async (url: URL, options: RequestInit) => {
    assert.equal(url.href, photo.download)
    assert.equal(options.redirect, 'error')
    return new Response(bytes)
  })
  try {
    await assert.rejects(recoverPhoto({ ...photo, repoPath: 'client/public/../../cache.jpg' }, folder))
    await assert.rejects(recoverPhoto({ ...photo, download: photo.url }, folder))
    await assert.rejects(recoverPhoto({ ...photo, sha256: undefined }, folder))
    assert.equal(requests.mock.callCount(), 0)
    await assert.rejects(recoverPhoto({ ...photo, sha256: '0'.repeat(64) }, folder), /mismatch/)
    assert.deepEqual(await readdir(folder), [])
    const file = await recoverPhoto(photo, folder)
    assert.deepEqual(await readFile(file), bytes)
    await assert.rejects(recoverPhoto(photo, folder), { code: 'EEXIST' })
  } finally {
    for (const name of await readdir(folder)) await unlink(path.join(folder, name))
    await rmdir(folder)
  }
})
