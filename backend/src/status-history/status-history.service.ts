import { Injectable, Inject } from '@nestjs/common';
import { IStatusHistoryRepository } from './repository.interface';
import { CreateStatusHistoryDto } from './dto/create-status-history.dto';
import { StatusHistory } from './interfaces/status-history.interface';

@Injectable()
export class StatusHistoryService {
  constructor(
    @Inject('IStatusHistoryRepository')
    private readonly statusHistoryRepository: IStatusHistoryRepository,
  ) {}

  async create(dto: CreateStatusHistoryDto): Promise<StatusHistory> {
    return this.statusHistoryRepository.create(dto);
  }

  async findByTenderId(tenderId: string): Promise<StatusHistory[]> {
    return this.statusHistoryRepository.findByTenderId(tenderId);
  }

  async findById(id: string): Promise<StatusHistory | null> {
    return this.statusHistoryRepository.findById(id);
  }
}
