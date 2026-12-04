# Zyron Studios website

A fast, secure website with no build step: plain HTML, CSS and JavaScript in `public/`.

```
public/
  index.html      home page: services, packages, process, FAQ, contact form
  privacy.html    POPIA privacy notice for the contact form
  thanks.html     shown if someone sends the form with JavaScript switched off
  404.html        "page not found"
  _headers        security headers (Netlify reads this; visitors never see it)
  robots.txt
  assets/         site.css, site.js, favicon, app icon, social share image (og.png)
  fonts/          Inter Tight, self-hosted (SIL Open Font License, see OFL.txt)
netlify.toml      tells Netlify to publish the public/ folder
```

## Put it live (about 15 minutes)

1. Create a free account at netlify.com.
2. **Easiest:** unzip the download, then go to *Projects → Add new project → Deploy manually* (or open app.netlify.com/drop) and drag the `public` folder onto the page. Drag the `public` folder itself, not the zip or the outer folder.
   **Better long-term:** put this whole folder in a GitHub repository and choose *Add new project → Import an existing project*. Every change you push then goes live automatically.
3. Turn on the contact form: in your site's dashboard go to **Forms → Enable form detection**, then **redeploy** (drag the folder in again, or trigger a deploy). Netlify only picks up the form after this.
4. Get enquiries by email: **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email**. The email address must belong to a member of your Netlify team.
5. Send a test enquiry from the live site and check it arrives under **Forms** and in your inbox.
6. Connect your domain: **Domain management → Add a domain**. Netlify sets up the free HTTPS certificate for you.

## After the domain is connected

- In `index.html`, change `content="assets/og.png"` to the full address, for example `https://yourdomain.co.za/assets/og.png`, so link previews show the image on WhatsApp, Facebook and LinkedIn.
- In `robots.txt`, uncomment the Sitemap line (optional).
- Test the security headers at securityheaders.com and the site speed at pagespeed.web.dev.

## Things to check before launch

These are placeholders or sensible defaults. Change anything that isn't true for you:

- **Services** in `index.html` (search for `class="svc"`).
- **Package builder prices** (optional): every option in the "Build your package" section has `data-price=""`. Put a starting price in rands, for example `data-price="1500"`. When every ticked item has a price, the summary shows "Once-off from" and "Monthly from" totals. Leave them empty to show "we'll send you a clear price" instead. `data-presets` controls which items the Starter, Launch and Grow buttons tick.
- **Budget ranges** in the form (search for `f-budget`).
- **FAQ answers.** File ownership and update terms should match your contracts.
- **Privacy notice** (`privacy.html`): the 12-month retention period, and how people reach you. Add your email address and your Information Officer's name if you have them. Under POPIA, the Information Officer is the business owner by default, and you need to register them with the Information Regulator. This notice is a starting point, not legal advice.
- **More contact options**: add an email address or a WhatsApp link (`https://wa.me/27XXXXXXXXX`) next to the Instagram button in the contact section.

## Why it's secure

- No server code, database or login, so there's almost nothing to hack.
- A strict Content Security Policy only allows the site's own scripts, styles and fonts. There are no third-party scripts, trackers or cookies.
- HTTPS is enforced (HSTS). The site can't be framed by other sites (clickjacking protection), browsers can't guess file types (MIME sniffing protection), and camera, mic and location access are blocked.
- The form has a hidden honeypot field to catch bots, input length limits and validation, and Netlify's built-in spam filtering.
- Only short-form personal data is collected, with consent and a privacy notice (POPIA).

If you add Google Analytics, Meta Pixel, a chat widget or embedded videos later, you'll need to add their domains to the `Content-Security-Policy` line in `public/_headers`, or they'll be blocked. Under POPIA, tracking also needs a mention in the privacy notice.

## Editing

Open the files in any code editor (VS Code is free). The colours are at the top of `assets/site.css`: blue `#1601FA`, cream `#FFFAEE`, ink `#0B0A2E`.
