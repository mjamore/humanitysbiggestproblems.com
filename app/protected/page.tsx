import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function Welcome() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return <h1 className="text-2xl font-bold">Welcome to Humanity&apos;s Biggest Problems</h1>;
}

export default function ProtectedPage() {
  return <Suspense><Welcome /></Suspense>;
}
