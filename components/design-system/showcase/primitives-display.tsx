"use client"

import {
  BellIcon,
  ChevronsUpDownIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  InfoIcon,
  TriangleAlertIcon,
} from "lucide-react"
import Link from "next/link"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Progress } from "@/components/ui/progress"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Blockquote,
  H1,
  H2,
  H3,
  H4,
  InlineCode,
  Large,
  Lead,
  List,
  Muted,
  P,
  Small,
  TextLink,
} from "@/components/ui/typography"

import { DemoRow, type ShowcaseEntry } from "./showcase"

// --- Navigation ---

function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/design-system" />}>Design system</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="flex w-72 flex-col gap-1">
              {["Introduction", "Installation", "Typography"].map((title) => (
                <li key={title}>
                  <NavigationMenuLink render={<Link href="#" />}>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">{title}</span>
                      <span className="text-muted-foreground">
                        A short description of this page.
                      </span>
                    </div>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink render={<Link href="#" />}>Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function TabsDemo() {
  return (
    <>
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="billing" disabled>
            Billing
          </TabsTrigger>
        </TabsList>
        <TabsContent value="account" className="text-sm text-muted-foreground">
          Manage your account details.
        </TabsContent>
        <TabsContent value="password" className="text-sm text-muted-foreground">
          Change your password.
        </TabsContent>
      </Tabs>
      <DemoRow label="Line variant">
        <Tabs defaultValue="overview">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>
        </Tabs>
      </DemoRow>
    </>
  )
}

function SidebarDemo() {
  return (
    <SidebarProvider className="min-h-0">
      <Sidebar collapsible="none" className="h-64 rounded-lg border">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {[
                  { label: "Home", icon: HomeIcon, active: true },
                  { label: "Inbox", icon: InboxIcon },
                  { label: "Projects", icon: FolderIcon },
                  { label: "Notifications", icon: BellIcon },
                ].map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton isActive={item.active}>
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}

// --- Data display ---

function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Everything your team needs.</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Details
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="text-sm">Unlimited projects and priority support.</CardContent>
      <CardFooter>
        <Button className="w-full">Upgrade</Button>
      </CardFooter>
    </Card>
  )
}

function AvatarDemo() {
  return (
    <>
      <DemoRow label="Sizes">
        <Avatar size="sm">
          <AvatarFallback>SM</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>LG</AvatarFallback>
        </Avatar>
      </DemoRow>
      <DemoRow label="Group">
        <AvatarGroup>
          {["AL", "GH", "MJ"].map((initials) => (
            <Avatar key={initials}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      </DemoRow>
    </>
  )
}

const INVOICES = [
  { id: "INV001", status: "Paid", method: "Credit card", amount: "$250.00" },
  { id: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { id: "INV003", status: "Unpaid", method: "Bank transfer", amount: "$350.00" },
]

function TableDemo() {
  return (
    <Table>
      <TableCaption>A list of recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {INVOICES.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-right">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$750.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

const CHART_DATA = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const CHART_CONFIG = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig

function ChartDemo() {
  return (
    <ChartContainer config={CHART_CONFIG} className="h-64 w-full">
      <BarChart accessibilityLayer data={CHART_DATA}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value: string) => value.slice(0, 3)}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

function AccordionDemo() {
  return (
    <Accordion>
      <AccordionItem value="accessible">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows the WAI-ARIA design pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="styled">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>
          Yes. It reads the same Design Tokens as everything else.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function CollapsibleDemo() {
  return (
    <Collapsible className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">3 starred repositories</span>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Toggle" />}>
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="rounded-lg border px-4 py-2 font-mono text-sm">shadcn/ui</div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-lg border px-4 py-2 font-mono text-sm">vercel/next.js</div>
        <div className="rounded-lg border px-4 py-2 font-mono text-sm">
          tailwindlabs/tailwindcss
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

function CarouselDemo() {
  return (
    <Carousel className="mx-auto w-full max-w-xs">
      <CarouselContent>
        {[1, 2, 3, 4, 5].map((index) => (
          <CarouselItem key={index}>
            <Card>
              <CardContent className="flex aspect-square items-center justify-center">
                <span className="text-4xl font-semibold">{index}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-lg bg-muted">
      <span className="text-sm text-muted-foreground">16 / 9</span>
    </AspectRatio>
  )
}

function SeparatorDemo() {
  return (
    <div className="flex flex-col gap-4 text-sm">
      <span>Horizontal</span>
      <Separator />
      <div className="flex h-5 items-center gap-4">
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>
  )
}

function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-48 w-full rounded-lg border">
      <div className="flex flex-col gap-2 p-4 text-sm">
        {Array.from({ length: 30 }, (_, index) => (
          <span key={index}>Release v1.{30 - index}</span>
        ))}
      </div>
    </ScrollArea>
  )
}

function ResizableDemo() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="min-h-48 rounded-lg border">
      <ResizablePanel defaultSize="30%">
        <div className="flex h-full items-center justify-center p-6 text-sm font-medium">
          Sidebar
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="70%">
        <div className="flex h-full items-center justify-center p-6 text-sm font-medium">
          Content
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

function ItemDemo() {
  return (
    <ItemGroup className="gap-3">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Outline item</ItemTitle>
          <ItemDescription>With media, a description and an action.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Open
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>Muted item</ItemTitle>
          <ItemDescription>For secondary information.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  )
}

function EmptyDemo() {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create your first project to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Create project</Button>
      </EmptyContent>
    </Empty>
  )
}

function SkeletonDemo() {
  return (
    <div className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  )
}

function ProgressDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Progress value={25} aria-label="25%" />
      <Progress value={66} aria-label="66%" />
    </div>
  )
}

function AlertDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Alert>
        <InfoIcon />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Update your billing details and try again.</AlertDescription>
      </Alert>
    </div>
  )
}

function TypographyDemo() {
  return (
    <div className="flex flex-col gap-4">
      <H1>Heading 1</H1>
      <H2>Heading 2</H2>
      <H3>Heading 3</H3>
      <H4>Heading 4</H4>
      <Lead>Lead: a larger, muted paragraph that introduces a section.</Lead>
      <P>
        Paragraph: the default body text, with <InlineCode>inline code</InlineCode> and a{" "}
        <TextLink href="#">text link</TextLink> inside it.
      </P>
      <Large>Large text</Large>
      <Small>Small text</Small>
      <Muted>Muted text</Muted>
      <Blockquote>&ldquo;Consistency is a feature.&rdquo;</Blockquote>
      <List>
        <li>List item one</li>
        <li>List item two</li>
      </List>
    </div>
  )
}

export const NAVIGATION_PRIMITIVES: ShowcaseEntry[] = [
  { name: "Breadcrumb", source: "components/ui/breadcrumb.tsx", demo: BreadcrumbDemo },
  {
    name: "Navigation Menu",
    source: "components/ui/navigation-menu.tsx",
    demo: NavigationMenuDemo,
  },
  { name: "Pagination", source: "components/ui/pagination.tsx", demo: PaginationDemo },
  { name: "Tabs", source: "components/ui/tabs.tsx", demo: TabsDemo },
  { name: "Sidebar", source: "components/ui/sidebar.tsx", demo: SidebarDemo },
]

export const DISPLAY_PRIMITIVES: ShowcaseEntry[] = [
  { name: "Typography", source: "components/ui/typography.tsx", demo: TypographyDemo, wide: true },
  { name: "Card", source: "components/ui/card.tsx", demo: CardDemo },
  { name: "Avatar", source: "components/ui/avatar.tsx", demo: AvatarDemo },
  { name: "Table", source: "components/ui/table.tsx", demo: TableDemo, wide: true },
  { name: "Chart", source: "components/ui/chart.tsx", demo: ChartDemo, wide: true },
  { name: "Accordion", source: "components/ui/accordion.tsx", demo: AccordionDemo },
  { name: "Collapsible", source: "components/ui/collapsible.tsx", demo: CollapsibleDemo },
  { name: "Carousel", source: "components/ui/carousel.tsx", demo: CarouselDemo },
  { name: "Aspect Ratio", source: "components/ui/aspect-ratio.tsx", demo: AspectRatioDemo },
  { name: "Separator", source: "components/ui/separator.tsx", demo: SeparatorDemo },
  { name: "Scroll Area", source: "components/ui/scroll-area.tsx", demo: ScrollAreaDemo },
  { name: "Resizable", source: "components/ui/resizable.tsx", demo: ResizableDemo },
  { name: "Item", source: "components/ui/item.tsx", demo: ItemDemo },
  { name: "Empty", source: "components/ui/empty.tsx", demo: EmptyDemo },
  { name: "Skeleton", source: "components/ui/skeleton.tsx", demo: SkeletonDemo },
  { name: "Progress", source: "components/ui/progress.tsx", demo: ProgressDemo },
  { name: "Alert", source: "components/ui/alert.tsx", demo: AlertDemo },
]
