import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recommendation, SuggestedTask } from './entities/recommendation.entity';
import { UpdateMetricsDto } from './dto/update-metrics.dto';

@Injectable()
export class RecommendationsService {
  constructor(
    @InjectRepository(Recommendation)
    private readonly recommendationRepository: Repository<Recommendation>,
  ) {}

  async getRecommendations(userId: string): Promise<Recommendation> {
    const record = await this.recommendationRepository.findOne({ where: { userId } });
    if (!record) {
      // Return a blank baseline template if user data has not been logged yet
      return this.recommendationRepository.create({
        userId,
        currentMetrics: { accuracyScore: 100, vocabularyCount: 0, sessionsCompleted: 0 },
        recommendedTasks: [{ type: 'Introduction', title: 'Start your first conversational chat session', reason: 'Welcome to PolyPal!' }]
      });
    }
    return record;
  }

  async calculateNewRecommendations(userId: string, metricsDto: UpdateMetricsDto): Promise<Recommendation> {
    let recommendation = await this.recommendationRepository.findOne({ where: { userId } });

    if (!recommendation) {
      recommendation = this.recommendationRepository.create({ userId });
    }

    recommendation.currentMetrics = metricsDto;
    
    // Core Adaptive Logic Rules Array Generation Engine
    const tasks: SuggestedTask[] = [];

    if (metricsDto.accuracyScore < 80) {
      tasks.push({
        type: 'Grammar Review',
        title: 'Targeted Sentence Reconstruction Drill',
        reason: `Your accuracy score dropped to ${metricsDto.accuracyScore}%. Let's solidify structural baselines.`,
      });
    } else {
      tasks.push({
        type: 'Advanced Dialogue',
        title: 'Immersive Business Interview Simulation',
        reason: 'Excellent performance! You are ready to handle complex vocabulary scenarios.',
      });
    }

    if (metricsDto.vocabularyCount < 50) {
      tasks.push({
        type: 'Vocabulary Expansion',
        title: 'Top 50 Functional Core Verbs Flashcards',
        reason: 'Enrich your foundation options to express your thoughts with more flexibility.',
      });
    }

    recommendation.recommendedTasks = tasks;
    return this.recommendationRepository.save(recommendation);
  }
}
