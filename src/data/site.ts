export const SITE = {
  name: "Rey de Francia - Piscina y Hostal",
  brandName: "Manantial Rey de Francia",
  tagline: "Piscinas - Hostal",
  whatsappNumber: "593992577409",
  mobileDisplay: "0992 577 409",
  mobileIntlDisplay: "+593 99 257 7409",
  mobileTel: "tel:+593992577409",
  landlineDisplay: "(02) 303 5551",
  landlineTel: "tel:+593223035551",
  address: "Calle Rafael García S33-239 y Ramón Cabrera, Chillogallo - Quito",
  shortAddress: "Chillogallo, Quito",
  mapsUrl: "https://maps.app.goo.gl/z8J8EPYUiVJvBUS26",
  social: {
    facebook: "https://www.facebook.com/hostalreydefrancia",
    instagram: "https://www.instagram.com/manantialreydefrancia",
    tiktok: "https://www.tiktok.com/@manantialreydefra",
  },
} as const;

/** Genera un enlace directo a WhatsApp con el mensaje codificado. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
