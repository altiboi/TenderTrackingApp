import { Organization } from './interfaces/organization.interface';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';

export interface IOrganizationRepository {
  create(dto: CreateOrganizationDto): Promise<Organization>;
  findAll(): Promise<Organization[]>;
  findById(id: string): Promise<Organization | null>;
  update(id: string, dto: UpdateOrganizationDto): Promise<Organization | null>;
  delete(id: string): Promise<boolean>;
}
