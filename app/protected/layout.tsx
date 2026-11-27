import { AuthButton } from "@/components/auth-button";
import { EnvVarWarning } from "@/components/env-var-warning";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen">
      <nav className="border-b border-foreground/10">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 text-sm">
          <Link href="/" className="font-semibold">Humanity&apos;s Biggest Problems</Link>
          {!hasEnvVars ? <EnvVarWarning /> : <Suspense><AuthButton /></Suspense>}
        </div>
      </nav>
      <div className="mx-auto max-w-5xl p-5">{children}</div>
    </main>
  );
}
