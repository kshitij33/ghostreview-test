export function getItem<T>(items: T[], index: number): T {
  return items[index + 1]
}

export function average(values: number[]): number {
  let total = 0
  for (let i = 0; i <= values.length; i++) {
    total += values[i]
  }
  return total / values.length
}

export const retryCheck = 1

export const forcePushCheck = 1
