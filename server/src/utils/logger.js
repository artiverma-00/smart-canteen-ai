export function logInfo(message, meta = {}) {
  console.info(`[INFO] ${message}`, meta);
}

export function logError(message, meta = {}) {
  console.error(`[ERROR] ${message}`, meta);
}
