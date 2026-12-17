import { AGENCY } from '../data/agency';

/**
 * Always targets WhatsApp number 918758068393 (https://wa.me/918758068393).
 * Never uses the direct calling phone number.
 */
export function buildWhatsAppUrl(message = '') {
  const trimmed = message.trim();
  if (!trimmed) {
    return AGENCY.whatsappBaseUrl;
  }
  return `${AGENCY.whatsappBaseUrl}?text=${encodeURIComponent(trimmed)}`;
}

/**
 * Formats the complete Contact / Inquiry form fields into a properly structured WhatsApp message.
 */
export function formatInquiryMessage({
  fullName,
  phoneNumber,
  emailAddress,
  businessName,
  businessCategory,
  websiteRequirements,
  budget,
  message,
}) {
  const lines = [
    'Hello MR Studio!',
    'I would like to inquire about a One-Page Website.',
    '',
    `Full Name: ${fullName.trim()}`,
    `Phone Number: ${phoneNumber.trim()}`,
    `Email Address: ${emailAddress.trim()}`,
    `Business Name: ${businessName.trim()}`,
    `Business Category: ${businessCategory.trim()}`,
    `Website Requirements: ${websiteRequirements.trim()}`,
    `Budget: ${budget.trim()}`,
    `Message: ${message.trim()}`,
  ];

  return lines.join('\n');
}
