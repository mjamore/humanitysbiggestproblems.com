import { SignUpForm } from "@/components/auth/sign-up-form"
import { AuthShell } from "@/components/patterns/auth-shell"

export default function Page() {
  return (
    <AuthShell>
      <SignUpForm />
    </AuthShell>
  )
}
