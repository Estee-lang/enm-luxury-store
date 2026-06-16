Vercel Deployment & Shopify Setup
================================

1) Add Shopify keys
- Copy `.env.local.example` to `.env.local` and set `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_ACCESS_TOKEN`.

2) Connect repo to Vercel
- In Vercel, import the Git repository and set the following Environment Variables (or use the `@` secrets used in `vercel.json`):
  - `SHOPIFY_STORE_DOMAIN`
  - `SHOPIFY_STOREFRONT_ACCESS_TOKEN`

3) Deploy
- From your machine, push the branch and open a PR. Vercel will auto-deploy the branch preview.

Useful CLI commands:
```bash
git checkout -b feature/shopify-vercel
git add .
git commit -m "chore: add shopify helper, vercel config and deployment docs"
git push origin feature/shopify-vercel
```
