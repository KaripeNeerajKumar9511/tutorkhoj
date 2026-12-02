# TutorKhoj Private Limited — Corporate Website

A responsive multi-page corporate website built with Next.js App Router, React, TypeScript and custom CSS. The supplied TutorKhoj logo is included in `public/logo.webp`.

## Included pages

- Home
- About Us
- Our Products (FindMyGuru, Teachnow, Allexamquestions, SkillVedika)
- Innovation & Technology
- Contact Us (validated form + email API route)
- Privacy Policy
- Terms & Conditions
- Disclaimer
- `sitemap.xml` and `robots.txt`

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure the contact form

The contact form posts to `app/api/contact/route.ts`. To send enquiries by email, configure the SMTP settings in `.env.local`:

```env
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-username
SMTP_PASSWORD=your-smtp-password
ADMIN_EMAIL=the-inbox-that-should-receive-enquiries@example.com
NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com
```

Use an SMTP sender address authorized by your email provider. Do not commit `.env.local` or expose SMTP credentials in client-side code. Until SMTP is configured, the API returns a clear configuration error rather than pretending an enquiry was delivered.

## Before going live — required company details

The supplied content specification intentionally leaves several company details open. Replace these placeholders before launch:

1. Official corporate email and privacy contact email.
2. Official phone number.
3. Complete registered office address.
4. CIN and verified incorporation details.
5. Founder & CEO name and approved profile/photograph (optional to publish).
6. Confirm the official website domain and set `NEXT_PUBLIC_SITE_URL`.
7. Confirm product descriptions and all external product URLs.
8. Review the Privacy Policy and Terms & Conditions against actual data practices and obtain appropriate legal review.

The website does not invent testimonials, customer counts, awards, government recognition, or implemented AI features. AI and automation are described as areas being explored, consistent with the supplied handover document.

## Production build

```bash
npm run build
npm run start
```

Deploy to a Node.js-compatible host (for example, Vercel or a VPS running Node.js). Configure the environment variables in the hosting provider. Add HTTPS/SSL at the hosting or reverse-proxy layer.
