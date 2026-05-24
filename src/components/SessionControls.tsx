import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

interface Props {
  running: boolean;
  onStart: () => void;
  onStop: () => void;
  onInc: () => void;
}

export function SessionControls({ running, onStart, onStop, onInc }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{running ? 'Listening...' : 'Ready'}</Text>
      <View style={styles.row}>
        {!running ? <Button title="Start" onPress={onStart} /> : <Button title="Stop" onPress={onStop} color="#B91C1C" />}
        <Button title="+1 (manual)" onPress={onInc} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  label: { fontSize: 16, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 12 }
});
