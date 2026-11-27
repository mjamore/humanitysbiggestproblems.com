import { AuthShell } from "@/components/patterns/auth-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Muted } from "@/components/ui/typography"

export default function Page() {
  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <CardTitle>Thanks for signing up</CardTitle>
          <CardDescription>Check your email to confirm.</CardDescription>
        </CardHeader>
        <CardContent>
          <Muted>Confirm your account from the email we sent before you sign in.</Muted>
        </CardContent>
      </Card>
    </AuthShell>
  )
}
