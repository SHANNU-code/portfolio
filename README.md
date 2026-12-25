# Shanmukha Anand — Student Developer Portfolio

A **mobile-friendly, honest portfolio website** for a student developer in Andhra Pradesh, built with **plain HTML, CSS and JavaScript only** (no frameworks, no CDNs, no tracking, no external fonts).

It includes:
- Services with **starting prices in ₹**: websites, chatbots, AI assistants &amp; small custom tools, typing/formatting, Telugu/Hindi ↔ English translation, browser games &amp; app prototypes.
- **Working demo projects** (clearly labelled as fictional demos): one-page tiffin shop website, FAQ chatbot, Star Catch mini game, and this portfolio itself.
- A **contact form** that works without a backend (Netlify Forms / Formspree / Web3Forms / WhatsApp / e-mail — you choose).
- **No fake reviews, no fake client names, no made-up experience.**

---

## Live website (already published)

- **GitHub Pages:** https://shannu-code.github.io/portfolio/
- **Netlify:** https://shanmukha-anand-portfolio.netlify.app/
- **Owner Work Hub:** https://shannu-code.github.io/portfolio/workspace.html (on Netlify: https://shanmukha-anand-portfolio.netlify.app/workspace)

`sitemap.xml` and `robots.txt` already point to the GitHub Pages URL. Only the files inside `Portfolio/` were published — never `EarnStudio` or its private data. Netlify's free plan adds its own badge/script to HTML pages and rewrites page links to clean URLs like `/demos/shop`; the files in this folder stay as the plain static originals.

---

## 1. Preview it on your PC

Just double-click **`index.html`** — it opens in your browser and everything works except sending the (not yet connected) contact form.

Or serve it locally (optional):

```powershell
cd "C:\Users\CHANDU\Downloads\Ai Earnings\Portfolio"
python -m http.server 5500
# open http://127.0.0.1:5500
```

---

## 2. Personalise it before publishing (5 minutes)

1. **Your name / branding** — in `index.html`, replace "Shanmukha Anand" and "Shanmukha.dev" if you want a different display name. (Also update the two-letter "SA" logo mark if your initials differ.)
2. **Contact details** — open `script.js`, look at `SITE_CONFIG` at the top. It already has your real contact details filled in and the form set to open WhatsApp:
   ```js
   const SITE_CONFIG = {
     FORM_MODE: 'whatsapp',                       // opens WhatsApp with the message
     FORM_ENDPOINT: '',
     WHATSAPP_NUMBER: '917842697704',             // digits with country code
     EMAIL: 'shanmukhaanand20@gmail.com',
   };
   ```
   `WHATSAPP_NUMBER` and `EMAIL` appear above the form as direct contact buttons. To change them, edit the values inside the quotes and save. **Never** put a phone you don't want public, and never put OTPs, bank details or passwords in these files.
3. **Prices** — update any ₹ amounts in `index.html` (services + form dropdown) if you change your starting prices.
4. **Your real demo links** — once you build your own demo projects, replace the cards in the Demos section and add/remove files in `demos/`.
5. **Site URL** — already done: `sitemap.xml` and `robots.txt` use the live URL `https://shannu-code.github.io/portfolio/`. If you move to a different domain later, update both files.

> No fake reviews: when a real client gives feedback, add it only with their permission and their real words.

---

## 3. Make the contact form work

A static site has no server, so pick **one** of these options and set `FORM_MODE` in `script.js`:

### Option A — Netlify Forms (easiest if you host on Netlify)
1. Host the site on Netlify (step 4B).
2. The form already has `name="contact"`, `data-netlify="true"` and a hidden `form-name` field, so Netlify detects it automatically at deploy time.
3. In `script.js` set `FORM_MODE: 'netlify'`.
4. On your Netlify dashboard: **Forms → contact → Settings** → add your email under **Form notifications**. Test by sending a message from the live site.
5. Free tier includes 100 submissions/month. Spam protection (honeypot) is already included.

### Option B — Formspree (works on any host, including GitHub Pages)
1. Create a free account at [formspree.io](https://formspree.io), create a form, and copy the endpoint (looks like `https://formspree.io/f/abcdwxyz`).
2. In `script.js`:
   ```js
   FORM_MODE: 'endpoint',
   FORM_ENDPOINT: 'https://formspree.io/f/abcdwxyz',
   ```
3. Free plan allows about 50 submissions/month. Verify your email and check spam. The endpoint is a public URL by design; never put API secret keys in front-end code.

### Option C — Web3Forms (free access key, works on any host)
1. Go to [web3forms.com](https://web3forms.com), enter your email, get a free **access key** (it is meant to be public on the site).
2. In `index.html` inside the `<form id="contact-form">`, add:
   ```html
   <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
   ```
3. In `script.js`:
   ```js
   FORM_MODE: 'endpoint',
   FORM_ENDPOINT: 'https://api.web3forms.com/submit',
   ```
4. No account needed to start; check their free submission limits and spam settings.

### Option D — WhatsApp only (zero accounts)
1. In `script.js` set `WHATSAPP_NUMBER` (digits with country code) and `FORM_MODE: 'whatsapp'`.
2. When a visitor submits the form, WhatsApp opens with their message pre-filled — they press Send in WhatsApp.
3. Note: the visitor needs WhatsApp (web or app) installed/available.

### Option E — E-mail app (`mailto:`)
Set `EMAIL` and `FORM_MODE: 'email'`. Opens the visitor's email app with the message ready. Simple, but some visitors have no mail app configured.

**How the form works (`script.js`):** validates name, contact, service and message; ignores bots via a hidden honeypot field; then sends according to `FORM_MODE` and shows a status message (`role="status"`). In default `demo` mode it honestly tells you the form is not connected yet. **Never** put an e-mail password, SMTP password or payment secret key in this folder.

---

## 4. Host it free so anyone can open it anywhere

> **Already published (25 Dec 2026):** GitHub Pages → `https://shannu-code.github.io/portfolio/` · Netlify → `https://shanmukha-anand-portfolio.netlify.app/`. Keep the steps below for redeploying or moving to another host later.

### Option A — GitHub Pages (you asked about GitHub)
You don't need to install anything — upload from the browser:
1. Create a free account at [github.com](https://github.com) and verify your email.
2. Click **New repository** → name it `portfolio` → **Public** → **Create repository**.
3. On the quick setup page click **uploading an existing file**, then drag **all files and the `demos` folder** from `Ai Earnings\Portfolio` (index.html, style.css, script.js, demos/, .nojekyll, sitemap.xml, robots.txt). Commit.
   - `demos/` must keep its folder name so links like `demos/chatbot.html` work.
   - `.nojekyll` is an empty file that tells GitHub Pages not to process the site with Jekyll.
4. Go to **Settings → Pages** → under **Build and deployment** choose **Deploy from a branch** → Branch: `main` (or `master`), folder `/ (root)` → **Save**.
5. Wait 1–3 minutes. Your site is at:
   `https://YOUR-USERNAME.github.io/portfolio/`
   (Find the exact link on the Pages settings screen.)
6. Optional: create a repo named `YOUR-USERNAME.github.io` instead of `portfolio` to get `https://YOUR-USERNAME.github.io/` as a shorter link.
7. If you later install Git: `git init`, `git add .`, `git commit -m "portfolio"`, `git branch -M main`, `git remote add origin https://github.com/YOUR-USERNAME/portfolio.git`, `git push -u origin main`.

*Note: GitHub Pages is static hosting only. It cannot run Python servers like EarnStudio — never upload your EarnStudio data there.*

### Option B — Netlify Drop (fastest, no Git)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in (free).
2. Drag the **whole `Portfolio` folder** onto the page.
3. You get a free `https://something.netlify.app` link in seconds. Rename it under **Site configuration → Change site name**.
4. With Netlify you can also use **Netlify Forms** (Option A above). Free tier has monthly bandwidth/limits — more than enough for a portfolio.

### Option C — Cloudflare Pages
1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Upload assets** (or connect a GitHub repo).
2. Upload the folder; you get `https://your-project.pages.dev`.
3. Free tier, fast globally. Dynamic forms need an external service (Option B/C/D/E above).

**After any deploy:** open the live URL on your phone, test all demo links, the menu, and a real form submission to yourself. Then update `sitemap.xml`, `robots.txt` and the `<link rel="canonical">` (optional) with your real URL.

---

## 5. Add it to Google Search Console (so Google can find it)

1. Go to [search.google.com/search-console](https://search.google.com/search-console) and sign in with your Google account.
2. Click **Add property → URL prefix**, enter your live URL exactly: `https://shannu-code.github.io/portfolio/`.
3. Verify ownership: choose **HTML tag** and copy the `<meta name="google-site-verification" ...>` tag into `<head>` of `index.html`, upload the change, then click **Verify**. (For `username.github.io` root sites, the **HTML file** method is easier.)
4. In Search Console open **Sitemaps**, enter `sitemap.xml` and submit — `sitemap.xml` already contains your real live URL.
5. Use **URL Inspection** → paste your homepage → **Request indexing**.

**Honest reality check:** a new site will **not** bring buyers from Google right away. It can take weeks or months to appear in search, and it may never rank high. Google Search Console only helps Google discover and index it — it does not guarantee visitors. So share your portfolio link **directly**: WhatsApp status, Instagram bio, LinkedIn, college groups, alongside your Fiverr/Upwork profile (only where platform rules allow external links). Marketplaces like Fiverr and Upwork already have buyers, though competition is strong.

---

## 6. How this portfolio helps you earn

1. **Pick 2–3 services** you can deliver now (e.g., one-page websites + chatbots; or typing + translation for quick cash).
2. **Post a Fiverr gig**: *"I will build a mobile-friendly one-page website."* Use the prompt **p29** in EarnStudio's AI Toolkit → copy the gig text. Link your demos only if Fiverr's rules allow it — check before adding external links.
3. **Prospect locally** using the EarnStudio prompts (p01–p02) — take your live portfolio link and 1–2 free sample posts/designs to shops, cafés and coaching centres.
4. **Send the portfolio link with every quote.** The demos do the talking.
5. **Get paid safely:**
   - On marketplaces (Fiverr/Upwork): keep payment **inside the platform**, then withdraw to your bank.
   - Direct clients: UPI/bank transfer with an invoice (EarnStudio makes invoices). For custom projects, take 50% advance.
   - For online payments on your own site later, a payment gateway like **Razorpay** requires identity and bank checks (KYC). **If you are under 18, you need a parent or guardian, and you must check each platform's age rules** (Fiverr, Upwork, Gumroad, itch.io, GitHub, etc.).
   - Never accept overpayment/"refund the extra" requests, never share OTPs, and never ask clients for Aadhaar or bank details.
6. **Grow your showcase:** save real work samples (with permission), replace the fictional demos gradually, add real testimonials only when clients actually give them, and raise prices as reviews come.

Track all enquiries, work and money in **EarnStudio** (separate private local app) — never upload EarnStudio's database anywhere.

---

## 7. File map

```
Portfolio/
├─ index.html            main portfolio page (services, prices, demos, about, contact form)
├─ workspace.html        Owner Work Hub: public links to official work accounts + login safety (no passwords; noindex)
├─ style.css             responsive styles (no external fonts or CDNs)
├─ script.js             config + mobile nav + contact form + small enhancements
├─ demos/
│  ├─ shop.html          demo one-page website (fictional tiffin centre)
│  ├─ chatbot.html       demo FAQ chatbot (offline keyword matching)
│  └─ game.html          demo mini game "Star Catch" (30 seconds)
├─ sitemap.xml           already points to the live GitHub Pages URL
├─ robots.txt            allows search engines; keeps workspace.html out of search
├─ .nojekyll             for GitHub Pages
└─ README.md             this guide
```

> **Owner Work Hub (`workspace.html`)**: open it at `https://shannu-code.github.io/portfolio/workspace.html` (Netlify: `https://shanmukha-anand-portfolio.netlify.app/workspace`) from any device. It opens Gmail, GitHub, Netlify, Fiverr, Upwork, Search Console, etc. on their **official** sites and shows a daily checklist. It is a public shortcut page — it has **no login of its own** and stores **no passwords**, so never type a password into it or add one. Real login/logout belongs to each official platform (and EarnStudio has its own real login for your private tracker).

## 8. Do NOT do these

- Do not add fake reviews, fake client logos, fake download counts or "guaranteed income/ranking" claims.
- Do not put API secret keys, e-mail passwords or bank details in these files (everything here is public).
- Do not upload the `EarnStudio` folder (or `earnstudio.db`, passbooks, Aadhaar or UPI QR screenshots) to GitHub, Netlify or Cloudflare. Those are private.
- Do not use someone else's photos or templates without a licence. The demo pages use plain CSS shapes and emoji only.

Questions to ask yourself before publishing: Did I replace the real name/contact? Did I test the form and receive one real message? Does it look right on my phone? Are all statements true? If yes — publish it. 🚀
