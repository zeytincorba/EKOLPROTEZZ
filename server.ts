import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const supabaseUrl = process.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || "";
const resendApiKey = process.env.RESEND_API_KEY || "";

const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const isResendConfigured = Boolean(resendApiKey);

const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
const resend = isResendConfigured ? new Resend(resendApiKey) : null;

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // API: Process Reminders
  // This endpoint can be called by a cron job every hour
  app.post("/api/process-reminders", async (req, res) => {
    if (!isSupabaseConfigured || !supabase) {
      return res.status(503).json({ error: "Supabase is not configured for reminders" });
    }
    if (!isResendConfigured || !resend) {
      return res.status(503).json({ error: "Resend API key is not configured for reminders" });
    }

    try {
      // 1. Find confirmed bookings happening in the next 24-25 hours
      const now = new Date();
      const tomorrowStart = new Date(now.getTime() + 23 * 60 * 60 * 1000);
      const tomorrowEnd = new Date(now.getTime() + 25 * 60 * 60 * 1000);

      const { data: bookings, error } = await supabase
        .from("bookings")
        .select("*")
        .eq("status", "confirmed")
        .is("reminder_sent", null) // Only those who haven't received a reminder
        .gte("appointment_date", tomorrowStart.toISOString().split('T')[0])
        .lte("appointment_date", tomorrowEnd.toISOString().split('T')[0]);

      if (error) throw error;

      const results = [];

      for (const booking of (bookings || [])) {
        // Double check time logic if needed, but for now we'll send to all in the 24h window
        try {
          await resend.emails.send({
            from: "Ekol Protez <appointments@ekolprotez.com>",
            to: booking.customer_email,
            subject: `Reminder: Your Appointment with ${booking.barber || 'Ali Ardıç'} Tomorrow`,
            html: `
              <div style="font-family: sans-serif; color: #1A1A1A; max-width: 600px; margin: 0 auto; border: 1px solid #C9A96E; padding: 20px; border-radius: 12px;">
                <h1 style="color: #C9A96E; text-align: center;">Appointment Reminder</h1>
                <p>Hello <strong>${booking.customer_name}</strong>,</p>
                <p>This is a friendly reminder of your upcoming appointment at <strong>Ekol Protez</strong> with <strong>${booking.barber || 'Ali Ardıç'}</strong>.</p>
                <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
                  <p style="margin: 5px 0;"><strong>Specialist:</strong> ${booking.barber || 'Ali Ardıç'}</p>
                  <p style="margin: 5px 0;"><strong>Service:</strong> ${booking.service}</p>
                  <p style="margin: 5px 0;"><strong>Date:</strong> ${booking.appointment_date}</p>
                  <p style="margin: 5px 0;"><strong>Time:</strong> ${booking.appointment_time}</p>
                </div>
                <p>Location: Afyonkarahisar, Marulcu Neighborhood.</p>
                <p>If you need to reschedule, please contact us via WhatsApp: <a href="https://wa.me/905444527105" style="color: #C9A96E;">+90 544 452 71 05</a></p>
                <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
                <p style="font-size: 12px; color: #666; text-align: center;">Regain your confidence in 60 minutes.</p>
              </div>
            `,
          });

          // Mark as sent
          await supabase
            .from("bookings")
            .update({ reminder_sent: true })
            .eq("id", booking.id);

          results.push({ id: booking.id, status: "sent" });
        } catch (sendError) {
          console.error(`Failed to send reminder for booking ${booking.id}:`, sendError);
          results.push({ id: booking.id, status: "failed", error: sendError });
        }
      }

      res.json({ processed: results.length, details: results });
    } catch (error) {
      console.error("Error processing reminders:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // API: Send Confirmation Email
  app.post("/api/send-confirmation", async (req, res) => {
    const { email, name, barber, service, date, time } = req.body;
    
    if (!isResendConfigured || !resend) {
      console.warn('Resend API key is missing. Confirmation email will not be sent.');
      return res.json({ success: true, warning: 'Email service not configured; booking saved without confirmation email.' });
    }

    try {
      await resend.emails.send({
        from: "Ekol Protez <appointments@ekolprotez.com>",
        to: email,
        subject: "Booking Confirmed: Ekol Protez",
        html: `
          <div style="font-family: sans-serif; color: #1A1A1A; max-width: 600px; margin: 0 auto; border: 1px solid #C9A96E; padding: 20px; border-radius: 12px;">
            <h1 style="color: #C9A96E; text-align: center;">Booking Confirmed</h1>
            <p>Hello <strong>${name}</strong>,</p>
            <p>Your appointment at <strong>Ekol Protez</strong> with <strong>${barber}</strong> has been successfully booked.</p>
            <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 5px 0;"><strong>Specialist:</strong> ${barber}</p>
              <p style="margin: 5px 0;"><strong>Service:</strong> ${service}</p>
              <p style="margin: 5px 0;"><strong>Date:</strong> ${date}</p>
              <p style="margin: 5px 0;"><strong>Time:</strong> ${time}</p>
            </div>
            <p>We look forward to seeing you. You will receive a reminder 24 hours before your appointment.</p>
            <p>Location: Afyonkarahisar, Marulcu Neighborhood.</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size: 12px; color: #666; text-align: center;">Regain your confidence in 60 minutes.</p>
          </div>
        `,
      });
      res.json({ success: true });
    } catch (error) {
      console.error("Error sending confirmation email:", error);
      res.status(500).json({ error: "Failed to send confirmation email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);

    if (process.env.NODE_ENV === "production" && isSupabaseConfigured && isResendConfigured) {
      // Simple background task: Check for reminders every hour
      setInterval(async () => {
        console.log("Running automated reminder check...");
        try {
          const response = await fetch(`http://localhost:${PORT}/api/process-reminders`, {
            method: "POST",
          });
          const data = await response.json();
          console.log("Reminder check completed:", data);
        } catch (err) {
          console.error("Background reminder check failed:", err);
        }
      }, 60 * 60 * 1000); // Every hour
    } else if (process.env.NODE_ENV !== "production") {
      console.log("Skipping automated reminder check in development mode.");
    } else {
      console.log("Skipping automated reminder check because Supabase or Resend is not configured.");
    }
  });
}

startServer();
