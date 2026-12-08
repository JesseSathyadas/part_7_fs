import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { test, expect } from '@playwright/test'

const here = path.dirname(fileURLToPath(import.meta.url))
const src = path.resolve(here, '../../routed-anecdotes/src')

test('custom hooks are exported from src/hooks', () => {
  const source = fs.readFileSync(path.join(src, 'hooks/index.js'), 'utf8')
  expect(source).toMatch(/export\s+const\s+useField/)
  expect(source).toMatch(/export\s+const\s+useAnecdotes/)
  expect(source).toMatch(/\breset\b/)
  expect(source).toMatch(/\baddAnecdote\b/)
  expect(source).toMatch(/\bdeleteAnecdote\b/)
})

test('components use hooks directly and App does not pass hook data as props', () => {
  const app = fs.readFileSync(path.join(src, 'App.jsx'), 'utf8')
  const list = fs.readFileSync(path.join(src, 'components/AnecdoteList.jsx'), 'utf8')
  const create = fs.readFileSync(path.join(src, 'components/CreateNew.jsx'), 'utf8')
  expect(app).toMatch(/<AnecdoteList\s*\/>/)
  expect(app).toMatch(/<CreateNew\s*\/>/)
  expect(list).toMatch(/useAnecdotes\(/)
  expect(create).toMatch(/useAnecdotes\(/)
})
