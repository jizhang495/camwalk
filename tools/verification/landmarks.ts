// Images are an explicit subset of the directory. Navigation and developer
// cameras can grow independently of the player-facing map assets.
export function checkLandmarks(
  names: readonly string[],
  views: readonly { name: string; src: string }[],
  directory: readonly string[],
  files: readonly string[]
) {
  const errors: string[] = []
  const expected = new Set<string>()
  if (names.length > 50) errors.push('Select at most 50 landmark previews')
  if (new Set(names).size !== names.length) errors.push('Duplicate landmark selection')
  for (const name of names) {
    if (!directory.includes(name)) errors.push('Unknown landmark: ' + name)
    const view = views.find((v) => v.name === name)
    if (!view) {
      errors.push('No camera for landmark: ' + name)
      continue
    }
    const file = view.src.split('/').at(-1)!
    if (expected.has(file)) errors.push('Duplicate preview file: ' + file)
    if (!files.includes(file)) errors.push('Missing preview: ' + file)
    expected.add(file)
  }
  for (const file of files)
    if (/\.webp$/i.test(file) && !expected.has(file)) errors.push('Unused preview: ' + file)
  return errors
}
