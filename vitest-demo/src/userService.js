export async function getUserName(userId) {
  if (userId === 1) {
    return 'Anna'
  }

  throw new Error('User not found')
}
