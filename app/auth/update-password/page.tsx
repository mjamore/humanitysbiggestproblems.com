import { UpdatePasswordForm } from "@/components/auth/update-password-form"
import { AuthShell } from "@/components/patterns/auth-shell"

export default function Page() {
  return (
    <AuthShell>
      <UpdatePasswordForm />
    </AuthShell>
  )
}
