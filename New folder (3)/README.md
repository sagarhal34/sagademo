# Sagar Family Restaurant — Digital Menu & WhatsApp Ordering

A responsive, mobile-first digital menu and WhatsApp ordering web app built with **pure HTML, CSS, and JavaScript**. Zero build step, zero backend, ready to host for free on **Netlify** or **Vercel**.

## Files Overview

- **`config.js`** — **Edit this file only** to update restaurant name, phone/WhatsApp number, email, opening hours, categories, dish names, descriptions, prices, GST/packaging charges, and image paths.
- **`index.html`** — Page structure (hero banner, search & filters, menu grid, footer, cart drawer, QR code modal).
- **`styles.css`** — Responsive mobile-first styling, animations, and theme colors.
- **`app.js`** — Interactive menu filtering, cart state (`localStorage`), WhatsApp message formatting, and table QR poster generator.
- **`images/`** — Food photos and hero banner. Replace any `.jpg` file with your own photo (or change its path in `config.js` to an `https://` image URL).

## How to Update Menu & Prices

Open `config.js` and edit `RESTAURANT_CONFIG`:
- Change `phoneDisplay`, `phoneHref`, and `whatsappNumber` (must be `91` + 10-digit number with **no `+`**).
- Update `openHour24` and `closeHour24` (24-hour format) to control the live **Open Now / Closed** indicator.
- Add, remove, or edit items inside `menuItems`.
- Set `gstPercent` (e.g., `5`) or `packagingCharge` (e.g., `20`) if you want them calculated in the bill summary (both default to `0`, which hides those lines).

## Free Hosting (Netlify or Vercel)

### Option 1: Netlify Drop (Fastest — 1 minute)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop this entire folder into the upload area.
3. Done! Netlify gives you a free live URL immediately.

### Option 2: Vercel / Netlify via GitHub
1. Push this folder to a GitHub repository.
2. Import the repo in Vercel or Netlify with **Framework Preset: Other** and **no build command**.
3. Deploy!

## Printable Table QR Codes

Once live, scroll to the footer of your website and click **Get Table QR Code**:
- Enter an optional table number (e.g. `5`) to generate a table-specific link (`?table=5`) that **auto-fills the customer's table number** in the order summary.
- Click **Download QR (PNG)** for a print-ready table poster.
