# BiteEco professional website – Part B

This is a multi-page responsive academic prototype aligned with Part A.

## Pages
- `index.html` – Home / marketplace overview
- `find-food.html` – Food offer cards and working client-side search/filter
- `how-it-works.html` – Consumer journey
- `about.html` – Mission, value proposition and audience
- `businesses.html` – Restaurant/café information and demo interest form
- `sustainability.html` – Food waste and sustainability content
- `blog.html` – Blog/resources landing page
- `support.html` – FAQs and support
- `contact.html` – Contact page and demo form
- `account.html` – Account interface preview

## Publish on GitHub Pages
1. Create a public GitHub repository named `biteeco-website`.
2. Extract this ZIP on your computer.
3. Upload the *contents* of this folder to the repository root. `index.html` must be at the root.
4. Open Settings → Pages. Select Deploy from a branch, choose `main` and `/(root)`, then Save.
5. Wait for deployment and copy the published URL shown in Pages settings.

## Google Analytics 4 – must be configured by the student
Each HTML page has a commented GA4 script placeholder in its head. After creating a GA4 property and Web data stream:
1. Copy the real Measurement ID (`G-XXXXXXXXXX`).
2. In all ten HTML files, uncomment the GA4 snippet and replace the placeholder ID in both locations.
3. Commit and push the updated files.
4. Open the published website and visit multiple pages.
5. Check Reports → Realtime in GA4 and capture evidence of the visit.
Do not claim tracking is active until Realtime confirms it. No Measurement ID was supplied, so GA4 is not activated in this package.

## Prototype limitations
Food offers, business names, prices, distances and collection times are fictional illustrative content. Forms display local demonstration messages only. There is no backend, account authentication, live inventory, real reservation, payment processing or data storage. Do not enter real personal or payment information.
