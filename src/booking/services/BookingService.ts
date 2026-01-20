import { PostBookingModel, GetSelezioneBookingModel } from '../../repositories/api/models';
import { CreaBookingDTO } from '../ui/pages/creaBooking/CreaBookingDTO';
import { BookingDTO } from '../dto/BookingDTO';
import { postCreateBooking as postRemote, getBookingList as getRemoteList } from '../../repositories/api/endpoints';
import {
  postCreateBooking as postLocal,
  getBookingList as getLocalList,
  updateBooking as updateLocal,
} from '../../repositories/local/endpoints';
import { LocalBookingModel, LocalPostBookingModel } from '../../repositories/local/models';

class BookingService {
  static build(dto: CreaBookingDTO): BookingDTO {
    return {
      id: 0,
      user: String(dto.user ?? ''),
      room: String(dto.room ?? ''),
      dateTime: dto.dateTime ?? new Date().toISOString(),
      syncStatus: 'pending',
    };
  }

  static validate(dto: BookingDTO): void {
    if (!dto.user || dto.user.trim() === '') {
      throw new Error('Invalid user');
    }
    if (!dto.room || dto.room.trim() === '') {
      throw new Error('Invalid room');
    }
    if (!dto.dateTime) {
      throw new Error('Missing dateTime');
    }
  }

  private static mapDtoToApiModel(dto: BookingDTO): PostBookingModel {
    return {
      user: dto.user,
      room: dto.room,
      dateTime: dto.dateTime,
    };
  }

  private static mapDtoToLocalModel(dto: BookingDTO): LocalPostBookingModel {
    return {
      user: dto.user,
      room: dto.room,
      dateTime: dto.dateTime,
    };
  }

  private static mapApiToDto(model: GetSelezioneBookingModel): BookingDTO {
    return {
      ...model,
      syncStatus: 'synced',
    };
  }

  private static mapLocalToDto(model: LocalBookingModel): BookingDTO {
    return {
      id: model.id,
      user: model.user,
      room: model.room,
      dateTime: model.dateTime,
      syncStatus: model.syncStatus,
    };
  }

  static async saveRemote(dto: BookingDTO): Promise<BookingDTO> {
    const model = this.mapDtoToApiModel(dto);
    const result = await postRemote(model);
    return this.mapApiToDto(result);
  }

  static async getAllRemote(): Promise<BookingDTO[]> {
    const list = await getRemoteList();
    return list.map((m) => this.mapApiToDto(m));
  }

  static async saveLocal(dto: BookingDTO): Promise<BookingDTO> {
    const model = this.mapDtoToLocalModel(dto);
    const result = await postLocal(model);
    return this.mapLocalToDto(result);
  }

  static async getAllLocal(): Promise<BookingDTO[]> {
    const list = await getLocalList();
    return list.map((m) => this.mapLocalToDto(m));
  }

  static async updateLocalStatus(
    id: number,
    update: Partial<Pick<BookingDTO, 'id' | 'syncStatus' | 'user' | 'room'>>
  ): Promise<BookingDTO | null> {
    const localUpdate: Partial<LocalBookingModel> & { newId?: number } = {};
    if (update.syncStatus) localUpdate.syncStatus = update.syncStatus;
    if (update.id) localUpdate.newId = update.id;
    if (update.user) localUpdate.user = update.user;
    if (update.room) localUpdate.room = update.room;
    
    const updated = await updateLocal(id, localUpdate);
    return updated ? this.mapLocalToDto(updated) : null;
  }
}

export { BookingService };
