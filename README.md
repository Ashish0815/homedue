# HomeDue: case study for Urban Company 90-day repeat bookings

- `/` landing page
- `/planner/` HomeDue planner (MVP). Free text is read by Gemini via `/api/agent`; dates, seasons and guarantees come from fixed rules in the page.
- `/engine/` AI discovery engine (2,831 public app reviews, tagged and bias-split)
- `/api/agent.js` Vercel serverless function

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. vercel.com → Add New → Project → import the repo → Framework preset: **Other** → Deploy.
3. Project → Settings → Environment Variables → add `GEMINI_API_KEY` (from aistudio.google.com). Optional: `GEMINI_MODEL` (default `gemini-2.5-flash`).
4. Deployments → Redeploy so the key is picked up.

Student concept, not affiliated with Urban Company.
