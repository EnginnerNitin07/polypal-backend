import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Authenticates user login credentials and returns a valid JWT access token.
   */
  async login(loginDto: LoginDto) {
    // 1. Verify user profile account identity exists in MongoDB
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid login credentials provided.');
    }

    // 2. Perform safe cryptographic cross-comparison on text passwords
    const isPasswordValid = await new Promise<boolean>((resolve, reject) => {
      bcrypt.compare(loginDto.password, user.password || '', (err, same) => {
        if (err) {
          reject(err);
        } else {
          resolve(same);
        }
      });
    });
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid login credentials provided.');
    }

    // 3. Construct a standard JWT token payload mapping properties safely
    const payload = { 
      sub: user.id.toString(), // Passes MongoDB ObjectId string safely
      email: user.email, 
      name: user.name 
    };

    // 4. Return the signed access token alongside safe, clean metadata profiles
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        targetLanguage: user.targetLanguage,
        proficiencyLevel: user.proficiencyLevel,
      },
    };
  }
}
