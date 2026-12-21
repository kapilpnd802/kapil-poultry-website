# Kapil Poultry Farm (`kapilpoultry.com.np`)

## Folder Structure
- `index.html` — Home hub with category navigation and Fonepay QR notice
- `dana.html` — Poultry feeds (`B0`, `B1`, `B2`, `G1`, `G2`)
- `chokar.html` — `Chhokar` (Wheat Bran) & `Chuna` (Limestone / Grit)
- `bhada.html` — Chicks & chicken equipment (feeders/drinkers)
- `contact.html` — Address, phone, Google Maps link, and Fonepay QR
- `style.css` — Apple Liquid Glass theme with bold Nepali typography
- `script.js` — Nepali/English toggle + Google Sheet CSV loader (with built-in fallback data)
- `photos/` — Place your product images and QR code here:
  - `b0.jpg`, `b1.jpg`, `b2.jpg`, `g1.jpg`, `g2.jpg`, `chuna.jpg`, `chhokar.jpg`, `qr.png`

## How to Publish to GitHub
1. Extract this zip folder.
2. Drop your real product photos and `qr.png` inside the `photos/` subfolder.
3. Upload the files inside `kapil-poultry-website/` (not the outer zip) to your GitHub repo `kapilpnd802/poultry1`.
4. (Optional) Paste your Google Sheet published CSV link into `SHEET_CSV_URL` inside `script.js`.
