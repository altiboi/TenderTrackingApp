import { Injectable } from '@nestjs/common';
import { IOrganizationRepository } from './repository.interface';
import { Organization } from './interfaces/organization.interface';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OrganizationRepositoryMemory implements IOrganizationRepository {
  private organizations: Map<string, Organization> = new Map();

  async create(dto: CreateOrganizationDto): Promise<Organization> {
    const organization: Organization = {
      id: uuidv4(),
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.organizations.set(organization.id, organization);
    return organization;
  }

  async findAll(): Promise<Organization[]> {
    return Array.from(this.organizations.values());
  }

  async findById(id: string): Promise<Organization | null> {
    return this.organizations.get(id) || null;
  }

  async update(
    id: string,
    dto: UpdateOrganizationDto,
  ): Promise<Organization | null> {
    const organization = this.organizations.get(id);
    if (!organization) {
      return null;
    }

    const updated: Organization = {
      ...organization,
      ...dto,
      updatedAt: new Date(),
    };
    this.organizations.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.organizations.delete(id);
  }
}
