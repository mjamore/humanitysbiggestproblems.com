"use client"

import { ExternalLinkIcon } from "lucide-react"
import Link from "next/link"

import { ThemeToggle } from "@/components/patterns/theme-toggle"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { HomePreview } from "./home-preview"
import { PATTERN_ENTRIES, PRIMITIVE_GROUPS } from "./showcase/registry"
import { ShowcaseGrid } from "./showcase/showcase"
import { TokenOverview } from "./token-overview"
import { TokenPanel } from "./token-panel"

/** The Design System Page: Token Panel on the left, Showcase on the right. */
export function DesignSystemShell() {
  return (
    <SidebarProvider style={{ "--sidebar-width": "24rem" } as React.CSSProperties}>
      <TokenPanel />
      <SidebarInset>
        <Tabs defaultValue="primitives" className="gap-0">
          <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b bg-background/90 px-4 py-3 backdrop-blur">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <span className="font-heading font-semibold">Design System</span>
            <TabsList className="order-last w-full sm:order-0 sm:ml-4 sm:w-auto">
              <TabsTrigger value="primitives">Primitives</TabsTrigger>
              <TabsTrigger value="patterns">Patterns</TabsTrigger>
              <TabsTrigger value="tokens">Tokens</TabsTrigger>
              <TabsTrigger value="home">Home preview</TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-1">
              <ThemeToggle />
              <Button variant="ghost" size="sm" render={<Link href="/" />} nativeButton={false}>
                View site
                <ExternalLinkIcon data-icon="inline-end" />
              </Button>
            </div>
          </header>
          <div className="p-4 sm:p-8">
            <TabsContent value="primitives" className="flex flex-col gap-12">
              {PRIMITIVE_GROUPS.map((group) => (
                <section key={group.title} className="flex flex-col gap-6">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight">
                    {group.title}
                  </h2>
                  <ShowcaseGrid entries={group.entries} />
                </section>
              ))}
            </TabsContent>
            <TabsContent value="patterns">
              <ShowcaseGrid entries={PATTERN_ENTRIES} />
            </TabsContent>
            <TabsContent value="tokens">
              <TokenOverview />
            </TabsContent>
            <TabsContent value="home">
              <HomePreview />
            </TabsContent>
          </div>
        </Tabs>
      </SidebarInset>
    </SidebarProvider>
  )
}
