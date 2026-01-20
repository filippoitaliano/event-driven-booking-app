interface LocalBookingModel {
  id: number;
  user: string;
  room: string;
  dateTime: string;
  syncStatus: 'pending' | 'syncing' | 'synced' | 'failed';
  createdAt: string;
}

interface LocalPostBookingModel {
  user: string;
  room: string;
  dateTime: string;
}

export { LocalBookingModel, LocalPostBookingModel };
