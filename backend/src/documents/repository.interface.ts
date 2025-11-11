import { Document } from './interfaces/document.interface';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';

export interface IDocumentRepository {
  create(dto: CreateDocumentDto): Promise<Document>;
  findByTenderId(tenderId: string): Promise<Document[]>;
  findById(id: string): Promise<Document | null>;
  update(id: string, dto: UpdateDocumentDto): Promise<Document | null>;
  delete(id: string): Promise<boolean>;
}
