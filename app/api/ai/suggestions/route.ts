import { generateText } from "ai"
import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Get last 3 months of transactions
  const threeMonthsAgo = new Date()
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3)

  const { data: transactions, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .gte("transaction_date", threeMonthsAgo.toISOString().split("T")[0])

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Calculate spending by category
  const categorySpending: Record<string, number> = {}
  let totalExpenses = 0

  transactions?.forEach((txn) => {
    if (txn.type === "expense") {
      categorySpending[txn.category] = (categorySpending[txn.category] || 0) + txn.amount
      totalExpenses += txn.amount
    }
  })

  // Sort categories by spending
  const sortedCategories = Object.entries(categorySpending)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)

  // Create prompt for AI
  const spendingBreakdown = sortedCategories
    .map(([cat, amount]) => {
      const percentage = totalExpenses > 0 ? ((amount / totalExpenses) * 100).toFixed(1) : 0
      return `${cat}: $${amount.toFixed(2)} (${percentage}% of expenses)`
    })
    .join("\n")

  const prompt = `You are a personal finance advisor. Based on the following spending data from the last 3 months, provide 3-4 specific, actionable money-saving suggestions. Be concise and practical.

Spending breakdown:
${spendingBreakdown}

Total expenses: $${totalExpenses.toFixed(2)}

Provide suggestions in a friendly, encouraging tone. Focus on realistic changes they can make immediately.`

  try {
    const { text } = await generateText({
      model: "openai/gpt-3.5-turbo",
      prompt,
      maxTokens: 500,
    })

    return NextResponse.json({ suggestions: text })
  } catch (error) {
    console.error("AI error:", error)
    return NextResponse.json({
      suggestions: "Unable to generate suggestions at this time. Try again later.",
    })
  }
}
