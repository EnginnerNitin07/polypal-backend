import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { ChatModule } from './chat/chat.module';
import { AuthModule } from './auth/auth.module';
import { RecommendationsModule } from './recommendations/recommendations.module';

@Module({
  imports: [
    // Load environment variables globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    
    // Asynchronously configure TypeORM for MongoDB connection
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mongodb',
        url: configService.get<string>('MONGO_URI'),
        entities: [__dirname + '/**/*.entity.{js,ts}'],
        synchronize: true, // Auto-sync structural schemas; turn off in production
        useUnifiedTopology: true,
      }),
      inject: [ConfigService],
    }),
    
    // Register the Feature Modules
    UsersModule,
    
    ChatModule,
    
    AuthModule,
    
    RecommendationsModule,
  ],
})
export class AppModule {}
