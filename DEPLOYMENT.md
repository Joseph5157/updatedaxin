# Hostinger Cloud Deployment Guide

## 1. Prerequisites
- Hostinger Cloud or Shared hosting with **Node.js App Manager** enabled
- Node.js version **20+** selected in the Hostinger panel
- Custom domain pointed to Hostinger nameservers

## 2. Build for Production
```bash
# Clean previous builds
rm -rf .nuxt .output dist
npm ci

# Build optimized output
npm run build
```

## 3. Upload Files
- Upload the project source to your Hostinger app directory
- Make sure `node_modules` is not committed
- Keep `.env` outside public access if your setup allows it

## 4. Environment Variables
Set these in Hostinger's Node.js app settings:
- `NUXT_PUBLIC_SITE_URL=https://your-domain.com`
- `NUXT_AUTH_SECRET=your-random-32-character-secret`

## 5. Start Command
Use the generated Nitro output entrypoint:
```bash
node .output/server/index.mjs
```

## 6. Verification
- Open your domain in a browser
- Confirm the homepage loads
- Verify `/auth/login` and `/auth/signup`
- Check that metadata and favicon resolve correctly
