import nodemailer from 'nodemailer';

// Escape user-supplied values before interpolating them into HTML email
// bodies, so a guest submitting e.g. a name containing "<script>" can't
// inject markup into the notification email the admin opens.
function escapeHtml(value) {
  if (value === null || typeof value === 'undefined') return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Try to send an email through multiple SMTP configurations.
 * Render's cloud servers may block some ports, so we try several.
 */
async function sendMailWithFallback(mailOptions) {
  const configs = [
    // 1) Gmail SMTP STARTTLS (most common)
    {
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    },
    // 2) Gmail SMTP SSL
    {
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    },
    // 3) Gmail on port 25 (sometimes allowed by Render)
    {
      host: 'smtp.gmail.com',
      port: 25,
      secure: false,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      tls: { rejectUnauthorized: false },
      ignoreTLS: false
    }
  ];

  for (const config of configs) {
    try {
      const transporter = nodemailer.createTransport(config);
      const info = await transporter.sendMail(mailOptions);
      console.log(`Email sent via ${config.host}:${config.port} -`, info.messageId);
      return true;
    } catch (err) {
      console.log(`SMTP ${config.host}:${config.port} failed:`, err.message);
    }
  }
  return false;
}

/**
 * Send a new reservation notification email to the admin.
 */
export async function sendReservationNotification(reservation) {
  const adminEmail = process.env.EMAIL_USER;

  if (!adminEmail || !process.env.EMAIL_PASS) {
    console.error('EMAIL_USER or EMAIL_PASS not configured');
    return false;
  }

  const mailOptions = {
    from: `"Happy Garden" <${adminEmail}>`,
    to: adminEmail,
    subject: `🎉 New Reservation - ${reservation.party_title}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="color: #2d6a4f; margin: 0;">Happy Garden</h1>
          <h2 style="color: #555; font-weight: normal;">Sauna Club</h2>
        </div>
        <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #2d6a4f;">
          <h2 style="color: #2d6a4f; margin-top: 0;">📋 New Reservation</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #666; width: 120px;"><strong>Party:</strong></td><td style="padding: 8px 0;">${escapeHtml(reservation.party_title)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Name:</strong></td><td style="padding: 8px 0;">${escapeHtml(reservation.name)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Email:</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(reservation.email)}">${escapeHtml(reservation.email)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Phone:</strong></td><td style="padding: 8px 0;">${escapeHtml(reservation.phone) || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Guests:</strong></td><td style="padding: 8px 0;">${escapeHtml(reservation.guests)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Time:</strong></td><td style="padding: 8px 0;">${new Date(reservation.created_at).toLocaleString()}</td></tr>
          </table>
        </div>
        <div style="margin-top: 20px; padding: 15px; background-color: #fff3cd; border-radius: 8px; border-left: 4px solid #ffc107;">
          <p style="margin: 0; color: #856404;">⏰ Please contact the guest to confirm their reservation.</p>
        </div>
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
        <p style="color: #999; font-size: 12px; text-align: center;">This is an automated notification from Happy Garden Sauna Club booking system.</p>
      </div>
    `
  };

  return await sendMailWithFallback(mailOptions);
}

/**
 * Send a password reset code to a user's email.
 */
export async function sendPasswordResetCode(email, code) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('EMAIL_USER or EMAIL_PASS not configured');
    return false;
  }

  const mailOptions = {
    from: `"Happy Garden" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '🔐 Password Reset Code - Happy Garden',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="color: #2d6a4f; margin: 0;">Happy Garden</h1>
          <h2 style="color: #555; font-weight: normal;">Sauna Club</h2>
        </div>
        <div style="background-color: #fff3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #ffc107;">
          <h2 style="color: #856404; margin-top: 0;">🔐 Password Reset Request</h2>
          <p style="color: #333;">You requested to reset your password. Use the code below:</p>
          <div style="text-align: center; margin: 25px 0;">
            <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #2d6a4f; background: #f0fdf4; padding: 15px 30px; border-radius: 8px; border: 2px dashed #2d6a4f;">${code}</span>
          </div>
          <p style="color: #856404; font-size: 13px;">⏰ This code expires in <strong>10 minutes</strong>.</p>
          <p style="color: #856404; font-size: 13px;">If you did not request this, you can safely ignore this email.</p>
        </div>
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
        <p style="color: #999; font-size: 12px; text-align: center;">This is an automated message from Happy Garden Sauna Club.</p>
      </div>
    `
  };

  return await sendMailWithFallback(mailOptions);
}