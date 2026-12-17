export type Level = "DEBUG" | "INFO" | "WARN" | "ERROR";

export interface LogEntry {
  timestamp: Date;
  level: Level;
  service: string;
  message: string;
}

const LEVELS: readonly string[] = ["DEBUG", "INFO", "WARN", "ERROR"];
const TEXT_LINE = /^(\S+) (DEBUG|INFO|WARN|ERROR) (\S+) (.*)$/;

export function parseLine(line: string): LogEntry | null {
  const match = TEXT_LINE.exec(line.trim());
  if (!match) return null;
  const timestamp = new Date(match[1]!);
  if (Number.isNaN(timestamp.getTime())) return null;
  return {
    timestamp,
    level: match[2] as Level,
    service: match[3]!,
    message: match[4]!,
  };
}

/** Parses a whole log file, skipping blank and malformed lines. */
export function parseLogs(text: string): LogEntry[] {
  const entries: LogEntry[] = [];
  for (const line of text.split("\n")) {
    if (line.trim() === "") continue;
    const entry = parseLine(line);
    if (entry) entries.push(entry);
  }
  return entries;
}

export function countByLevel(entries: LogEntry[]): Map<Level, number> {
  const counts = new Map<Level, number>();
  for (const entry of entries) {
    counts.set(entry.level, (counts.get(entry.level) ?? 0) + 1);
  }
  return counts;
}

export function isLevel(value: string): value is Level {
  return LEVELS.includes(value);
}
