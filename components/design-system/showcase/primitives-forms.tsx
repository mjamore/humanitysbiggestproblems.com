"use client"

import { MailIcon, SearchIcon } from "lucide-react"

import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

import { DemoRow, type ShowcaseEntry } from "./showcase"

function InputDemo() {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="demo-input">Default</FieldLabel>
        <Input id="demo-input" placeholder="you@example.com" />
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="demo-input-invalid">Invalid</FieldLabel>
        <Input id="demo-input-invalid" aria-invalid="true" defaultValue="not-an-email" />
        <FieldError>Enter a valid email address.</FieldError>
      </Field>
      <Field data-disabled="true">
        <FieldLabel htmlFor="demo-input-disabled">Disabled</FieldLabel>
        <Input id="demo-input-disabled" disabled placeholder="Disabled" />
      </Field>
    </FieldGroup>
  )
}

function InputGroupDemo() {
  return (
    <FieldGroup>
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search…" aria-label="Search" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" aria-label="Website" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Check</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Email" aria-label="Email" />
      </InputGroup>
    </FieldGroup>
  )
}

function InputOtpDemo() {
  return (
    <Field>
      <FieldLabel htmlFor="demo-otp">Verification code</FieldLabel>
      <InputOTP id="demo-otp" maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  )
}

function TextareaDemo() {
  return (
    <Field>
      <FieldLabel htmlFor="demo-textarea">Message</FieldLabel>
      <Textarea id="demo-textarea" placeholder="Type your message here." />
      <FieldDescription>Your message is sent to the support team.</FieldDescription>
    </Field>
  )
}

function LabelDemo() {
  return (
    <DemoRow label="With a control">
      <Checkbox id="demo-label-terms" />
      <Label htmlFor="demo-label-terms">Accept terms and conditions</Label>
    </DemoRow>
  )
}

function FieldDemo() {
  return (
    <FieldSet>
      <FieldLegend>Notifications</FieldLegend>
      <FieldDescription>Choose how we contact you.</FieldDescription>
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox id="demo-field-email" defaultChecked />
          <FieldContent>
            <FieldLabel htmlFor="demo-field-email">Email</FieldLabel>
            <FieldDescription>Product updates and announcements.</FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <Switch id="demo-field-push" />
          <FieldLabel htmlFor="demo-field-push">Push notifications</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

function CheckboxDemo() {
  return (
    <FieldGroup>
      <Field orientation="horizontal">
        <Checkbox id="demo-checkbox" defaultChecked />
        <FieldLabel htmlFor="demo-checkbox">Checked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="demo-checkbox-2" />
        <FieldLabel htmlFor="demo-checkbox-2">Unchecked</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled="true">
        <Checkbox id="demo-checkbox-3" disabled />
        <FieldLabel htmlFor="demo-checkbox-3">Disabled</FieldLabel>
      </Field>
    </FieldGroup>
  )
}

function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable">
      {["Default", "Comfortable", "Compact"].map((option) => (
        <Field key={option} orientation="horizontal">
          <RadioGroupItem value={option.toLowerCase()} id={`demo-radio-${option}`} />
          <FieldLabel htmlFor={`demo-radio-${option}`}>{option}</FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  )
}

function SwitchDemo() {
  return (
    <DemoRow label="States">
      <Switch defaultChecked aria-label="On" />
      <Switch aria-label="Off" />
      <Switch disabled aria-label="Disabled" />
    </DemoRow>
  )
}

function SliderDemo() {
  return (
    <FieldGroup>
      <Slider defaultValue={50} max={100} aria-label="Volume" />
      <Slider defaultValue={[25, 75]} max={100} aria-label="Price range" />
    </FieldGroup>
  )
}

const FRUITS = [
  { label: "Select a fruit", value: null },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
]

function SelectDemo() {
  return (
    <Select items={FRUITS}>
      <SelectTrigger aria-label="Fruit">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {FRUITS.map((item) => (
            <SelectItem key={item.label} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

function NativeSelectDemo() {
  return (
    <NativeSelect aria-label="Fruit">
      <NativeSelectOption value="">Select a fruit</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="grapes" disabled>
        Grapes
      </NativeSelectOption>
    </NativeSelect>
  )
}

const FRAMEWORKS = ["Next.js", "SvelteKit", "Nuxt", "Remix", "Astro"]

function ComboboxDemo() {
  return (
    <Combobox items={FRAMEWORKS}>
      <ComboboxInput placeholder="Select a framework" aria-label="Framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

function CalendarDemo() {
  return <Calendar mode="single" className="rounded-lg border" />
}

export const FORM_PRIMITIVES: ShowcaseEntry[] = [
  { name: "Input", source: "components/ui/input.tsx", demo: InputDemo },
  { name: "Input Group", source: "components/ui/input-group.tsx", demo: InputGroupDemo },
  { name: "Input OTP", source: "components/ui/input-otp.tsx", demo: InputOtpDemo },
  { name: "Textarea", source: "components/ui/textarea.tsx", demo: TextareaDemo },
  { name: "Label", source: "components/ui/label.tsx", demo: LabelDemo },
  { name: "Field", source: "components/ui/field.tsx", demo: FieldDemo },
  { name: "Checkbox", source: "components/ui/checkbox.tsx", demo: CheckboxDemo },
  { name: "Radio Group", source: "components/ui/radio-group.tsx", demo: RadioGroupDemo },
  { name: "Switch", source: "components/ui/switch.tsx", demo: SwitchDemo },
  { name: "Slider", source: "components/ui/slider.tsx", demo: SliderDemo },
  { name: "Select", source: "components/ui/select.tsx", demo: SelectDemo },
  { name: "Native Select", source: "components/ui/native-select.tsx", demo: NativeSelectDemo },
  { name: "Combobox", source: "components/ui/combobox.tsx", demo: ComboboxDemo },
  { name: "Calendar", source: "components/ui/calendar.tsx", demo: CalendarDemo },
]
