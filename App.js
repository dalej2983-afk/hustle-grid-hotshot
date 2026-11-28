import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';

export default function App() {
  const [loadsCompleted, setLoadsCompleted] = useState(0);
  const [payout, setPayout] = useState(0);

  const handleDispatchLoad = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoadsCompleted((prev) => prev + 1);
    setPayout((prev) => prev + 850);
  };

  const handleReset = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoadsCompleted(0);
    setPayout(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <Text style={styles.badge}>HOTSHOT DISPATCH</Text>
        <Text style={styles.title}>Hustle Grid: Hotshot</Text>
        <Text style={styles.subtitle}>Linehaul & Hotshot Grid Ready</Text>

        <View style={styles.card}>
          <Text style={styles.label}>LOADS BOOKED</Text>
          <Text style={styles.value}>{loadsCompleted}</Text>
          <Text style={styles.label}>GROSS REVENUE</Text>
          <Text style={styles.money}>${payout.toLocaleString()}</Text>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={handleDispatchLoad}>
          <Text style={styles.primaryBtnText}>DISPATCH LOAD (+$850)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={handleReset}>
          <Text style={styles.secondaryBtnText}>RESET SHIFT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  badge: {
    color: '#f59e0b',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    color: '#f8fafc',
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 15,
    marginTop: 6,
    marginBottom: 28,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  label: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  value: {
    color: '#f8fafc',
    fontSize: 36,
    fontWeight: '800',
    marginTop: 4,
    marginBottom: 16,
  },
  money: {
    color: '#22c55e',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 4,
  },
  primaryBtn: {
    width: '100%',
    backgroundColor: '#f59e0b',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  secondaryBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  secondaryBtnText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
