# ta-website: legacy blockchain archive + BYOS / rent plan (draft)

## 1. Review findings (repo vivekra/ta-website, branch main)

- Next.js 11 / React 17 / Tailwind 2 marketing site, `target: "serverless"`, build needs `--openssl-legacy-provider`. Everything is out of date; upgrade before adding features.
- Copyright: footer used `new Date().getFullYear()`, but the page is statically built, so the live site (techarima.com) still shows **2022**. Fixed in `components/footer.js` to "2020–2026"; **it only reaches the live site after a rebuild and redeploy.**
- Content is entirely 2020-2022 blockchain: "Provider of DLT solution development, NFT, asset digitization", Node-as-a-Service (Ethereum, Algorand, Fabric), Digital Credentials (certificate.arima.io), timeline ending Apr 2022 ("Launch Arima - Token", "Building a NFT Marketplace"). Nothing after 2022, so the site reads as abandoned.
- Hygiene: `package.json` repository URL typo (`gituhb.com`), template README, Web3Forms access key hard-coded in `popupWidget.js` (public key by design, but rotate/restrict by domain), no sitemap/robots/structured data, `<a href="/products" target="_blank">` patterns, `class=` instead of `className` in `timeline.js`.
- Branches: `main`, `develop`, `talent-dev` (not reviewed).

## 2. Search footprint (what I could verify)

Two web searches for "TechArima / Arima token / arima.io certificate NFT" returned **nothing attributable to TechArima**. Only unrelated projects (Arichain ARI, etc.) surfaced. So the verifiable footprint is the company's own properties: techarima.com, arima.io, certificate.arima.io, blog.arima.io, and the social handles linked in the footer. I could not find an exchange listing, token contract, or press coverage for the Arima token. Before the site makes any claim about the token, we need from you: contract address and chain, supply, whether it ever traded, and current status. Also check Google Search Console for techarima.com queries and Wayback snapshots, which I cannot see from here.

Takeaway: TechArima's blockchain-era presence is small and mostly self-published. Treat it as a heritage story, not as traction.

## 3. Plan

**Phase 0 (done/now):** copyright fix; rebuild and deploy.

**Phase 1: Reposition, keep the history**
- New home hero: "TechArima: GPU compute you can bring or rent" (BYOS + Rent), with dQ/Arima Pool messaging aligned to `company-cloud/docs/arima-pool-v3-app-spec.md`.
- Move all blockchain content to `/blockchain` ("Our blockchain years, 2020-2022"): Node-as-a-Service, Digital Credentials, NFT marketplace, token. Banner: "Legacy project, not accepting new customers" (use only if true).
- Timeline: keep the 2020-2022 entries, add 2023+ pivot milestones once you confirm dates.
- Arima Token: dedicated `/arima-token` page, facts only (what it was, chain, contract, status). No price, yield, or "invest" language, and add a not-financial-advice notice. Decide whether the token has any role now (e.g., credits/discounts) or stays historical. Per the Pool spec's non-crypto ledger (ACU), I recommend historical, with no new token utility until legal review.
- Keep URLs (`/products`, `/services`) with redirects so existing links and SEO survive.

**Phase 2: BYOS and Rent, vast.ai-style**
Vast.ai model (per its docs): hosts list machines as offers after validation, set their own prices, renters filter by GPU/VRAM/price and pay per second, runtime is Docker (or VM) with SSH/Jupyter.
- `/rent`: offer catalogue (GPU, VRAM, price/hr, reliability, spot vs dedicated), filters, "Rent now" sign-up. Start with a static/mock catalogue, then wire to the Pool control plane.
- `/host` (BYOS): "Bring your own server": requirements, install agent, validation test, earnings estimator, payout terms, security/isolation explanation.
- `/how-it-works`, `/pricing`, `/faq` (spot interruption, data safety: spot for non-sensitive work only, per the v3 spec).
- Reuse existing components (Hero, Benefits, Faq, Cta, SectionTitle) so build effort is low.

**Phase 3: Foundations**
- Upgrade to Next 14 + Tailwind 3, fix build script and repo URL.
- SEO: titles/descriptions, sitemap, robots, JSON-LD Organization, `llms.txt`. The repo's `seo-auditor`/`seo-fixer` skills live in company-cloud and can be reused.
- Legal: update Terms/Privacy for marketplace roles (host vs renter), KYC, payouts.

## 4. Open questions
1. Is the Arima token real and live (contract, chain)? Anything the site can state about it?
2. Is the rented-compute offering the same as dQ/digitalq.net, or should ta-website just point there?
3. Keep the techarima.com brand for BYOS/Rent, or move it under DigitalQ?

## 5. Decisions (owner)
- Footer reads "Powered by DigitalQ" (single footer component, easy to remove once a legal entity exists).
- Structured data (JSON-LD etc.) stays neutral: TechArima only, no DigitalQ operator reference.
- Terms and Privacy keep naming TechArima; no explicit statement of who the operator is. Revisit how to manage this once billing starts.

## 6. Product and ownership decisions (owner)
- Product names under TechArima: ArimaLite, ArimaRun, ArimaPods (Arima names stay with TechArima; DigitalQ uses dQ, dQLite, dQRun as white-label labels).
- One code base. **TechArima owns the code**; DigitalQ is a white-label licensee and sales/strategic partner. Only front-end labels differ by brand.
- Internal setup, terminal output, service and path names stay `arima` / `arima-agent` for every brand (no dQ names in internals).
- To do: written white-label license and partner agreement; confirm any code authored under DigitalQ is assigned to TechArima; trademark check on the Arima names; brand-config layer; merge `arimalite` and `digitalq-lite` into one repo.
