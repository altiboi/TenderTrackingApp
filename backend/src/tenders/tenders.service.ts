import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ITenderRepository } from './repository.interface';
import { CreateTenderDto } from './dto/create-tender.dto';
import { UpdateTenderDto } from './dto/update-tender.dto';
import { UpdateTenderStatusDto } from './dto/update-tender-status.dto';
import { QueryTendersDto } from './dto/query-tenders.dto';
import { Tender } from './interfaces/tender.interface';
import { StatusHistoryService } from '../status-history/status-history.service';

@Injectable()
export class TendersService {
  constructor(
    @Inject('ITenderRepository')
    private readonly tenderRepository: ITenderRepository,
    private readonly statusHistoryService: StatusHistoryService,
  ) {}

  async create(dto: CreateTenderDto): Promise<Tender> {
    return this.tenderRepository.create(dto);
  }

  async findAll(
    organizationId?: string,
    query?: QueryTendersDto,
  ): Promise<{ items: Tender[]; total: number; page: number }> {
    const allTenders = await this.tenderRepository.findAll(organizationId);

    // Apply filters
    let filtered = allTenders;

    // Filter by status
    if (query?.status) {
      filtered = filtered.filter((t) => t.status === query.status);
    }

    // Filter by search (in title or reference)
    if (query?.search) {
      const searchLower = query.search.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(searchLower) ||
          t.referenceNumber.toLowerCase().includes(searchLower),
      );
    }

    const total = filtered.length;
    const page = query?.page || 1;
    const limit = query?.limit || 10;

    // Apply pagination
    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit);

    return { items, total, page };
  }

  async findById(id: string, organizationId?: string): Promise<Tender | null> {
    return this.tenderRepository.findById(id, organizationId);
  }

  async findByOrganizationId(organizationId: string): Promise<Tender[]> {
    return this.tenderRepository.findByOrganizationId(organizationId);
  }

  async update(
    id: string,
    dto: UpdateTenderDto,
    organizationId?: string,
  ): Promise<Tender | null> {
    return this.tenderRepository.update(id, dto, organizationId);
  }

  async updateStatus(
    id: string,
    dto: UpdateTenderStatusDto,
    organizationId?: string,
  ): Promise<Tender> {
    // Get the tender first
    const tender = await this.tenderRepository.findById(id, organizationId);
    if (!tender) {
      throw new NotFoundException(`Tender with ID ${id} not found`);
    }

    // Update the tender status
    const updated = await this.tenderRepository.update(
      id,
      { status: dto.status },
      organizationId,
    );

    if (!updated) {
      throw new NotFoundException(`Tender with ID ${id} not found`);
    }

    // Create status history entry
    await this.statusHistoryService.create({
      tenderId: id,
      status: dto.status,
      comment: dto.comment,
      changedBy: dto.changedBy,
    });

    return updated;
  }

  async delete(id: string, organizationId?: string): Promise<boolean> {
    return this.tenderRepository.delete(id, organizationId);
  }
}
