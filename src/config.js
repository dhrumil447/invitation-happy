/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to customize names, dates, venue, family details,
 * WhatsApp RSVP number, and wedding events. No component edits required.
 */

export const weddingConfig = {
  // Couple Names
  groomName: 'Meet',
  brideName: 'Happy',

  // Primary Wedding Date & Time (ISO 8601 format with timezone offset)
  // Example: '2027-02-09T12:00:00+05:30' (IST)
  weddingDate: '2027-02-09T12:00:00+05:30',
  eventTime: '12:00 PM Onwards',

  // Main Venue Details
  venueName: 'Aroda, Gujarat 383110',
  venueAddress: 'Aroda, Gujarat 383110',
  mapsLink: 'https://maps.app.goo.gl/AEPKZM1dNJarV4Bc7',
  latitude: 23.7533624,
  longitude: 72.9001517,

  // Host Family Names
  familyNamesGroom: 'Rakshaben Hareshkumar Patel',
  familyNamesBride: 'Hinaben Chandrakant Patel',

  // WhatsApp RSVP Number (country code + number, NO "+" or spaces)
  // Example: '919876543210' for +91 98765 43210
  whatsappNumber: '919876543210',

  // Couple Photo & Tagline (shown in "The Couple" section)
  couplePhoto: '/images/couple-photo.jpg',
  coupleTagline:
    'Two souls, one sacred journey — bound by love, laughter, and blessings.',

  // Event Scene Images (swap with your own .jpg/.png photos in public/images/)
  eventImages: {
    ganesha: '/images/ganesha-art.jpg',
    mehendi: '/images/mehendi.svg',
    haldi: '/images/haldi.svg',
    sangeet: '/images/sangeet.svg',
    baraat: '/images/baraat.svg',
    vivah: '/images/vivah.svg',
  },
  models: {
    ganesha: {
      glb: '/models/ganesha.glb',
      poster: '/images/ganesha.png',
      fallback: '/images/ganesha.png',
      alt: '3D golden idol of Lord Ganesha',
    },
    couple: {
      glb: '/models/couple.glb',
      groomGlb: '/models/groom.glb',
      brideGlb: '/models/bride.glb',
      useSplitModels: false, // Set true to render groom.glb & bride.glb side-by-side
      poster: '/images/couple.png',
      fallback: '/images/couple.png',
      alt: '3D Indian wedding couple Meet and Happy in traditional attire',
    },
  },

  // Marketing / Agency Branding (shown as a sleek top bar & footer CTA)
  marketing: {
    enabled: true,
    brandName: 'Dhrumil Patel',
    tagline: 'Want a luxury wedding invitation like this?',
    whatsappNumber: '919512721508', // Your business WhatsApp (country code + number, no +)
    prefillMessage:
      'Hi Dhrumil Patel! I saw the Happy & Meet royal wedding invitation and want to get a custom digital invitation made.',
  },

  // Wedding Events Timeline
  events: [
    {
      name: 'Mehendi',
      date: '07 February 2027',
      time: '1:00 PM Onwards',
      venue: 'Aroda, Gujarat 383110',
    },
    {
      name: 'Haldi',
      date: '08 February 2027',
      time: '2:00 PM Onwards',
      venue: 'Aroda, Gujarat 383110',
    },
    {
      name: 'Sangeet',
      date: '08 February 2027',
      time: '7:00 PM Onwards',
      venue: 'Aroda, Gujarat 383110',
    },
    {
      name: 'Baraat & Shubh Vivah',
      date: '09 February 2027',
      time: '12:00 PM Onwards',
      venue: 'Aroda, Gujarat 383110',
    },
  ],
};
