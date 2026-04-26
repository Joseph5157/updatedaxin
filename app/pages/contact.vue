<template>
  <UPageSection class="section-padding">
    <UContainer class="max-w-5xl">
      <div class="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div class="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p class="section-kicker">CONTACT</p>
          <h1 class="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Talk to PlagExpert
          </h1>
          <p class="mt-4 text-lg text-slate-600">
            Send your details and we&apos;ll open a WhatsApp chat with a pre-filled message.
          </p>

          <form class="mt-8 space-y-5" @submit.prevent="submit">
            <UFormGroup label="Full Name" name="name" :error="errors.name">
              <UInput v-model="name" v-bind="nameAttrs" placeholder="Jane Doe" />
            </UFormGroup>

            <UFormGroup label="Email" name="email" :error="errors.email">
              <UInput v-model="email" v-bind="emailAttrs" type="email" placeholder="jane@example.com" />
            </UFormGroup>

            <UFormGroup label="University" name="university" :error="errors.university">
              <UInput v-model="university" v-bind="universityAttrs" placeholder="University / College" />
            </UFormGroup>

            <UFormGroup label="Service Type" name="service" :error="errors.service">
              <USelect v-model="service" v-bind="serviceAttrs" :items="serviceOptions" />
            </UFormGroup>

            <UFormGroup label="Message" name="message" :error="errors.message">
              <UTextarea v-model="message" v-bind="messageAttrs" placeholder="Tell us what you need..." autoresize />
            </UFormGroup>

            <div class="flex flex-col gap-3 sm:flex-row">
              <UButton type="submit" color="primary" size="lg" trailing-icon="i-lucide-send" label="Send via WhatsApp" />
              <UButton to="/pricing" variant="ghost" color="neutral" size="lg" label="View Pricing" />
            </div>
          </form>
        </div>

        <aside class="space-y-4">
          <div class="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 class="text-lg font-bold text-slate-950">Need a quicker response?</h2>
            <p class="mt-2 text-sm leading-7 text-slate-600">Use the floating WhatsApp button in the corner for the fastest reply.</p>
          </div>
          <div class="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 class="text-lg font-bold text-slate-950">Direct contact</h2>
            <p class="mt-2 text-sm leading-7 text-slate-600">WhatsApp: +91 99999 99999</p>
            <p class="text-sm leading-7 text-slate-600">Domain: plagexpert.in</p>
          </div>
        </aside>
      </div>
    </UContainer>
  </UPageSection>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate'
import { z } from 'zod'
import { toTypedSchema } from '@vee-validate/zod'
import { useSeo } from '~/composables/useSeo'
import { toWhatsAppUrl } from '~/lib/utils'

useSeo({
  title: 'Contact PlagExpert - Get Support & Custom Quotes',
  description: 'Contact PlagExpert for secure Turnitin and Drillbit similarity reports.',
  path: '/contact'
})

const serviceOptions = [
  { label: 'Turnitin Similarity Check', value: 'Turnitin Similarity Check' },
  { label: 'Drillbit Analysis', value: 'Drillbit Analysis' },
  { label: 'AI Content Detection', value: 'AI Content Detection' },
  { label: 'Paraphrasing Support', value: 'Paraphrasing Support' },
  { label: 'Reference Formatting', value: 'Reference Formatting' },
  { label: 'Journal Submission Ready', value: 'Journal Submission Ready' }
]

const schema = toTypedSchema(z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  university: z.string().min(2, 'Please enter your university or college'),
  service: z.string().min(1, 'Please choose a service'),
  message: z.string().min(10, 'Please add a little more detail')
}))

interface ContactFormValues {
  name: string
  email: string
  university: string
  service: string
  message: string
}

const { handleSubmit, errors, defineField } = useForm<ContactFormValues>({
  validationSchema: schema,
  initialValues: {
    name: '',
    email: '',
    university: '',
    service: '',
    message: ''
  }
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [university, universityAttrs] = defineField('university')
const [service, serviceAttrs] = defineField('service')
const [message, messageAttrs] = defineField('message')

const submit = handleSubmit((values) => {
  const messageText = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `University: ${values.university}`,
    `Service: ${values.service}`,
    `Message: ${values.message}`
  ].join('\n')

  if (import.meta.client) {
    window.open(toWhatsAppUrl(messageText), '_blank', 'noopener,noreferrer')
  }
})
</script>
