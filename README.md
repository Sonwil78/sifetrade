# SIFETRADE company website

A responsive, bilingual (English / Simplified Chinese) one-page company website for warehousing, export agency and logistics services, built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive layout and visual design
- `script.js` — language switcher, mobile navigation and email enquiry form

## Preview locally
1. Extract this folder.
2. Open `index.html` in a browser.
3. For a more realistic local preview, use the VS Code extension "Live Server".

## Publish with GitHub Pages
1. Create a GitHub repository, for example `sifetrade-website`.
2. Upload all three website files (`index.html`, `styles.css`, `script.js`) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for the deployment to finish. GitHub will show the published website URL in the Pages section.

## Before publishing: replace the placeholders
Search the files for `YOUR_EMAIL@example.com` and replace it with the company's real public enquiry email:
- `index.html` (visible email link)
- `script.js` (email destination used by the enquiry form)

Also update:
- The company description in `index.html` and both language dictionaries in `script.js`.
- The service descriptions to match the company's actual business.
- The location placeholder in both language dictionaries.
- Add the real company logo, product images, phone number and verified contact details if needed.

## Important notes
- The enquiry form opens the visitor's default email application. It does not store or transmit form submissions to a server.
- The hero image and Google Fonts are loaded from external services and therefore need an internet connection. You can replace the image URL in `styles.css` with a company-owned image.
- Do not publish unverified claims, customer information, confidential documents or partner logos without permission.
- GitHub Pages is suitable for a static company profile site. A server-backed enquiry system, CRM or product database would require an additional service.


## Current business positioning
- Third-party warehousing
- End-to-end export agency
- Sea, air and land freight coordination (multimodal logistics)

The site is service-led rather than product-led. Confirm the precise scope of each service before launch.
