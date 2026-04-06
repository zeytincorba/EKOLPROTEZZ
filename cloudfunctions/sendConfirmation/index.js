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

exports.main = async (event) => {
  const { email, name, barber, service, date, time, lang = 'tr' } = event;
  if (!email || !name || !service || !date || !time) {
    return { success: false, error: 'Missing required booking fields.' };
  }

  const transporter = createTransporter();
  const fromAddress = process.env.EMAIL_FROM || 'Ekol Protez <appointments@ekolprotez.com>';
  const subject = lang === 'en'
    ? 'Ekol Protez Appointment Confirmation'
    : 'Ekol Protez Randevu Onayı';

  const html = `
    <div style="font-family: sans-serif; color: #1A1A1A; max-width: 600px; margin: 0 auto; border: 1px solid #C9A96E; padding: 20px; border-radius: 12px;">
      <h1 style="color: #C9A96E; text-align: center;">${subject}</h1>
      <p>Merhaba <strong>${name}</strong>,</p>
      <p>Randevunuz başarıyla kaydedildi. Aşağıdaki bilgilerle işlem tamamlandı:</p>
      <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p style="margin: 5px 0;"><strong>Uzman:</strong> ${barber}</p>
        <p style="margin: 5px 0;"><strong>Hizmet:</strong> ${service}</p>
        <p style="margin: 5px 0;"><strong>Tarih:</strong> ${date}</p>
        <p style="margin: 5px 0;"><strong>Saat:</strong> ${time}</p>
      </div>
      <p>24 saat önce hatırlatma mesajı alacaksınız.</p>
      <p>WhatsApp için: <a href="https://wa.me/905444527105">+90 544 452 71 05</a></p>
      <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
      <p style="font-size: 12px; color: #666; text-align: center;">Özgüveninizi 60 dakikada geri kazandırıyoruz.</p>
    </div>
  `;

  if (!transporter) {
    return {
      success: true,
      warning: 'Email service is not configured on CloudBase. The booking is still recorded.',
    };
  }

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: email,
      subject,
      html,
    });

    return { success: true };
  } catch (error) {
    console.error('sendConfirmation error:', error);
    return { success: false, error: 'Failed to send confirmation email.' };
  }
};
