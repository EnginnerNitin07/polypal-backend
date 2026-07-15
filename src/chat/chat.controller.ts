import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { SendMessageDto } from './dto/send-message.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth-guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { ChatSession } from './entities/chat-session-entity';

@ApiTags('Conversational Tutoring')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('session')
  @ApiOperation({ summary: 'Initiate a new AI learning room instance' })
  @ApiResponse({ status: 201, type: ChatSession })
  createSession(@Request() req, @Body() createSessionDto: CreateSessionDto) {
    return this.chatService.createSession(req.user.userId, createSessionDto);
  }

  @Post('session/:id/message')
  @ApiOperation({ summary: 'Post user response dialogue and extract AI text feedback' })
  sendMessage(@Request() req, @Param('id') id: string, @Body() sendMessageDto: SendMessageDto) {
    return this.chatService.sendMessage(req.user.userId, id, sendMessageDto.message);
  }

  @Get('sessions')
  @ApiOperation({ summary: 'Retrieve full list of active profile sessions' })
  getSessions(@Request() req) {
    return this.chatService.getUserSessions(req.user.userId);
  }
}
