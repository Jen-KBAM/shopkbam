# United Basketball Club — KBAM storefront
**Status:** private build workflow / public-repository branch preview only. This is not an open store, and the existing MJHS web app, order sheet, main branch and shopkbam.com homepage are unchanged.

## Run the preview
Open `ubc/index.html` locally (or serve this folder using a static HTTP server). The branch is `united-basketball-club`, based on main. No checkout, order submission or payment happens in the static preview. Never publish a launch link until the gates below are completed.

- The design references and compressed web assets come from the supplied UBC Apparel Store Book (17 pages); they are concept samples, not production print art.
- Colors: White, Black, Navy, Orange, Baby Blue, Grey; approximate screen colors only. The catalog restricts quarter-zips to left-chest, bottom styles to core left-leg logos, and special graphics to the lookbook's depicted garment types and colors. Accessory and personalized placement is a proposal.
- `catalog.js` is the single shared catalog/pricing/estimated-shipping model. Existing garment and accessory options are drawn from the MJHS staging workbook and earlier pricing choices. Proposed blank selections, youth equivalents, XXS availability, specialty prices, stock and color availability require confirmation.
- Includes 51 garment/accessory choices, 11 book designs and 2 pending personalized concepts (roster/shirsey). New activewear: quarter-zip, training hoodie, shooting shirt, sleeveless tee, basketball mesh shorts, training shorts, girls' shorts, warm-up jacket, warm-up joggers, compression top, leggings, coaches' polo, and youth fleece pants as an additional youth style.
- Cart supports approved-by-rule artwork, placement, garment, color, size, quantity, shirsey/roster details and number/name personalization where relevant. Actual inventory/pricing approvals, vendor-specific size chart images and final garment/print previews are outstanding. Photo products are represented but upload is not enabled.
- UBC preview does not copy MJHS customer or order data, art, project tokens, checkout URL, or school-specific pickup text.
  
## Proposed shipping
Pickup $0; club pickup location/date TBD. Estimate contiguous U.S. shipping using item weights + 3 oz packaging. Until actual packed weights/dimensions are measured, all prices are test estimates:
- Up to 15 oz: $10.95
- 16–32 oz: $15.95
- 33–48 oz: $19.95
- Above 48 oz, fragile ceramics, backpacks/bulky items: manual quote; no automatic checkout.

The proposed rates account for published USPS Ground Advantage commercial base postage, varying by zone and weight, plus estimated mailers/handling. Source: https://pe.usps.com/text/dmm300/Notice123.htm (effective October 4, 2026). Compare actual USPS/Pirate Ship rates from the fulfillment ZIP and measure packed weights/dimensions before approving. No promise of delivery date, no international or Alaska/Hawaii rate established, and no live carrier lookup. Taxes are not included in preview totals; determine required tax treatment of merchandise and shipping before launch.

## Separate Google Apps Script store
The current MJHS GitHub page embeds a deployed Apps Script web app. Its source does not live in the shopkbam GitHub repository. The new UBC build is a separate implementation modeled on its catalog/selection workflow; it is not a direct copy of the production Apps Script. Do not change the MJHS script or sheet.

A **sandbox-only** adapter is provided. Run `node ubc/apps-script/build.cjs` to compile an isolated Apps Script bundle under `ubc/apps-script/out/`. Create a new Apps Script project, and add generated Index.html, Catalog.gs, Code.gs, and appsscript.json. Run the owner-only `setupUbcTestSheet_` from the Apps Script editor to create an empty separate test workbook. Add script properties UBC_SANDBOX_TOKEN and UBC_SANDBOX_LOCATION using Square **sandbox** credentials only; set UBC_SANDBOX_ENABLED=true when ready to test. Do not commit tokens, script properties, real customer data or sheet exports. Deploy only to restricted testers. Use fake customer information. Square collects address/email/phone on its hosted checkout, and shipping is a separately calculated fee. The sandbox adapter records order and item IDs with pending/unpaid status. It is not deployed, not connected to a real Square account, not a tax calculator and not a completed payment reconciliation feature. The adapter must not be switched to the live Square endpoint without building and testing the production features below.

Reference: https://developer.squareup.com/docs/checkout-api/optional-checkout-configurations and https://developer.squareup.com/reference/square/checkout-api/create-payment-link

## Launch checklist
- Approve payment choice (Square vs another method), collection deadline, estimated delivery, pickup location, shipping region, tax handling and pricing.
- Obtain exact final UBC transparent art (including art colorways); name/number and roster artwork, actual UBC roster if offered, approved accessory files, approved color/sizing charts, supplier styles, exact adult/youth size/color stock and wholesale costs. Restrict approved variants; disable unavailable ones. Confirm activewear fabric/decoration method.
- Create a dedicated production Google Sheet for UBC (never the MJHS staging or test order sheet). Extend its order schema for ship address, fulfillment method, shipping fee, weight, tracking number, Square order metadata / payment status, and production statuses. Add write/validation controls, privacy and retention rules, duplicate submissions/idempotency, stock validation, payment verification/reconciliation and shipping state validation. Finalize photo upload securely.
- Implement verified destination-specific tax and live shipping rules; compare actual postage and packing cost. Test pickup, ship, quote-only, errors, cancellations, refunds, payment success and payment mismatch with the real integration in sandbox.
- Deploy a new production Apps Script web app, then update UBC branch page to embed that unique deployment. Confirm order recording and payment end-to-end before merging / linking homepage. Keep draft noindex until launch.

## Tests
`node ubc/tests/catalog.test.cjs` runs compatibility, placement, color restriction, price add-on, pack weight, tier boundary, shipping quote, and invalid quantity assertions.
