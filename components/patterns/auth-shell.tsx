/** Centers a narrow column on the screen, for sign-in and other single-form Pages. */
function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main
      data-slot="auth-shell"
      className="flex min-h-svh w-full items-center justify-center p-6 md:p-10"
    >
      <div className="flex w-full max-w-sm flex-col gap-6">{children}</div>
    </main>
  )
}

export { AuthShell }
