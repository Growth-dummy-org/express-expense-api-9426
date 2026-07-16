// Node/Express + TypeScript expense API (build variant 2)

export interface Expense {
  id: number
  name: string
  notes?: string
}

const items: Expense[] = []
let seq = 0

export function all(): Expense[] {
  return items
}

export function add(name: string): Expense {
  const item: Expense = { id: ++seq, name }
  items.push(item)
  return item
}
