# My Personal Blog

A modern, responsive personal portfolio blog showcasing my projects, blog posts, and professional journey.

## 🚀 Technologies

- **Frontend**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React Context
- **Routing**: React Router
- **Deployment**: Vercel

## ✨ Features

- 🌓 Dark/Light Theme Toggle
- 📱 Fully Responsive Design
- 🖼️ Dynamic Image Fetching (Unsplash Integration)
- 📝 Markdown Blog Post Rendering
- 🔍 Blog Search and Filtering
- 🚀 Smooth Animations with Framer Motion
- 🧠 AI Desk at `/tools` — brief, reply, prompt, clarity score, optional on-device rewrite (no API key)

## 🛠 Development Setup

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation
1. Clone the repository
```bash
git clone https://github.com/Souravsuvro/my-personal-blog.git
cd my-personal-blog
```

2. Install dependencies
```bash
npm install
```

3. Create environment variables
Create a `.env` file with:
```
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_api_key
```

4. Run development server
```bash
npm run dev
```

## 🧪 Testing
```bash
npm run test
```

## 🌐 Deployment
Deployed on Vercel: [[Live Site URL](https://my-personal-blog-ivory.vercel.app/)]

### Deploying From Your Terminal

You can deploy your project with a single command using [Vercel CLI](https://vercel.com/download):

```shell
$ vercel
```

## 📄 License
MIT License

## 📬 Contact
- Email: [souravsuvra007@gmail.com]
- LinkedIn: [[my-linkedin](https://www.linkedin.com/in/souravsarkersuvra/)]
- Portfolio: [my-personal-blog](https://my-personal-blog-ivory.vercel.app/)

## Additional Resources

This project is built with Vite, which supports many popular JS frameworks. [See all the supported frameworks](https://vitejs.dev/guide/#scaffolding-your-first-vite-project).

## Planning

- [docs/PLANNING.md](docs/PLANNING.md) — decisions, milestones, risks
- [docs/WORK-TO-DO.md](docs/WORK-TO-DO.md) — ordered work list

Contact messages are stored in the browser and, when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set, also in Supabase table `inquiries`. Schema: [AI-Powered-Portfolio-Website `backend/sql/001_schema.sql`](https://github.com/Souravsuvro/AI-Powered-Portfolio-Website/blob/main/backend/sql/001_schema.sql).

## 🧩 CMS, Reviews & AI Site Builder

- **`/admin`** — CMS for products, client reviews (Google/Upwork), clients, content blocks, and orders. Requires Supabase.
- **`/builder`** — AI website builder: prompt → single-file HTML, preview, download, GitHub push, deploy hand-offs (Vercel, Netlify, Replit, Supabase, cPanel shared hosting).

### Supabase setup (one time)

1. Create a project at https://supabase.com and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor.
2. In **Authentication → Users**, create your admin user (email + password).
3. Add that user to the admins table:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
4. Add to `.env` (and your host's env settings):
   ```
   VITE_SUPABASE_URL=https://<project>.supabase.co
   VITE_SUPABASE_ANON_KEY=<anon key>
   ```

Until these are set, public pages fall back to static content and `/admin` shows a setup notice.

### AI functions (Netlify)

`/api/ask-site`, `/api/generate-site`, `/api/generate-app`, and `/api/provision-supabase` run as Netlify Functions via `@netlify/vite-plugin` and need AI Gateway enabled (Netlify UI → AI Features). Locally they degrade gracefully.

### One-click Supabase provisioning (optional)

The builder's "Provision Supabase backend" card creates a real Supabase project via the Management API. Set this **server-side** env var on Netlify (never `VITE_`):

```
SUPABASE_ACCESS_TOKEN=<personal access token from https://supabase.com/dashboard/account/tokens>
SUPABASE_ORG_ID=<optional org id; auto-detected if omitted>
SUPABASE_REGION=us-east-1   # optional
```

Generated React apps can include a Supabase backend (form submissions table + typed client) via the "Include Supabase backend" checkbox — they export `supabase/schema.sql` and `.env.example` in the zip.
