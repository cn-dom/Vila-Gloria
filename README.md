# Vila Gloria — Nova Sela, Dalmacija

Responsive presentation website for a holiday home in Nova Sela, Dalmatia. The visual direction follows a simple villa-rental template: large photography, clear sections, gallery, nearby attractions and direct booking enquiries.

## Features
- Responsive Croatian-first landing page with English and German language switch
- Warm olive-green, sand and cream visual identity
- Hero, villa overview, amenities, photo gallery, nearby attractions, FAQ and contact sections
- Direct booking enquiry form with email handoff (no fake booking confirmation)
- Mobile navigation and date validation
- Nearby destination links for Omiš, rafting on the Cetina and seasonal Božićno selo
- Clear placeholders for real images, owner contact and exact property location

## Run locally
This is a static website. Open `index.html` in a browser or use any static file server.

## Before publishing
1. Replace the sample image URLs in `assets/css/style.css` with real Vila Gloria photographs. Search for `images.unsplash.com` to find all current demo image URLs.
2. Update `CONTACT.email` and `CONTACT.whatsapp` in `assets/js/site.js`. The current form uses email handoff; the WhatsApp field is reserved for a future contact button.
3. Add the confirmed property address and exact map pin in `index.html`.
4. Verify all property facts, amenities, capacity, facilities, distances and house rules before publishing. The current text intentionally avoids claiming unconfirmed facilities or distances.
5. Check seasonal dates and opening information for Božićno selo before each season.

## Booking form
The form validates dates and prepares an email using the visitor's email application. It does not provide a live availability calendar, payment processing, automatic booking confirmation or a server-side reservation database. No visitor data is sent to a server by this static prototype.

## Deployment
Can be deployed as a static site on Cloudflare Pages or any static hosting provider. No database or paid service is required for the current prototype.
