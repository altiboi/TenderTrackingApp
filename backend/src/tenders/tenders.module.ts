import { Module } from '@nestjs/common';
import { TendersController } from './tenders.controller';
import { TendersService } from './tenders.service';
import { TenderRepositoryMemory } from './repository.memory';
import { StatusHistoryModule } from '../status-history/status-history.module';

@Module({
  imports: [StatusHistoryModule],
  controllers: [TendersController],
  providers: [
    TendersService,
    {
      provide: 'ITenderRepository',
      useClass: TenderRepositoryMemory,
    },
  ],
  exports: [TendersService],
})
export class TendersModule {}
