import { Injectable } from '@nestjs/common';
import { IKeyDatesRepository } from './repository.interface';
import { KeyDates } from './interfaces/key-dates.interface';
import { CreateKeyDatesDto } from './dto/create-key-dates.dto';
import { UpdateKeyDatesDto } from './dto/update-key-dates.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class KeyDatesRepositoryMemory implements IKeyDatesRepository {
  private keyDates: Map<string, KeyDates> = new Map();

  async create(dto: CreateKeyDatesDto): Promise<KeyDates> {
    const keyDates: KeyDates = {
      id: uuidv4(),
      ...dto,
      submissionDeadline: dto.submissionDeadline
        ? new Date(dto.submissionDeadline)
        : undefined,
      clarificationDeadline: dto.clarificationDeadline
        ? new Date(dto.clarificationDeadline)
        : undefined,
      evaluationDate: dto.evaluationDate
        ? new Date(dto.evaluationDate)
        : undefined,
      awardDate: dto.awardDate ? new Date(dto.awardDate) : undefined,
      contractStartDate: dto.contractStartDate
        ? new Date(dto.contractStartDate)
        : undefined,
      contractEndDate: dto.contractEndDate
        ? new Date(dto.contractEndDate)
        : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.keyDates.set(keyDates.tenderId, keyDates);
    return keyDates;
  }

  async findByTenderId(tenderId: string): Promise<KeyDates | null> {
    return this.keyDates.get(tenderId) || null;
  }

  async update(
    tenderId: string,
    dto: UpdateKeyDatesDto,
  ): Promise<KeyDates | null> {
    const keyDates = this.keyDates.get(tenderId);
    if (!keyDates) {
      return null;
    }

    const updated: KeyDates = {
      ...keyDates,
      ...dto,
      submissionDeadline: dto.submissionDeadline
        ? new Date(dto.submissionDeadline)
        : keyDates.submissionDeadline,
      clarificationDeadline: dto.clarificationDeadline
        ? new Date(dto.clarificationDeadline)
        : keyDates.clarificationDeadline,
      evaluationDate: dto.evaluationDate
        ? new Date(dto.evaluationDate)
        : keyDates.evaluationDate,
      awardDate: dto.awardDate ? new Date(dto.awardDate) : keyDates.awardDate,
      contractStartDate: dto.contractStartDate
        ? new Date(dto.contractStartDate)
        : keyDates.contractStartDate,
      contractEndDate: dto.contractEndDate
        ? new Date(dto.contractEndDate)
        : keyDates.contractEndDate,
      updatedAt: new Date(),
    };
    this.keyDates.set(tenderId, updated);
    return updated;
  }

  async delete(tenderId: string): Promise<boolean> {
    return this.keyDates.delete(tenderId);
  }
}
