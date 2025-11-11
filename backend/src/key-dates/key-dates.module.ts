import { Module } from '@nestjs/common';
import { KeyDatesController } from './key-dates.controller';
import { KeyDatesService } from './key-dates.service';
import { KeyDatesRepositoryMemory } from './repository.memory';

@Module({
  controllers: [KeyDatesController],
  providers: [
    KeyDatesService,
    {
      provide: 'IKeyDatesRepository',
      useClass: KeyDatesRepositoryMemory,
    },
  ],
  exports: [KeyDatesService],
})
export class KeyDatesModule {}
