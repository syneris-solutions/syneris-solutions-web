# Syneris Solutions website

The Syneris Solutions marketing site, built with the Next.js App Router. The pages cover IT consulting, SAP ERP, industries, company information, careers, consultations, and contact enquiries.

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Email setup

Contact and consultation forms send email through the server-side `/api/inquiries` route. Copy `.env.example` to `.env.local`, then configure valid SMTP credentials there:

```text
SMTP_HOST=
SMTP_PORT=465
SMTP_USER=
SMTP_PSWD=
CONTACT_EMAIL=
SITE_URL=
```

Never commit `.env.local` or expose SMTP credentials to browser code. Use a rotated mailbox password and configure the same variables in your deployment environment. `CONTACT_EMAIL` is the inbox for submitted enquiries; if omitted, the SMTP user is used.

## Deploy to Vercel

This is a standard Next.js App Router project and can be imported directly into Vercel:

1. Push the repository to GitHub, GitLab, or Bitbucket, then import it from **Vercel → Add New → Project**.
2. Keep the project root at the repository root. Let Vercel detect Next.js and use the defaults: install with the lockfile, build with `npm run build`, and output to `.next`. Do not set `output: "export"` or configure a static output directory; the inquiry API route needs a server runtime.
3. Add the email environment variables below in **Project Settings → Environment Variables**. For QA, configure the **Preview** environment and use a test recipient for `CONTACT_EMAIL`. Add production credentials separately when ready to launch.
4. Deploy. Every push creates a deployment; Preview deployments are suitable for QA, and the production branch creates the production deployment.

| Variable | Required | Description |
| --- | --- | --- |
| `SMTP_HOST` | Yes, for email forms | SMTP hostname from your email provider. |
| `SMTP_PORT` | Yes, for email forms | Provider's TLS port, commonly `465` or `587`. |
| `SMTP_USER` | Yes, for email forms | SMTP mailbox username. |
| `SMTP_PSWD` | Yes, for email forms | SMTP password or app password. |
| `CONTACT_EMAIL` | No | Destination inbox; defaults to `SMTP_USER` when omitted. |
| `SITE_URL` | No | Canonical site origin, e.g. `https://www.example.com`; used to make social preview image URLs absolute. Vercel's deployment URL is used when this is unset. |

These are server-only variables; do not prefix them with `NEXT_PUBLIC_`. After adding or changing them in Vercel, redeploy so the deployment receives the updated values. The site pages can render without these values, but form submissions will return an unavailable error until the SMTP settings are valid.

The root metadata sets the browser title and description, shares `/shareicon.png` for Open Graph and Twitter cards, and uses `app/favicon.ico` for the favicon. If you connect a custom domain, set `SITE_URL` to that full HTTPS origin in Vercel's Production environment and redeploy. Preview deployments use their Vercel deployment URL for share-image metadata.

Each App Router page has its own URL, so direct visits and browser refreshes such as `/about-us`, `/booking`, or `/contact-us` work on Vercel without rewrite rules. The legacy `/about` and `/contact` paths redirect to their canonical pages. No custom `vercel.json` is needed.

## Website assets

Brand fonts, logo, and the replaceable photo are served locally from `public/fonts` and `public/images`.
