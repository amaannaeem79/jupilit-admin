import envConfig from "./env.config";

export const appConfig = {
  name: envConfig.APP_NAME,
  version: envConfig.APP_VERSION,
  environment: envConfig.ENVIRONMENT,
  api: {
    baseUrl: envConfig.API_BASE_URL,
    timeout: 30000,
  },
  midtrans: {
    clientKey: envConfig.MIDTRANS_CLIENT_KEY,
    isProduction: envConfig.MIDTRANS_IS_PRODUCTION,
    snapScriptUrl: envConfig.MIDTRANS_IS_PRODUCTION
      ? "https://app.midtrans.com/snap/snap.js"
      : "https://app.sandbox.midtrans.com/snap/snap.js",
  },
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [10, 25, 50, 100],
  },
  validation: {
    passwordMinLength: 8,
    maxFileSize: 5 * 1024 * 1024, // 5MB
  },
} as const;

export type AppConfig = typeof appConfig;
