import cloudbase from '@cloudbase/js-sdk';

const envId =
  import.meta.env.VITE_TCB_ENV_ID ||
  import.meta.env.VITE_CLOUDBASE_ENV ||
  import.meta.env.VITE_CLOUDBASE_ENV_ID ||
  import.meta.env.VITE_TENCENT_CLOUDBASE_ENV_ID ||
  '';
const region = import.meta.env.VITE_TCB_REGION || 'ap-guangzhou';

const app = envId
  ? cloudbase.init({
      env: envId,
      region,
      auth: {
        detectSessionInUrl: true,
      },
    })
  : null as any;
const auth = app ? app.auth() : null as any;
const db = app ? app.database() : null as any;

export const tcbApp = app;
export const authClient = auth;
export const dbClient = db;

export const isCloudbaseConfigured = Boolean(envId && app);
export const cloudbaseConfigError = !envId
  ? 'Tencent CloudBase environment is not configured. Set VITE_TCB_ENV_ID or VITE_CLOUDBASE_ENV in .env.'
  : '';

export async function callCloudFunction(name: string, data?: unknown) {
  if (!app) {
    throw new Error('CloudBase is not configured. Set VITE_TCB_ENV_ID or VITE_CLOUDBASE_ENV.');
  }
  return app.callFunction({ name, data });
}
