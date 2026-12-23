# Simulations written by Claude Opus 5.6

The site is static, so the API key must live on a server. This Cloudflare Worker keeps it.
Not deployed yet: until `aiEndpoint` is filled in `site.config.json`, the site picks the closest built-in simulation.

1. In this folder: `npm install`, then `npx wrangler login`.
2. `npx wrangler secret put ANTHROPIC_API_KEY` and paste the key there, nowhere else.
3. `npm run deploy`, then put the address it prints in `site.config.json`, `aiEndpoint`, and rebuild the site.

Set a monthly spending limit in the Claude Console before opening it to the public: every idea is a billed call.
Claude Opus 5.6 keeps requests for 30 days. Update the privacy page before switching this on.
