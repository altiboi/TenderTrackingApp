import { Injectable } from '@nestjs/common';
import { ITenderRepository } from './repository.interface';
import { Tender } from './interfaces/tender.interface';
import { CreateTenderDto } from './dto/create-tender.dto';
import { UpdateTenderDto } from './dto/update-tender.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TenderRepositoryMemory implements ITenderRepository {
  private tenders: Map<string, Tender> = new Map();

  async create(dto: CreateTenderDto): Promise<Tender> {
    const tender: Tender = {
      id: uuidv4(),
      ...dto,
      status: dto.status || 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tenders.set(tender.id, tender);
    return tender;
  }

  async findAll(organizationId?: string): Promise<Tender[]> {
    const allTenders = Array.from(this.tenders.values());
    if (organizationId) {
      return allTenders.filter(
        (tender) => tender.organizationId === organizationId,
      );
    }
    return allTenders;
  }

  async findById(id: string, organizationId?: string): Promise<Tender | null> {
    const tender = this.tenders.get(id) || null;
    if (tender && organizationId && tender.organizationId !== organizationId) {
      return null;
    }
    return tender;
  }

  async findByOrganizationId(organizationId: string): Promise<Tender[]> {
    const tenders = Array.from(this.tenders.values());
    return tenders.filter((tender) => tender.organizationId === organizationId);
  }

  async update(
    id: string,
    dto: UpdateTenderDto,
    organizationId?: string,
  ): Promise<Tender | null> {
    const tender = this.tenders.get(id);
    if (!tender) {
      return null;
    }

    if (organizationId && tender.organizationId !== organizationId) {
      return null;
    }

    const updated: Tender = {
      ...tender,
      ...dto,
      updatedAt: new Date(),
    };
    this.tenders.set(id, updated);
    return updated;
  }

  async delete(id: string, organizationId?: string): Promise<boolean> {
    const tender = this.tenders.get(id);
    if (!tender) {
      return false;
    }

    if (organizationId && tender.organizationId !== organizationId) {
      return false;
    }

    return this.tenders.delete(id);
  }
}
