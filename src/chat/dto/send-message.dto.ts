import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class SendMessageDto {
  @ApiProperty({ example: 'Me gustaría un café solo, por favor.' })
  @IsString()
  @IsNotEmpty()
  message!: string;
}
