import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const load = (lang) => JSON.parse(readFileSync(new URL(`../src/i18n/locales/${lang}.json`, import.meta.url), 'utf8'))
const flat = (o, prefix = '') =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? flat(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]))
const placeholders = (s) => (s.match(/{{\w+}}/g) ?? []).sort().join()
const en = flat(load('en'))

for (const lang of ['nl', 'fr', 'it']) {
  test(`${lang} has the same keys and placeholders as en`, () => {
    const other = new Map(flat(load(lang)))
    assert.deepEqual([...other.keys()].sort(), en.map(([k]) => k).sort())
    for (const [key, value] of en) assert.equal(placeholders(other.get(key)), placeholders(value), key)
  })
}

test('no locale has an empty string', () => {
  for (const lang of ['en', 'nl', 'fr', 'it']) for (const [key, value] of flat(load(lang))) assert.ok(value.trim(), `${lang} ${key}`)
})
