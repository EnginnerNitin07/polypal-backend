import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ChatSession } from './entities/chat-session-entity';

@Module({
  imports: [TypeOrmModule.forFeature([ChatSession])],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
