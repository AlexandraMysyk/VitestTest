import { describe, expect, test } from 'vitest'
import { add, divide, isAdult, multiply, subtract, getEvenNumbers, calculateDiscount } from '../src/calculator'

describe('calculator', () => {
  test('adds two numbers', () => {
    expect(add(2, 3)).toBe(5)
  })

  test('subtracts two numbers',()=>{
    expect(subtract(3,7)).toBe(-4)
  })

  test('multiplies two numbers', ()=>{
    expect(multiply(4,8)).toBe(32)
  })

  test('divides two numbers', () => {
    expect(divide(10, 2)).toBe(5)
  })

  test('throws an error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero')
  })

  test('checks whether a person is adult', () => {
    expect(isAdult(18)).toBe(true)
    expect(isAdult(17)).toBe(false)
  })

  test('returns only even numbers', () => {
  expect(getEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6])
  })

  test('calculates discount', ()=>{
    expect(calculateDiscount(100,30)).toBe(70)
  })

  test('throws error for invalid discount percent', ()=>{
    expect(()=>calculateDiscount(100,-1)).toThrow('Invalid discount percent')
  })
})
