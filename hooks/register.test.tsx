import { expect, test } from 'claude-code/testing'

import { problems } from './register.js'

test('Desktop paints the colours', async () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})
