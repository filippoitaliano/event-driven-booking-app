import { EventBus } from '../../shared/events/EventBus';
import {
  BOOKING_COMMANDS,
  BOOKING_EVENTS,
  BookingListCommand,
  BookingCreateCommand,
} from '../events/BookingEvents';
import { BookingService } from '../services/BookingService';

const onListRequested = async (command: BookingListCommand): Promise<void> => {
  try {
    const result = await BookingService.getAllRemote();
    command.onSuccess?.(result);
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    command.onError?.(error);
  }
};

const onCreateRequested = async (command: BookingCreateCommand): Promise<void> => {
  const inputDto = command.payload;

  try {
    const dto = BookingService.build(inputDto);
    BookingService.validate(dto);

    const localDto = await BookingService.saveLocal(dto);

    EventBus.emitAsync(BOOKING_EVENTS.LOCAL_CREATED, { payload: localDto });
    command.onSuccess?.(localDto);

    EventBus.emitAsync(BOOKING_EVENTS.SYNC_STARTED, { payload: localDto });

    try {
      const remoteDto = await BookingService.saveRemote(dto);
      const syncedDto = await BookingService.updateLocalStatus(localDto.id, {
        syncStatus: 'synced',
        id: remoteDto.id,
        user: remoteDto.user,
        room: remoteDto.room,
      });

      EventBus.emitAsync(BOOKING_EVENTS.SYNC_SUCCESS, {
        payload: syncedDto ?? remoteDto,
      });
    } catch (syncErr) {
      const error = syncErr instanceof Error ? syncErr : new Error(String(syncErr));
      const failedDto = await BookingService.updateLocalStatus(localDto.id, { syncStatus: 'failed' });

      EventBus.emitAsync(BOOKING_EVENTS.SYNC_ERROR, {
        payload: failedDto ?? { ...localDto, syncStatus: 'failed' },
        error,
      });
    }
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    EventBus.emitAsync(BOOKING_EVENTS.CREATE_ERROR, { payload: inputDto, error });
    command.onError?.(error);
  }
};

const registerBookingHandlers = (): void => {
  EventBus.on(BOOKING_COMMANDS.LIST, onListRequested);
  EventBus.on(BOOKING_COMMANDS.CREATE, onCreateRequested);
};

export { registerBookingHandlers };
