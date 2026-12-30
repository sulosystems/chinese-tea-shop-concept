# Changing the information

Open `content.js` in Notepad (or any editor), change the text between the quotes, save, refresh the browser.

| You want to change | Look for in `content.js` |
|---|---|
| Shop name, Chinese characters, highlight colour | `brand` |
| Headline and scroll story | `hero`, `story` |
| Teas, prices, weights, brewing times | `teas` |
| Product photos | put them in an `images` folder, set `image: "images/your-file.jpg"` |
| How orders are paid | `checkout` |
| Address, hours, contact | `visit` |
| Reviews, questions | `reviews`, `faq` |

To view the site, double-click `index.html` (needs internet for fonts and the 3D scene).

## Before going live
- Replace all sample prices, reviews, address and policies.
- Check every tea description against what you actually sell.
- Set `checkout.orderEmail`, or set `mode: "link"` with a hosted checkout page. A basket total
  is not passed to a payment link, so for card payments with a basket a store platform
  (Shopify, Square) or a payment integration is needed.
- Remove "Concept site with sample information." from the footer in `index.html`.
