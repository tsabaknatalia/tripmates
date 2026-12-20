type LogLevel = "info" | "warn" | "error";

function write(level: LogLevel, message: string, details?: unknown) {
  const entry = JSON.stringify({ level, time: new Date().toISOString(), message, details });
  if (level === "error") {
    console.error(entry);
    return;
  }
  console.log(entry);
}

export const logger = {
  info: (message: string, details?: unknown) => {
    write("info", message, details);
  },
  warn: (message: string, details?: unknown) => {
    write("warn", message, details);
  },
  error: (message: string, details?: unknown) => {
    write("error", message, details);
  },
};
