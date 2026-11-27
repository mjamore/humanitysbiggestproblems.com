"use client"

import {
  BoldIcon,
  ChevronDownIcon,
  ItalicIcon,
  PlusIcon,
  SendIcon,
  UnderlineIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { DemoRow, type ShowcaseEntry } from "./showcase"

const BUTTON_VARIANTS = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const

function ButtonDemo() {
  return (
    <>
      <DemoRow label="Variants">
        {BUTTON_VARIANTS.map((variant) => (
          <Button key={variant} variant={variant} className="capitalize">
            {variant}
          </Button>
        ))}
      </DemoRow>
      <DemoRow label="Sizes">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add">
          <PlusIcon />
        </Button>
      </DemoRow>
      <DemoRow label="States">
        <Button>
          <SendIcon data-icon="inline-start" />
          With icon
        </Button>
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Loading
        </Button>
        <Button disabled variant="outline">
          Disabled
        </Button>
      </DemoRow>
    </>
  )
}

function ButtonGroupDemo() {
  return (
    <>
      <DemoRow label="Horizontal">
        <ButtonGroup>
          <Button variant="outline">Archive</Button>
          <Button variant="outline">Report</Button>
          <Button variant="outline" size="icon" aria-label="More">
            <ChevronDownIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <ButtonGroupText>https://</ButtonGroupText>
          <Button variant="outline">example.com</Button>
        </ButtonGroup>
      </DemoRow>
      <DemoRow label="Split">
        <ButtonGroup>
          <Button>Deploy</Button>
          <ButtonGroupSeparator />
          <Button size="icon" aria-label="Deploy options">
            <ChevronDownIcon />
          </Button>
        </ButtonGroup>
      </DemoRow>
    </>
  )
}

function ToggleDemo() {
  return (
    <DemoRow label="Variants and sizes">
      <Toggle aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline" aria-label="Italic" defaultPressed>
        <ItalicIcon />
      </Toggle>
      <Toggle size="sm" variant="outline">
        Small
      </Toggle>
      <Toggle size="lg" variant="outline">
        Large
      </Toggle>
      <Toggle disabled aria-label="Underline">
        <UnderlineIcon />
      </Toggle>
    </DemoRow>
  )
}

function ToggleGroupDemo() {
  return (
    <>
      <DemoRow label="Multiple">
        <ToggleGroup multiple variant="outline" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </DemoRow>
      <DemoRow label="Single, spaced">
        <ToggleGroup spacing={1} defaultValue={["week"]}>
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </DemoRow>
    </>
  )
}

function BadgeDemo() {
  return (
    <DemoRow label="Variants">
      {(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map(
        (variant) => (
          <Badge key={variant} variant={variant} className="capitalize">
            {variant}
          </Badge>
        ),
      )}
    </DemoRow>
  )
}

function KbdDemo() {
  return (
    <DemoRow label="Keys">
      <Kbd>⌘</Kbd>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
      <span className="text-sm text-muted-foreground">
        Press <Kbd>D</Kbd> to toggle dark mode
      </span>
    </DemoRow>
  )
}

function SpinnerDemo() {
  return (
    <DemoRow label="Sizes">
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8 text-primary" />
    </DemoRow>
  )
}

export const ACTION_PRIMITIVES: ShowcaseEntry[] = [
  { name: "Button", source: "components/ui/button.tsx", demo: ButtonDemo, wide: true },
  { name: "Button Group", source: "components/ui/button-group.tsx", demo: ButtonGroupDemo },
  { name: "Toggle", source: "components/ui/toggle.tsx", demo: ToggleDemo },
  { name: "Toggle Group", source: "components/ui/toggle-group.tsx", demo: ToggleGroupDemo },
  { name: "Badge", source: "components/ui/badge.tsx", demo: BadgeDemo },
  { name: "Kbd", source: "components/ui/kbd.tsx", demo: KbdDemo },
  { name: "Spinner", source: "components/ui/spinner.tsx", demo: SpinnerDemo },
]
