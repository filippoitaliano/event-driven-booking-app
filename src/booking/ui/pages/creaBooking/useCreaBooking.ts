import { useCallback, useEffect, useState } from 'react';
import { BookingDTO } from '../../../dto/BookingDTO';
import { CreaBookingDTO } from './CreaBookingDTO';
import { EventBus } from '../../../../shared/events/EventBus';
import {
  BOOKING_COMMANDS,
  BOOKING_EVENTS,
  BookingListCommand,
  BookingCreateCommand,
} from '../../../events/BookingEvents';

interface UseCreaBookingReturn {
  items: BookingDTO[];
  loading: boolean;
  error: string | null;
  creating: boolean;
  createBooking: (dto: CreaBookingDTO) => void;
  refresh: () => void;
}

const useCreaBooking = (): UseCreaBookingReturn => {
  const [items, setItems] = useState<BookingDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const refresh = useCallback(() => {
    setLoading(true);
    setError(null);

    const command: BookingListCommand = {
      onSuccess: (lista) => {
        setItems(lista);
        setLoading(false);
      },
      onError: (err) => {
        setError(err.message);
        setLoading(false);
      },
    };

    EventBus.emit(BOOKING_COMMANDS.LIST, command);
  }, []);

  const createBooking = useCallback((dto: CreaBookingDTO) => {
    setCreating(true);
    setError(null);

    const command: BookingCreateCommand = {
      payload: dto,
      onSuccess: (created) => {
        setItems((prev) => [created, ...prev]);
        setCreating(false);
      },
      onError: (err) => {
        setError(err.message);
        setCreating(false);
      },
    };

    EventBus.emit(BOOKING_COMMANDS.CREATE, command);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const unsubSyncStart = EventBus.on(BOOKING_EVENTS.SYNC_STARTED, ({ payload }) => {
      setItems((prev) =>
        prev.map((t) => (t.id === payload.id ? { ...t, syncStatus: 'syncing' } : t))
      );
    });

    const unsubSyncSuccess = EventBus.on(BOOKING_EVENTS.SYNC_SUCCESS, ({ payload }) => {
      setItems((prev) =>
        prev.map((t) =>
          t.id === payload.id || (t.syncStatus === 'pending' && payload.syncStatus === 'synced')
            ? payload
            : t
        )
      );
    });

    const unsubSyncError = EventBus.on(BOOKING_EVENTS.SYNC_ERROR, ({ payload }) => {
      setItems((prev) =>
        prev.map((t) => (t.id === payload.id ? { ...t, syncStatus: 'failed' } : t))
      );
    });

    return () => {
      unsubSyncStart();
      unsubSyncSuccess();
      unsubSyncError();
    };
  }, []);

  return { items, loading, error, creating, createBooking, refresh };
};

export { useCreaBooking };
