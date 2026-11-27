import { Suspense } from "react"

import { AuthShell } from "@/components/patterns/auth-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Muted } from "@/components/ui/typography"

async function ErrorContent({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams
  return (
    <Muted>
      {params?.error ? `Code error: ${params.error}` : "An unspecified error occurred."}
    </Muted>
  )
}

export default function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <CardTitle>Sorry, something went wrong.</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense>
            <ErrorContent searchParams={searchParams} />
          </Suspense>
        </CardContent>
      </Card>
    </AuthShell>
  )
}
