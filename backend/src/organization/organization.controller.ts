import { Controller, Get, Post, Body } from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { Organization } from './interfaces/organization.interface';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Controller('organizations')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Post()
  async create(
    @Body() createOrganizationDto: CreateOrganizationDto,
  ): Promise<ApiResponse<Organization>> {
    const result = await this.organizationService.create(createOrganizationDto);
    return { success: true, data: result };
  }

  @Get()
  async findAll(): Promise<ApiResponse<Organization[]>> {
    const result = await this.organizationService.findAll();
    return { success: true, data: result };
  }
}
