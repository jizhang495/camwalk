import { suite } from 'node:test'
import { pathToFileURL } from 'node:url'

// Runs some test files one after another in this process. Each is a suite of its own, so its hooks
// stay with it, and it loads only when the one before has finished. See all.ts.
for (const file of process.argv.slice(2)) {
  process.send!({ start: file })
  await suite(file, async () => void (await import(pathToFileURL(file).href)))
}
process.send!({ done: true })
