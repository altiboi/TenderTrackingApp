import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateKeyDatesDto {
  @IsString()
  @IsNotEmpty()
  tenderId: string;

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
