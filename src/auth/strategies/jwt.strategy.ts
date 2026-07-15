import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    // We fetch the secret directly inline here inside the constructor execution
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'fallback_temporary_development_secret_key',
    });

    // Guard rail validation check after super initialization
    if (!configService.get<string>('JWT_SECRET')) {
      console.warn('⚠️ WARNING: JWT_SECRET is not loaded from your .env file. Using development fallback.');
    }
  }

  async validate(payload: any) {
    if (!payload) {
      throw new UnauthorizedException('Invalid or expired token credentials');
    }
    return { userId: payload.sub, email: payload.email, name: payload.name };
  }
}
