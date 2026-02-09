export type Person = {
  id: number
  name: string
  email: string
  age: number
}

export type Product = {
  id: number
  name: string
  category: string
  price: number
}

export type Sale = {
  id: number
  productId: number
  personId: number
  quantity: number
  date: string
}

export const persons: Person[] = [
  { id: 1, name: 'Aarav', email: 'aarav@example.com', age: 28 },
  { id: 2, name: 'Diya', email: 'diya@example.com', age: 34 },
  { id: 3, name: 'Kabir', email: 'kabir@example.com', age: 41 },
  { id: 4, name: 'Meera', email: 'meera@example.com', age: 25 },
  { id: 5, name: 'Ishaan', email: 'ishaan@example.com', age: 37 },
]

export const products: Product[] = [
  { id: 101, name: 'Notebook', category: 'Office', price: 3.5 },
  { id: 102, name: 'Pen', category: 'Office', price: 1.2 },
  { id: 103, name: 'Backpack', category: 'Travel', price: 28.0 },
  { id: 104, name: 'Headphones', category: 'Electronics', price: 65.0 },
  { id: 105, name: 'Coffee Beans', category: 'Grocery', price: 12.5 },
]

export const sales: Sale[] = [
  { id: 1001, productId: 101, personId: 1, quantity: 10, date: '2026-02-01' },
  { id: 1002, productId: 105, personId: 2, quantity: 3, date: '2026-02-02' },
  { id: 1003, productId: 104, personId: 3, quantity: 1, date: '2026-02-03' },
  { id: 1004, productId: 103, personId: 4, quantity: 2, date: '2026-02-03' },
  { id: 1005, productId: 102, personId: 5, quantity: 20, date: '2026-02-04' },
  { id: 1006, productId: 101, personId: 2, quantity: 5, date: '2026-02-05' },
  { id: 1007, productId: 105, personId: 1, quantity: 2, date: '2026-02-06' },
]

export function getSalesByProduct() {
  const productById = new Map(products.map((p) => [p.id, p]))
  const totals = new Map<number, number>()

  for (const s of sales) {
    totals.set(s.productId, (totals.get(s.productId) ?? 0) + s.quantity)
  }

  return Array.from(totals.entries()).map(([productId, totalQty]) => {
    const product = productById.get(productId)
    return {
      id: productId,
      product: product?.name ?? String(productId),
      quantity: totalQty,
    }
  })
}
