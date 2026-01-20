import { AsyncStorageMock as AsyncStorage } from '../../shared/storage/AsyncStorageMock';
import { LocalBookingModel, LocalPostBookingModel } from './models';

const STORAGE_KEY = 'bookings';

// Helper to generate local ID (negative to distinguish from remote ones)
let localIdCounter = -1;
function generateLocalId(): number {
  return localIdCounter--;
}

// Simulated delay for consistency with API
const delay = (ms = 100) => new Promise((res) => setTimeout(res, ms));

async function getStoredBookings(): Promise<LocalBookingModel[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  return JSON.parse(data) as LocalBookingModel[];
}

async function saveBookings(items: LocalBookingModel[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

async function getBookingList(): Promise<LocalBookingModel[]> {
  await delay();
  return await getStoredBookings();
}

async function postCreateBooking(payload: LocalPostBookingModel): Promise<LocalBookingModel> {
  await delay();
  
  const newItem: LocalBookingModel = {
    id: generateLocalId(),
    user: payload.user,
    room: payload.room,
    dateTime: payload.dateTime,
    syncStatus: 'pending',
    createdAt: new Date().toISOString(),
  };

  const current = await getStoredBookings();
  current.unshift(newItem);
  await saveBookings(current);

  return { ...newItem };
}

async function deleteBooking(id: number): Promise<void> {
  await delay();
  const current = await getStoredBookings();
  const filtered = current.filter((t) => t.id !== id);
  await saveBookings(filtered);
}

async function clearBookings(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}

async function updateBooking(
  id: number,
  update: Partial<LocalBookingModel> & { newId?: number }
): Promise<LocalBookingModel | null> {
  await delay();
  const current = await getStoredBookings();
  const idx = current.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  const existing = current[idx];
  const updated: LocalBookingModel = {
    ...existing,
    ...update,
    id: update.newId ?? existing.id,
  };

  // If the id changes, we replace the entry keeping its position
  current[idx] = updated;
  await saveBookings(current);
  return { ...updated };
}

export {
  getBookingList,
  postCreateBooking,
  deleteBooking,
  clearBookings,
  updateBooking,
};
