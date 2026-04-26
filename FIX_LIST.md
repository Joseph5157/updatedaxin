# Fix List

1. Add the missing footer pages
- Create `app/pages/privacy.vue`
- Create `app/pages/terms.vue`
- Create `app/pages/contact.vue`
- Keep them simple but real, so footer links do not 404.

2. Fix the header navigation on non-home routes
- Update `app/layouts/default.vue`
- Change hash links to `/#services`, `/#how`, `/#pricing`, `/#faq`
- This makes the nav work from `/auth/login` and `/auth/signup` too.

3. Remove encoding corruption from visible copy
- Clean up mojibake in:
- `app/components/sections/Hero.vue`
- `app/components/sections/StatsBanner.vue`
- `app/components/sections/Services.vue`
- `app/layouts/default.vue`
- Replace broken characters like `â˜…`, `â†’`, `Â©`, `â€˜`, `â€“` with plain ASCII or proper UTF-8 text.

4. Make the auth pages honest about their behavior
- Update `app/pages/auth/login.vue`
- Update `app/pages/auth/signup.vue`
- Either wire them to real auth, or clearly label them as demo/placeholder flows
- Right now they imply account creation/login but only simulate it.

5. Add a sitemap or remove the sitemap reference
- If you want SEO indexing, generate `public/sitemap.xml` or add a Nuxt sitemap solution
- If not, remove the `Sitemap:` line from `public/robots.txt`
- This avoids advertising a dead URL.

6. Tighten mobile navigation
- On small screens, the header currently hides most navigation and only shows WhatsApp + login
- Add a mobile menu or a compact anchor menu so users can reach core sections without scrolling
- This is especially important for the long landing page.

7. Reduce page-length friction
- The homepage is content-heavy and long
- Consider a stronger above-the-fold CTA and maybe a sticky CTA on mobile
- This will improve conversion and reduce scroll drop-off.

8. Normalize section names and copy
- Some sections still read like generic SaaS copy:
- `Testimonials.vue`
- `Features.vue`
- `TrustZone.vue`
- `Audience.vue`
- Align all of them to PlagExpert’s academic-integrity positioning so the page feels like one product, not two mixed brands.
