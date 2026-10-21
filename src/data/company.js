export const company = {
  formspreeEndpoint: "https://formspree.io/f/xbgdvpop",
  whatsappNumber: "250794403939",
};

export function getWhatsAppUrl(message) {
  const number = company.whatsappNumber.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
}
