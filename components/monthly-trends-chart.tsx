"use client"

import { useEffect, useState } from "react"
import { getTransactions } from "@/lib/storage"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface TrendData {
  month: string
  income: number
  expenses: number
}

export function MonthlyTrendsChart() {
  const [data, setData] = useState<TrendData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const transactions = getTransactions()
    const monthlyMap: Record<string, { income: number; expenses: number }> = {}

    transactions.forEach((trans) => {
      const date = new Date(trans.transactionDate)
      const monthKey = date.toLocaleString("default", { month: "short", year: "numeric" })

      if (!monthlyMap[monthKey]) {
        monthlyMap[monthKey] = { income: 0, expenses: 0 }
      }

      if (trans.type === "income") {
        monthlyMap[monthKey].income += trans.amount
      } else {
        monthlyMap[monthKey].expenses += trans.amount
      }
    })

    const chartData = Object.entries(monthlyMap)
      .map(([month, values]) => ({
        month,
        income: Number.parseFloat(values.income.toFixed(2)),
        expenses: Number.parseFloat(values.expenses.toFixed(2)),
      }))
      .slice(-12)

    setData(chartData)
    setLoading(false)
  }, [])

  if (loading)
    return (
      <Card>
        <CardContent className="pt-6 flex justify-center">Loading...</CardContent>
      </Card>
    )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Trends</CardTitle>
        <CardDescription>Your income and expenses over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="hsl(var(--color-chart-4))" name="Income" strokeWidth={2} />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="hsl(var(--color-chart-1))"
              name="Expenses"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
