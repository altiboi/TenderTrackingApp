import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';

export class CreateTenderDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  referenceNumber: string;

  @IsEnum(['draft', 'submitted', 'under-review', 'awarded', 'rejected'])
  @IsOptional()
  status?: 'draft' | 'submitted' | 'under-review' | 'awarded' | 'rejected';

  @IsString()
  @IsNotEmpty()
  organizationId: string;

  @IsString()
  @IsNotEmpty()
  createdBy: string;
}
