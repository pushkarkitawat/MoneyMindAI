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

  // Get last 12 months of data
  const monthsData: Record<string, { income: number; expenses: number }> = {}
  const now = new Date()

  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const key = date.toISOString().slice(0, 7)
    monthsData[key] = { income: 0, expenses: 0 }
  }

  const { data: transactions, error } = await supabase.from("transactions").select("*").eq("user_id", user.id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  transactions?.forEach((txn) => {
    const monthKey = txn.transaction_date.slice(0, 7)
    if (monthsData[monthKey]) {
      if (txn.type === "income") {
        monthsData[monthKey].income += txn.amount
      } else {
        monthsData[monthKey].expenses += txn.amount
      }
    }
  })

  const data = Object.entries(monthsData).map(([month, values]) => ({
    month: new Date(month + "-01").toLocaleDateString("en-US", { month: "short" }),
    income: Math.round(values.income * 100) / 100,
    expenses: Math.round(values.expenses * 100) / 100,
  }))

  return NextResponse.json(data)
}
