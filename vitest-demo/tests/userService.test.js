import { expect, test } from 'vitest'
import { getUserName } from '../src/userService'

test('returns user name for existing user', async () => {
  await expect(getUserName(1)).resolves.toBe('Anna')
})

test('throws error for missing user', async () => {
  await expect(getUserName(999)).rejects.toThrow('User not found')
})
