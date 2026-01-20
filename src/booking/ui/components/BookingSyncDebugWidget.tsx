import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EventBus } from '../../../shared/events/EventBus';
import { BOOKING_EVENTS } from '../../events/BookingEvents';
import { BookingService } from '../../services/BookingService';
import { BookingDTO } from '../../dto/BookingDTO';

interface Counters {
  pending: number;
  syncing: number;
  failed: number;
  synced: number;
}

const recomputeCounters = (list: BookingDTO[]): Counters => {
  const counters: Counters = { pending: 0, syncing: 0, failed: 0, synced: 0 };
  list.forEach((t) => {
    switch (t.syncStatus) {
      case 'pending':
        counters.pending += 1;
        break;
      case 'syncing':
        counters.syncing += 1;
        break;
      case 'failed':
        counters.failed += 1;
        break;
      default:
        counters.synced += 1;
        break;
    }
  });
  return counters;
};

const BookingSyncDebugWidget = () => {
  const [counters, setCounters] = useState<Counters>({ pending: 0, syncing: 0, failed: 0, synced: 0 });

  const refreshFromLocal = useCallback(async () => {
    const list = await BookingService.getAllLocal();
    setCounters(recomputeCounters(list));
  }, []);

  useEffect(() => {
    refreshFromLocal();

    const unsubLocal = EventBus.on(BOOKING_EVENTS.LOCAL_CREATED, refreshFromLocal);
    const unsubStart = EventBus.on(BOOKING_EVENTS.SYNC_STARTED, refreshFromLocal);
    const unsubSuccess = EventBus.on(BOOKING_EVENTS.SYNC_SUCCESS, refreshFromLocal);
    const unsubError = EventBus.on(BOOKING_EVENTS.SYNC_ERROR, refreshFromLocal);

    return () => {
      unsubLocal();
      unsubStart();
      unsubSuccess();
      unsubError();
    };
  }, [refreshFromLocal]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking Sync (debug)</Text>
      <Text>Pending: {counters.pending}</Text>
      <Text>Syncing: {counters.syncing}</Text>
      <Text>Failed: {counters.failed}</Text>
      <Text>Synced: {counters.synced}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    width: '90%',
    alignSelf: 'center',
    marginVertical: 12,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 6,
  },
});

export { BookingSyncDebugWidget };
