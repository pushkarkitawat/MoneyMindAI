"use client"

import { useEffect, useState } from "react"
import { getTransactions, deleteTransaction, type Transaction } from "@/lib/storage"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

interface TransactionListProps {
  refreshTrigger?: number
}

const CATEGORY_COLORS: Record<string, string> = {
  food: "bg-orange-100 text-orange-800",
  travel: "bg-blue-100 text-blue-800",
  bills: "bg-red-100 text-red-800",
  entertainment: "bg-purple-100 text-purple-800",
  salary: "bg-green-100 text-green-800",
  other: "bg-gray-100 text-gray-800",
}

export function TransactionList({ refreshTrigger }: TransactionListProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState("all")
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7))

  useEffect(() => {
    const txns = getTransactions()
    setTransactions(txns)
    setLoading(false)
  }, [refreshTrigger])

  const filteredTransactions = transactions.filter((txn) => {
    const categoryMatch = category === "all" || txn.category === category
    const monthMatch = txn.transactionDate.startsWith(month)
    return categoryMatch && monthMatch
  })

  const handleDelete = (id: string) => {
    deleteTransaction(id)
    setTransactions(getTransactions())
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
        <CardDescription>Your recent financial records</CardDescription>

        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="food">Food</SelectItem>
              <SelectItem value="travel">Travel</SelectItem>
              <SelectItem value="bills">Bills</SelectItem>
              <SelectItem value="entertainment">Entertainment</SelectItem>
              <SelectItem value="salary">Salary</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>

          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="px-3 py-2 border border-border rounded-md"
          />
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="text-center py-8 text-muted-foreground">Loading...</div>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">No transactions found</div>
        ) : (
          <div className="space-y-2">
            {filteredTransactions.map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${CATEGORY_COLORS[txn.category]}`}>
                      {txn.category}
                    </span>
                    <span className="font-medium">{txn.description || "Unnamed"}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(txn.transactionDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`font-semibold ${txn.type === "income" ? "text-green-600" : "text-red-600"}`}>
                    {txn.type === "income" ? "+" : "-"}${txn.amount.toFixed(2)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(txn.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
