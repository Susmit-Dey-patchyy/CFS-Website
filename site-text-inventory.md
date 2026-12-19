# CFS Sample Website — Text Inventory

This inventory reflects the current demo copy. Gym details and member stories are presented for owner review. WhatsApp, phone, and email enquiries are routed to the web developer while the site is a sample.

## Page metadata

- **Title:** CrossFit Fitness Studio | Website Sample
- **Description:** A responsive website sample for CrossFit Fitness Studio. Explore the gym preview, training, membership, gallery, and reviews.
- **Language:** English (`en`)

## Preview banner and navigation

- **Banner label:** WEBSITE SAMPLE
- **Banner note:** Gym details and member stories are shown for owner review. Enquiries go to the developer.
- **Banner link:** Own a gym? Ask about this website ↗
- **Watermark:** SAMPLE PREVIEW
- **Logo alt text:** Crossfit Fitness Studio
- **Navigation:** Home · Our story · Training · Gallery · Membership · Enquire on WhatsApp ↗
- **Mobile menu accessible names:** Open navigation / Close navigation

## Page sections

### Hero

- Eyebrow location: Boral · Kolkata
- Headline: BUILT / BY EFFORT.
- Supporting copy: A friendly neighbourhood training space in Boral, Kolkata. Build strength, move better, and find a routine that feels right for you.
- Main action: Book a trial session ↗
- Secondary action: Discover CFS ↓
- Footer labels: 01 / TRAIN WITH PURPOSE · SCROLL TO EXPLORE ↓
- Vertical words: STRENGTH · COMMUNITY · PROGRESS
- Ticker phrases: SHOW UP · PUT IN THE WORK · GET STRONGER · NO SHORTCUTS · ONE MORE REP · TRAIN WITH PURPOSE · EARN IT

### Owner story

- Hook: TRAIN WITH PURPOSE (hover copy: “Put in the work. Train with purpose.”)
- Eyebrow: A note from the owner
- Headline: GOOD TRAINING. / GOOD PEOPLE.
- Owner: Radeep Dutta — Founder & Head Coach
- Story: “I started this studio to make good coaching feel personal and welcoming. Whether this is your first week or your hundredth, we meet you where you are and help you move forward at your own pace.”
- Action: Meet your coach ↗

### Training services

- Hook: GET STRONGER (hover copy: “Show up. Get stronger.”)
- Eyebrow: Train your way
- Headline: COACHING THAT / MEETS YOU HERE.
- Introduction: Start with your goals. We’ll help you build a routine that fits your life and keeps you moving forward.
- Cards are generated from `assets/js/config.js`:
  - 01 / BUILD — Strength training
  - 02 / MOVE — Conditioning
  - 03 / RESET — Mobility & yoga
  - 04 / ONE TO ONE — Personal coaching
- Each card has an “Explore coaching ↗” WhatsApp action.

### Member progress

- Hook: DO IT (hover copy: “Don’t quit. Do it.”)
- Eyebrow: Progress is personal
- Headline: YOUR NEXT / CHAPTER STARTS.
- Supporting copy: Every strong habit starts somewhere. Let’s make your starting point count.
- Action: Start your journey ↗
- Pair selectors: 2022 — 2025 · 2021 — 2023 · 50 KG — 70 KG
- Slider accessible name: Compare progress photos
- Image alternatives describe the member progress years or weight values; source photos are not altered.

### Gallery

- Eyebrow: Inside the studio
- Headline: BUILT FOR / THE WORK.
- Introduction: Take a look around. This is where good habits and stronger days get built.
- Filters: All · Equipment · Training · Community
- Current gallery: 14 photos, with captions from `config.js` (studio and equipment photos, community portraits, and progress photos).
- Each photo opens a lightbox with a caption and category. Keyboard controls: Previous photo, Next photo, Close gallery.

### Reviews

- Eyebrow: The CFS community
- Headline: REAL PEOPLE. / REAL PROGRESS.
- Badge: 6 REVIEWS · Shared by the CFS community
- The rotating reviews are the six supplied member reviews, with these names and attributions: Ranojit Das, Sagar Sardar, Preetam Barman, Tamalina Ghosh, Priya Naskar, and Preron Patra. Full edited quotations are in `assets/js/config.js`.
- There is no star score or external Google Reviews integration.
- Controls: Previous review · Next review; the counter updates from 01 / 06 to 06 / 06.

### Membership and FAQ

- Hook: EARN IT (hover copy: “No shortcuts. Earn it.”)
- Eyebrow: Find your plan
- Headline: INVEST IN / YOURSELF.
- Introduction: Simple options, expert guidance. Choose the commitment that works for you.
- Plans shown:
  - **Monthly — ₹600/month.** First payment is ₹1,000: ₹600 first month plus a one-time ₹400 admission fee. Then ₹600/month.
  - **Quarterly — ₹1,800/3 months.** No admission fee.
  - **Annual — ₹4,500/year.** No admission fee.
- Each plan has a “Choose this plan ↗” WhatsApp action; the message names the selected plan and price. Quarterly is marked “MOST POPULAR.”
- FAQ heading: QUESTIONS? / WE’RE HERE.
- Questions: Can I try a session before joining? · Is there a joining fee? · Can I pause my membership? · What should I bring? · Are sessions suitable for beginners?
- The joining-fee answer states the monthly first-payment rule and that quarterly/annual plans have no admission fee. Other policy answers remain sample copy for owner review.

### Contact and map

- Eyebrow: Website enquiries
- Headline: LET’S GET / YOU STARTED.
- Supporting copy: Like this sample for your gym? Tell us what you’d like to build or customize. The form opens a WhatsApp conversation with the web developer.
- Contact links identify the phone and email as the web developer’s. Address and hours come from `config.js`.
- Form title and fields: ASK ABOUT THIS WEBSITE. · Your name · What would you like to discuss? · Preferred contact time · Anything else? (Optional) · Continue on WhatsApp ↗
- Enquiry type options: Website customization · Pricing for this website · A website for my gym · Other
- Preferred time options: Morning · Afternoon · Evening · Flexible
- Form note: Sample enquiry goes directly to the web developer.
- The form message includes the submitted details and opens WhatsApp. No backend stores submissions.
- Map accessible name: Map showing the gym location. Directions action: Get directions ↗

### Footer and floating action

- Footer groups: EXPLORE · HOURS · LET’S TALK
- Links: Our story · Training · Gallery · Membership · Call web developer · WhatsApp · Contact · Back to top ↑
- Copyright line: © [current year] Crossfit Fitness Studio. Train with purpose.
- Floating WhatsApp accessible name: Enquire on WhatsApp. Its visual icon is an inline WhatsApp mark.

## Content sources and generated labels

- Gym details, services, hours, gallery captions, reviews, pricing, FAQs, and social destinations: `assets/js/config.js`.
- Fixed page copy, accessibility labels, and preview text: `index.html`.
- Sample-specific form labels and WhatsApp message: `assets/js/script.js`.
- The number of gallery items, plan cards, review entries, and comparison pairs is rendered from configuration arrays. When changing these arrays, update any nearby fixed labels or copy that states a count.
