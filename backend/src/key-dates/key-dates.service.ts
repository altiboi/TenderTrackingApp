import { Injectable, Inject } from '@nestjs/common';
import { IKeyDatesRepository } from './repository.interface';
import { CreateKeyDatesDto } from './dto/create-key-dates.dto';
import { UpdateKeyDatesDto } from './dto/update-key-dates.dto';
import { KeyDates } from './interfaces/key-dates.interface';

@Injectable()
export class KeyDatesService {
  constructor(
    @Inject('IKeyDatesRepository')
    private readonly keyDatesRepository: IKeyDatesRepository,
  ) {}

  async create(dto: CreateKeyDatesDto): Promise<KeyDates> {
    return this.keyDatesRepository.create(dto);
  }

  async findByTenderId(tenderId: string): Promise<KeyDates | null> {
    return this.keyDatesRepository.findByTenderId(tenderId);
  }

  async update(
    tenderId: string,
    dto: UpdateKeyDatesDto,
  ): Promise<KeyDates | null> {
    return this.keyDatesRepository.update(tenderId, dto);
  }

  async delete(tenderId: string): Promise<boolean> {
    return this.keyDatesRepository.delete(tenderId);
  }
}
