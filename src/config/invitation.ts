export const INVITATION_CONFIG = {
  eyebrow: "OUR LITTLE PRINCE",
  birthdayBoyName: "SANJEET MANISH KAWALE",
  turningText: "IS TURNING",
  ageNumber: "5!",
  ageDigit: "5",
  dateLabel: "DATE",
  dateValue: "Wednesday, 06 January 2027",
  timeLabel: "TIME",
  timeValue: "6:30 PM onwards",
  venueLabel: "VENUE",
  venueName: "7 Vachann",
  venueLines: [
    "40019, Bhandara Road,",
    "Beside Jain Temple,",
    "Honey Street,",
    "Wardhaman Nagar Colony,",
    "Nagpur, Maharashtra – 440008.",
  ],
  venueFullAddress:
    "7 Vachann, 40019, Bhandara Road, Beside Jain Temple, Honey Street, Wardhaman Nagar Colony, Nagpur, Maharashtra – 440008",
  /**
   * ISO 8601 target date/time in IST (+05:30) for the live countdown timer.
   */
  eventIsoDate: "2027-01-06T18:30:00+05:30",
  /**
   * WhatsApp RSVP contact (digits with country code, no + or spaces for wa.me).
   */
  whatsappNumber: "9182375 79399",
  whatsappDisplay: "+91 82375 79399",
  whatsappMessage:
    "Hi! We are excited to RSVP for Sanjeet Manish Kawale's 5th Superhero Birthday Celebration on Wednesday, 06 January 2027 at 6:30 PM! 🕷️🎂",
  /**
   * To replace the placeholder illustration with Sanjeet's real photograph:
   * 1. Drop the photo in `public/images/` (e.g., `public/images/sanjeet-photo.jpg`).
   * 2. Update `birthdayBoyPhotoSrc` below to `/images/sanjeet-photo.jpg`.
   */
  birthdayBoyPhotoSrc: "/images/sanu.jpeg",
  birthdayBoyPhotoAlt: "Sanjeet Manish Kawale – Birthday Superhero",
  shareTitle: "Sanjeet's 5th Superhero Birthday Invitation!",
  shareText:
    "You're invited to celebrate Our Little Prince SANJEET MANISH KAWALE turning 5! Wednesday, 06 January 2027 at 6:30 PM onwards in Nagpur.",
} as const;

export function getWhatsAppRsvpUrl(): string {
  const encoded = encodeURIComponent(INVITATION_CONFIG.whatsappMessage);
  return `https://wa.me/${INVITATION_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function getGoogleMapsUrl(): string {
  const query = encodeURIComponent(INVITATION_CONFIG.venueFullAddress);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
