import { expect, test } from 'claude-code/testing'

import { LOOK, problems } from './register.js'
import { SCENE } from './scene.js'

test('Desktop paints the colours', async () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})

// Glass over a moving backdrop leaks kernel graphics memory on Windows.
test('the scene under the glass stands still', async () => {
  expect(LOOK.backdrop).toMatchObject({ scene: 'harbour' })
  expect(SCENE).not.toMatch(/@keyframes|animation|transition|<animate|<set\b/)
})
