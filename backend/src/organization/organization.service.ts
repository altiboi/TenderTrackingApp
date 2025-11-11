import { Injectable, Inject } from '@nestjs/common';
import { IOrganizationRepository } from './repository.interface';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { Organization } from './interfaces/organization.interface';

@Injectable()
export class OrganizationService {
  constructor(
    @Inject('IOrganizationRepository')
    private readonly organizationRepository: IOrganizationRepository,
  ) {}

  async create(dto: CreateOrganizationDto): Promise<Organization> {
    return this.organizationRepository.create(dto);
  }

  async findAll(): Promise<Organization[]> {
    return this.organizationRepository.findAll();
  }

  async findById(id: string): Promise<Organization | null> {
    return this.organizationRepository.findById(id);
  }

  async update(
    id: string,
    dto: UpdateOrganizationDto,
  ): Promise<Organization | null> {
    return this.organizationRepository.update(id, dto);
  }

  async delete(id: string): Promise<boolean> {
    return this.organizationRepository.delete(id);
  }
}
