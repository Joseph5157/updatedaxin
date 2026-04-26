<script setup lang="ts">
const { trackCta } = useCtaTracking()
const { whatsappHref } = useServices()

const chatLink = whatsappHref('Hi PlagExpert, I want to buy a report.')

const steps = [
  'Choose your plan (Turnitin / Drillbit) and pay via WhatsApp.',
  'Receive dashboard credentials and upload your file.',
  'Get the PDF report by email, then your file is deleted.'
] as const
</script>

<template>
  <div>
    <!-- "Get your report" banner -->
    <section class="border-t border-slate-100 bg-white py-14">
      <UContainer>
        <div class="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 class="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              Get your report in 10–30 minutes
            </h2>
            <p class="mt-2 text-slate-600">
              Send your file via WhatsApp, upload securely, and receive the PDF report by email.
            </p>
          </div>
          <div class="flex flex-shrink-0 gap-3">
            <UButton
              :to="chatLink"
              target="_blank"
              rel="noopener noreferrer"
              color="primary"
              size="lg"
              icon="i-lucide-message-circle"
              class="shadow-[0_14px_30px_rgba(37,99,235,0.25)] transition duration-200 hover:-translate-y-0.5"
              @click="trackCta({ location: 'footer-cta', label: 'Message on WhatsApp', href: chatLink })"
            >
              Message on WhatsApp
            </UButton>
            <UButton
              to="/pricing"
              variant="outline"
              color="neutral"
              size="lg"
              class="transition duration-200 hover:-translate-y-0.5"
            >
              View Pricing
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- WhatsApp steps card -->
    <section class="bg-[var(--bg-warm)] py-14">
      <UContainer>
        <div class="mx-auto max-w-xl rounded-3xl border border-[var(--border)] bg-white p-8 text-center shadow-[0_16px_40px_rgba(15,33,55,0.07)]">
          <div class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Send your document on WhatsApp</div>
          <ul class="mt-4 space-y-3 text-left">
            <li
              v-for="(step, i) in steps"
              :key="i"
              class="flex items-start gap-3 text-sm text-slate-700"
            >
              <span class="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[var(--accent-t)] text-[10px] font-bold text-[var(--accent)]">
                {{ i + 1 }}
              </span>
              {{ step }}
            </li>
          </ul>
          <UButton
            :to="chatLink"
            target="_blank"
            rel="noopener noreferrer"
            color="primary"
            size="lg"
            block
            class="mt-6 shadow-[0_14px_30px_rgba(37,99,235,0.22)] transition duration-200 hover:-translate-y-0.5"
            @click="trackCta({ location: 'footer-whatsapp', label: 'Chat on WhatsApp', href: chatLink })"
          >
            Chat on WhatsApp →
          </UButton>
          <p class="mt-4 text-xs text-slate-400">
            Non-repository scan. Files never stored. Permanently deleted after delivery.
          </p>
        </div>
      </UContainer>
    </section>
  </div>
</template>
