import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty, Min, Max } from 'class-validator';

export class UpdateMetricsDto {
  @ApiProperty({ example: 78, description: 'Latest user conversation accuracy score' })
  @IsNumber()
  @Min(0)
  @Max(100)
  @IsNotEmpty()
  accuracyScore!: number;

  @ApiProperty({ example: 150, description: 'Total words tracked in vocabulary' })
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  vocabularyCount!: number;

  @ApiProperty({ example: 6, description: 'Total sessions completed' })
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  sessionsCompleted!: number;
}
