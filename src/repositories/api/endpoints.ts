import { GetSelezioneBookingModel, PostBookingModel as PostCreateBookingModel } from './models';

// Small helper to simulate network latency
const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms));

// In-memory mock database
const mockBookings: GetSelezioneBookingModel[] = [
  {
    id: 1,
    user: 'john.doe',
    room: 'Meeting Room A',
    dateTime: new Date().toISOString(),
  },
  {
    id: 2,
    user: 'jane.smith',
    room: 'Meeting Room B',
    dateTime: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
];

let nextId = 3;

async function getBookingList(): Promise<GetSelezioneBookingModel[]> {
  await delay();
  return mockBookings.map((s) => ({ ...s }));
}

async function postCreateBooking(payload: PostCreateBookingModel): Promise<GetSelezioneBookingModel> {
  await delay();
  const newItem: GetSelezioneBookingModel = {
    id: nextId++,
    user: payload.user,
    room: payload.room,
    dateTime: payload.dateTime,
  };
  mockBookings.unshift(newItem);
  return { ...newItem };
}

export { getBookingList, postCreateBooking };
