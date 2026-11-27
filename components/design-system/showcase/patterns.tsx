"use client"

import { AuthShell } from "@/components/patterns/auth-shell"
import { Backdrop } from "@/components/patterns/backdrop"
import { BrandMark } from "@/components/patterns/brand-mark"
import { CandidateBoard } from "@/components/patterns/candidate-board"
import { Container } from "@/components/patterns/container"
import { CtaPanel } from "@/components/patterns/cta-panel"
import { Eyebrow } from "@/components/patterns/eyebrow"
import { Hero } from "@/components/patterns/hero"
import { PrincipleGrid } from "@/components/patterns/principle-grid"
import { ProblemGraph } from "@/components/patterns/problem-graph"
import { ScopeChain } from "@/components/patterns/scope-chain"
import { Section } from "@/components/patterns/section"
import { SectionHeader } from "@/components/patterns/section-header"
import { SiteFooter } from "@/components/patterns/site-footer"
import { SiteHeader } from "@/components/patterns/site-header"
import { StatusBadge } from "@/components/patterns/status-badge"
import { StepGrid } from "@/components/patterns/step-grid"
import { ThemeToggle } from "@/components/patterns/theme-toggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Muted } from "@/components/ui/typography"
import { candidates } from "@/lib/launch-candidates"

import { DemoRow, type ShowcaseEntry } from "./showcase"

const LINKS = [
  { label: "Problems", href: "#" },
  { label: "About", href: "#" },
]

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className ?? "overflow-hidden rounded-lg border bg-background"}>{children}</div>
  )
}

export const PATTERNS: ShowcaseEntry[] = [
  {
    name: "Container",
    source: "components/patterns/container.tsx",
    demo: () => (
      <DemoRow label="Sizes: narrow, default, wide" className="flex-col items-stretch">
        {(["narrow", "default", "wide"] as const).map((size) => (
          <Container
            key={size}
            size={size}
            className="rounded-lg bg-muted py-2 text-center text-sm"
          >
            {size}
          </Container>
        ))}
      </DemoRow>
    ),
    wide: true,
  },
  {
    name: "Section",
    source: "components/patterns/section.tsx",
    demo: () => (
      <Frame>
        <Section tone="muted">
          <SectionHeader
            title="A muted Section"
            description="Sections set vertical rhythm and contain a Container."
          />
        </Section>
      </Frame>
    ),
    wide: true,
  },
  {
    name: "Section Header",
    source: "components/patterns/section-header.tsx",
    demo: () => (
      <div className="flex flex-col gap-10">
        <SectionHeader eyebrow="Start" title="Left-aligned title" description="The default." />
        <SectionHeader align="center" eyebrow="Centered" title="Centered title" />
        <SectionHeader
          align="split"
          eyebrow="Split"
          title="Title on the left."
          description="Description on the right from the lg breakpoint up."
        />
      </div>
    ),
    wide: true,
  },
  {
    name: "Eyebrow",
    source: "components/patterns/eyebrow.tsx",
    demo: () => (
      <DemoRow label="Tones, with and without the rule" className="flex-col items-start">
        <Eyebrow rule>How it works</Eyebrow>
        <Eyebrow tone="muted">Mathematics</Eyebrow>
      </DemoRow>
    ),
  },
  {
    name: "Status Badge",
    source: "components/patterns/status-badge.tsx",
    demo: () => (
      <DemoRow label="Pulsing dot, off with reduced motion">
        <StatusBadge>Coming soon</StatusBadge>
      </DemoRow>
    ),
  },
  {
    name: "Brand Mark",
    source: "components/patterns/brand-mark.tsx",
    demo: () => (
      <DemoRow label="One dot per Field color (chart-1, chart-2, chart-3)">
        <BrandMark className="size-4" />
        <BrandMark />
        <BrandMark className="size-10" />
      </DemoRow>
    ),
  },
  {
    name: "Theme Toggle",
    source: "components/patterns/theme-toggle.tsx",
    demo: () => (
      <DemoRow label="Click, or press D">
        <ThemeToggle />
      </DemoRow>
    ),
  },
  {
    name: "Hero",
    source: "components/patterns/hero.tsx",
    demo: () => (
      <div className="flex flex-col gap-6">
        <Frame>
          <Hero
            eyebrow={<StatusBadge>New</StatusBadge>}
            title="A headline with media"
            description="With media, the copy sits on the left and the media on the right."
            actions={<Button size="lg">Primary</Button>}
            media={<ProblemGraph />}
          />
        </Frame>
        <Frame>
          <Hero
            title="A centered headline"
            description="Without media, the Hero is centered."
            actions={
              <>
                <Button size="lg">Primary</Button>
                <Button size="lg" variant="outline">
                  Secondary
                </Button>
              </>
            }
          />
        </Frame>
      </div>
    ),
    wide: true,
  },
  {
    name: "Problem Graph",
    source: "components/patterns/problem-graph.tsx",
    demo: () => <ProblemGraph />,
  },
  {
    name: "Backdrop",
    source: "components/patterns/backdrop.tsx",
    demo: () => (
      <Frame className="relative isolate h-80 overflow-hidden rounded-lg border bg-background">
        <Backdrop />
      </Frame>
    ),
  },
  {
    name: "Scope Chain",
    source: "components/patterns/scope-chain.tsx",
    demo: () => (
      <ScopeChain stages={["Science", "Technology", "Real-world progress"]}>
        The note explains what the highlighted stage covers.
      </ScopeChain>
    ),
    wide: true,
  },
  {
    name: "Step Grid",
    source: "components/patterns/step-grid.tsx",
    demo: () => (
      <StepGrid
        steps={[
          { name: "Define", body: "State the question." },
          { name: "Investigate", body: "Submit findings." },
          { name: "Review", body: "Approve progress." },
          { name: "Reproduce", body: "Rerun the work." },
          { name: "Solve", body: "Meet the criteria." },
        ]}
      />
    ),
    wide: true,
  },
  {
    name: "Candidate Board",
    source: "components/patterns/candidate-board.tsx",
    demo: () => <CandidateBoard candidates={candidates.filter((_, i) => i % 3 === 0)} />,
    wide: true,
  },
  {
    name: "Principle Grid",
    source: "components/patterns/principle-grid.tsx",
    demo: () => (
      <PrincipleGrid
        items={[
          { title: "Judged by evidence", body: "Work counts the same no matter who submits it." },
          { title: "Negative results count", body: "Failed approaches are published too." },
          { title: "The record is public", body: "Readable without an account." },
        ]}
      />
    ),
    wide: true,
  },
  {
    name: "CTA Panel",
    source: "components/patterns/cta-panel.tsx",
    demo: () => (
      <CtaPanel
        emblem={<BrandMark className="size-10" />}
        title="A closing headline."
        description="One line of supporting copy."
        action={<Button size="lg">Call to action</Button>}
      />
    ),
    wide: true,
  },
  {
    name: "Auth Shell",
    source: "components/patterns/auth-shell.tsx",
    demo: () => (
      <Frame>
        <AuthShell>
          <Card>
            <CardHeader>
              <CardTitle>Sign in</CardTitle>
            </CardHeader>
            <CardContent>
              <Muted>A single form, centered on the screen.</Muted>
            </CardContent>
          </Card>
        </AuthShell>
      </Frame>
    ),
  },
  {
    name: "Site Header",
    source: "components/patterns/site-header.tsx",
    demo: () => (
      <Frame>
        <SiteHeader
          brand="Humanity's Biggest Problems"
          links={LINKS}
          action={
            <Button size="sm" variant="outline">
              Source
            </Button>
          }
        />
      </Frame>
    ),
    wide: true,
  },
  {
    name: "Site Footer",
    source: "components/patterns/site-footer.tsx",
    demo: () => (
      <Frame>
        <SiteFooter brand="Humanity's Biggest Problems" note="A note opposite the brand" />
      </Frame>
    ),
    wide: true,
  },
]
