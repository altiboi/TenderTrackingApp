import { IsString, IsEnum, IsOptional } from 'class-validator';

export class UpdateTenderDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  referenceNumber?: string;

  @IsEnum(['draft', 'submitted', 'under-review', 'awarded', 'rejected'])
  @IsOptional()
  status?: 'draft' | 'submitted' | 'under-review' | 'awarded' | 'rejected';

  @IsString()
  @IsOptional()
  organizationId?: string;
}
