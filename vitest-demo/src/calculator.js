export function add(a, b) {
  return a + b
}

export function subtract(a,b){
    return a-b
}

export function multiply(a,b){
    return a*b
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero')
  }

  return a / b
}

export function isAdult(age) {
  return age >= 18
}

export function getEvenNumbers(numbers) {
  return numbers.filter((number) => number % 2 === 0)
}

export function calculateDiscount(price, percent) {
  if (percent < 0 || percent > 100) {
    throw new Error('Invalid discount percent')
  }
  return price - price * percent / 100
}