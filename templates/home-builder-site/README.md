# Home builder website template

A ready-to-fill skeleton website for a home builder or contractor. It is plain
HTML and CSS: no build step, no JavaScript, no frameworks. Open `index.html` in a
browser to see it, and upload the whole folder to any web host to publish it.

Every word, name, number and photo in it is a placeholder for you to replace.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Hero with two buttons, your approach, introduction with three stats, two service cards, a banner for a third service, a sideways-scrolling project gallery (`#gallery`), five-step process, a "getting started" block, founder bio, founder quote, six testimonials (`#testimonials`) and a closing call to action |
| `about.html` | Hero, your story, experience with a photo grid, how you work with clients, your trades and suppliers with photos, a credential card (name, role, licence, insurance) and a call to action |
| `services.html` | Hero, three service sections (`#service-1`, `#service-2`, `#service-3`), a side-by-side comparison, four "where are you starting from?" cards, "before you build" advice and a call to action |
| `contact.html` | Hero, email, phone and area served, and an enquiry form (name, email, phone, project location, stage, project type, message) |
| `thank-you.html` | Shown after the form is sent |
| `404.html` | Page not found (most hosts use a file with this name automatically) |

Every page shares the same header (logo, menu, consultation button) and footer
(about blurb, social links, quick links, services, contact details, a call to
action, copyright and licence line).

## Rebrand in three steps

### 1. Colours and fonts: `css/theme.css`

All colours, fonts and sizes come from the variables at the top of
`css/theme.css`. Change `--color-primary` and `--color-accent` to your brand
colours and the whole site follows. Keep text readable: dark text on light
backgrounds and light text on `--color-primary` should have a contrast ratio of
at least 4.5:1 (check with any online contrast checker).

To use a web font, add its `<link>` tag to the `<head>` of each page and put its
name first in `--font-heading` or `--font-body`.

### 2. Company details: find and replace

Use your editor's "replace in all files" on these placeholders:

| Placeholder | Replace with |
| --- | --- |
| `Your Company` | Your company name |
| `Your Name` | The founder or owner's name |
| `hello@yourcompany.com` | Your email address |
| `(555) 010-0100` | Your phone number as people read it |
| `+15550100100` | Your phone number for `tel:` links, digits only with country code |
| `Your City, ST` | Your town and state or region |
| `License #000000`, `#000000, active` | Your licence number |
| `Since 0000`, `000+` | Your real numbers |
| `Custom Homes`, `Semi-Custom Homes`, `Additions &amp; Renovations` | Your service names (also in the footer of every page) |
| `https://www.facebook.com/`, `https://www.instagram.com/` | Your social pages |
| `https://maps.google.com/?q=Your+City` | A map link to your office or area |

Then go page by page and replace the sentences that describe what to write
(for example "One sentence that says what you do...") with your own words. Each
page's `<title>` and `<meta name="description">` are what search engines show,
so write those too.

### 3. Photos and logo: `images/`

Every image is a labelled grey placeholder that names its own file and size.
Replace each file with your own photo **using the same file name**, or change the
`src` in the HTML. Photos can be `.jpg` or `.webp`; if you change the extension,
update the `src` too.

- `logo.svg` and `favicon.svg`: your logo (square works best in the header).
- `hero-*.svg`, `cta-background.svg`: wide photos, about 1920 px across. Text sits on top of them behind a dark overlay (`--color-overlay` in `theme.css`).
- `gallery-01` to `gallery-10`: project photos for the home page gallery, 4:3.
- Everything else: 4:3 photos about 1200 px across; `founder.svg` is a portrait.

Give every photo a short `alt` description of what it shows (the HTML has
`alt="Describe this photo"` where one is needed). Leave `alt=""` on hero
background photos, which are decorative.

## Connect the contact form

**The form does not send email yet.** As shipped, pressing "Send message" only
opens `thank-you.html`, and what the visitor typed is not stored or sent
anywhere. Before you go live, point the form at a form handler:

1. Choose a handler: your web host's form feature, a form service, or your own server script.
2. In `contact.html`, change `<form class="form" action="thank-you.html" method="get">` to the `action` your handler gives you and `method="post"`.
3. Set the handler to redirect to `thank-you.html` after a successful submission.
4. Send a test message and check it arrives.

## Add or remove things

- **Another page:** copy `about.html`, change the content inside `<main>`, and add a link to the menu in every page's `<header>` (and the footer if you like).
- **Another testimonial, stat, gallery photo or card:** copy one of the existing blocks next to it.
- **Remove a section:** delete its `<section> ... </section>` block.
- The header menu and footer are repeated on every page, so a change there must be made on each page.

## Accessibility

The template has a skip link, labelled form fields, a visible keyboard focus
outline, landmarks (`header`, `nav`, `main`, `footer`), headings in order, and a
gallery that scrolls with the keyboard once focused. Keep those as you edit.

## Provenance

All HTML, CSS, wording and placeholder images in this folder were written for
this template and are released under the repository's licence. It reproduces a
common page structure for builder websites; it contains no text, photos, logos or
code from any other site.
