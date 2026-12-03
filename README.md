# Yash Jain — Official 3D Portfolio (`jainyash.cv`)

Official engineering portfolio of **Yash Jain** — Cloud Computing & Full-Stack Software Engineer, Co-Founder @ **SKiL MATRiX**, AWS & Oracle Certified.  
Built with **React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Three.js (WebGL) + Lucide Icons**, pre-configured for **Vercel** (`jainyash.cv`) and **Google #1 Entity SEO** (`Schema.org ProfilePage + Person JSON-LD`, `sitemap.xml`, `robots.txt`, `1200×630` OpenGraph card).

---

## 1. Push to GitHub

Unzip `yash-jain-3d-portfolio.zip`, open a terminal inside `yash-jain-3d-portfolio`, and run:

```bash
git init
git add .
git commit -m "feat: launch Yash Jain 3D portfolio & SEO for jainyash.cv"
git branch -M main
git remote add origin https://github.com/Yash-Jain2006/yash-jain-portfolio.git
git push -u origin main
```
*(Create an empty repository named `yash-jain-portfolio` at `https://github.com/new` first — do not initialize it with a README so `git push` succeeds cleanly on the first try.)*

---

## 2. Deploy on Vercel & Connect `jainyash.cv`

1. Go to **[vercel.com/new](https://vercel.com/new)** → Sign in with GitHub → Click **Import** next to `yash-jain-portfolio` → Click **Deploy** (`vercel.json` automatically configures Vite, caching, security headers, and `www` redirects).
2. Once deployed, open your Vercel project → **Settings → Domains**:
   - Add **`jainyash.cv`** (set as Primary Domain)
   - Add **`www.jainyash.cv`** (redirects `308` permanently to `https://jainyash.cv`)
3. In your domain registrar's **DNS Settings** for `jainyash.cv`, add the two records Vercel gives you:
   - **Type `A`** · Name `@` · Value `76.76.21.21` *(or the exact IP shown in your Vercel Domains screen)*
   - **Type `CNAME`** · Name `www` · Value `cname.vercel-dns.com` *(or the exact CNAME target shown in Vercel)*
   - *(If using Cloudflare DNS, set proxy cloud to **DNS Only / Grey Cloud** until Vercel auto-provisions your SSL certificate.)*

---

## 3. Rank #1 on Google for `"Yash Jain"` (10-Minute Post-Launch Checklist)

All technical SEO (`ProfilePage` + `Person` JSON-LD, `canonical`, `sitemap.xml`, `robots.txt`, semantic `<noscript>`, `og-yash-jain.jpg`, and `96×96` Google SERP favicon) is already built in. Complete these 3 external signals right after DNS goes live so Google connects your **Entity Graph**:

1. **Google Search Console (Day-1 Indexing)**:
   - Open **[search.google.com/search-console](https://search.google.com/search-console)** → Add Property → **Domain (`jainyash.cv`)** → Verify via TXT record in your DNS.
   - Go to **Sitemaps** → Submit `https://jainyash.cv/sitemap.xml`.
   - Paste `https://jainyash.cv/` in the top **URL Inspection** bar → Click **Request Indexing**.
2. **Bidirectional `sameAs` Backlink Loop (Crucial for Shared Names!)**:
   - **GitHub (`github.com/Yash-Jain2006`)**: Edit profile → Set **Website** to `https://jainyash.cv` and add `jainyash.cv` in your GitHub profile README.
   - **LinkedIn (`linkedin.com/in/yash-jain2006`)**: Edit Contact Info / Custom Button → Add `https://jainyash.cv` ("Official Portfolio") and feature it in your **Featured** section.
   - **Live Ventures (`skilmatrix.site`, `anteenaeximp.com`, `rakshasutra.in`)**: Add a subtle footer/founder link `<a href="https://jainyash.cv">Yash Jain</a>` — live domain backlinks with exact-match anchor text `"Yash Jain"` push `jainyash.cv` above generic name directory pages within days.
3. **Bing Webmaster Tools** *(also powers ChatGPT Search & Copilot)*:
   - Open **[bing.com/webmasters](https://www.bing.com/webmasters)** → **Import from Google Search Console** in 1 click.

---

## 4. Local Development

```bash
npm install
npm run dev
```
Open `http://localhost:5173`.
