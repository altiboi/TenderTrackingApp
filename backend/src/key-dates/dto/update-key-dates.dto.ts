import { IsOptional, IsDateString } from 'class-validator';

export class UpdateKeyDatesDto {
  @IsDateString()
  @IsOptional()
  submissionDeadline?: Date;

  @IsDateString()
  @IsOptional()
  clarificationDeadline?: Date;

  @IsDateString()
  @IsOptional()
  evaluationDate?: Date;

  @IsDateString()
  @IsOptional()
  awardDate?: Date;

  @IsDateString()
  @IsOptional()
  contractStartDate?: Date;

  @IsDateString()
  @IsOptional()
  contractEndDate?: Date;
}
