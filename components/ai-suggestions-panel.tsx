"use client"

import { useState } from "react"
import { generateSuggestions } from "@/lib/suggestions-engine"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingUp } from "lucide-react"

export function AISuggestionsPanel() {
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [totalSavings, setTotalSavings] = useState(0)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleGenerateSuggestions = () => {
    const { suggestions: generatedSuggestions, totalSavings: savings } = generateSuggestions()
    setSuggestions(generatedSuggestions)
    setTotalSavings(savings)
    setShowSuggestions(true)
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-primary" />
          <div>
            <CardTitle>Smart Financial Insights</CardTitle>
            <CardDescription>Personalized money-saving recommendations</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGenerateSuggestions} className="w-full sm:w-auto">
          <TrendingUp className="h-4 w-4 mr-2" />
          Get Personalized Tips
        </Button>

        {showSuggestions && suggestions.length > 0 && (
          <div className="space-y-3">
            {/* Potential savings banner */}
            {totalSavings > 0 && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-semibold text-green-900">
                  Potential Monthly Savings: ${totalSavings.toFixed(2)}
                </p>
              </div>
            )}

            {/* Suggestions list */}
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex gap-3">
                    <div className="text-primary font-semibold min-w-fit">{index + 1}.</div>
                    <p className="text-sm leading-relaxed text-foreground">{suggestion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!showSuggestions && (
          <p className="text-sm text-muted-foreground">
            Click the button above to get personalized financial recommendations based on your spending patterns.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
