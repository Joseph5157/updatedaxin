<script setup lang="ts">
import UPageSection from '~/components/ui/UPageSection.vue'
</script>

<template>
  <UPageSection
    id="trust"
    headline="TRUST ZONE"
    title="Your research stays private by design"
    description="Built around the concerns researchers have before uploading their work. Your thesis stays under your control, and we limit retention after the report is generated."
    orientation="horizontal"
    class="sec-navy"
  >
    <div class="trust-layout">
      <div class="trust-left">
        <img
          src="/trust-shield.jpg"
          alt="Document security shield illustration"
          class="trust-shield-img"
        />
      </div>
      <div>
        <div class="trust-feats">
          <div class="trust-feat">
            <div class="trust-feat-icon">
              <AppIcon name="lock" />
            </div>
            <div>
              <div class="trust-feat-title">Limited retention</div>
              <div class="trust-feat-desc">
                We do not store files longer than needed for processing, and we avoid unnecessary reuse of uploaded documents.
              </div>
            </div>
          </div>
          <div class="trust-feat">
            <div class="trust-feat-icon">
              <AppIcon name="shield-check" />
            </div>
            <div>
              <div class="trust-feat-title">End-to-end confidential</div>
              <div class="trust-feat-desc">
                Only you receive your report. Uploaded files are removed after processing according to our retention policy.
              </div>
            </div>
          </div>
          <div class="trust-feat">
            <div class="trust-feat-icon">
              <AppIcon name="zap" />
            </div>
            <div>
              <div class="trust-feat-title">Fast & secure processing</div>
              <div class="trust-feat-desc">
                Automated, encrypted workflows designed for fast delivery and careful handling.
              </div>
            </div>
          </div>
          <div class="trust-feat">
            <div class="trust-feat-icon">
              <AppIcon name="circle-check" />
            </div>
            <div>
              <div class="trust-feat-title">Verified report handling</div>
              <div class="trust-feat-desc">
                Processed through a structured academic workflow so the report is easy to review and share.
              </div>
            </div>
          </div>
        </div>
        <div class="trust-statement">
          <div>
            <strong>Your document is never reused, shared, or stored publicly. Ever.</strong>
            <p>We respect your intellectual property completely.</p>
          </div>
          <a href="#pricing" class="btn btn-solid-white btn-sm">
            Get started
            <AppIcon name="target" />
          </a>
        </div>
      </div>
    </div>
  </UPageSection>
</template>
