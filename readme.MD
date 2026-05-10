# FORMA Studio — Full Stack Website

> A complete architecture studio website with a Node.js + Express backend, contact form, and branded email notifications.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-c8a96e?style=flat-square)

---

## What's Inside

| File | Purpose |
|---|---|
| `index.html` | Full frontend — home, about, services, projects, contact |
| `forma-backend/server.js` | Express app entry point |
| `forma-backend/routes/contact.js` | `POST /api/contact` — validates and sends emails |
| `forma-backend/config/mailer.js` | Nodemailer SMTP transporter |
| `forma-backend/middleware/rateLimiter.js` | 5 requests / 15 min / IP |
| `forma-backend/utils/emailTemplates.js` | Branded HTML emails (admin + user) |
| `forma-backend/.env.example` | All environment variable keys |

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | HTML · CSS · Vanilla JS |
| Backend | Node.js 18+ · Express 4 |
| Email | Nodemailer (any SMTP provider) |
| Validation | express-validator |
| Rate Limiting | express-rate-limit |
| Security | helmet · cors |
| Logging | morgan |

---

## Quick Start

### Prerequisites
- Node.js 18 or higher — [download here](https://nodejs.org)
- A Gmail account (or any SMTP provider)

---

### Step 1 — Install dependencies

```bash
cd forma-backend
npm install
```

---

### Step 2 — Create your `.env` file

```bash
cp .env.example .env
```

Open `.env` and fill in your real values:

```env
# Server
PORT=5000
NODE_ENV=development

# Frontend URL (where index.html is served from)
ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:5500

# SMTP — Gmail example
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=xxxx-xxxx-xxxx-xxxx

# Email addresses
ADMIN_EMAIL=you@yourdomain.com
FROM_NAME=FORMA Studio
FROM_EMAIL=noreply@forma.studio

# Rate limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=5
```

> **Gmail App Password:** Google Account → Security → 2-Step Verification → App Passwords → generate for "Mail". Paste the 16-character result into `SMTP_PASS`.

---

### Step 3 — Run the backend

```bash
# Development (auto-reloads on save)
npm run dev

# Production
npm start
```

Server starts at: **http://localhost:5000**

---

### Step 4 — Open the frontend

Open `index.html` directly in your browser, or serve it with VS Code Live Server.

> **Important:** Make sure the `API_URL` at the bottom of `index.html` matches your running server:
> ```js
> const API_URL = 'http://localhost:5000/api/contact';
> ```

---

### Step 5 — Verify everything works

**Check the server is running:**
```
GET http://localhost:5000/
```
Expected response:
```json
{ "name": "FORMA Studio API", "version": "1.0.0", "status": "running" }
```

**Check the contact endpoint:**
```
GET http://localhost:5000/api/contact/health
```
Expected response:
```json
{ "success": true, "message": "Contact endpoint is live." }
```

**Send a test form submission:**
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Marcus",
    "lastName": "Klein",
    "email": "your@email.com",
    "message": "We want to build a new headquarters and need your help with the project."
  }'
```
Expected response:
```json
{ "success": true, "message": "Your enquiry has been received. We'll be in touch within 1-2 business days." }
```
You should receive two emails: one admin notification and one user confirmation.

---

## API Reference

### `GET /`
Server health check.

### `GET /api/contact/health`
Contact route health check.

### `POST /api/contact`

**Request body:**

| Field | Type | Required | Notes |
|---|---|---|---|
| `firstName` | string | ✅ | Max 80 chars |
| `lastName` | string | ✅ | Max 80 chars |
| `email` | string | ✅ | Must be valid email |
| `phone` | string | ❌ | 7–20 digit format |
| `service` | string | ❌ | Must match a valid service name |
| `message` | string | ✅ | 20–3000 chars |

**Valid service values:**
- `Architectural Design`
- `Interior Architecture`
- `Urban Planning`
- `Sustainable Design`
- `Heritage Restoration`
- `Project Management`

**Responses:**

| Status | Meaning |
|---|---|
| `200` | Submission accepted, both emails sent |
| `422` | Validation failed — check `errors` array |
| `429` | Rate limited — too many submissions from this IP |
| `500` | SMTP error — check your `.env` credentials |

---

## Email Providers

Works with any SMTP provider. Just update these four values in `.env`:

| Provider | `SMTP_HOST` | `SMTP_PORT` | Notes |
|---|---|---|---|
| Gmail | `smtp.gmail.com` | `587` | Needs App Password |
| Mailgun | `smtp.mailgun.org` | `587` | Free tier available |
| SendGrid | `smtp.sendgrid.net` | `587` | Use API key as password |
| AWS SES | `email-smtp.us-east-1.amazonaws.com` | `587` | SMTP credentials from IAM |
| Postmark | `smtp.postmarkapp.com` | `587` | Fastest delivery |

---

## Security

| Feature | Detail |
|---|---|
| CORS | Only your listed `ALLOWED_ORIGINS` can call the API |
| Helmet | Secure HTTP headers on every response |
| Rate Limiting | Max 5 submissions per IP per 15 minutes |
| Input Validation | All fields sanitised and type-checked server-side |
| Body Size Limit | 16kb max — prevents payload attacks |
| No secrets in code | All credentials live in `.env`, never committed |

---

## Deployment

### Option A — Render (free tier available)

1. Push `forma-backend/` to a GitHub repo
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo
4. Set **Build Command:** `npm install`
5. Set **Start Command:** `npm start`
6. Add all `.env` values under **Environment**
7. Deploy — Render gives you a public URL like `https://forma-api.onrender.com`

Then update `index.html`:
```js
const API_URL = 'https://forma-api.onrender.com/api/contact';
```

---

### Option B — Railway

```bash
npm install -g @railway/cli
railway login
cd forma-backend
railway init
railway up
```

Add env vars: Railway dashboard → your project → Variables.

---

### Option C — VPS / any server

```bash
# Install PM2 process manager
npm install -g pm2

cd forma-backend
pm2 start server.js --name forma-api
pm2 save
pm2 startup
```

---

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| `Route GET /docs/ not found` | You visited a URL that doesn't exist | Use `localhost:5000/` or `localhost:5000/api/contact/health` |
| `SMTP connection failed` | Wrong SMTP credentials | Double-check `SMTP_USER` and `SMTP_PASS` in `.env` |
| `CORS: Origin not allowed` | Frontend URL not in allowlist | Add your frontend URL to `ALLOWED_ORIGINS` in `.env` |
| `422 Validation error` | Form fields missing or invalid | Check the `errors` array in the response |
| `429 Too many requests` | Rate limit hit | Wait 15 minutes or increase `RATE_LIMIT_MAX` in `.env` |

---

## Frontend Features

- Light / dark theme toggle (persists via `localStorage`)
- Sections: Hero · Marquee · About · Services · Projects · Process · Testimonials · Contact · Footer
- Scroll-triggered reveal animations
- Active nav link tracking
- Frosted-glass sticky navbar
- Fully responsive — mobile nav included
- Real API form with field-level error display

---

## License

MIT © FORMA Studio 2026