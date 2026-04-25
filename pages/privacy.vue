<script setup lang="ts">
useHead({
  title: 'Privacy Policy - PlagExpert',
  meta: [
    {
      name: 'description',
      content:
        'Privacy policy overview for PlagExpert, including file handling, retention, and contact information.'
    }
  ]
})
</script>

<template>
  <StaticPage
    eyebrow="Privacy"
    title="Privacy and file handling"
    intro="This page summarizes how the site handles documents and contact details. It is written as a simple overview and should be reviewed before publishing publicly."
  >
    <div class="static-copy">
      <section class="static-card">
        <h2>Documents</h2>
        <p>
          Uploaded files are processed for the requested report and are not intended to be kept longer than needed for that workflow.
        </p>
      </section>
      <section class="static-card">
        <h2>Contact details</h2>
        <p>
          If a user contacts the business through WhatsApp or email, the information is used only to respond to the request and manage the service conversation.
        </p>
      </section>
      <section class="static-card">
        <h2>Retention</h2>
        <p>
          Retention should be defined clearly in the final policy text and aligned with the actual backend workflow before launch.
        </p>
      </section>
      <section class="static-card">
        <h2>Questions</h2>
        <p>
          For privacy-related questions, users should be directed to the support contact listed in the footer.
        </p>
      </section>
    </div>
  </StaticPage>
</template>
