# Tencent Cloud Deployment Guide for Ekol-Protez

## 1. Architecture Overview

- Frontend: Vite React static site deployed to CloudBase Static Hosting.
- Backend: Tencent CloudBase Cloud Functions for email confirmation and hourly reminders.
- Database: Tencent CloudBase Database collection `bookings`.
- Auth: CloudBase Auth for admin login.
- File storage (optional): Tencent COS via Cloud Functions for future uploads.

## 2. Project Structure

- `/src`: React app source.
- `/src/lib/cloudbase.ts`: CloudBase browser SDK wrapper.
- `/cloudfunctions/sendConfirmation/index.js`: confirmation email function.
- `/cloudfunctions/processReminders/index.js`: scheduled reminder function.
- `/cloudfunctions/uploadToCos/index.js`: Tencent COS upload helper.
- `/cloudbaserc.json`: CloudBase deployment configuration.
- `/dist`: generated static hosting output.

## 3. Required Environment Variables

Create a `.env` file with:

```env
VITE_TCB_ENV_ID=your-env-id
VITE_TCB_REGION=ap-guangzhou
EMAIL_SMTP_HOST=smtp.example.com
EMAIL_SMTP_PORT=587
EMAIL_SMTP_SECURE=false
EMAIL_SMTP_USER=your-smtp-user
EMAIL_SMTP_PASS=your-smtp-password
EMAIL_FROM="Ekol Protez <appointments@ekolprotez.com>"
GEMINI_API_KEY=your-gemini-api-key
VITE_TRTC_SDK_APP_ID=20035563
VITE_TRTC_SDK_SECRET_KEY=504d9eaf004494797a9f8e00d3c77b3d6e59b88bd5ad2fa44e21bd9c8cefcffc
```

## 4. Initialize CloudBase Project

1. Install Tencent CloudBase CLI:

```bash
npm install -g @cloudbase/cli
```

2. Login to Tencent CloudBase:

```bash
tcb login
```

3. Initialize CloudBase environment:

```bash
tcb init
```

4. Set the CloudBase environment ID in `.env`.

## 5. Deploy Backend & Hosting

1. Build the frontend:

```bash
npm install
npm run build
```

2. Deploy hosting and functions:

```bash
tcb framework deploy
```

3. Deploy specific functions if needed:

```bash
tcb functions deploy sendConfirmation
tcb functions deploy processReminders
tcb functions deploy generateUserSig
```

## 6. Scheduled Reminder Setup

Use CloudBase Timer Trigger to call `processReminders` every hour in the CloudBase console.

- Function: `processReminders`
- Trigger type: timer
- Cron: `0 0 * * * *` or once every hour based on Tencent Cloud requirements.

## 7. Domain Configuration

1. In CloudBase console, add your custom domain to the static hosting settings.
2. Add the required CNAME/DNS records in your domain provider.
3. Enable HTTPS through the CloudBase hosting UI.

## 8. WhatsApp / Social Links

- WhatsApp: `https://wa.me/905444527105`
- Instagram / Facebook links should remain in the source and can be updated in `src/constants.ts`.

## 9. TRTC Real-Time Communication Setup

The application uses Tencent TRTC for real-time video/audio communication features.

TRTC Configuration:
- SDKAppID: 20035563
- SDKSecretKey: 504d9eaf004494797a9f8e00d3c77b3d6e59b88bd5ad2fa44e21bd9c8cefcffc
- Edition: Live Trial
- Service Status: Enabled
- Expiration: Apr 20, 2026 17:48:27 (UTC+06:00)
- Auto-renewable: No

Environment variables are set in `.env` as `VITE_TRTC_SDK_APP_ID` and `VITE_TRTC_SDK_SECRET_KEY`.

Note: Ensure the TRTC service is enabled in your Tencent Cloud console and the credentials are kept secure.

## 10. COS File Storage

The repository includes `cloudfunctions/uploadToCos/index.js` to support Tencent COS uploads. Configure:

- `COS_SECRET_ID`
- `COS_SECRET_KEY`
- `COS_BUCKET`
- `COS_REGION`

Call the function from an admin or upload flow when you need to store user files.

## 11. Practical Checklist

- [ ] `VITE_TCB_ENV_ID` configured
- [ ] CloudBase project initialized
- [ ] `npm run build` passes
- [ ] `tcb framework deploy` succeeds
- [ ] `sendConfirmation` deployed
- [ ] `processReminders` deployed and scheduled
- [ ] `generateUserSig` deployed
- [ ] Domain DNS records updated
- [ ] CloudBase auth admin login tested
- [ ] Booking insertion tested
- [ ] Confirmation email path verified
- [ ] TRTC credentials configured

## 11. Notes

- The project now targets Tencent CloudBase static hosting and serverless functions.
- Existing Supabase usage has been replaced by CloudBase.
- If you want file upload support, add a COS upload Cloud Function and call it from admin workflows.
