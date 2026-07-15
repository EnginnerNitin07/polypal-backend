import { Entity, ObjectIdColumn, Column, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { ObjectId } from 'mongodb';

@Entity('users')
export class User {
  
  @ObjectIdColumn()
  @ApiProperty({ example: '60c72b2f9b1d8b2bad7f1234' })
  id!: ObjectId;

  @Column()
  @ApiProperty({ example: 'John Doe' })
  name!: string;

  @Column({ unique: true })
  @ApiProperty({ example: 'john@example.com' })
  email!: string;

  @Column({ type: 'string', select: false })
  password: string | undefined;

  @Column({ default: 'English' })
  @ApiProperty({ example: 'Spanish' })
  targetLanguage!: string;

  @Column({ default: 'Beginner' })
  @ApiProperty({ example: 'Intermediate' })
  proficiencyLevel!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
