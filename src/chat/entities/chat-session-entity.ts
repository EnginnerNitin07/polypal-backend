import { Entity, ObjectIdColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ObjectId } from 'mongodb';
import { ApiProperty } from '@nestjs/swagger';

export class ChatMessage {
  @ApiProperty({ example: 'user', enum: ['user', 'assistant', 'system'] })
  role!: 'user' | 'assistant' | 'system';

  @ApiProperty({ example: 'Hola, ¿cómo estás?' })
  content!: string;

  @ApiProperty({ example: 'Hello, how are you?' })
  translation?: string;

  @CreateDateColumn()
  timestamp!: Date;
}

@Entity('chat_sessions')
export class ChatSession {
  @ObjectIdColumn()
  @ApiProperty({ example: '60c72b2f9b1d8b2bad7f5678' })
  id!: ObjectId;

  @Column()
  @ApiProperty({ example: '60c72b2f9b1d8b2bad7f1234' })
  userId!: string;

  @Column()
  @ApiProperty({ example: 'Spanish' })
  language!: string;

  @Column()
  @ApiProperty({ example: 'Travel Preparation' })
  topic!: string;

  @Column(() => ChatMessage)
  @ApiProperty({ type: [ChatMessage] })
  messages!: ChatMessage[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
