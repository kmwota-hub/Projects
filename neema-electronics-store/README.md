# Neema Electronics — ready-to-customize storefront

A responsive, static ecommerce storefront demo for Neema Electronics, styled around the supplied navy/blue/yellow brand reference.

## Included
- 16 locally stored product photos in `assets/` (WebP), covering only the four requested categories.
- Product grid, category filters, live search and price sorting.
- Shopping cart with quantity controls, persistent cart storage and subtotal.
- WhatsApp order handoff with an itemized order message.
- Responsive mobile and desktop layouts.

## Before publishing / selling
1. Open `config.js` and replace `254700000000` with the shop owner's WhatsApp number (country code + number, digits only).
2. Confirm every product, price, description and stock level with the business. The included prices and catalogue are illustrative demo content, not verified live inventory.
3. Replace or remove any products the shop does not stock.
4. Test the WhatsApp checkout on a phone with the owner's real number.
5. Deploy the folder to Netlify, Vercel, Cloudflare Pages or any static web host and connect the client's domain.

## Files
- `index.html` — storefront structure
- `style.css` — brand styling and responsive layout
- `script.js` — catalogue, filtering, cart and checkout logic
- `config.js` — store WhatsApp number and currency
- `assets/` — locally stored product images

## Important scope note
This is a front-end storefront with WhatsApp-based ordering. It does not yet include server-side inventory, customer accounts, online card/M-Pesa payments, order management or an admin dashboard. Those require a backend and payment integration.
