import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';

export class CreateStatusHistoryDto {
  @IsString()
  @IsNotEmpty()
  tenderId: string;

  @IsEnum(['draft', 'submitted', 'under-review', 'awarded', 'rejected'])
  @IsNotEmpty()
  status: 'draft' | 'submitted' | 'under-review' | 'awarded' | 'rejected';

  @IsString()
  @IsOptional()
  comment?: string;

  @IsString()
  @IsNotEmpty()
  changedBy: string;
}
