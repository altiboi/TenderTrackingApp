import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { TendersService } from './tenders.service';
import { CreateTenderDto } from './dto/create-tender.dto';
import { UpdateTenderDto } from './dto/update-tender.dto';
import { UpdateTenderStatusDto } from './dto/update-tender-status.dto';
import { QueryTendersDto } from './dto/query-tenders.dto';
import { Tender } from './interfaces/tender.interface';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ApiResponse as ApiResponseInterface } from '../common/interfaces/api-response.interface';

@ApiTags('Tenders')
@ApiBearerAuth('JWT-auth')
@Controller('tenders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TendersController {
  constructor(private readonly tendersService: TendersService) {}

  @Post()
  @Roles('bid-manager', 'admin')
  @ApiOperation({ summary: 'Create a new tender' })
  @ApiResponse({ status: 201, description: 'Tender created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async create(
    @Body() createTenderDto: CreateTenderDto,
  ): Promise<ApiResponseInterface<Tender>> {
    const result = await this.tendersService.create(createTenderDto);
    return { success: true, data: result };
  }

  @Get()
  @Roles('viewer', 'bid-manager', 'admin')
  @ApiOperation({ summary: "Get all tenders for the user's organization" })
  @ApiResponse({ status: 200, description: 'Tenders retrieved successfully' })
  async findAll(
    @CurrentUser() user: any,
    @Query() query: QueryTendersDto,
  ): Promise<
    ApiResponseInterface<{ items: Tender[]; total: number; page: number }>
  > {
    const result = await this.tendersService.findAll(
      user.organizationId,
      query,
    );
    return { success: true, data: result };
  }

  @Get(':id')
  @Roles('viewer', 'bid-manager', 'admin')
  @ApiOperation({ summary: 'Get a tender by ID' })
  @ApiResponse({ status: 200, description: 'Tender retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Tender not found' })
  async findById(
    @Param('id') id: string,
    @CurrentUser() user: any,
  ): Promise<ApiResponseInterface<Tender | null>> {
    const result = await this.tendersService.findById(id, user.organizationId);
    return { success: true, data: result };
  }

  @Put(':id')
  @Roles('bid-manager', 'admin')
  @ApiOperation({ summary: 'Update a tender' })
  @ApiResponse({ status: 200, description: 'Tender updated successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Tender not found' })
  async update(
    @Param('id') id: string,
    @Body() updateTenderDto: UpdateTenderDto,
    @CurrentUser() user: any,
  ): Promise<ApiResponseInterface<Tender | null>> {
    const result = await this.tendersService.update(
      id,
      updateTenderDto,
      user.organizationId,
    );
    return { success: true, data: result };
  }

  @Post(':id/status')
  @Roles('bid-manager', 'admin')
  @ApiOperation({ summary: 'Update tender status and create history entry' })
  @ApiResponse({
    status: 200,
    description: 'Status updated and history entry created',
  })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Tender not found' })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateTenderStatusDto,
    @CurrentUser() user: any,
  ): Promise<ApiResponseInterface<Tender>> {
    updateStatusDto.changedBy = user.userId;
    const result = await this.tendersService.updateStatus(
      id,
      updateStatusDto,
      user.organizationId,
    );
    return { success: true, data: result };
  }
}
