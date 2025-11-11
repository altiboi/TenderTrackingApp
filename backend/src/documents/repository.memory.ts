import { Injectable } from '@nestjs/common';
import { IDocumentRepository } from './repository.interface';
import { Document } from './interfaces/document.interface';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class DocumentRepositoryMemory implements IDocumentRepository {
  private documents: Map<string, Document> = new Map();

  async create(dto: CreateDocumentDto): Promise<Document> {
    const document: Document = {
      id: uuidv4(),
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.documents.set(document.id, document);
    return document;
  }

  async findByTenderId(tenderId: string): Promise<Document[]> {
    const documents = Array.from(this.documents.values());
    return documents.filter((doc) => doc.tenderId === tenderId);
  }

  async findById(id: string): Promise<Document | null> {
    return this.documents.get(id) || null;
  }

  async update(id: string, dto: UpdateDocumentDto): Promise<Document | null> {
    const document = this.documents.get(id);
    if (!document) {
      return null;
    }

    const updated: Document = {
      ...document,
      ...dto,
      updatedAt: new Date(),
    };
    this.documents.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.documents.delete(id);
  }
}
