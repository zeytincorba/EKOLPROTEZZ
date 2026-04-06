const cloudbase = require('@cloudbase/node-sdk');
const nodemailer = require('nodemailer');

const app = cloudbase.init({ env: process.env.VITE_TCB_ENV_ID || process.env.TCB_ENV_ID });
const db = app.database();

const smtpConfig = {
  host: process.env.EMAIL_SMTP_HOST,
  port: Number(process.env.EMAIL_SMTP_PORT || 587),
  secure: process.env.EMAIL_SMTP_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_SMTP_USER,
    pass: process.env.EMAIL_SMTP_PASS,
  },
};

function createTransporter() {
  if (!smtpConfig.host || !smtpConfig.auth.user || !smtpConfig.auth.pass) {
    return null;
  }
  return nodemailer.createTransport(smtpConfig);
}

exports.main = async () => {
  const now = new Date();
  const tomorrowStart = new Date(now.getTime() + 23 * 60 * 60 * 1000).toISOString().split('T')[0];
  const tomorrowEnd = new Date(now.getTime() + 25 * 60 * 60 * 1000).toISOString().split('T')[0];

  const transporter = createTransporter();
  const collector = [];

  try {
    const command = db.command;
    const { data: bookings } = await db.collection('bookings')
      .where({
        status: 'confirmed',
        appointment_date: command.gte(tomorrowStart).and(command.lte(tomorrowEnd)),
        reminder_sent: false,
      })
      .get();

    for (const booking of bookings || []) {
      if (!transporter) {
        collector.push({ id: booking._id || booking.id, status: 'skipped', reason: 'Email not configured' });
        continue;
      }

      try {
        await transporter.sendMail({
          from: process.env.EMAIL_FROM || 'Ekol Protez <appointments@ekolprotez.com>',
          to: booking.customer_email,
          subject: `Ekol Protez Randevu Hatırlatma`,
          html: `
            <div style="font-family: sans-serif; color: #1A1A1A; max-width: 600px; margin: 0 auto; border: 1px solid #C9A96E; padding: 20px; border-radius: 12px;">
              <h1 style="color: #C9A96E; text-align: center;">Randevu Hatırlatma</h1>
              <p>Merhaba <strong>${booking.customer_name}</strong>,</p>
              <p>Bu e-posta, ${booking.appointment_date} tarihinde saat ${booking.appointment_time} için aldığınız randevuyu hatırlatmak içindir.</p>
              <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Uzman:</strong> ${booking.barber}</p>
                <p><strong>Hizmet:</strong> ${booking.service}</p>
                <p><strong>Tarih:</strong> ${booking.appointment_date}</p>
                <p><strong>Saat:</strong> ${booking.appointment_time}</p>
              </div>
              <p>Reschedule ya da bilgi için WhatsApp: <a href="https://wa.me/905444527105">+90 544 452 71 05</a></p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="font-size: 12px; color: #666; text-align: center;">Özgüveninizi 60 dakikada geri kazandırıyoruz.</p>
            </div>
          `,
        });

        await db.collection('bookings').doc(booking._id || booking.id).update({ reminder_sent: true });
        collector.push({ id: booking._id || booking.id, status: 'sent' });
      } catch (sendError) {
        console.error('Reminder error:', sendError);
        collector.push({ id: booking._id || booking.id, status: 'failed', error: sendError.message || sendError });
      }
    }

    return { processed: collector.length, details: collector };
  } catch (err) {
    console.error('processReminders error:', err);
    return { success: false, error: err.message || err };
  }
};
