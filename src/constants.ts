export const ANTIGRAVITY_CLIENT_ID = "1071006060591-tmhssin2h21lcre235vtolojh4g403ep.apps.googleusercontent.com"

export const ANTIGRAVITY_CLIENT_SECRET = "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"

export const ANTIGRAVITY_SCOPES = [
  "https://www.googleapis.com/auth/cloud-platform",
  "https://www.googleapis.com/auth/userinfo.email",
  "https://www.googleapis.com/auth/userinfo.profile",
  "https://www.googleapis.com/auth/cclog",
  "https://www.googleapis.com/auth/experimentsandconfigs",
] as const

export const ANTIGRAVITY_REDIRECT_PORT = 51121

export const ANTIGRAVITY_ENDPOINT_DAILY = "https://daily-cloudcode-pa.googleapis.com"
export const ANTIGRAVITY_ENDPOINT_PROD = "https://cloudcode-pa.googleapis.com"

export const ANTIGRAVITY_ENDPOINTS = [
  ANTIGRAVITY_ENDPOINT_DAILY,
  ANTIGRAVITY_ENDPOINT_PROD,
] as const

export const ANTIGRAVITY_LOAD_ENDPOINTS = [
  ANTIGRAVITY_ENDPOINT_DAILY,
  ANTIGRAVITY_ENDPOINT_PROD,
] as const

export const ANTIGRAVITY_DEFAULT_PROJECT_ID = "rising-fact-p41fc"

// Antigravity Hub release + Piper changelist. The server rejects older clients
// ("This version of Antigravity is no longer supported") and links them to the
// model catalog they were shipped with, so bump both together.
export const ANTIGRAVITY_HUB_VERSION = "2.40.0"
export const ANTIGRAVITY_HUB_CHANGELIST = "1042482837"

export function getAntigravityUserAgent(): string {
  const osType = process.platform === "win32" ? "windows" : process.platform === "darwin" ? "darwin" : "linux"
  const arch = process.arch === "x64" ? "amd64" : process.arch === "arm64" ? "arm64" : process.arch
  return `antigravity/hub/${ANTIGRAVITY_HUB_VERSION} (aidev_client; os_type=${osType}; arch=${arch}; cl=${ANTIGRAVITY_HUB_CHANGELIST})`
}

export function getAntigravityHeaders(): { "User-Agent": string; "Client-Metadata": string } {
  const platform = process.platform === "win32" ? "WINDOWS" : "MACOS"
  return {
    "User-Agent": getAntigravityUserAgent(),
    "Client-Metadata": `{"ideType":"ANTIGRAVITY","platform":"${platform}","pluginType":"GEMINI"}`,
  }
}
