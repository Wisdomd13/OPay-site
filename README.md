# FlowPay — Nigerian Fintech UI Demo

A responsive fintech-style web app inspired by common Nigerian wallet layouts.

## Important
This is a **prototype/demo**, not a real banking application. It intentionally:
- Shows a clearly marked DEMO WALLET banner.
- Starts with a simulated ₦500,000 balance.
- Stores data only in the browser's localStorage.
- Does not connect to banks, payment processors, cards, or real accounts.
- Does not create real transaction receipts or proof of payment.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server.

Example:
```bash
npx serve .
```

## Deploy to Vercel

This is a static site, so you can:
1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md`.
3. Import the repository into Vercel.
4. Use the default settings and deploy.

No build command is required.

## Included functionality

- Responsive mobile/desktop layout
- Demo balance display/hide
- Demo add-money action
- Simulated send/transfer/withdraw flows
- Local transaction history
- Reset demo account
- Service cards and placeholder flows
- localStorage persistence
- Mobile bottom navigation

## Production path

For a legitimate fintech product, replace the demo transaction logic with:
- authenticated user accounts
- server-side balance ledger
- transaction idempotency
- proper authorization
- database transactions
- KYC/AML controls
- audit logs
- HTTPS and secure secrets
- a licensed/authorized payment provider and banking integrations
- webhooks and reconciliation
- fraud/risk controls
- clear distinction between pending, successful, failed and reversed transactions
