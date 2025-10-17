export async function trackPageView(page: string) {
  try {
    await fetch('/api/admin/analytics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ page }),
    })
  } catch (error) {
    // Silently fail analytics requests
    console.error('Analytics tracking failed:', error)
  }
}