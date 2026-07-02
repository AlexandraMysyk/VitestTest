import { expect, test, vi } from 'vitest'
import { registerUser } from '../src/notifier'

test('sends welcome email after registration', () => {
  const sendEmail = vi.fn()

  registerUser('test@example.com', sendEmail)

  expect(sendEmail).toHaveBeenCalled()
  expect(sendEmail).toHaveBeenCalledWith('test@example.com', 'Welcome')
})
