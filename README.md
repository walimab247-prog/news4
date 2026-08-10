# polkadots.blog

Polkadots — a static, neutral crypto news and market analysis site built from the original `4.zip` design template.

## Structure

- `index.html` — home page (hero, features, markets bento, metrics, principles, latest news, FAQ, contact CTA)
- `news.html` — news listing with tag filters and pagination (8 articles)
- `markets.html` — market analysis listing (4 posts)
- Article pages — one page per post, each with sources, publication/updated dates, author, and a non-financial-advice disclaimer
- `about.html`, `contact.html` — mission and contact form (editor@polkadots.blog)
- Policy pages: `editorial-policy.html`, `advertising-disclosure.html`, `risk-disclaimer.html`, `privacy-policy.html`, `terms.html`, `cookie-policy.html`
- `404.html` — not-found page
- `assets/css/` — template styles (`style.css` extracted from the original template)
- `assets/js/main.js` — mobile menu, smooth scroll, FAQ accordion, post filters/pagination, contact form
- `assets/img/` — template imagery

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Editorial notes

All articles are original summaries with cited sources. Content is informational only and does not constitute investment advice.
