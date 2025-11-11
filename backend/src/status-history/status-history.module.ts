import { Module } from '@nestjs/common';
import { StatusHistoryController } from './status-history.controller';
import { StatusHistoryService } from './status-history.service';
import { StatusHistoryRepositoryMemory } from './repository.memory';

@Module({
  controllers: [StatusHistoryController],
  providers: [
    StatusHistoryService,
    {
      provide: 'IStatusHistoryRepository',
      useClass: StatusHistoryRepositoryMemory,
    },
  ],
  exports: [StatusHistoryService],
})
export class StatusHistoryModule {}
