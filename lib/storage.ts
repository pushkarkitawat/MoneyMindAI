"use client"

export interface Transaction {
  id: string
  type: "income" | "expense"
  amount: number
  category: string
  description: string
  transactionDate: string
  createdAt: string
}

export interface User {
  uid: string
  email: string
}

const TRANSACTIONS_KEY = "smartbudget_transactions"
const USER_KEY = "smartbudget_user"

export const getTransactions = (): Transaction[] => {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(TRANSACTIONS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export const addTransaction = (transaction: Omit<Transaction, "id" | "createdAt">) => {
  const transactions = getTransactions()
  const newTransaction: Transaction = {
    ...transaction,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  transactions.push(newTransaction)
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions))
  return newTransaction
}

export const deleteTransaction = (id: string) => {
  const transactions = getTransactions()
  const filtered = transactions.filter((t) => t.id !== id)
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(filtered))
}

export const getUser = (): User | null => {
  if (typeof window === "undefined") return null
  try {
    const data = localStorage.getItem(USER_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

export const setUser = (user: User) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const logoutUser = () => {
  localStorage.removeItem(USER_KEY)
}
