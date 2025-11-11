import { Module } from '@nestjs/common';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { DocumentRepositoryMemory } from './repository.memory';

@Module({
  controllers: [DocumentsController],
  providers: [
    DocumentsService,
    {
      provide: 'IDocumentRepository',
      useClass: DocumentRepositoryMemory,
    },
  ],
  exports: [DocumentsService],
})
export class DocumentsModule {}
