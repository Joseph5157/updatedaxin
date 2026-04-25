<script setup lang="ts">
useHead({
  title: 'About - PlagExpert',
  meta: [
    {
      name: 'description',
      content:
        'Learn what PlagExpert does, who it is for, and how the service is structured around private academic review workflows.'
    }
  ]
})
</script>

<template>
  <StaticPage
    eyebrow="About"
    title="Built for academic review, not busywork."
    intro="PlagExpert helps researchers, students, and departments review similarity reports, AI detection, and submission readiness with a simple, private workflow."
  >
    <div class="static-grid">
      <article class="static-card">
        <h2>What we do</h2>
        <p>
          We organize plagiarism and AI review into a clean, guided process so users can check documents before submission and understand the result without friction.
        </p>
      </article>
      <article class="static-card">
        <h2>Who it is for</h2>
        <p>
          The service is aimed at PhD scholars, master's students, faculty, journal authors, and departments that need structured review before upload or publication.
        </p>
      </article>
      <article class="static-card">
        <h2>How it works</h2>
        <p>
          Users choose a plan, submit a file through the guided flow, and receive a report by email after processing. The site is designed to keep the workflow simple and easy to follow.
        </p>
      </article>
      <article class="static-card">
        <h2>Why the new routes exist</h2>
        <p>
          The site now has dedicated pages for content that should not live on the homepage, which makes the Nuxt structure cleaner and easier to grow.
        </p>
      </article>
    </div>
    <ContactForm />
  </StaticPage>
</template>
