import { Injectable, Inject } from '@nestjs/common';
import { IDocumentRepository } from './repository.interface';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { Document } from './interfaces/document.interface';

@Injectable()
export class DocumentsService {
  constructor(
    @Inject('IDocumentRepository')
    private readonly documentRepository: IDocumentRepository,
  ) {}

  async create(dto: CreateDocumentDto): Promise<Document> {
    return this.documentRepository.create(dto);
  }

  async findByTenderId(tenderId: string): Promise<Document[]> {
    return this.documentRepository.findByTenderId(tenderId);
  }

  async findById(id: string): Promise<Document | null> {
    return this.documentRepository.findById(id);
  }

  async update(id: string, dto: UpdateDocumentDto): Promise<Document | null> {
    return this.documentRepository.update(id, dto);
  }

  async delete(id: string): Promise<boolean> {
    return this.documentRepository.delete(id);
  }
}
