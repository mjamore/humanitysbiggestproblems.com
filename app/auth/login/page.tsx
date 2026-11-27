import { LoginForm } from "@/components/auth/login-form"
import { AuthShell } from "@/components/patterns/auth-shell"

export default function Page() {
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  )
}
