export const BUSINESS_INFO = {
  brandName: 'tReNdZ',
  primaryPhoneDisplay: '09952878837',
  primaryPhoneTel: 'tel:+919952878837',
  whatsappNumber: '919952878837',
  secondaryPhoneDisplay: '+91 95856 99768',
  secondaryPhoneTel: 'tel:+919585699768',
  mapsUrl:
    'https://www.google.co.in/maps/place/tReNdZ+sign+board/@12.1250632,78.1550664,17z/data=!4m8!3m7!1s0x3bac17e140ce7587:0xa6079056f52262e6!8m2!3d12.1250632!4d78.1576413',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=tReNdZ%20sign%20board%2C%20Railway%20Station%20Rd%2C%20Dharmapuri%2C%20Tamil%20Nadu%20636701&t=&z=16&ie=UTF8&iwloc=&output=embed',
  brandImages: {
    signboard: '/images/brand/trendz-signboard.jpg',
    storefront: '/images/brand/trendz-storefront.png',
  },
};

export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}
