import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { test, expect } from '@playwright/test'

const here = path.dirname(fileURLToPath(import.meta.url))
const src = path.join(here, '..', '..', 'bloglist', 'client', 'src')
const target = path.join(src, 'services', 'persistentUser.js')
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const full = path.join(dir, entry.name)
  if (entry.isDirectory()) return walk(full)
  return /\.jsx?$/.test(entry.name) ? [full] : []
})
const exported = (name, source) => new RegExp(`export\\s+(?:const|function)\\s+${name}\\b`).test(source)
  || (source.match(/export\\s*\\{[\\s\\S]*?\\}/g) || []).some(block => new RegExp(`\\b${name}\\b`).test(block))

test('persistent user service exists and exports its API', () => {
  expect(fs.existsSync(target)).toBe(true)
  const source = fs.readFileSync(target, 'utf8')
  for (const name of ['getUser', 'saveUser', 'removeUser']) expect(exported(name, source)).toBe(true)
})
test('localStorage access is isolated to persistentUser.js', () => {
  for (const file of walk(src).filter(file => file !== target)) {
    expect(fs.readFileSync(file, 'utf8'), path.relative(src, file)).not.toMatch(/localStorage/)
  }
})
test('application reads, saves, and removes the user through the service', () => {
  const sources = walk(src).filter(file => file !== target).map(file => fs.readFileSync(file, 'utf8')).join('\n')
  expect(sources).toMatch(/getUser\\s*\\(/)
  expect(sources).toMatch(/saveUser\\s*\\(/)
  expect(sources).toMatch(/removeUser\\s*\\(/)
})
