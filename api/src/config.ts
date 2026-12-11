const NODE_ENV = process.env.NODE_ENV ?? "development";
const isProduction = NODE_ENV === "production";

function readOptional(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

function parsePort(name: string, value: string): number {
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`${name} must be an integer between 1 and 65535.`);
  }
  return port;
}

function parseFrontendOrigin(value: string): string {
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error();
    }
    return url.origin;
  } catch {
    throw new Error("FRONTEND_URL must be a valid http or https URL.");
  }
}

function isEmailAddress(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const smtpValues = {
  SMTP_HOST: readOptional("SMTP_HOST"),
  SMTP_PORT: readOptional("SMTP_PORT"),
  SMTP_USER: readOptional("SMTP_USER"),
  SMTP_PASS: readOptional("SMTP_PASS"),
  MAIL_TO: readOptional("MAIL_TO"),
};

const missingSmtpValues = Object.entries(smtpValues)
  .filter(([, value]) => value === undefined)
  .map(([name]) => name);

const configuredFrontendUrl = readOptional("FRONTEND_URL");
const missingProductionValues = [
  ...(!configuredFrontendUrl ? ["FRONTEND_URL"] : []),
  ...missingSmtpValues,
];

if (isProduction && missingProductionValues.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingProductionValues.join(", ")}`,
  );
}

if (NODE_ENV === "development" && missingSmtpValues.length > 0) {
  console.warn(
    `SMTP is not configured; missing environment variables: ${missingSmtpValues.join(", ")}`,
  );
}

const PORT = parsePort("PORT", readOptional("PORT") ?? "3001");
const FRONTEND_URL = parseFrontendOrigin(
  configuredFrontendUrl ?? "http://localhost:3000",
);
const SMTP_PORT =
  smtpValues.SMTP_PORT === undefined
    ? undefined
    : parsePort("SMTP_PORT", smtpValues.SMTP_PORT);
const SMTP_USER = smtpValues.SMTP_USER;
const MAIL_TO = smtpValues.MAIL_TO;

if (SMTP_USER && !isEmailAddress(SMTP_USER)) {
  throw new Error("SMTP_USER must be a valid email address.");
}

if (
  MAIL_TO &&
  !MAIL_TO.split(",").every((address) => isEmailAddress(address.trim()))
) {
  throw new Error("MAIL_TO must contain one or more valid email addresses.");
}

export const config = {
  NODE_ENV,
  PORT,
  FRONTEND_URL,
  SMTP_HOST: smtpValues.SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS: smtpValues.SMTP_PASS,
  MAIL_TO,
};
