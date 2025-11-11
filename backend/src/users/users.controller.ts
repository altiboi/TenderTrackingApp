import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './interfaces/user.interface';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(
    @Body() createUserDto: CreateUserDto,
  ): Promise<ApiResponse<User>> {
    const result = await this.usersService.create(createUserDto);
    return { success: true, data: result };
  }

  @Get()
  async findAll(): Promise<ApiResponse<User[]>> {
    const result = await this.usersService.findAll();
    return { success: true, data: result };
  }
}
