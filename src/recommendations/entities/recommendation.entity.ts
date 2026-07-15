import { Entity, ObjectIdColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { ObjectId } from 'mongodb';

export class LearningMetric {
  @ApiProperty({ example: 85, description: 'Accuracy percentage in recent chat sessions' })
  accuracyScore!: number;

  @ApiProperty({ example: 120, description: 'Total unique words mastered' })
  vocabularyCount!: number;

  @ApiProperty({ example: 5, description: 'Total chat sessions completed' })
  sessionsCompleted!: number;
}

export class SuggestedTask {
  @ApiProperty({ example: 'Grammar Flashcards', description: 'Type of task recommended' })
  type!: string;

  @ApiProperty({ example: 'Practice Past Tense Conjugation', description: 'Specific title of activity' })
  title!: string;

  @ApiProperty({ example: 'High priority based on recent conversation verb errors.', description: 'Reasoning context' })
  reason!: string;
}

@Entity('recommendations')
export class Recommendation {
  @ObjectIdColumn()
  @ApiProperty({ example: '60c72b2f9b1d8b2bad7f9999' })
  id!: ObjectId;

  @Column()
  @ApiProperty({ example: '60c72b2f9b1d8b2bad7f1234', description: 'Associated User ID' })
  userId!: string;

  @Column(() => LearningMetric)
  @ApiProperty({ type: LearningMetric })
  currentMetrics!: LearningMetric;

  @Column(() => SuggestedTask)
  @ApiProperty({ type: [SuggestedTask] })
  recommendedTasks!: SuggestedTask[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
