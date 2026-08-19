# M20 Countertop Microwave — Product Definition

Static product-definition website for the M20 / MW-20B-700 microwave concept. It combines the product brief, exterior specification, 21-line budgetary BOM, supplier/design-partner shortlist, interactive unit economics, development gates, compliance plan, and source register.

## Run locally

Open `index.html` in a browser. No install, build, or local server is required.

## Project structure

- `index.html` — product definition and research-backed content
- `wwwroot/css/site.css` — responsive visual system and print layout
- `wwwroot/js/site.js` — BOM data/filtering, cost calculator, navigation and print action
- `wwwroot/images/` — supplied product concept reference

The site is plain HTML, CSS, and JavaScript with no build step, server runtime, package manager, or database.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.

GitHub Pages will serve `index.html` directly. The `.nojekyll` marker keeps the repository as an unprocessed static site.

## Commercial basis

- Preferred platform/OEM: Midea 0.7 cu. ft. / 700 W class, subject to ODM acceptance and RFQ
- Launch assumption: 10,000 units, United States, 120 VAC / 60 Hz
- Budgetary material target: $46.00 per unit
- Budgetary landed target: $63.00 per unit
- Target wholesale: approximately $92.00
- Target MSRP: $149.99
- One-time launch allowance: $232,000

All prices are Class 4 planning estimates, not supplier quotations. The on-page calculator exposes volume, logistics, brand-margin, and retailer-margin sensitivity.

## Safety and evidence boundary

This repository is a product-planning artifact, not a microwave assembly, repair, certification, or manufacturing guide. High-voltage, RF, cavity, door, airflow, and interlock components must remain a supplier-qualified system. Final construction requires Midea engineering approval, accredited lab evaluation, and the applicable FDA, UL, FCC, and DOE evidence described in the website.

Midea is a proposed supplier and is not affiliated with or endorsing this concept. All third-party marks belong to their owners.

The product idea is credited to Andrew Ambrosino (`@ajambrosino`) via the X post linked in the website's evidence register.

## Git

The workspace is initialized as a local Git repository on `main`. No remote is configured and no content has been published. Given the internal product and sourcing data, choose repository hosting and visibility deliberately before adding a remote.
