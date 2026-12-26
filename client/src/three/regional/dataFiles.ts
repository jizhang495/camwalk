type Entry = { needs: Record<string, string>; value: unknown }

/**
 * The default exports of a folder of data files, for the tools and tests that run under tsx. The
 * page gets them from Vite. Streets and places are hundreds of small files, and one of them can
 * read the whole map again to work out a wall, so loading takes longer than most tests. Each
 * process therefore finds the values of the last one in test-results/data. A value counts as long
 * as no file changed that it was made from. Node reads JSON twice as fast as its own format,
 * which is left to the few values that would not come back the same from JSON.
 */
export function dataFiles<T>(folder: string, names: RegExp): Record<string, T> {
  const fs = process.getBuiltinModule('node:fs'),
    path = process.getBuiltinModule('node:path'),
    { createRequire } = process.getBuiltinModule('node:module'),
    { isDeepStrictEqual } = process.getBuiltinModule('node:util'),
    { serialize, deserialize } = process.getBuiltinModule('node:v8')
  const load = createRequire(import.meta.url)
  const root = path.join(import.meta.dirname, '../../../..'),
    from = path.join(import.meta.dirname, folder),
    store = path.join(root, 'test-results/data', folder.replaceAll('/', '-'))

  // The change time as well: a file moved into place keeps the time of its last edit.
  const stamps = new Map<string, string>()
  function stamp(file: string) {
    let known = stamps.get(file)
    if (known === undefined) {
      const { size, mtimeMs, ctimeMs } = fs.statSync(path.join(root, file), { throwIfNoEntry: false }) ?? {}
      stamps.set(file, (known = [size, mtimeMs, ctimeMs].join(' ')))
    }
    return known
  }
  // Everything a file has read, however deep.
  function sources(file: string, found = new Set<string>()) {
    const own = path.relative(root, file)
    if (found.has(own)) return found
    found.add(own)
    for (const { filename } of load.cache[file]?.children ?? []) if (filename) sources(filename, found)
    return found
  }

  const formats = [
    {
      end: '.json',
      write: (value: unknown): string | Buffer => JSON.stringify(value),
      read: (data: Buffer): unknown => JSON.parse(data.toString()),
    },
    { end: '.v8', write: serialize, read: deserialize },
  ].map((format) => ({ ...format, kept: {} as Record<string, Entry> }))
  /** The first format from which a value comes back the same. */
  const formatOf = (value: unknown) =>
    formats.find(({ write, read }) => {
      try {
        return isDeepStrictEqual(read(Buffer.from(write(value))), value)
      } catch {
        return false
      }
    })

  const files: Record<string, T> = {},
    known = new Map<string, { last: Entry; kept: Record<string, Entry> }>()
  for (const { end, read, kept } of formats)
    try {
      const list = read(fs.readFileSync(store + end)) as Record<string, Entry>
      for (const [name, last] of Object.entries(list)) known.set(name, { last, kept })
    } catch {
      // The first run in this checkout, or another version of Node.
    }
  let changed = false
  for (const name of fs.readdirSync(from).sort()) {
    if (!names.test(name)) continue
    const { last, kept } = known.get(name) ?? {}
    if (last && Object.entries(last.needs).every(([file, then]) => stamp(file) === then)) {
      files[name] = last.value as T
      kept![name] = last
      continue
    }
    const file = path.join(from, name),
      value = (files[name] = load(file).default)
    // A source that lists a folder itself has more sources than it can name. Such files load
    // each time, and so does anything that would not come back the same.
    const needs = sources(file),
      format = needs.has(path.relative(root, import.meta.filename)) ? undefined : formatOf(value)
    if (!format) continue
    // Somebody may save a source while this process reads it. The next one stores it then.
    const stamped = [...needs].map((file) => [file, stamp(file)])
    const old = (time: string) => +time < performance.timeOrigin
    if (!stamped.every(([, stamp]) => stamp.split(' ').slice(1).every(old))) continue
    format.kept[name] = { value, needs: Object.fromEntries(stamped) }
    changed = true
  }
  if (changed)
    for (const { end, write, kept } of formats) {
      // Test files start side by side. A reader sees the old list or the new one, never half of it.
      const part = store + end + '.' + process.pid
      try {
        fs.mkdirSync(path.dirname(store), { recursive: true })
        fs.writeFileSync(part, write(kept))
        fs.renameSync(part, store + end)
      } catch {
        fs.rmSync(part, { force: true })
      }
    }
  return files
}
