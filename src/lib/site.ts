export const SITE = {
  name: "Chiedza Security",
  legalName: "Chiedza Lights & Security Accessories",
  whatsapp: "263772367795",
  phoneDisplay: "+263 772 367 795",
  phoneAlt: "+263 71 579 3689",
  email: "sales@csecurity.co.zw",
  address: "Stanley Mall, 49 Jason Moyo Ave, Harare",
  mapsUrl: "https://maps.app.goo.gl/Ruw1fpQnoNLL1NneA",
  hours: "Mon–Sat, 8am–5pm",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
