import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { StatusHistoryService } from './status-history.service';
import { CreateStatusHistoryDto } from './dto/create-status-history.dto';
import { StatusHistory } from './interfaces/status-history.interface';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Controller('tenders/:tenderId')
export class StatusHistoryController {
  constructor(private readonly statusHistoryService: StatusHistoryService) {}

  @Post('status')
  async create(
    @Param('tenderId') tenderId: string,
    @Body() createStatusHistoryDto: CreateStatusHistoryDto,
  ): Promise<ApiResponse<StatusHistory>> {
    // Ensure tenderId matches the route parameter
    createStatusHistoryDto.tenderId = tenderId;
    const result = await this.statusHistoryService.create(
      createStatusHistoryDto,
    );
    return { success: true, data: result };
  }

  @Get('status-history')
  async findByTenderId(
    @Param('tenderId') tenderId: string,
  ): Promise<ApiResponse<StatusHistory[]>> {
    const result = await this.statusHistoryService.findByTenderId(tenderId);
    return { success: true, data: result };
  }
}
