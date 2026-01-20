import { BookingDTO } from '../dto/BookingDTO';
import { CreaBookingDTO } from '../ui/pages/creaBooking/CreaBookingDTO';
import { Command, CommandWithoutPayload, DomainEvent, ErrorEvent } from '../../shared/events/EventTypes';

const BOOKING_COMMANDS = {
  LIST: 'booking:cmd:list',
  CREATE: 'booking:cmd:create',
} as const;

const BOOKING_EVENTS = {
  LOCAL_CREATED: 'booking:event:localCreated',
  SYNC_STARTED: 'booking:event:syncStarted',
  SYNC_SUCCESS: 'booking:event:syncSuccess',
  SYNC_ERROR: 'booking:error:sync',
  CREATE_ERROR: 'booking:error:create',
} as const;

type BookingListCommand = CommandWithoutPayload<BookingDTO[]>;
type BookingCreateCommand = Command<CreaBookingDTO, BookingDTO>;
type BookingLocalCreatedEvent = DomainEvent<BookingDTO>;
type BookingSyncStartedEvent = DomainEvent<BookingDTO>;
type BookingSyncSuccessEvent = DomainEvent<BookingDTO>;
type BookingSyncErrorEvent = ErrorEvent<BookingDTO>;
type BookingCreateErrorEvent = ErrorEvent<CreaBookingDTO>;

declare module '../../shared/events/EventBus' {
  interface GlobalEventMap {
    [BOOKING_COMMANDS.LIST]: BookingListCommand;
    [BOOKING_COMMANDS.CREATE]: BookingCreateCommand;
    [BOOKING_EVENTS.LOCAL_CREATED]: BookingLocalCreatedEvent;
    [BOOKING_EVENTS.SYNC_STARTED]: BookingSyncStartedEvent;
    [BOOKING_EVENTS.SYNC_SUCCESS]: BookingSyncSuccessEvent;
    [BOOKING_EVENTS.SYNC_ERROR]: BookingSyncErrorEvent;
    [BOOKING_EVENTS.CREATE_ERROR]: BookingCreateErrorEvent;
  }
}

export {
  BOOKING_COMMANDS,
  BOOKING_EVENTS,
  BookingListCommand,
  BookingCreateCommand,
  BookingLocalCreatedEvent,
  BookingSyncStartedEvent,
  BookingSyncSuccessEvent,
  BookingSyncErrorEvent,
  BookingCreateErrorEvent,
};
