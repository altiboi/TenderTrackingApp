import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { OrganizationModule } from '../../organization/organization.module';
import { UsersModule } from '../../users/users.module';
import { TendersModule } from '../../tenders/tenders.module';

@Module({
  imports: [OrganizationModule, UsersModule, TendersModule],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
