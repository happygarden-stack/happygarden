import nodemailer from 'nodemailer';

/**
 * Send a new reservation notification email to the admin.
 *
 * Uses Gmail SMTP with STARTTLS.
 * IMPORTANT: Gmail requires an App Password, NOT your regular account password.
 * Generate one at: https://myaccount.google.com/apppasswords
 * (You need 2-Step Verification enabled on your Google account)
 */
export async function sendReservationNotification(reservation) {
  const adminEmail = process.env.EMAIL_USER;

  if (!adminEmail || !process.env.EMAIL_PASS) {
    console.error('EMAIL_USER or EMAIL_PASS not configured in .env');
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    requireTLS: true,
    auth: {
      user: adminEmail,
      pass: process.env.EMAIL_PASS
    },
    tls: {
      rejectUnauthorized: false
    }
  });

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
            <tr>
              <td style="padding: 8px 0; color: #666; width: 120px;"><strong>Party:</strong></td>
              <td style="padding: 8px 0;">${reservation.party_title}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Name:</strong></td>
              <td style="padding: 8px 0;">${reservation.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Email:</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${reservation.email}">${reservation.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Phone:</strong></td>
              <td style="padding: 8px 0;">${reservation.phone || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Guests:</strong></td>
              <td style="padding: 8px 0;">${reservation.guests}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Time:</strong></td>
              <td style="padding: 8px 0;">${new Date(reservation.created_at).toLocaleString()}</td>
            </tr>
          </table>
        </div>

        <div style="margin-top: 20px; padding: 15px; background-color: #fff3cd; border-radius: 8px; border-left: 4px solid #ffc107;">
          <p style="margin: 0; color: #856404;">
            ⏰ Please contact the guest to confirm their reservation.
          </p>
        </div>

        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />

        <p style="color: #999; font-size: 12px; text-align: center;">
          This is an automated notification from Happy Garden Sauna Club booking system.
        </p>
      </div>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Reservation notification email sent:', info.messageId);
    return true;
  } catch (err) {
    console.error('Failed to send reservation notification email:', err.message || err);
    // Don't throw — we don't want to break the reservation flow if email fails
    return false;
  }
}