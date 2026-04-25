type CtaTrackInput = {
  location: string
  label: string
  href?: string
  variant?: string
}

export const useCtaTracking = () => {
  const trackCta = (input: CtaTrackInput) => {
    const payload = {
      event: 'cta_click',
      cta_location: input.location,
      cta_label: input.label,
      cta_href: input.href ?? null,
      cta_variant: input.variant ?? null,
      timestamp: new Date().toISOString()
    }

    if (import.meta.client) {
      const win = window as Window & { dataLayer?: unknown[] }
      win.dataLayer = win.dataLayer || []
      win.dataLayer.push(payload)
    }

    return payload
  }

  return {
    trackCta
  }
}
