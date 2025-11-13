"use client"

import { useEffect, useState } from "react"
import { getTransactions } from "@/lib/storage"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface CategoryData {
  name: string
  value: number
}

const COLORS = [
  "hsl(var(--color-chart-1))",
  "hsl(var(--color-chart-2))",
  "hsl(var(--color-chart-3))",
  "hsl(var(--color-chart-4))",
  "hsl(var(--color-chart-5))",
]

export function CategoryPieChart() {
  const [data, setData] = useState<CategoryData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const transactions = getTransactions()
    const categoryMap: Record<string, number> = {}

    transactions.forEach((trans) => {
      if (trans.type === "expense") {
        categoryMap[trans.category] = (categoryMap[trans.category] || 0) + trans.amount
      }
    })

    const chartData = Object.entries(categoryMap).map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: Number.parseFloat(value.toFixed(2)),
    }))

    setData(chartData)
    setLoading(false)
  }, [])

  if (loading)
    return (
      <Card>
        <CardContent className="pt-6 flex justify-center">Loading...</CardContent>
      </Card>
    )

  if (data.length === 0)
    return (
      <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
          <CardDescription>Distribution of your expenses</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 text-center text-muted-foreground">No expense data yet</CardContent>
      </Card>
    )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>Distribution of your expenses</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: $${value}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
