interface EnvConfig {
  APP_NAME: string;
  API_BASE_URL: string;
  ENVIRONMENT: "development" | "staging" | "production";
  APP_VERSION: string;
}

const envConfig: EnvConfig = {
  APP_NAME: import.meta.env.VITE_APP_NAME || "Jupilit Admin",
  API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT || "development",
  APP_VERSION: import.meta.env.VITE_APP_VERSION || "1.0.0",
};

export default envConfig;
