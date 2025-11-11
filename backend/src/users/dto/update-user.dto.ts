import { IsString, IsEmail, IsEnum, IsOptional } from 'class-validator';

export class UpdateUserDto {
  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  password?: string;

  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsEnum(['admin', 'bid-manager', 'viewer'])
  @IsOptional()
  role?: 'admin' | 'bid-manager' | 'viewer';

  @IsString()
  @IsOptional()
  organizationId?: string;
}
