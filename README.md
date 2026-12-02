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
```

Never commit `.env.local` or expose SMTP credentials to browser code. Use a rotated mailbox password and configure the same variables in your deployment environment. `CONTACT_EMAIL` is the inbox for submitted enquiries; if omitted, the SMTP user is used.

## Website assets

Brand fonts, logo, and the replaceable photo are served locally from `public/fonts` and `public/images`.
