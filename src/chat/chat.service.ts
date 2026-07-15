import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatSession, ChatMessage } from './entities/chat-session-entity';
import { CreateSessionDto } from './dto/create-session.dto';
import { ObjectId } from 'mongodb';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatSession)
    private readonly chatRepository: Repository<ChatSession>,
  ) {}

  async createSession(userId: string, createSessionDto: CreateSessionDto): Promise<ChatSession> {
    const systemPrompt: ChatMessage = {
      role: 'system',
      content: `You are an expert tutor teaching ${createSessionDto.language}. Topic: ${createSessionDto.topic}. Keep answers short and simple.`,
      timestamp: new Date(),
    };

    const initialAiGreeting: ChatMessage = {
      role: 'assistant',
      content: `¡Hola! Let's practice ${createSessionDto.language} about "${createSessionDto.topic}". What would you like to say?`,
      timestamp: new Date(),
    };

    const session = this.chatRepository.create({
      userId,
      language: createSessionDto.language,
      topic: createSessionDto.topic,
      messages: [systemPrompt, initialAiGreeting],
    });

    return this.chatRepository.save(session);
  }

  async sendMessage(userId: string, sessionId: string, messageText: string): Promise<ChatSession> {
    const session = await this.chatRepository.findOne({
      where: { id: new ObjectId(sessionId), userId },
    });

    if (!session) {
      throw new NotFoundException('Chat session not found for this user');
    }

    // Append User Message
    const userMsg: ChatMessage = { role: 'user', content: messageText, timestamp: new Date() };
    session.messages.push(userMsg);

    // AI Response (Mocked response - integrate your LLM API wrapper here)
    const aiMsg: ChatMessage = {
      role: 'assistant',
      content: `Excellent sentence! [Response tailored to: ${messageText}]`,
      translation: 'Translation would go here...',
      timestamp: new Date(),
    };
    session.messages.push(aiMsg);

    return this.chatRepository.save(session);
  }

  async getUserSessions(userId: string): Promise<ChatSession[]> {
    return this.chatRepository.find({ where: { userId } });
  }
}
