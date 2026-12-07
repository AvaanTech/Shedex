# ShedEx Website

Marketing and lead-generation site for ShedEx, built with Next.js 16, Tailwind CSS v4, lucide-react and motion.

- Full page and section breakdown, design system and launch checklist: [docs/SITE_STRUCTURE.md](docs/SITE_STRUCTURE.md)
- All copy and data: `src/lib/content.ts`

## Run

```bash
npm install
cp .env.example .env.local   # set ENQUIRY_WEBHOOK_URL
npm run dev
```

`ENQUIRY_WEBHOOK_URL` is required in production. Enquiries are POSTed there as JSON.
