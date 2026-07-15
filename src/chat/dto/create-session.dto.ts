import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateSessionDto {
  @ApiProperty({ example: 'Spanish', description: 'Target practice language' })
  @IsString()
  @IsNotEmpty()
  language!: string;

  @ApiProperty({ example: 'Ordering coffee at a cafe', description: 'The scenario topic' })
  @IsString()
  @IsNotEmpty()
  topic!: string;
}
