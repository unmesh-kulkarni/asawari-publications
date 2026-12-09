export const PHONE_DISPLAY = "+91 94226 33300";
export const PHONE_E164 = "919422633300";
export const EMAIL = "atulniy.kulkarni@gmail.com";
export const ADDRESS_LINES = [
  "Stadium complex, opp. Dindayal Bank",
  "Beed, Maharashtra",
];

export const whatsappLink = (message) =>
  `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`;

export const emailRequestLink = `mailto:${EMAIL}?subject=Book Request&body=Hello,%0A%0AI would like to request the following book:%0A- Book Title:%0A- Author:%0A%0AThank you!`;
