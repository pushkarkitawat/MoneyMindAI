"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export default function Home() {
  const { user, loading, error } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin" style={{ color: "hsl(var(--color-primary))" }} />
          <p className="text-muted-foreground">Loading SmartBudget AI...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <h1 className="mb-2 text-lg font-semibold text-red-900">Firebase Setup Required</h1>
          <p className="mb-4 text-sm text-red-700">{error}</p>
          <ol className="mb-4 text-left text-sm text-red-700">
            <li className="mb-2">
              <strong>Step 1:</strong> Visit firebase.google.com and create a new project
            </li>
            <li className="mb-2">
              <strong>Step 2:</strong> Go to Project Settings and copy your Web app config
            </li>
            <li className="mb-2">
              <strong>Step 3:</strong> Click "Vars" in the left sidebar and add these:
              <ul className="ml-4 mt-1 space-y-1 font-mono text-xs">
                <li>NEXT_PUBLIC_FIREBASE_API_KEY</li>
                <li>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN</li>
                <li>NEXT_PUBLIC_FIREBASE_PROJECT_ID</li>
                <li>NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET</li>
                <li>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID</li>
                <li>NEXT_PUBLIC_FIREBASE_APP_ID</li>
              </ul>
            </li>
            <li>
              <strong>Step 4:</strong> Refresh the page
            </li>
          </ol>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-2">
        <Button asChild>
          <Link href="/auth/login">Login</Link>
        </Button>
      </div>
    </div>
  )
}
