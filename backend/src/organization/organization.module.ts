import { Module } from '@nestjs/common';
import { OrganizationController } from './organization.controller';
import { OrganizationService } from './organization.service';
import { OrganizationRepositoryMemory } from './repository.memory';

@Module({
  controllers: [OrganizationController],
  providers: [
    OrganizationService,
    {
      provide: 'IOrganizationRepository',
      useClass: OrganizationRepositoryMemory,
    },
  ],
  exports: [OrganizationService],
})
export class OrganizationModule {}
