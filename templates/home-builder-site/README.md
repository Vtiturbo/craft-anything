# Home builder website template

A ready-to-fill skeleton website for a home builder or contractor. It is plain
HTML and CSS: no build step, no JavaScript, no frameworks. Open `index.html` in a
browser to see it, and upload the whole folder to any web host to publish it.

Every word, name, number and photo in it is a placeholder for you to replace.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Full-screen hero with a label, headline and two buttons; your approach beside a photo; a photo banner with three stats; three service rows (a card beside a photo); a one-at-a-time project gallery with arrows and a progress bar (`#gallery`); five numbered process steps joined by a dashed line; a full-width "still looking for land?" photo banner; founder bio with portrait and a quote card; one-at-a-time testimonials with dots and arrows (`#testimonials`); a closing photo banner |
| `about.html` | Photo hero; your story beside a photo; experience (photo beside a card); direct access and trades/suppliers, each beside a tall photo; a licence card; closing photo banner |
| `services.html` | Photo hero; two service rows (`#service-1`, `#service-2`); two comparison cards; a "getting started" block with a tall photo and four "where are you starting from?" cards; "before you build"; additions (`#service-3`); closing photo banner |
| `contact.html` | Photo hero; a photo with your email and phone on a dark card, beside the enquiry form (name, email, phone, where to build, stage, project type, message) |
| `thank-you.html` | Shown after the form is sent |
| `404.html` | Page not found (most hosts use a file with this name automatically) |

Every page shares the same header (a dark menu bar that floats at the top of the
screen, with your logo, menu and a consultation button; on phones the menu folds
behind a button) and footer (logo, about blurb, social links, quick links,
services, contact details, a call to action, copyright and licence line).

### Look and feel

- Headings are bold and mostly in capitals; body text is a clean sans-serif; the
  founder quote is an italic serif.
- Small green label pills sit above headings; buttons are dark with a white
  arrow box, or white on photos.
- White sections show faint vertical guide lines; cards and the founder section
  use a warm off-white.
- The gallery and testimonials slide sideways (swipe, trackpad, or focus them
  and use the arrow keys). Their arrow buttons and dots are plain links, so they
  work without JavaScript; the "1 of 10" count and the progress bar sit under
  each photo.

## Rebrand in three steps

### 1. Colours and fonts: `css/theme.css`

All colours, fonts and sizes come from the variables at the top of
`css/theme.css`. Change `--color-primary` (label pills and hero buttons) and
`--color-dark` (buttons and footer) to your brand colours and the whole site
follows. Keep text readable: dark text on light backgrounds and light text on
`--color-primary` should have a contrast ratio of at least 4.5:1 (check with any
online contrast checker).

Fonts: each page loads Geist (body text) and Lora (the founder quote) from
Google Fonts in its `<head>`. Headings ask for "Cabinet Grotesk" first and fall
back to Geist; to use Cabinet Grotesk or any other heading font, add its
`<link>` (or `@font-face`) to each page's `<head>`, check its licence allows web
use, and keep its name first in `--font-heading`. Delete the Google Fonts lines
to use the visitor's system fonts instead.

### 2. Company details: find and replace

Use your editor's "replace in all files" on these placeholders:

| Placeholder | Replace with |
| --- | --- |
| `Your Company` | Your company name |
| `Your trade` | What you do, e.g. "Custom home builder" |
| `Your Name` | The founder or owner's name |
| `hello@yourcompany.com` | Your email address |
| `(555) 010-0100` | Your phone number as people read it |
| `+15550100100` | Your phone number for `tel:` links, digits only with country code |
| `Your City, ST`, `Your City, Your Region`, `Your Region`, `Town, ST` | Your town, state or region |
| `License #000000`, `Your licence type` | Your licence number and type |
| `0000`, `000+` | Your real numbers (year licensed, homes built) |
| `Custom Homes`, `Semi-Custom Homes`, `Additions &amp; Renovations` | Your service names (also in the footer of every page) |
| `https://www.facebook.com/` | Your social page |
| `https://maps.google.com/?q=Your+City` | A map link to your office or area |

Then go page by page and replace the sentences that describe what to write
(for example "One or two sentences that say what you do...") with your own words. Each
page's `<title>` and `<meta name="description">` are what search engines show,
so write those too.

### 3. Photos and logo: `images/`

Every image is a labelled grey placeholder that names its own file and size.
Replace each file with your own photo **using the same file name**, or change the
`src` in the HTML. Photos can be `.jpg` or `.webp`; if you change the extension,
update the `src` too. The size in each placeholder is a good size for the photo
that replaces it.

- `logo.svg`: your logo, drawn in white (it sits on the dark header and footer). `favicon.svg`: the browser tab icon.
- `hero-*.svg`, `stats-band.svg`, `land.svg`, `cta-background.svg`: wide photos. Text sits on top of them behind a dark overlay (the `--overlay-*` variables in `theme.css`).
- `gallery-01` to `gallery-10`: project photos for the home page gallery, 16:10.
- `founder.svg`: a portrait. Everything else: photos at the size its placeholder shows.

Give every photo a short `alt` description of what it shows (the HTML has
`alt="Describe this photo"` where one is needed). Leave `alt=""` on photos behind
text, which are decorative.

## Connect the contact form

**The form does not send email yet.** As shipped, pressing "Start the conversation" only
opens `thank-you.html`, and what the visitor typed is not stored or sent
anywhere. Before you go live, point the form at a form handler:

1. Choose a handler: your web host's form feature, a form service, or your own server script.
2. In `contact.html`, change `<form class="form" action="thank-you.html" method="get">` to the `action` your handler gives you and `method="post"`.
3. Set the handler to redirect to `thank-you.html` after a successful submission.
4. Send a test message and check it arrives.

## Add or remove things

- **Another page:** copy `about.html`, change the content inside `<main>`, and add a link to the menu in every page's `<header>` (and the footer if you like).
- **Another testimonial, stat, gallery photo or card:** copy one of the existing blocks next to it. For the gallery and testimonials, also update the numbers in the copied block (its `id`, the "of 10" count, the progress width and the arrow and dot links).
- **Remove a section:** delete its `<section> ... </section>` block.
- The header menu and footer are repeated on every page, so a change there must be made on each page.

## Accessibility

The template has a skip link, labelled form fields, a visible keyboard focus
outline, landmarks (`header`, `nav`, `main`, `footer`), headings in order, a
phone menu that opens with the keyboard, form fields and arrow buttons with
visible outlines, and a gallery and testimonials that scroll with the keyboard
once focused. Keep those as you edit.

## Provenance

All HTML, CSS, wording and placeholder images in this folder were written for
this template and are released under the repository's licence. Its page set,
section order, layout, spacing, type sizes and colours follow a study of a public
home builder website, made with Craft Anything's website capture (screenshots,
measured layout and styles of what a visitor sees). It contains no text, photos,
logos or code from that site or any other.
