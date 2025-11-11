import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UserRepositoryMemory } from './repository.memory';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: 'IUserRepository',
      useClass: UserRepositoryMemory,
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}
