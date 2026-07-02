export function registerUser(email, sendEmail) {
  sendEmail(email, 'Welcome')
  return true
}
