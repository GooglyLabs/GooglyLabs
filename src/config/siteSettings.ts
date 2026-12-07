export interface SocialLinkItem {
  id: 'linkedin' | 'twitter' | 'github' | 'instagram';
  label: string;
  url: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  copyrightYear: number;
  contact: {
    /**
     * Set your business email address here (e.g., "hello@yourdomain.com").
     * Leave empty ("") until your domain email is active.
     */
    email: string;
    /**
     * Set your display phone number here (e.g., "+1 555 000 0000").
     * Leave empty ("") if you prefer not to publish a phone number yet.
     */
    phone: string;
    /**
     * Set your WhatsApp number in international format without "+" or spaces (e.g., "15551234567").
     * Leave empty ("") until configured.
     */
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    /**
     * Optional real backend API or form webhook URL (e.g., Formspree, custom API route).
     * When empty, the contact form validates inputs locally and lets the user copy or forward their inquiry transparently.
     */
    inquiryEndpoint: string;
  };
  socialLinks: SocialLinkItem[];
}

export const siteSettings: SiteSettings = {
  brandName: 'GooglyLabs',
  tagline: 'Building Beyond Digital.',
  copyrightYear: 2026,
  contact: {
    email: 'Googlylabs.business@gmail.com',
    phone: '',
    whatsappNumber: '918380097740',
    whatsappDefaultMessage: 'Hi GooglyLabs, I would like to discuss a website project.',
    inquiryEndpoint: '',
  },
  socialLinks: [
    { id: 'linkedin', label: 'LinkedIn', url: '' },
    { id: 'twitter', label: 'X (Twitter)', url: '' },
    { id: 'github', label: 'GitHub', url: '' },
    { id: 'instagram', label: 'Instagram', url: '' },
  ],
};

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const digits = siteSettings.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(customMessage || siteSettings.contact.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string | null {
  const email = siteSettings.contact.email.trim();
  if (!email) return null;
  const queryParts: string[] = [];
  if (subject) queryParts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) queryParts.push(`body=${encodeURIComponent(body)}`);
  return queryParts.length > 0 ? `mailto:${email}?${queryParts.join('&')}` : `mailto:${email}`;
}
