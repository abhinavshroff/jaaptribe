import * as SQLite from 'expo-sqlite';
import { Session } from '../types/models';

const db = SQLite.openDatabaseSync('jaaptribe.db');

export function initDb(): void {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      started_at TEXT NOT NULL,
      ended_at TEXT NOT NULL,
      reference TEXT NOT NULL,
      mantra_id TEXT,
      target_count INTEGER,
      target_duration_sec INTEGER,
      final_count INTEGER NOT NULL,
      final_duration_sec INTEGER NOT NULL,
      stop_reason TEXT NOT NULL
    );
  `);
}

export function saveSession(session: Omit<Session, 'id'>): void {
  db.runSync(
    `INSERT INTO sessions (
      started_at, ended_at, reference, mantra_id, target_count, target_duration_sec,
      final_count, final_duration_sec, stop_reason
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      session.startedAt,
      session.endedAt,
      session.reference,
      session.mantraId ?? null,
      session.targetCount ?? null,
      session.targetDurationSec ?? null,
      session.finalCount,
      session.finalDurationSec,
      session.stopReason
    ]
  );
}

export function getTodayTotalCount(localDateISO: string): number {
  const row = db.getFirstSync<{ total: number }>(
    `SELECT COALESCE(SUM(final_count), 0) as total FROM sessions WHERE date(started_at) = date(?)`,
    [localDateISO]
  );
  return row?.total ?? 0;
}
