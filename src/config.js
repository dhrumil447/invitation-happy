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
  venueName: '<VENUE NAME, edit me>',
  venueAddress: '<VENUE ADDRESS, edit me>',
  mapsLink: 'https://maps.app.goo.gl/AEPKZM1dNJarV4Bc7',
  latitude: 23.7533624,
  longitude: 72.9001517,

  // Host Family Names
  familyNamesGroom: 'Raxaben Hareshbhai Patel',
  familyNamesBride: 'Hinaben Chandrakant Patel',

  // WhatsApp RSVP Number (country code + number, NO "+" or spaces)
  // Example: '919876543210' for +91 98765 43210
  whatsappNumber: '919876543210',

  // Couple Photo & Tagline (shown in "The Couple" section)
  couplePhoto: '/images/couple-photo.jpg',
  coupleTagline:
    'Two souls, one sacred journey — bound by love, laughter, and blessings.',

  // 3D Models & Fallback Images (swap paths here without editing components)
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

  // Wedding Events Timeline
  events: [
    {
      name: 'Mehendi',
      date: '07 February 2027',
      time: '1:00 PM Onwards',
      venue: '<VENUE NAME, edit me>',
    },
    {
      name: 'Haldi',
      date: '08 February 2027',
      time: '2:00 PM Onwards',
      venue: '<VENUE NAME, edit me>',
    },
    {
      name: 'Sangeet',
      date: '08 February 2027',
      time: '7:00 PM Onwards',
      venue: '<VENUE NAME, edit me>',
    },
    {
      name: 'Baraat & Shubh Vivah',
      date: '09 February 2027',
      time: '12:00 PM Onwards',
      venue: '<VENUE NAME, edit me>',
    },
  ],
};
