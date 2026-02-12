import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

export async function writeJsonReport(filePath, data) {
  await mkdir(path.dirname(filePath), { recursive: true })
  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf-8')
}

export function printSummary(title, lines) {
  console.log(`\n=== ${title} ===`)
  for (const line of lines) {
    console.log(line)
  }
}
