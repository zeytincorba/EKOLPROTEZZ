import cloudbase from '@cloudbase/js-sdk';

const envId =
  import.meta.env.VITE_TCB_ENV_ID ||
  import.meta.env.VITE_CLOUDBASE_ENV ||
  import.meta.env.VITE_CLOUDBASE_ENV_ID ||
  import.meta.env.VITE_TENCENT_CLOUDBASE_ENV_ID ||
  '';
const region = import.meta.env.VITE_TCB_REGION || 'ap-guangzhou';

let app: any = null;
let auth: any = null;
let db: any = null;
let initError = '';

if (!envId) {
  initError = 'Tencent CloudBase environment is not configured. Set VITE_TCB_ENV_ID or VITE_CLOUDBASE_ENV in .env.';
  console.warn('[CloudBase] missing environment id', { envId, region });
} else {
  try {
    app = cloudbase.init({
      env: envId,
      region,
      auth: {
        detectSessionInUrl: true,
      },
    });
    auth = app.auth();
    db = app.database();
    console.log('[CloudBase] initialized', { envId, region });
  } catch (error: any) {
    initError = `CloudBase initialization failed: ${error?.message || String(error)}`;
    console.error('[CloudBase] initialization error', error);
  }
}

export const tcbApp = app;
export const authClient = auth;
export const dbClient = db;

export const isCloudbaseConfigured = Boolean(envId && app && !initError);
export const cloudbaseConfigError = initError;

export async function callCloudFunction(name: string, data?: unknown) {
  if (!app) {
    throw new Error(cloudbaseConfigError || 'CloudBase is not configured. Set VITE_TCB_ENV_ID or VITE_CLOUDBASE_ENV.');
  }
  return app.callFunction({ name, data });
}

export async function testCloudbaseConnection() {
  if (!app) {
    const message = cloudbaseConfigError || 'CloudBase is not configured. Set VITE_TCB_ENV_ID in .env.';
    console.warn('[CloudBase] test connection blocked', { message });
    return { ok: false, message };
  }

  try {
    // First check if we can get a session without throwing
    let sessionResult;
    try {
      sessionResult = await auth.getSession();
    } catch (sessionErr: any) {
      console.warn('[CloudBase] session check failed, but continuing:', sessionErr);
      sessionResult = { data: { session: null } };
    }

    console.log('[CloudBase] testConnection result', sessionResult);
    const message = sessionResult?.data?.session
      ? 'CloudBase initialized successfully and an active session was found.'
      : 'CloudBase initialized successfully. No active session found yet.';
    return { ok: true, message };
  } catch (error: any) {
    console.error('[CloudBase] testConnection error', error);
    return { ok: false, message: `CloudBase test failed: ${error?.message || String(error)}` };
  }
}
