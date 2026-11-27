"use client"

import { ChevronRightIcon, DownloadIcon, LockIcon, RotateCcwIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MIN_TEXT_CONTRAST, contrastRatio, parseColor } from "@/lib/design-system/color"
import { useTokenBaseline, useTokenOverrides } from "@/lib/design-system/hooks"
import {
  countOverrides,
  overrideBucket,
  overrideStore,
  resolveToken,
  setOverride,
  type ColorMode,
  type TokenBaseline,
  type TokenOverrides,
} from "@/lib/design-system/overrides"
import {
  CONTRAST_PAIRS,
  EDITABLE_TOKENS,
  EDITABLE_TOKEN_BY_NAME,
  FIXED_TOKENS,
  TOKEN_CATEGORIES,
  type EditableToken,
} from "@/lib/design-system/token-manifest"

import {
  ColorControl,
  FontControl,
  NumericControl,
  ShadowControl,
  type ControlProps,
} from "./token-controls"
import { TokenPatchDialog } from "./token-patch-dialog"

const CONTROLS: Record<EditableToken["control"], (props: ControlProps) => React.ReactNode> = {
  color: ColorControl,
  font: FontControl,
  length: NumericControl,
  number: NumericControl,
  shadow: ShadowControl,
}

interface TokenContext {
  mode: ColorMode
  overrides: TokenOverrides
  baseline: TokenBaseline
}

const groupBy = <T, K extends string>(items: readonly T[], key: (item: T) => K) => {
  const groups = new Map<K, T[]>()
  for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item])
  return groups
}

function TokenRow({ token, context }: { token: EditableToken; context: TokenContext }) {
  const { mode, overrides, baseline } = context
  const value = resolveToken(token.name, mode, overrides, baseline)
  const isOverridden = token.name in overrides[overrideBucket(token.name, mode)]
  const Control = CONTROLS[token.control]
  const update = (name: string, next: string | null) =>
    overrideStore.set(setOverride(overrideStore.getSnapshot(), baseline, name, mode, next))

  const lineHeight = token.lineHeightToken
    ? EDITABLE_TOKEN_BY_NAME.get(token.lineHeightToken)
    : undefined
  const lineHeightOverridden =
    lineHeight !== undefined && lineHeight.name in overrides[overrideBucket(lineHeight.name, mode)]

  return (
    <Collapsible className="group/row rounded-lg data-open:bg-sidebar-accent/50">
      <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-sidebar-accent">
        <ChevronRightIcon className="size-3.5 shrink-0 text-muted-foreground transition-transform group-data-open/row:rotate-90" />
        {token.control === "color" && (
          <span
            aria-hidden
            className="size-4 shrink-0 rounded-full border"
            style={{ background: value }}
          />
        )}
        <span className="min-w-0 flex-1 truncate text-sm">{token.label}</span>
        {(isOverridden || lineHeightOverridden) && (
          <span className="size-1.5 shrink-0 rounded-full bg-sidebar-primary" />
        )}
        <span className="max-w-28 truncate font-mono text-xs text-muted-foreground">{value}</span>
      </CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col gap-3 px-2 pt-1 pb-3">
        <div className="flex items-center justify-between gap-2">
          <code className="font-mono text-xs text-muted-foreground">{token.name}</code>
          {isOverridden && (
            <Button size="xs" variant="ghost" onClick={() => update(token.name, null)}>
              <RotateCcwIcon data-icon="inline-start" />
              Reset
            </Button>
          )}
        </div>
        <Control token={token} value={value} onChange={(next) => update(token.name, next)} />
        {lineHeight && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <code className="font-mono text-xs text-muted-foreground">{lineHeight.name}</code>
              {lineHeightOverridden && (
                <Button size="xs" variant="ghost" onClick={() => update(lineHeight.name, null)}>
                  <RotateCcwIcon data-icon="inline-start" />
                  Reset
                </Button>
              )}
            </div>
            <NumericControl
              token={lineHeight}
              value={resolveToken(lineHeight.name, mode, overrides, baseline)}
              onChange={(next) => update(lineHeight.name, next)}
            />
          </div>
        )}
      </CollapsibleContent>
    </Collapsible>
  )
}

function ContrastChecks({ context }: { context: TokenContext }) {
  const resolve = (name: string) =>
    parseColor(resolveToken(name, context.mode, context.overrides, context.baseline))
  return (
    <ul className="flex flex-col gap-1 px-2">
      {CONTRAST_PAIRS.map(({ foreground, background }) => {
        const fg = resolve(foreground)
        const bg = resolve(background)
        const ratio = fg && bg ? contrastRatio(fg, bg) : null
        const passes = ratio !== null && ratio >= MIN_TEXT_CONTRAST
        return (
          <li key={`${foreground}/${background}`} className="flex items-center gap-2 text-xs">
            <span className="min-w-0 flex-1 truncate font-mono text-muted-foreground">
              {foreground.slice(2)} / {background.slice(2)}
            </span>
            <Badge variant={passes ? "secondary" : "destructive"}>
              {ratio === null ? "n/a" : `${ratio.toFixed(2)}:1`}
            </Badge>
          </li>
        )
      })}
    </ul>
  )
}

function FixedTokens() {
  return (
    <ul className="flex flex-col gap-3 px-2">
      <li className="text-xs text-muted-foreground">
        Defined in code but not editable here yet. To make one editable, follow &ldquo;Make a Fixed
        Token editable&rdquo; in DESIGN.md.
      </li>
      {FIXED_TOKENS.map((token) => (
        <li key={token.name} className="flex flex-col gap-0.5">
          <span className="flex items-center gap-1.5 font-mono text-xs">
            <LockIcon className="size-3 text-muted-foreground" aria-hidden />
            {token.name}
          </span>
          <span className="text-xs text-muted-foreground">{token.note}</span>
        </li>
      ))}
    </ul>
  )
}

function PanelSection({
  title,
  badge,
  defaultOpen = false,
  children,
}: {
  title: string
  badge?: React.ReactNode
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  return (
    <Collapsible defaultOpen={defaultOpen} className="group/section">
      <SidebarGroup>
        <SidebarGroupLabel render={<CollapsibleTrigger />} className="gap-2 text-sm">
          <ChevronRightIcon className="transition-transform group-data-open/section:rotate-90" />
          {title}
          {badge}
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent className="flex flex-col gap-1 pt-1">{children}</SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  )
}

const subscribeNever = () => () => {}

/**
 * The Token Panel: edit Editable Tokens, see Fixed Tokens, export a Token Patch.
 * Wrapped in `data-token-panel` so it always renders with the codebase's token values.
 */
export function TokenPanel() {
  const overrides = useTokenOverrides()
  const baseline = useTokenBaseline()
  const { resolvedTheme, forcedTheme, setTheme } = useTheme()
  // resolvedTheme is unknown on the server, so the server and the first client render use
  // forcedTheme (or light); the real theme applies right after hydration. Reading
  // resolvedTheme directly causes a hydration mismatch in the Light/Dark tabs.
  const hydrated = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  )
  const theme = forcedTheme ?? (hydrated ? resolvedTheme : undefined)
  const mode: ColorMode = theme === "dark" ? "dark" : "light"
  const count = countOverrides(overrides)

  return (
    <Sidebar>
      <div
        data-token-panel
        className="flex h-full flex-col bg-sidebar font-sans text-sidebar-foreground"
      >
        <SidebarHeader className="gap-3 border-b p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-heading text-base font-semibold">Design Tokens</span>
            <Badge variant={count > 0 ? "default" : "secondary"}>
              {count} {count === 1 ? "override" : "overrides"}
            </Badge>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">Editing colors for</span>
            <Tabs value={mode} onValueChange={(value) => setTheme(String(value))}>
              <TabsList>
                <TabsTrigger value="light">Light</TabsTrigger>
                <TabsTrigger value="dark">Dark</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </SidebarHeader>
        <SidebarContent>
          {baseline ? (
            <>
              {TOKEN_CATEGORIES.map((category) => {
                const tokens = EDITABLE_TOKENS.filter(
                  (token) => token.category === category.id && !token.paired,
                )
                const context = { mode, overrides, baseline }
                return (
                  <PanelSection
                    key={category.id}
                    title={category.label}
                    defaultOpen={category.id === "color"}
                  >
                    {[...groupBy(tokens, (token) => token.group)].map(([group, groupTokens]) => (
                      <div key={group} className="flex flex-col gap-0.5 pb-2">
                        {groupTokens.length > 1 || group !== category.label ? (
                          <span className="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground">
                            {group}
                          </span>
                        ) : null}
                        {groupTokens.map((token) => (
                          <TokenRow key={token.name} token={token} context={context} />
                        ))}
                      </div>
                    ))}
                    {category.id === "color" && (
                      <div className="flex flex-col gap-1 pb-2">
                        <span className="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground">
                          Contrast (WCAG AA ≥ {MIN_TEXT_CONTRAST}:1)
                        </span>
                        <ContrastChecks context={context} />
                      </div>
                    )}
                  </PanelSection>
                )
              })}
              <PanelSection
                title="Fixed Tokens"
                badge={<Badge variant="outline">not editable yet</Badge>}
              >
                <FixedTokens />
              </PanelSection>
            </>
          ) : null}
        </SidebarContent>
        <SidebarFooter className="flex-row gap-2 border-t p-4">
          <Button
            variant="outline"
            className="flex-1"
            disabled={count === 0}
            onClick={() => overrideStore.reset()}
          >
            <RotateCcwIcon data-icon="inline-start" />
            Reset
          </Button>
          <TokenPatchDialog trigger={<Button className="flex-1" />}>
            <DownloadIcon data-icon="inline-start" />
            Export
          </TokenPatchDialog>
        </SidebarFooter>
      </div>
    </Sidebar>
  )
}
