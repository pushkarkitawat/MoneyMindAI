"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { SummaryCards } from "@/components/summary-cards"
import { CategoryPieChart } from "@/components/category-pie-chart"
import { MonthlyTrendsChart } from "@/components/monthly-trends-chart"
import { AISuggestionsPanel } from "@/components/ai-suggestions-panel"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const { user, loading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  const handleLogout = () => {
    logout()
    router.push("/auth/login")
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="space-y-4 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-balance">SmartBudget AI</h1>
            <p className="text-sm text-muted-foreground hidden sm:block">Manage your finances intelligently</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/transactions">
              <Button variant="outline" size="sm" className="text-xs sm:text-sm bg-transparent">
                Transactions
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-xs sm:text-sm">
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Summary Cards */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Financial Overview</h2>
          <SummaryCards />
        </section>

        {/* Charts - Stack on mobile, 2 columns on desktop */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CategoryPieChart />
          <MonthlyTrendsChart />
        </section>

        {/* AI Suggestions Panel */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Financial Recommendations</h2>
          <AISuggestionsPanel />
        </section>
      </div>
    </main>
  )
}
