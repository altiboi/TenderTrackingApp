import { KeyDates } from './interfaces/key-dates.interface';
import { CreateKeyDatesDto } from './dto/create-key-dates.dto';
import { UpdateKeyDatesDto } from './dto/update-key-dates.dto';

export interface IKeyDatesRepository {
  create(dto: CreateKeyDatesDto): Promise<KeyDates>;
  findByTenderId(tenderId: string): Promise<KeyDates | null>;
  update(tenderId: string, dto: UpdateKeyDatesDto): Promise<KeyDates | null>;
  delete(tenderId: string): Promise<boolean>;
}
