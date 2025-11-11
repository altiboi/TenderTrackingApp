import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTenderStatusDto {
  @ApiProperty({
    enum: ['draft', 'submitted', 'under-review', 'awarded', 'rejected'],
    example: 'submitted',
  })
  @IsEnum(['draft', 'submitted', 'under-review', 'awarded', 'rejected'])
  @IsNotEmpty()
  status: 'draft' | 'submitted' | 'under-review' | 'awarded' | 'rejected';

  @ApiProperty({
    example: 'Updated tender status to submitted',
    required: false,
  })
  @IsString()
  @IsOptional()
  comment?: string;

  @IsString()
  @IsNotEmpty()
  changedBy: string;
}
