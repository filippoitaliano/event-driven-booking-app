interface BookingDTO {
  id: number;
  user: string;
  room: string;
  dateTime: string;
  syncStatus: 'pending' | 'syncing' | 'synced' | 'failed';
}

export { BookingDTO };
