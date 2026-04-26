<script setup lang="ts">
const testimonials = useTestimonials()

const universities = [
  'IIT Delhi', 'IIT Bombay', 'AIIMS', 'Jadavpur University',
  'Anna University', 'Osmania University', 'Savitribai Phule Pune Univ.',
  'BHU', 'JNU', 'Delhi University', 'Manipal', 'VIT', 'SRM University', 'BITS Pilani'
] as const

const featured = computed(() => testimonials.value[0])
const rest     = computed(() => testimonials.value.slice(1))
</script>

<template>
  <section id="testimonials" class="bg-[var(--bg-blush)] py-16">
    <UContainer>
      <div class="mb-10 text-center">
        <p class="section-kicker mb-3">TESTIMONIALS</p>
        <h2 class="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Trusted by researchers who need clarity
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Real feedback from students, scholars, and faculty who reviewed their reports before submission.
        </p>
      </div>

      <!-- Featured testimonial -->
      <div v-if="featured" class="mx-auto mb-6 max-w-2xl rounded-3xl border border-[var(--border)] bg-white p-8 text-center shadow-[0_16px_40px_rgba(15,33,55,0.08)]">
        <div class="mb-4 flex justify-center gap-1">
          <UIcon
            v-for="i in featured.rating"
            :key="i"
            name="i-lucide-star"
            class="h-5 w-5 fill-amber-400 text-amber-400"
          />
        </div>
        <p class="text-xl font-medium italic leading-9 text-slate-700">
          "{{ featured.quote }}"
        </p>
        <div class="mt-6 flex items-center justify-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.25)]">
            {{ featured.initials }}
          </div>
          <div class="text-left">
            <div class="font-bold text-slate-950">{{ featured.name }}</div>
            <div class="text-sm text-slate-500">{{ featured.role }}</div>
          </div>
        </div>
      </div>

      <!-- Additional testimonials -->
      <div v-if="rest.length" class="grid gap-4 sm:grid-cols-2">
        <div
          v-for="t in rest"
          :key="t.id"
          class="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_24px_rgba(15,33,55,0.06)]"
        >
          <div class="mb-3 flex gap-1">
            <UIcon
              v-for="i in t.rating"
              :key="i"
              name="i-lucide-star"
              class="h-4 w-4 fill-amber-400 text-amber-400"
            />
          </div>
          <p class="text-sm italic leading-7 text-slate-700">"{{ t.quote }}"</p>
          <div class="mt-4 flex items-center gap-2">
            <div class="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-t)] text-xs font-bold text-[var(--accent)]">
              {{ t.initials }}
            </div>
            <div>
              <div class="text-sm font-bold text-slate-950">{{ t.name }}</div>
              <div class="text-xs text-slate-500">{{ t.role }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- University marquee -->
      <div class="mt-10">
        <p class="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          Used by researchers at 50+ institutions across India
        </p>
        <div class="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white py-3">
          <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
          <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />
          <div class="uni-marquee flex w-max gap-3">
            <span
              v-for="uni in [...universities, ...universities]"
              :key="uni"
              class="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-600"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {{ uni }}
            </span>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
