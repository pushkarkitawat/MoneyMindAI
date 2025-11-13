import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Get current month date range
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)

  // Fetch transactions for the month
  const { data: transactions, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .gte("transaction_date", startOfMonth.toISOString().split("T")[0])
    .lte("transaction_date", endOfMonth.toISOString().split("T")[0])

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const summary = transactions?.reduce(
    (acc, txn) => {
      if (txn.type === "income") {
        acc.totalIncome += txn.amount
      } else {
        acc.totalExpenses += txn.amount
      }
      return acc
    },
    { totalIncome: 0, totalExpenses: 0 },
  ) || { totalIncome: 0, totalExpenses: 0 }

  summary.totalIncome = Math.round(summary.totalIncome * 100) / 100
  summary.totalExpenses = Math.round(summary.totalExpenses * 100) / 100
  const savings = Math.round((summary.totalIncome - summary.totalExpenses) * 100) / 100

  return NextResponse.json({
    ...summary,
    savings,
    savingsRate: summary.totalIncome > 0 ? Math.round((savings / summary.totalIncome) * 100) : 0,
  })
}
