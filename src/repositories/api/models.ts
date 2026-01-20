interface GetSelezioneBookingModel {
  id: number;
  user: string;
  room: string;
  dateTime: string;
}

interface PostBookingModel {
  user: string;
  room: string;
  dateTime: string;
}

export { GetSelezioneBookingModel, PostBookingModel };