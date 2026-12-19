# CrossFit Fitness Studio — Sample Website

A responsive, single-page gym website sample built with HTML, CSS, and vanilla JavaScript. It has no build step or framework. Open `index.html` directly or host the project folder on any static host.

See [`style-guide.md`](style-guide.md) for the current visual system and [`site-text-inventory.md`](site-text-inventory.md) for the page-copy inventory.

## Demo status

This is a **sales and owner-review sample**, not the gym's live website. The page is branded for CrossFit Fitness Studio and uses the gym details, prices, schedule, photos, and member reviews supplied for this preview. The owner should review and approve those details and the right to publish the photos and reviews before a live handover.

The sample banner and watermark are intentional. Enquiry actions currently open WhatsApp for the web developer; the contact form identifies the enquiry as a website question. Replace the developer contact settings and remove the sample marks only when preparing the approved live site.

## Run locally

Double-click `index.html` in a current browser. For a local web server, run `python -m http.server 8000` in this directory and visit `http://localhost:8000`. The Google Fonts and Google Maps embed need an internet connection. WhatsApp links need WhatsApp or WhatsApp Web.

## Deploy the sample

- **Netlify:** deploy this folder as a static site. No build command or publish directory is needed.
- **GitHub Pages:** upload the project to a repository, then enable Pages for the repository's main branch and root directory.
- **Vercel:** import the repository, select the static/other framework preset, and deploy the project root without a build command.

Keep the preview banner and watermark visible while the site is being shown as a sample.

## Customize the gym content

Most gym-specific information is in [`assets/js/config.js`](assets/js/config.js):

- **Brand:** `fullName`, `shortName`, `logo`, `accent`, and `tagline`.
- **Contact and place:** `whatsapp`, `phone`, `email`, `address`, `location`, `mapQuery`, and `mapLink`. WhatsApp must be country code plus number using digits only. `mapQuery` feeds the responsive Google Maps iframe; `mapLink` feeds the directions button.
- **Owner:** `ownerName`, `ownerTitle`, `ownerStory`, and `photos.owner`.
- **Hours:** `hours` and `hoursShort`.
- **Training cards:** the `services` array. Each card has a number, title, category, description, and image path.
- **Membership:** the `plans` array. Each plan has a name, numeric price, period, fee note, feature list, and WhatsApp message. `popular: true` highlights a plan. For this sample, the monthly first payment includes the one-time admission fee; quarterly and annual plans do not.
- **Transformation slider:** `progressPairs` supplies the before/after image paths, labels, and alt text. Images remain unaltered; the slider reveals one image over another.
- **Gallery:** `gallery` supplies image path, filter category, and caption. Current filters are All, Equipment, Training, and Community. Add a matching filter button in `index.html` when adding a category.
- **Reviews:** `testimonials` supplies each quote, reviewer name, and short attribution. The carousel shows six reviews. There is no star score or external Google Reviews connection.
- **FAQ and socials:** update the `faq` and `socials` arrays. Replace example social destinations with the gym's own pages.

The page title, description, section headings, sample banner, and contact form copy are in `index.html`. The contact form's WhatsApp message and contact links are handled in `assets/js/script.js`.

## Images and logo

Put replacement images under `assets/images/`, then update the paths in `config.js`. Keep the original files and proportions; gallery images are displayed in a responsive masonry layout, and the comparison slider adapts to the selected before-image's aspect ratio. Service cards use consistent image frames. The hero uses a background image and adjusts its position on small screens.

Suggested source sizes:

| Image use | Suggested size | Suggested ratio |
| --- | ---: | ---: |
| Hero background | 2000 × 1300 px or larger | 3:2 |
| Owner portrait | 1000 × 1300 px | 4:5 |
| Service photos | 1200 × 900 px | 4:3 |
| Gallery photos | 1400 px on the long edge | Keep original |
| Transformation pair | Similar dimensions where possible | Keep original |
| Logo | Transparent PNG or SVG | Wide logo or square mark |

Use compressed WebP or AVIF where practical. The logo appears in the header and footer; change `logo` in `config.js` to update both. The current logo is also used as the favicon.

## Interactions

- WhatsApp buttons include context-specific enquiry text. The contact form opens WhatsApp with the submitted name, enquiry type, preferred time, and optional note; there is no backend.
- The navigation collapses on small screens. Scroll reveals, the intro, hover effects, and ticker animation respect reduced-motion preferences.
- Gallery filters update the visible photos. Selecting a photo opens a keyboard and touch-friendly lightbox; Escape closes it and arrow keys or swipes change photos.
- The before/after range slider works by mouse, touch, and keyboard. The review carousel has previous/next controls and touch-swipe support.
- FAQs use native disclosure controls. The map iframe and directions link use the configured location.

## Before live handover

- [ ] Get the owner's approval for the brand copy, fees, opening hours, FAQs, and training descriptions.
- [ ] Confirm permission to publish the owner, member, and transformation photos and the six reviews.
- [ ] Replace the developer's WhatsApp, phone, and email with the gym's chosen contact details.
- [ ] Confirm the map pin, directions link, and social links.
- [ ] Remove the preview banner and sample watermark after approval.
- [ ] Review the site on phone, tablet, desktop, and a wide screen; check keyboard navigation and reduced-motion behavior.
- [ ] Test every WhatsApp message and final published URL.
