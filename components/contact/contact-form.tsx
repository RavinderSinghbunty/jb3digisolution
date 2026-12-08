'use client'

import { useRef, useState } from 'react'
import { Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { services, siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

type Fields = { name: string; email: string; company: string; service: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const serviceOptions = [...services.map((s) => s.title), 'Something else']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  const name = f.name.trim()
  if (!name) e.name = 'Please enter your name.'
  else if (name.length > 100) e.name = 'Name must be 100 characters or fewer.'
  if (!f.email.trim()) e.email = 'Please enter your business email.'
  else if (!EMAIL_RE.test(f.email.trim()) || f.email.length > 254) e.email = 'Please enter a valid email address.'
  if (f.company.length > 120) e.company = 'Company must be 120 characters or fewer.'
  if (!f.service) e.service = 'Please choose a service of interest.'
  const msg = f.message.trim()
  if (msg.length < 20) e.message = 'Please share a few more details (at least 20 characters).'
  else if (msg.length > 4000) e.message = 'Message must be 4,000 characters or fewer.'
  return e
}

const order: (keyof Fields)[] = ['name', 'email', 'company', 'service', 'message']

export function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', company: '', service: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [notice, setNotice] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const update = (key: keyof Fields, value: string) => {
    const next = { ...fields, [key]: value }
    setFields(next)
    setNotice(false)
    if (submitted) setErrors(validate(next))
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    const result = validate(fields)
    setErrors(result)
    const first = order.find((k) => result[k])
    if (first) {
      setNotice(false)
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus()
      return
    }
    setNotice(true)
  }

  const fieldProps = (key: keyof Fields) => ({
    id: `contact-${key}`,
    name: key,
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
  })

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 md:p-10"
      aria-labelledby="contact-form-title"
    >
      <div className="flex flex-col gap-2">
        <h2 id="contact-form-title" className="text-2xl font-semibold tracking-tight">
          Tell us about your project
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">All fields are required unless marked optional.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" error={errors.name} htmlFor="contact-name">
          <Input
            {...fieldProps('name')}
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update('name', e.target.value)}
            className="h-11"
          />
        </Field>
        <Field label="Business email" error={errors.email} htmlFor="contact-email">
          <Input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            inputMode="email"
            value={fields.email}
            onChange={(e) => update('email', e.target.value)}
            className="h-11"
          />
        </Field>
        <Field label="Company" optional error={errors.company} htmlFor="contact-company">
          <Input
            {...fieldProps('company')}
            autoComplete="organization"
            value={fields.company}
            onChange={(e) => update('company', e.target.value)}
            className="h-11"
          />
        </Field>
        <Field label="Service of interest" error={errors.service} htmlFor="contact-service">
          <Select value={fields.service || null} onValueChange={(v) => update('service', (v as string) ?? '')}>
            <SelectTrigger {...fieldProps('service')} className="h-11 w-full data-[size=default]:h-11">
              <SelectValue>
                {(value: string | null) =>
                  value ?? <span className="text-muted-foreground">Select a service</span>
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {serviceOptions.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label="Message" error={errors.message} htmlFor="contact-message">
        <Textarea
          {...fieldProps('message')}
          rows={6}
          value={fields.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="What are you working on, and what would you like help with?"
          className="min-h-36"
        />
      </Field>

      <div className="flex flex-col gap-4">
        <Button type="submit" className="h-12 w-full px-6 text-base sm:w-auto sm:self-start">
          Send enquiry
        </Button>
        <div aria-live="polite">
          {notice && (
            <p className="flex items-start gap-3 rounded-lg border border-primary/30 bg-surface p-4 text-sm leading-relaxed">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Your details look good, but online enquiries are not connected yet, so{' '}
                <strong className="font-semibold">this message has not been sent</strong>. Please email us at{' '}
                <a href={`mailto:${siteConfig.contact.emails[0]}`} className="text-primary underline underline-offset-4">
                  {siteConfig.contact.emails[0]}
                </a>{' '}
                or call{' '}
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                  className="text-primary underline underline-offset-4"
                >
                  {siteConfig.contact.phone}
                </a>
                .
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor} className="text-sm">
        {label}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {children}
      <p id={`${htmlFor}-error`} className={cn('text-sm text-destructive', !error && 'sr-only')}>
        {error}
      </p>
    </div>
  )
}
