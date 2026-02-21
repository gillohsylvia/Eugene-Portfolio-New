require('dotenv').config();

const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const cors = require('cors');
const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    console.log('❌ Email configuration error:', error);
  } else {
    console.log('✅ Server is ready to send emails');
  }
});

router.use(cors());

router.post(
  '/request',
  [
    check('name').notEmpty().trim().escape(),
    check('email').isEmail().normalizeEmail(),
    check('phone').notEmpty().trim().escape(),
    check('subject').notEmpty().trim().escape(),
    check('message').notEmpty().trim().escape()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, phone, subject, message } = req.body;

      // Send email
      await transporter.sendMail({
        from: `"Eugene Portfolio" <${process.env.GMAIL_USER}>`,
        to: 'machakos612@gmail.com',
        replyTo: email,
        subject: `Portfolio Contact: ${subject}`,
        html: `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color:#1f242d; font-family:Arial, Helvetica, sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#1f242d; padding:30px 10px;">
<tr>
<td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#323946; border-radius:8px; overflow:hidden;">

<!-- Header -->
<tr>
<td style="background-color:#00eeff; padding:28px 40px; text-align:center;">
<h1 style="margin:0; color:#1f242d; font-size:22px; font-weight:700; letter-spacing:0.5px;">New Portfolio Message</h1>
<p style="margin:6px 0 0; color:#1f242d; font-size:13px;">Someone reached out through your website</p>
</td>
</tr>

<!-- Contact Details -->
<tr>
<td style="padding:28px 40px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">

<tr>
<td style="padding:14px 18px; background-color:#1f242d; border-radius:6px;">
<p style="margin:0; color:#00eeff; font-size:11px; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">From</p>
<p style="margin:6px 0 0; color:#ffffff; font-size:16px; font-weight:500;">${name}</p>
</td>
</tr>
<tr><td style="height:10px;"></td></tr>

<tr>
<td style="padding:14px 18px; background-color:#1f242d; border-radius:6px;">
<p style="margin:0; color:#00eeff; font-size:11px; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">Email</p>
<p style="margin:6px 0 0; color:#ffffff; font-size:16px;"><a href="mailto:${email}" style="color:#00eeff; text-decoration:none; font-weight:500;">${email}</a></p>
</td>
</tr>
<tr><td style="height:10px;"></td></tr>

<tr>
<td style="padding:14px 18px; background-color:#1f242d; border-radius:6px;">
<p style="margin:0; color:#00eeff; font-size:11px; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">Phone</p>
<p style="margin:6px 0 0; color:#ffffff; font-size:16px; font-weight:500;">${phone}</p>
</td>
</tr>
<tr><td style="height:10px;"></td></tr>

<tr>
<td style="padding:14px 18px; background-color:#1f242d; border-radius:6px;">
<p style="margin:0; color:#00eeff; font-size:11px; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">Subject</p>
<p style="margin:6px 0 0; color:#ffffff; font-size:16px; font-weight:500;">${subject}</p>
</td>
</tr>

</table>
</td>
</tr>

<!-- Message -->
<tr>
<td style="padding:16px 40px 28px;">
<p style="margin:0 0 10px; color:#00eeff; font-size:11px; text-transform:uppercase; letter-spacing:1.5px; font-weight:700;">Message</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr>
<td style="padding:18px 20px; background-color:#1f242d; border-radius:6px; border-left:4px solid #00eeff;">
<p style="margin:0; color:#ffffff; font-size:15px; line-height:1.7;">${message}</p>
</td>
</tr>
</table>
</td>
</tr>

<!-- Footer -->
<tr>
<td style="padding:18px 40px; background-color:#1f242d; text-align:center; border-top:1px solid #3a4256;">
<p style="margin:0; color:#888888; font-size:12px;">This message was sent from your portfolio contact form</p>
<p style="margin:4px 0 0; color:#666666; font-size:11px;">Eugene Nyasudi &#8212; Portfolio Website</p>
</td>
</tr>

</table>
</td>
</tr>
</table>
</body>
</html>`
      });

      console.log('✅ Email sent successfully');
      res.status(200).json({ message: 'Request sent' });
    } catch (error) {
      console.error('❌ Error sending email:', error.message);
      res.status(500).json({ message: 'Request not sent', error: error.message });
    }
  }
);

module.exports = router;