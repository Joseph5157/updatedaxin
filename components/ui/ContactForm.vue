<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useField, useForm } from 'vee-validate'
import { z } from 'zod'

const schema = toTypedSchema(
  z.object({
    name: z.string().min(2, 'Please enter your name.'),
    email: z.string().email('Please enter a valid email.'),
    message: z.string().min(20, 'Please share a short message with at least 20 characters.')
  })
)

const { handleSubmit, isSubmitting, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    name: '',
    email: '',
    message: ''
  }
})

const name = useField<string>('name')
const email = useField<string>('email')
const message = useField<string>('message')

const nameValue = name.value
const emailValue = email.value
const messageValue = message.value

const submit = handleSubmit(async values => {
  console.log('Contact form submitted', values)
  resetForm()
})
</script>

<template>
  <UCard class="contact-card">
    <div class="contact-card__header">
      <div>
        <div class="sec-tag">Quick enquiry</div>
        <h2 class="contact-card__title">Send a message</h2>
        <p class="contact-card__intro">
          Use this form for custom pricing, institutional questions, or anything you want clarified before placing an order.
        </p>
      </div>
    </div>

    <form class="contact-form" @submit.prevent="submit">
      <UFormGroup label="Full name" :error="name.errorMessage.value">
        <UInput v-model="nameValue" placeholder="Your name" />
      </UFormGroup>

      <UFormGroup label="Email address" :error="email.errorMessage.value">
        <UInput v-model="emailValue" type="email" placeholder="you@example.com" />
      </UFormGroup>

      <UFormGroup label="Message" :error="message.errorMessage.value">
        <UTextarea v-model="messageValue" :rows="5" placeholder="Tell us what you need help with..." />
      </UFormGroup>

      <div class="contact-form__actions">
        <UButton type="submit" :loading="isSubmitting" color="primary" size="lg">
          Send inquiry
        </UButton>
        <p class="contact-form__note">We'll reply with a practical next step, not a canned response.</p>
      </div>
    </form>
  </UCard>
</template>
