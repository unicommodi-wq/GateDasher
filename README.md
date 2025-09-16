# GateDash – Airport Food Delivery

Prototype for delivering food to passengers at airport gates. Built to deploy on **Vercel** with **Square Payments**.

## Structure
- `index.html` – Main page
- `assets/menu.json` – Menu data
- `api/create-checkout.js` – Vercel serverless function

## Deploy
1. Add env variables on Vercel: `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID`, `SQUARE_ENV`.
2. Deploy via Vercel web UI or CLI.

## Testing
Use Square Sandbox card: `4111 1111 1111 1111` (CVV 111, any future date).
