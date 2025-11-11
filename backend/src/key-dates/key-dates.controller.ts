import { Controller, Get, Put, Param, Body } from '@nestjs/common';
import { KeyDatesService } from './key-dates.service';
import { UpdateKeyDatesDto } from './dto/update-key-dates.dto';
import { KeyDates } from './interfaces/key-dates.interface';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Controller('tenders/:tenderId/key-dates')
export class KeyDatesController {
  constructor(private readonly keyDatesService: KeyDatesService) {}

  @Get()
  async findByTenderId(
    @Param('tenderId') tenderId: string,
  ): Promise<ApiResponse<KeyDates | null>> {
    const result = await this.keyDatesService.findByTenderId(tenderId);
    return { success: true, data: result };
  }

  @Put()
  async update(
    @Param('tenderId') tenderId: string,
    @Body() updateKeyDatesDto: UpdateKeyDatesDto,
  ): Promise<ApiResponse<KeyDates | null>> {
    const result = await this.keyDatesService.update(
      tenderId,
      updateKeyDatesDto,
    );
    return { success: true, data: result };
  }
}
