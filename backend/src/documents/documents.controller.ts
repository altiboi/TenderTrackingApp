import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { Document } from './interfaces/document.interface';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Controller('tenders/:tenderId/documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  async create(
    @Param('tenderId') tenderId: string,
    @Body() createDocumentDto: CreateDocumentDto,
  ): Promise<ApiResponse<Document>> {
    // Ensure tenderId matches the route parameter
    createDocumentDto.tenderId = tenderId;
    const result = await this.documentsService.create(createDocumentDto);
    return { success: true, data: result };
  }

  @Get()
  async findByTenderId(
    @Param('tenderId') tenderId: string,
  ): Promise<ApiResponse<Document[]>> {
    const result = await this.documentsService.findByTenderId(tenderId);
    return { success: true, data: result };
  }
}
