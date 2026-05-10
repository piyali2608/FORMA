// ─── ADMIN NOTIFICATION EMAIL ──────────────────────────────────────────────
function adminNotificationTemplate({ firstName, lastName, email, phone, service, message }) {
  return {
    subject: `New Enquiry — ${service || 'General'} | ${firstName} ${lastName}`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<style>
  body { margin:0; padding:0; background:#f5f3ef; font-family:'Helvetica Neue',Helvetica,Arial,sans-serif; }
  .wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:4px; overflow:hidden; border:1px solid #d6d1c7; }
  .header { background:#1a1814; padding:32px 40px; }
  .logo { font-size:22px; font-weight:600; letter-spacing:.12em; color:#f0ece4; }
  .logo span { color:#c8a96e; }
  .badge { display:inline-block; background:#c8a96e; color:#1a1814; font-size:10px; letter-spacing:.14em; text-transform:uppercase; padding:4px 10px; border-radius:2px; margin-top:12px; }
  .body { padding:40px; }
  .field { margin-bottom:24px; border-bottom:1px solid #edeae4; padding-bottom:24px; }
  .field:last-child { border-bottom:none; margin-bottom:0; padding-bottom:0; }
  .label { font-size:10px; letter-spacing:.16em; text-transform:uppercase; color:#7a7570; margin-bottom:6px; }
  .value { font-size:15px; color:#1a1814; line-height:1.6; }
  .message-box { background:#f5f3ef; border-left:3px solid #c8a96e; padding:16px 20px; border-radius:2px; font-size:14px; color:#1a1814; line-height:1.75; }
  .footer { background:#edeae4; padding:20px 40px; font-size:11px; color:#7a7570; letter-spacing:.06em; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <div class="logo">FOR<span>M</span>A</div>
      <div class="badge">New Project Enquiry</div>
    </div>
    <div class="body">
      <div class="field">
        <div class="label">Full Name</div>
        <div class="value">${firstName} ${lastName}</div>
      </div>
      <div class="field">
        <div class="label">Email Address</div>
        <div class="value"><a href="mailto:${email}" style="color:#c8a96e">${email}</a></div>
      </div>
      ${phone ? `<div class="field"><div class="label">Phone</div><div class="value">${phone}</div></div>` : ''}
      <div class="field">
        <div class="label">Service of Interest</div>
        <div class="value">${service || 'Not specified'}</div>
      </div>
      <div class="field">
        <div class="label">Project Details</div>
        <div class="message-box">${message.replace(/\n/g, '<br/>')}</div>
      </div>
    </div>
    <div class="footer">
      Received via forma.studio contact form &nbsp;·&nbsp; ${new Date().toUTCString()}
    </div>
  </div>
</body>
</html>`,
  };
}

// ─── USER CONFIRMATION EMAIL ───────────────────────────────────────────────
function userConfirmationTemplate({ firstName, service }) {
  return {
    subject: `We've received your enquiry — FORMA Studio`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<style>
  body { margin:0; padding:0; background:#f5f3ef; font-family:'Helvetica Neue',Helvetica,Arial,sans-serif; }
  .wrap { max-width:600px; margin:40px auto; background:#ffffff; border-radius:4px; overflow:hidden; border:1px solid #d6d1c7; }
  .header { background:#1a1814; padding:40px; text-align:center; }
  .logo { font-size:24px; font-weight:600; letter-spacing:.14em; color:#f0ece4; }
  .logo span { color:#c8a96e; }
  .hero-line { width:40px; height:1px; background:#c8a96e; margin:20px auto; }
  .tagline { font-size:12px; letter-spacing:.16em; text-transform:uppercase; color:#7a7570; }
  .body { padding:48px 40px; text-align:center; }
  h1 { font-size:26px; font-weight:300; color:#1a1814; margin:0 0 16px; line-height:1.3; font-style:italic; }
  p { font-size:14px; color:#7a7570; line-height:1.85; margin:0 0 20px; }
  .highlight { color:#c8a96e; }
  .divider { border:none; border-top:1px solid #edeae4; margin:32px 0; }
  .steps { text-align:left; background:#f5f3ef; border-radius:3px; padding:24px 28px; margin:24px 0; }
  .step { display:flex; align-items:flex-start; gap:14px; margin-bottom:16px; }
  .step:last-child { margin-bottom:0; }
  .step-num { background:#c8a96e; color:#1a1814; width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:600; flex-shrink:0; margin-top:2px; }
  .step-text { font-size:13px; color:#1a1814; line-height:1.6; }
  .step-label { font-size:10px; letter-spacing:.14em; text-transform:uppercase; color:#7a7570; display:block; margin-bottom:2px; }
  .cta { display:inline-block; background:#1a1814; color:#f0ece4; padding:14px 32px; border-radius:2px; font-size:11px; letter-spacing:.16em; text-transform:uppercase; text-decoration:none; margin-top:8px; }
  .footer { background:#edeae4; padding:24px 40px; text-align:center; font-size:11px; color:#7a7570; line-height:1.8; }
  .footer a { color:#c8a96e; text-decoration:none; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <div class="logo">FOR<span>M</span>A</div>
      <div class="hero-line"></div>
      <div class="tagline">Architecture &amp; Design Studio</div>
    </div>
    <div class="body">
      <h1>Thank you, ${firstName}.</h1>
      <p>
        We've received your enquiry regarding <span class="highlight">${service || 'your project'}</span>
        and a member of our team will be in touch within <strong>1–2 business days</strong>.
      </p>
      <hr class="divider"/>
      <div class="steps">
        <div class="step">
          <div class="step-num">1</div>
          <div class="step-text">
            <span class="step-label">Review</span>
            Our team reviews your brief and assesses project fit.
          </div>
        </div>
        <div class="step">
          <div class="step-num">2</div>
          <div class="step-text">
            <span class="step-label">Discovery Call</span>
            We'll schedule a 30-minute introductory call to learn more about your vision.
          </div>
        </div>
        <div class="step">
          <div class="step-num">3</div>
          <div class="step-text">
            <span class="step-label">Proposal</span>
            If it's a good fit, we'll send a tailored scope and fee proposal.
          </div>
        </div>
      </div>
      <p style="font-size:13px">In the meantime, explore our work and process at <a href="https://forma.studio" style="color:#c8a96e">forma.studio</a></p>
      <a href="https://forma.studio#projects" class="cta">View Our Projects</a>
    </div>
    <div class="footer">
      FORMA Architecture &amp; Design Studio<br/>
      140 West 57th Street, New York, NY 10019<br/>
      <a href="mailto:hello@forma.studio">hello@forma.studio</a> &nbsp;·&nbsp; <a href="tel:+12120000000">+1 (212) 000-0000</a><br/><br/>
      <span style="font-size:10px; color:#aaa">You're receiving this because you submitted an enquiry on forma.studio.<br/>
      &copy; ${new Date().getFullYear()} FORMA Studio. All rights reserved.</span>
    </div>
  </div>
</body>
</html>`,
  };
}

module.exports = { adminNotificationTemplate, userConfirmationTemplate };
