"use client"

import { useEffect, useState } from "react"
import { getTransactions } from "@/lib/storage"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Summary {
  totalIncome: number
  totalExpenses: number
  savings: number
  savingsRate: number
}

export function SummaryCards() {
  const [summary, setSummary] = useState<Summary>({
    totalIncome: 0,
    totalExpenses: 0,
    savings: 0,
    savingsRate: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const transactions = getTransactions()

    let income = 0
    let expenses = 0

    transactions.forEach((txn) => {
      if (txn.type === "income") {
        income += txn.amount
      } else {
        expenses += txn.amount
      }
    })

    const savings = income - expenses
    const savingsRate = income > 0 ? (savings / income) * 100 : 0

    setSummary({
      totalIncome: income,
      totalExpenses: expenses,
      savings,
      savingsRate: Math.round(savingsRate * 10) / 10,
    })
    setLoading(false)
  }, [])

  const cards = [
    {
      title: "Total Income",
      value: summary.totalIncome,
      color: "text-green-600",
      description: "Total earned",
    },
    {
      title: "Total Expenses",
      value: summary.totalExpenses,
      color: "text-red-600",
      description: "Total spent",
    },
    {
      title: "Savings",
      value: summary.savings,
      color: "text-primary",
      description: "Income minus expenses",
    },
    {
      title: "Savings Rate",
      value: `${summary.savingsRate}%`,
      color: "text-primary",
      description: "Percentage saved",
      isPercentage: true,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${card.color}`}>
              {loading ? "..." : card.isPercentage ? card.value : `$${Number.parseFloat(card.value as any).toFixed(2)}`}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
