import { StatusHistory } from './interfaces/status-history.interface';
import { CreateStatusHistoryDto } from './dto/create-status-history.dto';

export interface IStatusHistoryRepository {
  create(dto: CreateStatusHistoryDto): Promise<StatusHistory>;
  findByTenderId(tenderId: string): Promise<StatusHistory[]>;
  findById(id: string): Promise<StatusHistory | null>;
}
