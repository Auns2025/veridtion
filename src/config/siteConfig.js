export const siteConfig = {
  companyName: 'Veridion Strategic Consulting FZCO',
  wordmark: 'VERIDION',
  email: 'info@veridion-me.com',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, ''),
  isDraftReview: true,
};
