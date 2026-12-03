// ─────────────────────────────────────────────────────────────
//  Refadah Elite — site settings. Edit, then run `npm run build`.
//  Leave a value empty ('') to hide it from the site; nothing is shown
//  until you fill it with verified information.
// ─────────────────────────────────────────────────────────────
module.exports = {
  // Public address of the site (used for canonical links, sitemap, social cards).
  // Replace with the real domain once registered.
  siteUrl: process.env.SITE_URL || 'https://www.example.com',

  // Official contact details — fill when confirmed.
  contact: {
    email: '',          // e.g. 'info@your-domain.com'
    phone: '',          // e.g. '+966 5x xxx xxxx'
    whatsapp: '',       // digits only, international format, e.g. '9665xxxxxxxx'
    addressAr: '',      // e.g. 'مكة المكرمة، المملكة العربية السعودية'
    addressEn: '',      // e.g. 'Makkah, Kingdom of Saudi Arabia'
    crNumber: '',       // Commercial registration number, if you want it in the footer
  },

  // Social accounts (full URLs). Empty ones are hidden.
  social: { linkedin: '', x: '', instagram: '', youtube: '' },

  // Where the forms send their data.
  // '/api/submit' = the included Node server (stores every request, admin page at /admin).
  // On a static host you can paste an external endpoint (e.g. a Formspree URL) instead.
  formEndpoint: process.env.FORM_ENDPOINT || '/api/submit',
};
