import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';
import { UpdateMetricsDto } from './dto/update-metrics.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth-guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { Recommendation } from './entities/recommendation.entity';

@ApiTags('Adaptive Recommendations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve adaptive suggestions engine tasks list' })
  @ApiResponse({ status: 200, type: Recommendation })
  getRecommendations(@Request() req) {
    return this.recommendationsService.getRecommendations(req.user.userId);
  }

  @Post('metrics')
  @ApiOperation({ summary: 'Submit learning scores metrics log to evaluate adaptive updates' })
  @ApiResponse({ status: 200, type: Recommendation })
  updateMetrics(@Request() req, @Body() updateMetricsDto: UpdateMetricsDto) {
    return this.recommendationsService.calculateNewRecommendations(req.user.userId, updateMetricsDto);
  }
}
