# 🏛 FORMA Studio — Backend API

Node.js + Express backend handling contact form submissions and email notifications for the FORMA architecture studio website.

---

## Stack

| Layer | Tech |
|---|---|
| Runtime | Node.js 18+ |
| Framework | Express 4 |
| Email | Nodemailer (SMTP) |
| Validation | express-validator |
| Rate Limiting | express-rate-limit |
| Security | helmet, cors |
| Logging | morgan |

---

## Project Structure

```
forma-backend/
├── server.js                  # Entry point
├── .env.example               # Environment variable template
├── package.json
├── config/
│   └── mailer.js              # Nodemailer transporter
├── routes/
│   └── contact.js             # POST /api/contact
├── middleware/
│   └── rateLimiter.js         # IP-based rate limiting
└── utils/
    └── emailTemplates.js      # HTML email templates
```

---

## Quick Start

### 1. Install dependencies
```bash
cd forma-backend
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```

Edit `.env` with your real values:

```env
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,https://forma.studio

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-16-char-app-password

ADMIN_EMAIL=hello@forma.studio
FROM_NAME=FORMA Studio
FROM_EMAIL=noreply@forma.studio

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=5
```

### 3. Run the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server starts at: **http://localhost:5000**

---

## API Reference

### `GET /`
Health check.
```json
{ "name": "FORMA Studio API", "version": "1.0.0", "status": "running" }
```

### `POST /api/contact`
Submit a contact enquiry.

**Request body:**
```json
{
  "firstName": "Marcus",
  "lastName":  "Klein",
  "email":     "marcus@company.com",
  "phone":     "+1 212 000 0000",
  "service":   "Architectural Design",
  "message":   "We're looking to build a new HQ..."
}
```

**Success `200`:**
```json
{
  "success": true,
  "message": "Your enquiry has been received. We'll be in touch within 1–2 business days."
}
```

**Validation error `422`:**
```json
{
  "success": false,
  "errors": [
    { "field": "email", "message": "Please provide a valid email address." }
  ]
}
```

**Rate limited `429`:**
```json
{
  "success": false,
  "error": "Too many enquiries submitted from this IP. Please try again in 15 minutes."
}
```

---

## Email Setup (Gmail)

1. Enable 2-Factor Authentication on your Google account
2. Go to **Google Account → Security → App Passwords**
3. Generate an App Password for "Mail"
4. Paste the 16-character password into `SMTP_PASS` in your `.env`

> Works with any SMTP provider — Mailgun, SendGrid, AWS SES, Postmark. Just update `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS`.

---

## Connecting the Frontend

In `index.html`, the form submit button calls the API at:
```
http://localhost:5000/api/contact   (development)
https://api.forma.studio/api/contact (production)
```

Update the `API_URL` constant at the top of the `<script>` block in `index.html`.

---

## Deployment

### Environment Variables (production)
Set all `.env` values in your host's dashboard (Railway, Render, Fly.io, etc.).

### Recommended: Railway
```bash
railway login
railway init
railway up
```

### Recommended: Render
- Connect your GitHub repo
- Set Build Command: `npm install`
- Set Start Command: `npm start`
- Add all env vars in the Render dashboard

---

## Security Features

| Feature | Detail |
|---|---|
| CORS | Allowlist-only origins |
| Helmet | Secure HTTP headers |
| Rate Limiting | 5 requests / 15 min / IP |
| Input Validation | All fields sanitised & validated |
| Body Size Limit | 16kb max payload |
| No secrets in code | All config via `.env` |

---

## License
MIT — FORMA Studio 2026
