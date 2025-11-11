import { Tender } from './interfaces/tender.interface';
import { CreateTenderDto } from './dto/create-tender.dto';
import { UpdateTenderDto } from './dto/update-tender.dto';

export interface ITenderRepository {
  create(dto: CreateTenderDto): Promise<Tender>;
  findAll(organizationId?: string): Promise<Tender[]>;
  findById(id: string, organizationId?: string): Promise<Tender | null>;
  findByOrganizationId(organizationId: string): Promise<Tender[]>;
  update(
    id: string,
    dto: UpdateTenderDto,
    organizationId?: string,
  ): Promise<Tender | null>;
  delete(id: string, organizationId?: string): Promise<boolean>;
}
