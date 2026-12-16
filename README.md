# Digital Forest Experience — React prototype

## Run locally
1. Install Node.js 18+.
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite.

## Demo features
- Responsive forest-green / earthy-brown public website
- Home, Explore Forest, Product Discovery and Digital Passport views
- Visitor registration form with basic client-side validation
- Demo zone stamp collection and saved products
- Demo Admin Command Centre (access code: `forest123`)
- Browser localStorage persistence

## Before production
This is a front-end prototype, not a production-ready integrated system. It does not include a backend, database, OTP/SMS service, real QR camera scanner, WhatsApp Business API, secure authentication, order attribution, analytics pipeline, or real admin roles. Connect these to approved client systems before launch.

Replace sample products, imagery, prices, copy and destinations with client-approved assets and content. Add the client's approved privacy wording and separate consent for WhatsApp messaging. Implement server-side validation, security, retention/deletion policy, audit logs, backups, monitoring and role-based access control.

## Main files
- `src/App.jsx` — page components and demo interactions
- `src/styles.css` — full responsive theme and layout
