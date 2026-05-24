import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { SessionControls } from './components/SessionControls';
import { initDb, saveSession, getTodayTotalCount } from './db/sqlite';
import { getDailySuggestions } from './services/suggestionService';
import { SessionConfig } from './types/models';

const defaultConfig: SessionConfig = {
  stopRule: 'first_reached',
  completionCue: 'om_tat_sat',
  reference: 'morning',
  targetCount: 108,
  targetDurationSec: undefined
};

export default function App() {
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);
  const [startedAt, setStartedAt] = useState<Date | null>(null);
  const [todayTotal, setTodayTotal] = useState(0);

  useEffect(() => {
    initDb();
    setTodayTotal(getTodayTotalCount(new Date().toISOString()));
  }, []);

  const suggestions = useMemo(() => getDailySuggestions(), []);

  const start = () => {
    setRunning(true);
    setCount(0);
    setStartedAt(new Date());
  };

  const stop = () => {
    if (!startedAt) return;
    const endedAt = new Date();
    saveSession({
      startedAt: startedAt.toISOString(),
      endedAt: endedAt.toISOString(),
      reference: defaultConfig.reference,
      mantraId: suggestions.weekday?.id,
      targetCount: defaultConfig.targetCount,
      targetDurationSec: defaultConfig.targetDurationSec,
      finalCount: count,
      finalDurationSec: Math.floor((endedAt.getTime() - startedAt.getTime()) / 1000),
      stopReason: 'manual'
    });
    setRunning(false);
    setTodayTotal(getTodayTotalCount(new Date().toISOString()));
  };

  useEffect(() => {
    if (!running || !defaultConfig.targetCount) return;
    if (count >= defaultConfig.targetCount) {
      stop();
    }
  }, [count, running]);

  return (
    <SafeAreaView style={styles.root}>
      <Text style={styles.title}>JaapTribe</Text>
      <Text style={styles.subtitle}>Daily Jaap Counter (React Native + TypeScript + SQLite)</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today&apos;s Recommendation</Text>
        <Text style={styles.mantra}>{suggestions.weekday?.transliteration ?? 'No weekday mantra found'}</Text>
        <Text style={styles.meaning}>{suggestions.weekday?.meaningShort}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Universal Suggestions</Text>
        {suggestions.universal.map((m) => (
          <Text key={m.id} style={styles.listItem}>• {m.transliteration}</Text>
        ))}
      </View>

      <View style={styles.metrics}>
        <Text style={styles.count}>Session Count: {count}</Text>
        <Text style={styles.total}>Today Total: {todayTotal}</Text>
      </View>

      <SessionControls running={running} onStart={start} onStop={stop} onInc={() => setCount((v) => v + 1)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 20, gap: 16, backgroundColor: '#F8FAFC' },
  title: { fontSize: 30, fontWeight: '700' },
  subtitle: { color: '#334155' },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 12, gap: 6 },
  cardTitle: { fontSize: 16, fontWeight: '700' },
  mantra: { fontSize: 20, fontWeight: '600' },
  meaning: { color: '#475569' },
  listItem: { fontSize: 15 },
  metrics: { gap: 6 },
  count: { fontSize: 24, fontWeight: '700' },
  total: { fontSize: 18, fontWeight: '600' }
});
