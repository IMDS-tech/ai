export interface ApiConfig {
  appEnv: string;
  port: number;
}

function parsePort(value: string | undefined): number {
  if (value === undefined || value === "") return 8080;

  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `PORT must be an integer between 1 and 65535; received ${value}`,
    );
  }

  return port;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): ApiConfig {
  return {
    appEnv: env.APP_ENV?.trim() || "development",
    port: parsePort(env.PORT),
  };
}
