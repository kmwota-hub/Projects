# Najua Bree Beauty And Cosmetics — Website Starter

A responsive front-end cosmetics shop demo with a bundled image library, product search, category filters, sorting, shopping bag and WhatsApp order handoff.

## Run locally

No build tools or installation are required. Open `index.html` in a browser, or serve this folder with VS Code Live Server.

## Before handing this to the client

1. Open `app.js` and replace `SHOP.whatsapp` with the shop's real WhatsApp number in international format, digits only (Kenya example: `2547XXXXXXXX`).
2. Open `products.js` and replace the sample product names, categories, descriptions, prices and image filenames with the client's real stock.
3. Replace the sample images in `assets/` with approved product photos. Keep filenames in sync with `products.js`.
4. Confirm the shop's location, delivery areas, delivery charges, returns policy and contact details with the owner before publishing.
5. Update the title and description in `index.html` if needed.

## Included functionality

- Responsive homepage and catalogue
- Product search, category filtering and price sorting
- Add-to-bag, quantity adjustment, remove item and subtotal
- Bag persists in the browser using localStorage
- WhatsApp checkout message with selected products and subtotal

## Important launch notes

- This is a polished front-end starter/demo, not a full commerce backend. It does not process card or M-Pesa payments, manage stock across devices, send order notifications to a dashboard, or authenticate customers.
- Demo catalogue names and KSh prices are illustrative only. Do not publish them as the client's real prices.
- WhatsApp is prefilled with a placeholder number until configured.
- Bundled imagery is original AI-generated illustrative cosmetics imagery, not online product photography or photos of the client's actual inventory. Replace it with the shop's approved product photos before launch.
- Google Fonts are loaded online; system fallback fonts are provided.
