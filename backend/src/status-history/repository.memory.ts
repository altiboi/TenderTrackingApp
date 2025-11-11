import { Injectable } from '@nestjs/common';
import { IStatusHistoryRepository } from './repository.interface';
import { StatusHistory } from './interfaces/status-history.interface';
import { CreateStatusHistoryDto } from './dto/create-status-history.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class StatusHistoryRepositoryMemory implements IStatusHistoryRepository {
  private statusHistories: Map<string, StatusHistory> = new Map();
  private tenderStatusHistories: Map<string, string[]> = new Map();

  async create(dto: CreateStatusHistoryDto): Promise<StatusHistory> {
    const statusHistory: StatusHistory = {
      id: uuidv4(),
      ...dto,
      createdAt: new Date(),
    };
    this.statusHistories.set(statusHistory.id, statusHistory);

    // Index by tenderId for faster lookups
    const tenderHistories = this.tenderStatusHistories.get(dto.tenderId) || [];
    tenderHistories.push(statusHistory.id);
    this.tenderStatusHistories.set(dto.tenderId, tenderHistories);

    return statusHistory;
  }

  async findByTenderId(tenderId: string): Promise<StatusHistory[]> {
    const historyIds = this.tenderStatusHistories.get(tenderId) || [];
    return historyIds
      .map((id) => this.statusHistories.get(id))
      .filter((history) => history !== undefined) as StatusHistory[];
  }

  async findById(id: string): Promise<StatusHistory | null> {
    return this.statusHistories.get(id) || null;
  }
}
