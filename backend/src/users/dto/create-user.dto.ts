import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsEnum,
  IsOptional,
} from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEnum(['admin', 'bid-manager', 'viewer'])
  @IsNotEmpty()
  role: 'admin' | 'bid-manager' | 'viewer';

  @IsString()
  @IsOptional()
  organizationId?: string;
}
