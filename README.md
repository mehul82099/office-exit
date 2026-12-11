# OfficeExit — Office Liquidation Broker Marketplace

Front-end only marketplace for closing offices and startups to list used chairs, laptops, and inventory on a commission-only basis.

## Files
- `index.html` — Hero scene, 3-step workflow, browse grid, seller drag-drop form, trust/commission table, bulk lot banner, FAQ
- `style.css` — Warm off-white + deep orange theme, staggered card entrance, tag flip, skeleton loader, reduced-motion support
- `app.js` — `CONFIG.COMMISSION_PERCENT` & `CONFIG.WHATSAPP_NUMBER`, `items.json` loader/filter, multi-photo preview, WhatsApp/Email formatter
- `items.json` — 12 sample listings labeled `"sample data"`

## Configuration
Edit the top of `app.js`:
```js
const CONFIG = {
  COMMISSION_PERCENT: 10,
  WHATSAPP_NUMBER: "919999999999",
  BROKER_EMAIL: "deals@officeexit-placeholder.example",
};
```
Changing `COMMISSION_PERCENT` updates all commission labels and the transparency table automatically.

## Deploy Steps (GitHub Pages / Netlify Drop)
1. **Local preview**: Run `python3 -m http.server 8080` inside `office-exit/` (required so `fetch("items.json")` works cleanly).
2. **Netlify Drop**: Drag and drop the `office-exit/` folder onto https://app.netlify.com/drop.
3. **GitHub Pages**: Push `office-exit/` contents to a GitHub repo and enable **Settings -> Pages -> Deploy from branch**.
