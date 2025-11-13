import { getTransactions } from "./storage"

export interface SpendingAnalysis {
  categorySpending: Record<string, number>
  totalExpense: number
  totalIncome: number
  highestCategory: { category: string; amount: number; percentage: number } | null
  secondHighestCategory: { category: string; amount: number; percentage: number } | null
}

export function analyzeSpendings(): SpendingAnalysis {
  const transactions = getTransactions()

  const categorySpending: Record<string, number> = {}
  let totalExpense = 0
  let totalIncome = 0

  transactions.forEach((txn) => {
    if (txn.type === "expense") {
      totalExpense += txn.amount
      categorySpending[txn.category] = (categorySpending[txn.category] || 0) + txn.amount
    } else if (txn.type === "income") {
      totalIncome += txn.amount
    }
  })

  const sortedCategories = Object.entries(categorySpending).sort(([, a], [, b]) => b - a)

  const highestCategory =
    sortedCategories.length > 0
      ? {
          category: sortedCategories[0][0],
          amount: sortedCategories[0][1],
          percentage: (sortedCategories[0][1] / totalExpense) * 100,
        }
      : null

  const secondHighestCategory =
    sortedCategories.length > 1
      ? {
          category: sortedCategories[1][0],
          amount: sortedCategories[1][1],
          percentage: (sortedCategories[1][1] / totalExpense) * 100,
        }
      : null

  return {
    categorySpending,
    totalExpense,
    totalIncome,
    highestCategory,
    secondHighestCategory,
  }
}

export function generateSuggestions(): { suggestions: string[]; totalSavings: number } {
  const analysis = analyzeSpendings()

  if (analysis.totalExpense === 0) {
    return {
      suggestions: ["Start by adding your expenses to get personalized recommendations."],
      totalSavings: 0,
    }
  }

  const suggestions: string[] = []
  let totalSavings = 0

  // Suggestion 1: Based on highest spending category
  if (analysis.highestCategory) {
    const { category, amount, percentage } = analysis.highestCategory
    const potentialSavings = amount * 0.15 // 15% reduction potential

    if (category === "food") {
      suggestions.push(
        `You spent $${amount.toFixed(2)} on food (${percentage.toFixed(1)}% of expenses). Try meal planning and cooking at home 3-4 times per week to save ~$${potentialSavings.toFixed(2)}/month.`,
      )
    } else if (category === "travel") {
      suggestions.push(
        `Your travel expenses are $${amount.toFixed(2)} (${percentage.toFixed(1)}%). Carpool or use public transport 2-3 times per week to save ~$${potentialSavings.toFixed(2)}/month.`,
      )
    } else if (category === "entertainment") {
      suggestions.push(
        `Entertainment costs you $${amount.toFixed(2)} (${percentage.toFixed(1)}%). Set a monthly budget and use free alternatives to save ~$${potentialSavings.toFixed(2)}/month.`,
      )
    } else if (category === "bills") {
      suggestions.push(
        `Bills total $${amount.toFixed(2)} (${percentage.toFixed(1)}%). Review subscriptions and negotiate rates to potentially save ~$${potentialSavings.toFixed(2)}/month.`,
      )
    }

    totalSavings += potentialSavings
  }

  // Suggestion 2: Based on second highest category
  if (analysis.secondHighestCategory) {
    const { category, amount, percentage } = analysis.secondHighestCategory
    const potentialSavings = amount * 0.1 // 10% reduction potential

    if (category === "food") {
      suggestions.push(
        `Your secondary expense is food at $${amount.toFixed(2)} (${percentage.toFixed(1)}%). Pack lunch from home 3 times per week to save ~$${potentialSavings.toFixed(2)}/month.`,
      )
    } else if (category === "travel") {
      suggestions.push(
        `Travel expenses of $${amount.toFixed(2)} (${percentage.toFixed(1)}%) could be reduced by planning trips ahead. Save ~$${potentialSavings.toFixed(2)}/month on fuel/transport.`,
      )
    } else if (category === "entertainment") {
      suggestions.push(
        `You're spending $${amount.toFixed(2)} on entertainment (${percentage.toFixed(1)}%). Reduce by 1 outing per month to save ~$${potentialSavings.toFixed(2)}/month.`,
      )
    } else if (category === "bills") {
      suggestions.push(
        `${category} expenses are $${amount.toFixed(2)} (${percentage.toFixed(1)}%). Compare providers quarterly to ensure you're getting the best rates and save ~$${potentialSavings.toFixed(2)}/month.`,
      )
    }

    totalSavings += potentialSavings
  }

  // Suggestion 3: General savings rate
  const savingsRate = ((analysis.totalIncome - analysis.totalExpense) / analysis.totalIncome) * 100
  if (savingsRate < 20) {
    const targetAmount = analysis.totalIncome * 0.2 - analysis.totalExpense
    suggestions.push(
      `Your current savings rate is ${savingsRate.toFixed(1)}%. Aim to increase it to 20% by reducing discretionary spending by $${Math.max(0, targetAmount).toFixed(2)}/month.`,
    )
  } else {
    suggestions.push(
      `Great job! Your savings rate is ${savingsRate.toFixed(1)}%. Keep maintaining this discipline and consider investing your savings.`,
    )
  }

  // Suggestion 4: Emergency fund advice
  const monthlyExpense = analysis.totalExpense
  suggestions.push(
    `Build an emergency fund with 3-6 months of expenses ($${(monthlyExpense * 3).toFixed(2)} - $${(monthlyExpense * 6).toFixed(2)}). This provides financial security against unexpected events.`,
  )

  return { suggestions, totalSavings }
}
