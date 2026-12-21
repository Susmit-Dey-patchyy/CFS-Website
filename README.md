# CrossFit Fitness Studio

A responsive, single-page website for CrossFit Fitness Studio in Boral, Kolkata. Built with semantic HTML, CSS, and vanilla JavaScript. There is no build step or framework.

See [`style-guide.md`](style-guide.md) for the current visual system and [`site-text-inventory.md`](site-text-inventory.md) for the page-copy inventory.

## Contact details

Gym enquiries go to WhatsApp and phone **+91 62896 46116**. Instagram links to [@rajdiv_fitness](https://www.instagram.com/rajdiv_fitness/). The developer referral in the footer links to Susmit Dey at **+91 90078 01474** and **susmitdey047@gmail.com**.

The gym contact number is stored in `assets/js/config.js`; WhatsApp links and the contact form use it automatically. Developer referral details are separate in the same configuration file.

## Run locally

Double-click `index.html` in a current browser. For a local web server, run `python -m http.server 8000` in this directory and visit `http://localhost:8000`. The Google Fonts and Google Maps embed need an internet connection. WhatsApp links need WhatsApp or WhatsApp Web.

## Deploy

- **Netlify:** deploy this folder as a static site. No build command or publish directory is needed.
- **GitHub Pages:** upload the project to a repository, then enable Pages for the repository's main branch and root directory.
- **Vercel:** import the repository, select the static/other framework preset, and deploy the project root without a build command.

The site can be hosted from the project root on any static host. Google Fonts, Google Maps, Instagram, and WhatsApp links require an internet connection.

## Customize the gym content

Most gym-specific information is in [`assets/js/config.js`](assets/js/config.js):

- **Brand:** `fullName`, `shortName`, `logo`, `accent`, and `tagline`.
- **Gym contact and place:** `whatsapp` (country code plus number, digits only), `phone`, `address`, `location`, `mapQuery`, and `mapLink`. WhatsApp and phone CTAs use the gym number. `mapQuery` feeds the responsive Google Maps iframe; `mapLink` feeds the directions button.
- **Developer referral:** `developer.name`, `developer.phone`, and `developer.email` power the footer credit.
- **Owner:** `ownerName`, `ownerTitle`, `ownerStory`, and `photos.owner`.
- **Hours:** `openingDays` and `sessions`.
- **Training cards:** the `services` array. Each card has a number, title, category, description, and image path.
- **Membership:** the `plans` array. Each plan has a name, numeric price, period, fee note, feature list, and WhatsApp message. `popular: true` highlights a plan. The monthly first payment includes the one-time admission fee; quarterly and annual plans do not.
- **Transformation slider:** `progressPairs` supplies the before/after image paths, labels, and alt text. The slider uses a consistent 2:3 portrait frame.
- **Gallery:** `gallery` supplies image path, filter category, and caption. Current filters are All, Equipment, Training, and Community. Add a matching filter button in `index.html` when adding a category.
- **Reviews:** `testimonials` supplies each quote, reviewer name, and short attribution. The carousel shows six reviews. There is no star score or external Google Reviews connection.
- **FAQ and socials:** update the `faq` and `socials` arrays. Instagram currently links to the studio's `@rajdiv_fitness` account.

The page title and description are in `index.html`. Contact form fields are in the same file; WhatsApp message construction and dynamic links are handled in `assets/js/script.js`.

## Images and logo

Put replacement images under `assets/images/`, then update the paths in `config.js`. Gallery images retain their original proportions in a responsive masonry layout. Transformation images display in a consistent 2:3 frame. Service cards use consistent image frames. The hero uses a background image and adjusts its position on small screens.

Suggested source sizes:

| Image use | Suggested size | Suggested ratio |
| --- | ---: | ---: |
| Hero background | 2000 × 1300 px or larger | 3:2 |
| Owner portrait | 1000 × 1300 px | 4:5 |
| Service photos | 1200 × 900 px | 4:3 |
| Gallery photos | 1400 px on the long edge | Keep original |
| Transformation pair | Similar portrait images | 2:3 display frame |
| Logo | Transparent PNG or SVG | Wide logo or square mark |

Use compressed WebP or AVIF where practical. The logo appears in the header and footer; change `logo` in `config.js` to update both. The current logo is also used as the favicon.

## Interactions

- WhatsApp buttons include context-specific enquiry text. The contact form opens WhatsApp with the submitted name, enquiry type, preferred time, and optional note; there is no backend.
- The navigation collapses on small screens. Scroll reveals, the intro, hover effects, and ticker animation respect reduced-motion preferences.
- Gallery filters update the visible photos. Selecting a photo opens a keyboard and touch-friendly lightbox; Escape closes it and arrow keys or swipes change photos.
- The before/after range slider works by mouse, touch, and keyboard. The review carousel has previous/next controls and touch-swipe support.
- FAQs use native disclosure controls. The map iframe and directions link use the configured location.

## Launch checklist

- [ ] Confirm the public website URL and enable the chosen static hosting provider.
- [x] Confirm the public phone number, Instagram link, opening hours, fees, address, and map pin with the owner.
- [x] Confirm the owner has approved publication of member photos, transformation photos, and reviews.
- [ ] Test every WhatsApp CTA and the enquiry form on desktop and mobile.
- [ ] Review the site on phone, tablet, desktop, and a wide screen; check keyboard navigation and reduced-motion behavior.

## Maintaining the deployed site

Edit gym details in `assets/js/config.js` and page markup in `scripts/home.tpl`. When replacing photos, update their intrinsic pixel sizes in `scripts/image-sizes.json`. Run `node scripts/generate-site.mjs`, then `node scripts/generate-site.mjs --check`. Commit index.html, robots.txt and sitemap.xml with the inputs. Vercel serves the repository root directly.

The optional `verification` and `ga4` fields enable Search Console verification and Google Analytics. Leave them empty to disable them. Analytics records only the gym contact method. Website developer referrals use separate links.
