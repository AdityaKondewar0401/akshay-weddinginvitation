// ─────────────────────────────────────────────────────────────
//  Every detail on the site lives here. Change a value and the
//  whole site updates.
//  Personal links: add ?to=Name to the address to greet a guest by name.
// ─────────────────────────────────────────────────────────────

export const wedding = {
  // The two names, in the order they appear on the site.
  first: 'Akshay',
  second: 'Lahari',
  // Names for "the wedding of our children" (first names only, as requested).
  firstFull: 'Akshay',
  secondFull: 'Lahari',
  hashtag: '#AkshayWedsLahari',

  // Akshata muhurtham, India time (2:48 AM on Saturday 2 January 2027).
  // Used by the countdown, calendar and "Add to calendar".
  start: '2027-01-02T02:48:00+05:30',
  end: '2027-01-02T03:48:00+05:30',

  // Parents. Add an address line if you want one shown under the names.
  families: [
    { role: "Bride's parents", title: 'Mr. & Mrs.', names: ['Pesala Govinda Kumar', 'Suhasini'], address: '' },
    { role: "Groom's parents", title: 'Mr. & Mrs.', names: ['Aravinda Ghantoji', 'Vaishali'], address: '' },
  ],

  // "The two of us" section. Put photos in src/assets (for example
  // lahari.jpg and akshay.jpg) and write their names in photo. null shows a
  // placeholder with the initial. The lines are samples: rewrite them.
  couple: {
    intro: 'Two families, one celebration. We are so happy to begin this new chapter with the people we love around us.',
    bride: { name: 'Lahari', line: 'Warm, thoughtful and always the first to laugh.', photo: 'lahari.jpg' },
    groom: { name: 'Akshay', line: 'Calm, curious and happiest with family around.', photo: 'akshay.jpg' },
  },

  ceremony: {
    title: 'Akshata',
    venue: 'Karnataka Kalyana Mandapam, Tirumala',
    time: '2:48 AM',
  },

  venue: {
    name: 'Karnataka Kalyana Mandapam',
    lines: ['Opp. Gubba Choultry, Tirumala', 'Tirupati, Andhra Pradesh'],
    // Google lists the venue under Karnataka Pravasi Soudha (on Ring Road,
    // opposite the Tirumala museum). mapsLink is the exact place link from the family.
    mapsQuery: 'Karnataka Pravasi Soudha, Tirumala',
    mapsLink: 'https://share.google/vjt0AONkSDvGyXcLU',
    // Put a photo of the resort in src/assets (for example venue.jpg) and set
    // photo: 'venue.jpg' to show it above the map. null hides it.
    photo: null,
  },

  dressCode: {
    title: 'Traditional',
    text: 'Silk sarees, pavadai, veshti and kurta. Colours of the season: marigold, ivory and temple red.',
    swatches: ['#e8901c', '#f4ead5', '#8a1c24', '#2f5a34'],
  },

  // The function cards, in order. date groups them under a day heading.
  // "feature" shows a photo across the top; "compact" shows a round photo
  // (image is a file in src/assets).
  schedule: [
    {
      date: '2027-01-01',
      label: 'Welcoming the groom',
      title: 'Varapooja',
      time: '5:30',
      ampm: 'PM',
      text: 'The groom is welcomed with prayers and blessings from both families.',
      style: 'compact',
      image: 'thamboolam.jpg',
    },
    {
      date: '2027-01-01',
      label: 'Evening celebration',
      title: 'Reception',
      time: '7:00',
      ampm: 'PM',
      text: 'An evening with family and friends, followed by dinner.',
      style: 'compact',
      image: 's-lunch.jpg',
    },
    {
      date: '2027-01-02',
      label: 'The muhurtham',
      title: 'Akshata',
      time: '2:48',
      ampm: 'AM',
      text: 'Swathi Nakshatrayukta Tula Lagnam. Bless the couple with akshata as they begin their life together.',
      style: 'feature',
    },
  ],

  rsvpBy: '25 December 2026',

  // Background music. Put your song file in public/music/ and write its name
  // here. start and end are in seconds, so it can play just the chorus on a loop.
  // If the file is missing, a soft tanpura drone plays instead.
  music: { file: 'music/aaj-sajeya.mp3', start: 0, end: null },

  // Who guests can call with questions (shown in the RSVP section). Sample number: replace it.
  contact: { name: 'Karthik', phone: '+91 98765 43210' },
};